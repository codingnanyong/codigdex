import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveSmokeDeployment, verifyProductionDeployment } from './deployment.mjs';
import { nextPatch, stableVersion } from './versions.mjs';
import { publishRelease } from './publish.mjs';
import { TAG_MARKER } from './notes.mjs';
import { inspectSmokeRun, publishAfterSmoke } from './smoke-proof.mjs';

const SHA = 'a'.repeat(40), OLD = 'b'.repeat(40);
const URL = 'https://codigdex-bn9duesmc-codingnanyongs-projects.vercel.app';
const missing = () => Object.assign(new Error('not found'), { status: 404 });

function fixture() {
  const state = {
    deployment: { id: 42, sha: SHA, ref: SHA, environment: 'Production', production_environment: false, creator: { login: 'vercel[bot]' } },
    status: { id: 81, state: 'success', environment: 'Production', environment_url: URL, creator: { login: 'vercel[bot]' } },
    tags: new Map([['v1.0.1', { sha: OLD }]]), releases: new Map(), objects: new Map(), calls: [],
    latestId: 42, direction: 'ahead', mainDirection: 'ahead', failRelease: false,
  };
  const context = { eventName: 'deployment_status', repo: { owner: 'codingnanyong', repo: 'codigdex' }, payload: {
    repository: { full_name: 'codingnanyong/codigdex', default_branch: 'main' },
    deployment: structuredClone(state.deployment), deployment_status: structuredClone(state.status),
  } };
  const github = { rest: { repos: {
    getDeployment: async () => ({ data: state.deployment }),
    listDeploymentStatuses: async () => state.statuses ?? [state.status],
    listDeployments: async () => [{ ...state.deployment, id: state.latestId }],
    compareCommits: async ({ head }) => ({ data: { status: head === 'main' ? state.mainDirection : state.direction } }),
    listPullRequestsAssociatedWithCommit: async () => ({ data: [{ head: { sha: SHA, repo: { full_name: 'codingnanyong/codigdex' } } }] }),
    listTags: async () => [...state.tags].map(([name, target]) => ({ name, commit: { sha: target.sha } })),
    getReleaseByTag: async ({ tag }) => {
      if (!state.releases.has(tag)) throw missing();
      return { data: state.releases.get(tag) };
    },
    generateReleaseNotes: async args => { state.calls.push(['generate', args]); return { data: { body: '* Searchable Codigdex (#287)' } }; },
    createRelease: async args => {
      state.calls.push(['release', args]);
      if (state.failRelease) { state.failRelease = false; throw new Error('temporary publication failure'); }
      if (state.releases.has(args.tag_name)) throw Object.assign(new Error('exists'), { status: 422 });
      const release = { ...args, html_url: `https://github.com/codingnanyong/codigdex/releases/tag/${args.tag_name}` };
      state.releases.set(args.tag_name, release); return { data: release };
    },
  }, git: {
    getRef: async ({ ref }) => {
      const target = state.tags.get(ref.slice(5)); if (!target) throw missing();
      return { data: { object: target.annotation ? { type: 'tag', sha: target.object } : { type: 'commit', sha: target.sha } } };
    },
    getTag: async ({ tag_sha }) => ({ data: state.objects.get(tag_sha) }),
    createTag: async args => {
      const sha = String(state.objects.size + 1).padStart(40, 'f');
      state.calls.push(['tag', args]); state.objects.set(sha, { message: args.message, object: { type: 'commit', sha: args.object } });
      return { data: { sha } };
    },
    createRef: async ({ ref, sha }) => {
      const name = ref.slice('refs/tags/'.length);
      if (state.tags.has(name)) throw Object.assign(new Error('reservation collision'), { status: 422 });
      const object = state.objects.get(sha);
      state.tags.set(name, { sha: object.object.sha, annotation: object.message, object: sha });
      state.calls.push(['ref', { ref, sha }]); return { data: {} };
    },
  } }, paginate: async (method, args) => method(args) };
  const smoke = { result: 'success', sha: SHA, url: URL, deploymentId: 42, statusId: 81 };
  const publish = () => publishRelease({ github, context, smoke, runUrl: 'https://github.com/codingnanyong/codigdex/actions/runs/99' });
  return { github, context, state, smoke, publish };
}

test('stable patch versions use numeric ordering and ignore prereleases/invalid tags', () => {
  assert.equal(nextPatch([{ name: 'v9.99.99' }, { name: 'v10.0.1' }, { name: 'v11.0.0-rc.1' }]), 'v10.0.2');
  assert.equal(nextPatch([]), 'v1.0.0');
  for (const tag of ['1.0.1', 'v01.0.1', 'v1.0', 'v1.2.3+meta', 'v1.0.0-beta', 'v99999999999999999.0.0']) assert.equal(stableVersion(tag), null);
  assert.throws(() => nextPatch([{ name: 'v1.0.9007199254740991' }]), /exhausted/);
});

