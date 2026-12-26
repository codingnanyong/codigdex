import { smokeTarget } from '../web-smoke-target.mjs';

const production = value => typeof value === 'string' && value.toLowerCase() === 'production';
const preview = value => typeof value === 'string' && value.toLowerCase() === 'preview';
const shaPattern = /^[a-f0-9]{40}$/;
const bot = value => value?.login === 'vercel[bot]';

export function deploymentOrigin(value) {
  const url = smokeTarget(value);
  if (!/^codigdex-[a-z0-9]{8,64}-codingnanyongs-projects\.vercel\.app$/.test(url.hostname)) {
    throw new Error('Production releases require an immutable deployment URL');
  }
  return url.origin;
}

function identity(context) {
  const { owner, repo } = context.repo;
  if (`${owner}/${repo}` !== 'codingnanyong/codigdex' ||
      context.payload.repository?.full_name !== `${owner}/${repo}` ||
      context.payload.repository?.default_branch !== 'main') {
    throw new Error('Release automation requires the original Codigdex repository and main default branch');
  }
  return { owner, repo };
}

/** API data, not webhook fields or a mutable production alias, is authoritative. */
export async function verifyProductionDeployment(github, context) {
  const repository = identity(context);
  if (context.eventName !== 'deployment_status') throw new Error('Only deployment events can publish releases');
  const eventDeployment = context.payload.deployment;
  const eventStatus = context.payload.deployment_status;
  if (!Number.isSafeInteger(eventDeployment?.id) || !Number.isSafeInteger(eventStatus?.id) ||
      !production(eventDeployment.environment) || eventStatus.state !== 'success') {
    throw new Error('Not a successful production deployment event');
  }
  const { data: deployment } = await github.rest.repos.getDeployment({ ...repository, deployment_id: eventDeployment.id });
  const statuses = await github.paginate(github.rest.repos.listDeploymentStatuses, {
    ...repository, deployment_id: deployment.id, per_page: 100,
  });
  const status = statuses.find(item => item.id === eventStatus.id);
  if (deployment.id !== eventDeployment.id || !bot(deployment.creator) || !production(deployment.environment) ||
      !shaPattern.test(deployment.sha) || deployment.ref !== deployment.sha ||
      deployment.sha !== eventDeployment.sha || status?.id !== eventStatus.id ||
      status.state !== 'success' || !bot(status.creator) || !production(status.environment)) {
    throw new Error('Deployment or latest status does not match the trusted event');
  }
  const url = deploymentOrigin(status.environment_url);
  if (deploymentOrigin(eventStatus.environment_url) !== url) throw new Error('Deployment URL mismatch');
  const latestStatus = [...statuses].sort((a, b) => b.id - a.id)[0];
  if (latestStatus?.id !== status.id) return { skipped: 'superseded deployment status' };
  const { data: ancestry } = await github.rest.repos.compareCommits({
    ...repository, base: deployment.sha, head: 'main',
  });
  if (!['ahead', 'identical'].includes(ancestry.status)) throw new Error('Deployed SHA is not in main history');

  // Vercel currently sets production_environment=false even for Production.
  // Check its API creator/environment/SHA and immutable URL instead of that flag.
  const lists = await Promise.all(['Production', 'production'].map(environment =>
    github.paginate(github.rest.repos.listDeployments, { ...repository, environment, per_page: 100 })));
  const latest = lists.flat().filter(item => bot(item.creator) && production(item.environment))
    .sort((a, b) => b.id - a.id)[0];
  if (latest?.id !== deployment.id) return { skipped: 'superseded production deployment' };
  return { kind: 'production', sha: deployment.sha, deploymentId: deployment.id, statusId: status.id, url };
}

export async function resolveSmokeDeployment(github, context, manualUrl) {
  identity(context);
  if (context.eventName === 'workflow_dispatch') {
    return { kind: 'manual', url: smokeTarget(manualUrl).origin };
  }
  if (production(context.payload.deployment?.environment)) return verifyProductionDeployment(github, context);
  const deployment = context.payload.deployment;
  if (context.eventName !== 'deployment_status' || !preview(deployment?.environment) ||
      context.payload.deployment_status?.state !== 'success' || !shaPattern.test(deployment.sha)) {
    throw new Error('Not a successful preview deployment');
  }
  const { data: prs } = await github.rest.repos.listPullRequestsAssociatedWithCommit({
    ...context.repo, commit_sha: deployment.sha,
  });
  const trusted = prs.some(pr => pr.head.sha === deployment.sha &&
    pr.head.repo?.full_name === `${context.repo.owner}/${context.repo.repo}`);
  if (!trusted) throw new Error('Automatic preview checks require a same-repository pull request at this SHA');
  return { kind: 'preview', url: smokeTarget(context.payload.deployment_status.environment_url).origin };
}
