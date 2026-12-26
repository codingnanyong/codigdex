import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

const workflow = parse(readFileSync(new URL('../../../.github/workflows/web-smoke.yml', import.meta.url), 'utf8'));
const followup = parse(readFileSync(new URL('../../../.github/workflows/publish-release.yml', import.meta.url), 'utf8'));

test('write permission exists only after trusted target and successful smoke', () => {
  assert.equal(workflow.permissions.contents, 'read');
  const { target, smoke } = workflow.jobs;
  const { proof, publish } = followup.jobs;
  assert.equal(target.permissions?.contents, undefined);
  assert.deepEqual(smoke.needs, 'target');
  assert.deepEqual(publish.needs, 'proof');
  assert.match(proof.if, /deployment_status/);
  assert.match(proof.if, /conclusion == 'success'/);
  assert.match(publish.if, /eligible == 'true'/);
  assert.equal(workflow.jobs.publish, undefined);
  assert.equal(followup.permissions.contents, 'read');
  assert.deepEqual(followup.on.workflow_run.workflows, ['Web deployment smoke']);
  assert.equal(publish.permissions.contents, 'write');
  assert.equal(publish.concurrency['cancel-in-progress'], false);
  assert.equal(publish.concurrency.queue, 'max');
});

test('publication never checks out deployment code or runs npm with a write token', () => {
  const { target, smoke } = workflow.jobs;
  const { publish } = followup.jobs;
  assert.equal(target.steps[0].with.ref, '${{ github.event.repository.default_branch }}');
  assert.equal(smoke.steps[0].with.ref, '${{ needs.target.outputs.source_sha }}');
  assert.equal(publish.steps[0].with.ref, '${{ github.sha }}');
  for (const job of [smoke, publish]) {
    assert.equal(job.steps[0].with['persist-credentials'], false);
  }
  assert.ok(publish.steps.every(step => !step.run));
  assert.match(publish.steps[1].with.script, /publishAfterSmoke/);
  assert.equal(smoke.env.PLAYWRIGHT_BASE_URL, '${{ needs.target.outputs.url }}');
  assert.ok(workflow.on.workflow_dispatch.inputs.base_url);
  const ci = readFileSync(new URL('../../../.github/workflows/ci.yml', import.meta.url), 'utf8');
  assert.ok(ci.includes('node --test scripts/deploy/releases/*.test.mjs'));
});