test('verified production with false legacy flag uses immutable URL and creates patch/release once', async () => {
  const f = fixture();
  assert.equal((await resolveSmokeDeployment(f.github, f.context)).url, URL);
  const result = await f.publish();
  assert.equal(result.version, 'v1.0.2');
  const release = f.state.releases.get('v1.0.2');
  assert.equal(release.target_commitish, SHA);
  assert.ok(release.body.includes(URL) && release.body.includes(SHA) && release.body.includes('#287'));
  assert.equal(f.state.tags.get('v1.0.2').sha, SHA);
  const before = f.state.calls.length;
  assert.equal((await f.publish()).reused, true);
  assert.equal(f.state.calls.length, before);
});

test('manual and same-repository preview smoke never authorize publishing', async () => {
  const f = fixture(); f.context.eventName = 'workflow_dispatch';
  assert.equal((await resolveSmokeDeployment(f.github, f.context, 'https://codigdex.vercel.app')).kind, 'manual');
  await assert.rejects(f.publish(), /Only deployment/);
  f.context.eventName = 'deployment_status'; f.context.payload.deployment.environment = 'Preview';
  assert.equal((await resolveSmokeDeployment(f.github, f.context)).kind, 'preview');
  await assert.rejects(f.publish(), /production deployment/);
  f.github.rest.repos.listPullRequestsAssociatedWithCommit = async () => ({ data: [{ head: { sha: SHA, repo: { full_name: 'fork/codigdex' } } }] });
  await assert.rejects(resolveSmokeDeployment(f.github, f.context), /same-repository/);
  assert.equal(f.state.calls.length, 0);
});

test('rejects untrusted metadata, wrong SHA, mutable URLs, failed or stale statuses', async () => {
  const edits = [
    f => { f.context.payload.repository.full_name = 'fork/codigdex'; },
    f => { f.context.payload.repository.default_branch = 'develop'; },
    f => { f.context.payload.deployment_status.state = 'failure'; },
    f => { f.state.deployment.creator.login = 'attacker'; },
    f => { f.state.status.creator.login = 'attacker'; },
    f => { f.state.deployment.sha = OLD; },
    f => { f.state.deployment.ref = 'develop'; },
    f => { f.state.status.environment = 'Preview'; },
    f => { f.state.status.state = 'failure'; },
    f => { f.state.status.id++; },
    f => { f.state.status.environment_url = 'https://codigdex.vercel.app'; },
    f => { f.state.status.environment_url = 'https://codigdex-git-main-codingnanyongs-projects.vercel.app'; },
    f => { f.context.payload.deployment_status.environment_url = 'https://codigdex-otherhash-codingnanyongs-projects.vercel.app'; },
    f => { f.state.mainDirection = 'diverged'; },
  ];
  for (const edit of edits) {
    const f = fixture(); edit(f);
    await assert.rejects(f.publish()); assert.equal(f.state.calls.length, 0);
  }
});

test('failed smoke and smoke metadata mismatch cannot create any tag', async () => {
  for (const change of [{ result: 'failure' }, { sha: OLD }, { url: 'https://codigdex.vercel.app' }, { deploymentId: 43 }, { statusId: 82 }]) {
    const f = fixture(); Object.assign(f.smoke, change);
    await assert.rejects(f.publish()); assert.equal(f.state.calls.length, 0);
  }
});

test('superseded deployment and rollback do not allocate a version', async () => {
  const f = fixture(); f.state.latestId = 43;
  assert.match((await f.publish()).skipped, /superseded/);
  f.state.latestId = 42; f.state.direction = 'behind';
  assert.match((await f.publish()).skipped, /rollback/);
  f.state.direction = 'diverged'; await assert.rejects(f.publish(), /does not advance/);
  assert.equal(f.state.calls.length, 0);
});

test('a known success superseded by a newer status is skipped independent of API order', async () => {
  const f = fixture();
  f.state.statuses = [f.state.status, { ...f.state.status, id: 82, state: 'inactive' }];
  assert.match((await f.publish()).skipped, /superseded deployment status/);
  assert.equal(f.state.calls.length, 0);
});

test('tag-only partial failure resumes the same version without moving its ref', async () => {
  const f = fixture(); f.state.failRelease = true;
  await assert.rejects(f.publish(), /temporary/);
  assert.equal(f.state.tags.get('v1.0.2').sha, SHA);
  assert.equal((await f.publish()).version, 'v1.0.2');
  assert.equal(f.state.calls.filter(([kind]) => kind === 'ref').length, 1);
  assert.equal(f.state.tags.size, 2);
});

