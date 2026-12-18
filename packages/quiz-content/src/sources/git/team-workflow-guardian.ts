import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "승인과 CI는 A에 있었고 이후 권한 로직 B가 추가됐다. 릴리스 전 판단은?\n\nB has not been tested or reviewed.",
      "Approval and CI covered A, then authorization change B was added. What is required?\n\nB has not been tested or reviewed."
    ],
    [
      [
        "B 포함 최종 후보 검토·검증",
        "Review and validate the final candidate including B"
      ],
      [
        "A 승인으로 B 자동 승인",
        "Treat A approval as approval of B"
      ],
      [
        "제목만 유지하면 충분",
        "Keeping the title is sufficient"
      ],
      [
        "빌드 시간만 확인",
        "Only check build duration"
      ]
    ],
    0,
    [
      "이전 후보의 증거는 새 동작을 검증하지 않습니다.",
      "Earlier-candidate evidence does not validate new behavior."
    ]
  ),
  question(
    [
      "각 PR은 통과하지만 결합하면 실패한다. 필요한 게이트는?\n\nA changes producer output; B changes consumer; target keeps advancing.",
      "Each PR passes alone but their combination fails. Which gate is needed?\n\nA changes producer output; B changes consumer; target keeps advancing."
    ],
    [
      [
        "최신 대상과 결합한 후보의 통합 검사",
        "Integration checks on the candidate combined with current target"
      ],
      [
        "오래된 head 결과만 재사용",
        "Reuse stale head results"
      ],
      [
        "리뷰 인원만 증가",
        "Only increase reviewer count"
      ],
      [
        "테스트 이름만 수정",
        "Only rename tests"
      ]
    ],
    0,
    [
      "개별 통과는 실제 병합 결과의 통과를 보장하지 않습니다.",
      "Individual success does not prove merged-result success."
    ]
  ),
  question(
    [
      "키가 공개 이력과 CI 로그에 노출됐다. 복구 우선순위는?\n\nCredential still valid; old copies survive deleting the latest file.",
      "A key leaked into public history and CI logs. What is the recovery order?\n\nCredential still valid; old copies survive deleting the latest file."
    ],
    [
      [
        "폐기·교체 후 노출 사본 처리와 사용 조사",
        "Revoke/replace, then address exposed copies and investigate use"
      ],
      [
        "이력만 재작성하고 키 유지",
        "Rewrite history but retain the key"
      ],
      [
        ".gitignore만 추가",
        "Only add .gitignore"
      ],
      [
        "저장소 이름만 변경",
        "Only rename repository"
      ]
    ],
    0,
    [
      "유효한 접근 권한을 먼저 차단하고 노출 영향도 처리합니다.",
      "Disable valid access first, then address exposure and impact."
    ]
  ),
  question(
    [
      "태그는 A인데 배포 파일은 B에서 빌드됐다. 필요한 수정은?\n\nA != B; each passed separate tests.",
      "The tag identifies A but the deployed file was built from B. What must be fixed?\n\nA != B; each passed separate tests."
    ],
    [
      [
        "태그·검증 커밋·배포 digest 연결",
        "Link tag, validated commit, and deployed digest"
      ],
      [
        "태그 설명 길이",
        "Tag description length"
      ],
      [
        "모든 태그 이름만 변경",
        "Only rename every tag"
      ],
      [
        "B 통과로 A 배포라 표시",
        "Label it A because B passed"
      ]
    ],
    0,
    [
      "검증 코드와 실제 배포 바이트의 연결이 필요합니다.",
      "Tie validated code to actual deployed bytes."
    ]
  ),
  question(
    [
      "H가 미반영 D의 함수에 의존한다. H만 cherry-pick하기 전 무엇을 하는가?\n\nProduction contains neither H nor D.",
      "H calls a function from unmerged D. What is needed before picking H alone?\n\nProduction contains neither H nor D."
    ],
    [
      [
        "의존 확인·최소 수정 선택·회귀 검증",
        "Check dependencies, select minimal fix, validate regressions"
      ],
      [
        "의존 커밋도 자동 복사라고 가정",
        "Assume dependencies copy automatically"
      ],
      [
        "메시지만 변경",
        "Only edit message"
      ],
      [
        "컴파일 검사 제거",
        "Remove compilation checks"
      ]
    ],
    0,
    [
      "커밋 하나의 패치가 독립적으로 작동한다는 보장은 없습니다.",
      "A single commit's patch may not work independently."
    ]
  ),
  question(
    [
      "squash 뒤 옛 feature 커밋이 main 조상이 아니다. 누락 판단은?\n\nS may contain the combined patch.",
      "After squash, old feature commits are not main ancestors. How should missing changes be judged?\n\nS may contain the combined patch."
    ],
    [
      [
        "최종 diff·동작·병합 기록 비교",
        "Compare final diff, behavior, and merge records"
      ],
      [
        "비조상이면 코드 누락 확정",
        "Non-ancestry proves missing code"
      ],
      [
        "무조건 재병합",
        "Blindly merge again"
      ],
      [
        "모두 중복 cherry-pick",
        "Blindly pick all again"
      ]
    ],
    0,
    [
      "squash는 ID가 아닌 내용을 합치므로 결과를 확인합니다.",
      "Squash combines content without preserving identities."
    ]
  ),
  question(
    [
      "같은 커밋이 때로 통과·실패한다. 이를 bisect 판정에 쓰면?\n\nRegression search requires classifying each tested commit good or bad.",
      "The same commit sometimes passes and fails. What risk does bisect face?\n\nRegression search requires classifying each tested commit good or bad."
    ],
    [
      [
        "오분류로 잘못된 원인 구간을 고를 수 있음",
        "Misclassification can narrow to the wrong range"
      ],
      [
        "bisect가 자동 비결정성 제거",
        "Bisect removes nondeterminism"
      ],
      [
        "커밋 순서 무작위 변경",
        "Commit order changes randomly"
      ],
      [
        "항상 정확한 원인 보장",
        "Exact cause is guaranteed"
      ]
    ],
    0,
    [
      "이분 탐색에는 안정적인 good/bad 판정이 필요합니다.",
      "Bisection requires reliable good/bad classification."
    ]
  ),
  question(
    [
      "신규 기능과 데이터 삭제를 분리하려 한다. 기존 클라이언트 14일 지원 조건을 지킬 순서는?\n\nOld clients require the existing data.",
      "How should new behavior and data deletion be sequenced with 14-day old-client support?\n\nOld clients require the existing data."
    ],
    [
      [
        "호환 배포·전환 관측·지원 종료 후 삭제",
        "Compatible rollout, observe transition, delete after support ends"
      ],
      [
        "삭제 먼저·클라이언트 나중",
        "Delete first, update clients later"
      ],
      [
        "제목만 두 개로 나눔",
        "Only split the title"
      ],
      [
        "삭제 커밋 squash로 데이터 복구",
        "Squash deletion to recover data"
      ]
    ],
    0,
    [
      "파괴적 단계는 호환 기간과 분리해야 합니다.",
      "Separate destructive changes from the compatibility period."
    ]
  ),
  question(
    [
      "공헌자 fork CI에 비밀이 없다. 보안 경계와 검증을 지킬 방법은?\n\nPR code can execute arbitrary commands.",
      "Fork CI has no secrets. Which design preserves validation and trust boundaries?\n\nPR code can execute arbitrary commands."
    ],
    [
      [
        "비밀 없는 PR 검사와 신뢰된 통합 검사 분리",
        "Separate secret-free PR checks and trusted integration checks"
      ],
      [
        "fork 코드에 토큰 공개",
        "Expose tokens to fork code"
      ],
      [
        "권한 검사 제거",
        "Remove permission checks"
      ],
      [
        "운영 키 커밋 요청",
        "Request committed production keys"
      ]
    ],
    0,
    [
      "검토 전 코드를 실행하는 환경에 민감 자격을 노출하지 않습니다.",
      "Do not expose credentials to an environment running untrusted code."
    ]
  ),
  question(
    [
      "비호환 DB 변경 뒤 오류다. Git revert만으로 충분한가?\n\nOld app cannot read the new schema.",
      "An incompatible database change causes an incident. Is Git revert sufficient?\n\nOld app cannot read the new schema."
    ],
    [
      [
        "스키마·데이터 복구 또는 호환 수정도 필요",
        "Schema/data recovery or a compatible fix is also needed"
      ],
      [
        "DB도 자동 복구",
        "DB automatically rolls back"
      ],
      [
        "모든 외부 작업 취소",
        "All external effects are cancelled"
      ],
      [
        "태그 이동이 스키마 복원",
        "Moving a tag restores schema"
      ]
    ],
    0,
    [
      "소스 역변경은 외부 상태 복구가 아닙니다.",
      "Reversing source changes does not restore external state."
    ]
  ),
  question(
    [
      "CI 6분·리뷰 3분·병합 1분, 상한 10분이다. 둘을 같은 후보에서 병렬 실행할 수 있다. 계획은?\n\nBoth CI and review are mandatory.",
      "CI takes six minutes, review three, merge one; limit ten. Checks can run concurrently on one candidate. Which plan meets all gates?\n\nBoth CI and review are mandatory."
    ],
    [
      [
        "후보 고정·병렬 검증·통과 후 병합: 7분",
        "Freeze, check in parallel, merge after both: 7 min"
      ],
      [
        "이전 CI만 재사용: 1분",
        "Reuse old CI only: 1 min"
      ],
      [
        "순차 검증 후 병합: 11분",
        "Sequential checks then merge: 11 min"
      ],
      [
        "리뷰 생략: 7분",
        "Skip review: 7 min"
      ]
    ],
    0,
    [
      "max(6,3)+1=7분으로 두 필수 검사를 만족합니다.",
      "max(6,3)+1=7 minutes meets both mandatory checks."
    ]
  ),
  question(
    [
      "공유 main의 일반 커밋 C 효과만 취소하고 이력은 보존하려면?\n\nLater commits and teammates depend on published history.",
      "How can normal commit C be undone on shared main while preserving history?\n\nLater commits and teammates depend on published history."
    ],
    [
      [
        "revert C 후 결과 검증",
        "Revert C and validate"
      ],
      [
        "C 이전으로 force reset/push",
        "Force-reset and push before C"
      ],
      [
        "main 삭제",
        "Delete main"
      ],
      [
        "메시지만 수정",
        "Only edit message"
      ]
    ],
    0,
    [
      "revert는 역변경 커밋을 추가하며 기존 이력을 유지합니다.",
      "Revert adds an inverse-change commit while preserving history."
    ]
  ),
  question(
    [
      "테스트는 순차 실행뿐인데 리뷰에서 결제 경합이 발견됐다. 대응은?\n\nAll existing tests pass.",
      "Tests are sequential only; review identifies a payment race. What next?\n\nAll existing tests pass."
    ],
    [
      [
        "동시 재현·수정·회귀 검사 후 재검토",
        "Reproduce concurrency, fix, test, review again"
      ],
      [
        "통과했으니 의견 무시",
        "Ignore because tests pass"
      ],
      [
        "동시 검사 불필요",
        "Concurrency checks unnecessary"
      ],
      [
        "리뷰 닫고 배포",
        "Close review and deploy"
      ]
    ],
    0,
    [
      "기존 검증 범위 밖의 위험은 별도 증거가 필요합니다.",
      "Risks outside existing coverage need additional evidence."
    ]
  ),
  question(
    [
      "신뢰한 작성자의 서명 커밋만으로 안전한 릴리스를 보장하지 못하는 이유는?\n\nBehavior and dependencies have not been checked.",
      "Why does a trusted author's signed commit not establish a safe release?\n\nBehavior and dependencies have not been checked."
    ],
    [
      [
        "출처와 동작·취약성 검증은 다름",
        "Provenance differs from behavior/security validation"
      ],
      [
        "서명이 테스트 자동 실행",
        "Signing runs tests automatically"
      ],
      [
        "서명이 의존성 고정",
        "Signing pins dependencies"
      ],
      [
        "서명 코드는 수정 불가",
        "Signed code cannot change"
      ]
    ],
    0,
    [
      "서명은 출처 근거이며 정확성 보장이 아닙니다.",
      "A signature supports provenance, not correctness."
    ]
  ),
  question(
    [
      "리뷰어는 T, PR head는 P를 테스트했다. 근거로 쓰려면?\n\nP and T may be different commits.",
      "The reviewer tested T but PR head is P. What evidence is needed?\n\nP and T may be different commits."
    ],
    [
      [
        "동일성 또는 차이에 대한 검증",
        "Identity or validation of the differences"
      ],
      [
        "브랜치 이름 길이 같음",
        "Equal branch-name length"
      ],
      [
        "실행 날짜 같음",
        "Same execution date"
      ],
      [
        "작성자 이메일 같음",
        "Same author email"
      ]
    ],
    0,
    [
      "검증 결과를 실제 후보 코드에 연결해야 합니다.",
      "Connect test evidence to the actual candidate code."
    ]
  ),
  question(
    [
      "blame은 최근 포맷 변경자를 가리킨다. 성능 회귀 원인이라고 단정 못 하는 이유는?\n\nOlder logic introduced the regression.",
      "Blame identifies a recent formatter. Why does that not establish a performance cause?\n\nOlder logic introduced the regression."
    ],
    [
      [
        "마지막 줄 수정 기록은 인과 분석이 아님",
        "Last line edits are not causal analysis"
      ],
      [
        "blame은 서버 로그만 읽음",
        "Blame reads server logs only"
      ],
      [
        "포맷은 항상 성능 변경",
        "Formatting always changes performance"
      ],
      [
        "작성자가 커밋과 무관",
        "Authorship is unrelated to commits"
      ]
    ],
    0,
    [
      "과거 diff와 재현 실험으로 원인을 확인합니다.",
      "Use historical diffs and reproduction experiments."
    ]
  ),
  question(
    [
      "PR을 줄이면서 미완성 기능이 기존 사용자에게 노출됐다. 올바른 분리는?\n\nCurrent behavior must remain until verification completes.",
      "A smaller PR exposes unfinished behavior to existing users. What decomposition fits?\n\nCurrent behavior must remain until verification completes."
    ],
    [
      [
        "기존 동작 유지·비활성 플래그 아래 배포·활성화 검증",
        "Preserve behavior, ship disabled, validate activation"
      ],
      [
        "줄 수만 작으면 바로 노출",
        "Expose it if the diff is small"
      ],
      [
        "테스트 제거로 줄 수 감소",
        "Reduce lines by removing tests"
      ],
      [
        "기존 경로 먼저 삭제",
        "Delete current path first"
      ]
    ],
    0,
    [
      "작은 변경도 검토 가능하고 동작이 완결돼야 합니다.",
      "Small changes must remain reviewable and behaviorally complete."
    ]
  ),
  question(
    [
      "이전 PR 병합 후 feature에 F가 추가됐다. 삭제 전 필요한 것은?\n\nF exists only on this local branch.",
      "F was added to feature after its earlier PR merged. What is needed before deleting it?\n\nF exists only on this local branch."
    ],
    [
      [
        "F 보존 위치와 처리 의도 확인",
        "Preserve or deliberately handle F"
      ],
      [
        "이전 PR 병합이니 강제 삭제",
        "Force-delete because old PR merged"
      ],
      [
        "main을 F로 덮기",
        "Overwrite main with F"
      ],
      [
        "이름을 main으로 변경",
        "Rename it main"
      ]
    ],
    0,
    [
      "이전 PR 병합이 후속 커밋까지 포함하지 않습니다.",
      "An earlier merge does not include later commits."
    ]
  ),
  question(
    [
      "lockfile만 변경됐다. 실제 릴리스 후보 검증은?\n\nResolution and production packaging may change without source edits.",
      "Only the lockfile changed. What validates the actual release candidate?\n\nResolution and production packaging may change without source edits."
    ],
    [
      [
        "고정 설치·실제 빌드·핵심 흐름 실행",
        "Locked clean install, actual build, core flows"
      ],
      [
        "소스 diff 없으니 종료",
        "Stop because source did not change"
      ],
      [
        "오래된 node_modules만 사용",
        "Use only old node_modules"
      ],
      [
        "버전 문자열만 비교",
        "Only compare version strings"
      ]
    ],
    0,
    [
      "해결된 의존성과 산출물도 동작의 일부입니다.",
      "Resolved dependencies and artifacts are part of behavior."
    ]
  ),
  question(
    [
      "긴급 수정 정상 검증 경로는 8분, 복구 목표는 10분이다. 근거 없이 보호 우회를 요청받으면?\n\nThe normal path includes candidate testing and approval.",
      "Normal emergency validation takes eight minutes; recovery target is ten. What fits without evidence that bypass is necessary?\n\nThe normal path includes candidate testing and approval."
    ],
    [
      [
        "정상 검증·승인 후 실제 복구 관측",
        "Use normal validation/approval and observe recovery"
      ],
      [
        "보호를 영구 해제",
        "Permanently disable protections"
      ],
      [
        "하루 대기",
        "Wait a day"
      ],
      [
        "미검증 다른 후보 배포",
        "Deploy another untested candidate"
      ]
    ],
    0,
    [
      "목표 내 검증 가능한 경로를 사용하고 복구를 확인합니다.",
      "Use a verifiable path within the target and confirm recovery."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
