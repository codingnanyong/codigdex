export function stableVersion(tag) {
  if (typeof tag !== 'string' || tag.length > 64 || !/^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(tag)) return null;
  const parts = tag.slice(1).split('.').map(Number);
  return parts.every(Number.isSafeInteger) ? parts : null;
}

export function compareVersions(left, right) {
  const a = stableVersion(left), b = stableVersion(right);
  if (!a || !b) throw new Error('Expected stable vMAJOR.MINOR.PATCH tags');
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
  return 0;
}

export function newestStable(tags) {
  return tags.filter(tag => stableVersion(tag.name)).sort((a, b) => compareVersions(b.name, a.name))[0];
}

export function nextPatch(tags) {
  const latest = newestStable(tags);
  if (!latest) return 'v1.0.0';
  const [major, minor, patch] = stableVersion(latest.name);
  if (!Number.isSafeInteger(patch + 1)) throw new Error('Patch version exhausted');
  return `v${major}.${minor}.${patch + 1}`;
}