test('human releases, drafts and unpublished tags are never overwritten/adopted', async () => {
  const f = fixture(); f.state.tags.set('v1.0.2', { sha: SHA });
  const human = { draft: false, prerelease: false, body: 'Human-authored notes', html_url: 'human-url' };
  f.state.releases.set('v1.0.2', human);
  assert.equal((await f.publish()).reused, true); assert.equal(human.body, 'Human-authored notes');
  human.draft = true; await assert.rejects(f.publish(), /never overwritten/);
  f.state.releases.clear(); await assert.rejects(f.publish(), /human tag/);
  assert.equal(f.state.calls.length, 0);
});

test('reservation collisions fail safely and retry reuses the one successful release', async () => {
  const f = fixture();
  const results = await Promise.allSettled([f.publish(), f.publish()]);
  assert.equal(results.filter(result => result.status === 'fulfilled').length, 1);
  assert.equal(f.state.releases.size, 1);
  assert.equal((await f.publish()).reused, true);
  assert.equal(f.state.calls.filter(([kind]) => kind === 'ref').length, 1);
});

test('a newer version prevents resuming an older incomplete release', async () => {
  const f = fixture(); f.state.failRelease = true; await assert.rejects(f.publish());
  f.state.tags.set('v1.0.3', { sha: 'c'.repeat(40) });
  assert.match((await f.publish()).skipped, /newer stable/);
  assert.equal(f.state.releases.size, 0);
});

test('an existing mismatched annotated target cannot be published', async () => {
  const f = fixture();
  f.state.tags.set('v1.0.2', { sha: SHA, annotation: TAG_MARKER, object: OLD });
  f.state.objects.set(OLD, { message: TAG_MARKER, object: { type: 'commit', sha: OLD } });
  await assert.rejects(f.publish(), /mismatch/); assert.equal(f.state.releases.size, 0);
});

function followupFixture() {
  const f = fixture();
  const run = { id: 99, workflow_id: 7, path: '.github/workflows/web-smoke.yml', event: 'deployment_status',
    status: 'completed', conclusion: 'success', head_sha: SHA,
    repository: { full_name: 'codingnanyong/codigdex' }, head_repository: { full_name: 'codingnanyong/codigdex' } };
  const artifact = { id: 12, name: 'verified-production-target', expired: false, size_in_bytes: 512 };
  f.github.rest.actions = {
    getWorkflowRun: async () => ({ data: run }), getWorkflow: async () => ({ data: { id: 7 } }),
    listWorkflowRunArtifacts: async () => [artifact],
  };
  const context = { ...f.context, eventName: 'workflow_run', payload: {
    repository: f.context.payload.repository, workflow_run: { id: 99 },
  } };
  const proof = { kind: 'production', runId: 99, ...f.smoke };
  return { ...f, run, artifact, proof, context,
    publish: () => publishAfterSmoke({ github: f.github, context, proof }) };
}

test('default-branch follow-up binds proof to the authentic successful smoke SHA', async () => {
  const f = followupFixture();
  assert.equal((await inspectSmokeRun(f.github, f.context)).artifactId, 12);
  assert.equal((await f.publish()).version, 'v1.0.2');
  assert.equal((await f.publish()).reused, true);
});

test('forged proof, preview SHA, unrelated workflows and failed/manual smoke cannot publish', async () => {
  for (const edit of [
    f => { f.proof.sha = OLD; }, f => { f.proof.runId = 98; }, f => { f.proof.kind = 'preview'; },
    f => { f.proof.url = 'https://codigdex.vercel.app'; }, f => { f.run.head_sha = OLD; },
    f => { f.run.workflow_id = 8; }, f => { f.run.path = '.github/workflows/other.yml'; },
    f => { f.run.event = 'workflow_dispatch'; }, f => { f.run.conclusion = 'failure'; },
    f => { f.run.head_repository.full_name = 'fork/codigdex'; },
    f => { f.artifact.size_in_bytes = 65_000; },
  ]) {
    const f = followupFixture(); edit(f); await assert.rejects(f.publish());
    assert.equal(f.state.calls.length, 0);
  }
});

test('preview or legacy smoke without a production proof is skipped without writes', async () => {
  const f = followupFixture(); f.artifact.name = 'web-smoke-failure';
  assert.match((await f.publish()).skipped, /no production smoke proof/);
  assert.equal(f.state.calls.length, 0);
});

test('preview smoke is rejected before artifacts are downloaded', async () => {
  const f = followupFixture(); f.state.mainDirection = 'diverged';
  f.github.rest.actions.listWorkflowRunArtifacts = async () => { throw new Error('must not inspect preview artifacts'); };
  assert.match((await f.publish()).skipped, /not in main history/);
  assert.equal(f.state.calls.length, 0);
});
