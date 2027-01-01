import { verifyProductionDeployment } from './deployment.mjs';
import { compareVersions, newestStable, nextPatch, stableVersion } from './versions.mjs';
import { buildReleaseBody, TAG_MARKER } from './notes.mjs';

const notFound = error => error?.status === 404;

async function taggedCommit(github, repository, tag) {
  const { data: ref } = await github.rest.git.getRef({ ...repository, ref: `tags/${tag}` });
  let object = ref.object, annotation;
  for (let depth = 0; object.type === 'tag' && depth < 5; depth++) {
    const { data } = await github.rest.git.getTag({ ...repository, tag_sha: object.sha });
    annotation ??= data.message;
    object = data.object;
  }
  if (object.type !== 'commit') throw new Error('Tag must resolve to a commit');
  return { sha: object.sha, annotation };
}

function managedTag(annotation, tag, sha, repository) {
  if (!annotation?.startsWith(TAG_MARKER)) return false;
  try {
    const value = JSON.parse(annotation.slice(TAG_MARKER.length));
    return value.tag === tag && value.sha === sha && value.repository === repository;
  } catch { return false; }
}

/** No deployment code, npm scripts or package version bump runs with this token. */
export async function publishRelease({ github, context, smoke, runUrl }) {
  if (smoke?.result !== 'success') throw new Error('A successful smoke job is required');
  const candidate = await verifyProductionDeployment(github, context);
  if (candidate.skipped) return candidate;
  if (candidate.sha !== smoke.sha || candidate.url !== smoke.url ||
      String(candidate.deploymentId) !== String(smoke.deploymentId) ||
      String(candidate.statusId) !== String(smoke.statusId)) {
    throw new Error('Publication metadata differs from the successful smoke target');
  }
  const repository = context.repo;
  const tags = (await github.paginate(github.rest.repos.listTags, { ...repository, per_page: 100 }))
    .filter(tag => stableVersion(tag.name));
  const existing = tags.filter(tag => tag.commit.sha === candidate.sha);
  if (existing.length > 1) throw new Error('Multiple stable tags already target this SHA; manual review required');
  let version;
  if (existing.length) {
    version = existing[0].name;
    const target = await taggedCommit(github, repository, version);
    if (target.sha !== candidate.sha) throw new Error('Existing tag target mismatch');
    try {
      const { data: release } = await github.rest.repos.getReleaseByTag({ ...repository, tag: version });
      if (release.draft || release.prerelease) throw new Error('Existing draft/prerelease is never overwritten');
      return { reused: true, version, url: release.html_url };
    } catch (error) { if (!notFound(error)) throw error; }
    if (!managedTag(target.annotation, version, candidate.sha, `${repository.owner}/${repository.repo}`)) {
      throw new Error('An unpublished human tag is never adopted automatically');
    }
    if (compareVersions(newestStable(tags).name, version) > 0) {
      return { skipped: 'a newer stable version already exists' };
    }
  } else {
    const latest = newestStable(tags);
    if (latest) {
      const { data: direction } = await github.rest.repos.compareCommits({
        ...repository, base: latest.commit.sha, head: candidate.sha,
      });
      if (['behind', 'identical'].includes(direction.status)) return { skipped: 'rollback or previously released history' };
      if (direction.status !== 'ahead') throw new Error('Deployment does not advance the latest stable tag');
    }
    version = nextPatch(tags);
  }

  const previous = newestStable(tags.filter(tag => tag.name !== version));
  const { data: generated } = await github.rest.repos.generateReleaseNotes({
    ...repository, tag_name: version, target_commitish: candidate.sha,
    ...(previous ? { previous_tag_name: previous.name } : {}),
  });
  const body = buildReleaseBody({ version, sha: candidate.sha, deploymentUrl: candidate.url, runUrl, changes: generated.body });
  if (!existing.length) {
    const { data: tag } = await github.rest.git.createTag({
      ...repository, tag: version, type: 'commit', object: candidate.sha,
      message: TAG_MARKER + JSON.stringify({ tag: version, sha: candidate.sha,
        repository: `${repository.owner}/${repository.repo}`, deploymentId: candidate.deploymentId }),
    });
    // createRef is an atomic reservation. Never update/force an existing ref.
    await github.rest.git.createRef({ ...repository, ref: `refs/tags/${version}`, sha: tag.sha });
  }
  const target = await taggedCommit(github, repository, version);
  if (target.sha !== candidate.sha) throw new Error('Reserved tag target mismatch');
  const { data: release } = await github.rest.repos.createRelease({
    ...repository, tag_name: version, target_commitish: candidate.sha,
    name: `Codigdex ${version}`, body, draft: false, prerelease: false, make_latest: 'true',
  });
  return { created: true, version, url: release.html_url };
}
