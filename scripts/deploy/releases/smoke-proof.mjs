import { verifyProductionDeployment } from './deployment.mjs';
import { publishRelease } from './publish.mjs';

export async function inspectSmokeRun(github, context) {
  if (context.eventName !== 'workflow_run' || context.payload.repository?.full_name !== 'codingnanyong/codigdex' ||
      context.payload.repository?.default_branch !== 'main' ||
      `${context.repo.owner}/${context.repo.repo}` !== 'codingnanyong/codigdex') throw new Error('Not a trusted default-branch follow-up');
  const id = context.payload.workflow_run?.id;
  if (!Number.isSafeInteger(id) || id <= 0) throw new Error('Invalid smoke run ID');
  const { data: run } = await github.rest.actions.getWorkflowRun({ ...context.repo, run_id: id });
  const { data: workflow } = await github.rest.actions.getWorkflow({ ...context.repo, workflow_id: 'web-smoke.yml' });
  if (run.id !== id || run.workflow_id !== workflow.id || run.path !== '.github/workflows/web-smoke.yml' ||
      run.event !== 'deployment_status' || run.status !== 'completed' || run.conclusion !== 'success' ||
      run.repository?.full_name !== 'codingnanyong/codigdex' || run.head_repository?.full_name !== 'codingnanyong/codigdex' ||
      !/^[a-f0-9]{40}$/.test(run.head_sha)) throw new Error('Smoke execution is not an authentic successful deployment run');
  // Reject preview code before even downloading/decompressing its artifact.
  const { data: ancestry } = await github.rest.repos.compareCommits({ ...context.repo, base: run.head_sha, head: 'main' });
  if (!['ahead', 'identical'].includes(ancestry.status)) return { skipped: 'smoke SHA is not in main history' };
  const artifacts = await github.paginate(github.rest.actions.listWorkflowRunArtifacts, { ...context.repo, run_id: id, per_page: 100 });
  const matches = artifacts.filter(artifact => artifact.name === 'verified-production-target' && !artifact.expired);
  if (!matches.length) return { skipped: 'no production smoke proof (manual/preview/legacy run)' };
  if (matches.length !== 1 || matches[0].size_in_bytes <= 0 || matches[0].size_in_bytes > 64_000) {
    throw new Error('Ambiguous or oversized smoke proof');
  }
  return { run, artifactId: matches[0].id };
}

function productionContext(context, proof) {
  return { ...context, eventName: 'deployment_status', payload: {
    repository: context.payload.repository,
    deployment: { id: proof.deploymentId, sha: proof.sha, environment: 'Production' },
    deployment_status: { id: proof.statusId, state: 'success', environment_url: proof.url },
  } };
}

export async function verifySmokeProof(github, context, proof) {
  const inspected = await inspectSmokeRun(github, context);
  if (inspected.skipped) return inspected;
  if (!proof || proof.kind !== 'production' || proof.runId !== inspected.run.id ||
      proof.sha !== inspected.run.head_sha) throw new Error('Proof SHA/run differs from the successful smoke execution');
  const candidate = await verifyProductionDeployment(github, productionContext(context, proof));
  return candidate;
}

export async function publishAfterSmoke({ github, context, proof }) {
  const verified = await verifySmokeProof(github, context, proof);
  if (verified.skipped) return verified;
  return publishRelease({ github, context: productionContext(context, proof), smoke: {
    result: 'success', sha: proof.sha, url: proof.url, deploymentId: proof.deploymentId, statusId: proof.statusId,
  }, runUrl: `https://github.com/${context.repo.owner}/${context.repo.repo}/actions/runs/${proof.runId}` });
}
