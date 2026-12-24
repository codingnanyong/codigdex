export const TAG_MARKER = 'CODIGDEX_AUTOMATED_RELEASE_V1\n';

export function buildReleaseBody({ version, sha, deploymentUrl, runUrl, changes }) {
  return [
    `<!-- codigdex-release:v1 ${sha} -->`,
    '## 변경 사항 / Changes', '', changes.trim() || '공개된 변경 내역이 없습니다. / No public change entries.', '',
    '## 배포 확인 / Verified deployment', '',
    `- 버전 / Version: ${version}`,
    `- 커밋 / Commit: \`${sha}\``,
    `- [검증한 배포 / Verified deployment](${deploymentUrl})`,
    `- [스모크 검증 / Smoke verification](${runUrl})`, '',
    '이 Release의 내용은 게임 내 개발자 노트에도 자동으로 표시됩니다.',
    'This release is also shown automatically in the in-game developer notes.', '',
  ].join('\n');
}
