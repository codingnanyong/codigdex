import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "회귀 위험·실행 시간·재현성을 함께 고려해 검사 전략을 설계합니다.",
    "Combine regression risk, runtime and reproducibility in a test strategy."
  ],
  "example": "reproduce bug -> prove old version fails -> patch -> run related suite",
  "questions": [
    {
      "prompt": [
        "윤년 버그를 고쳤다. 재발 방지 증거를 가장 강하게 만드는 조합은?",
        "A leap-year bug is fixed. Which combination best demonstrates protection against recurrence?"
      ],
      "choices": [
        [
          "구버전 실패·수정본 통과와 인접 날짜 검사",
          "Old version fails, fix passes, neighboring dates checked"
        ],
        [
          "수정본 한 날짜만 성공",
          "One date passes only on the fix"
        ],
        [
          "스냅샷을 모두 새로 승인",
          "Approve all snapshots again"
        ],
        [
          "줄 커버리지 수치만 저장",
          "Store only line-coverage numbers"
        ]
      ],
      "explanation": [
        "재현력과 경계 주변 동작을 함께 검증합니다.",
        "Verify reproduction and behavior around the boundary."
      ],
      "concept": "regression-old-new",
      "reference": "https://jestjs.io/docs/cli"
    },
    {
      "prompt": [
        "결제 회귀 검사 40분, PR 예산 5분이다. 실행 전략은?",
        "Payment regression tests take 40 minutes; PR feedback must fit 5 minutes. Which strategy fits?"
      ],
      "choices": [
        [
          "PR 핵심 검사와 별도 전체 실행, 배포 전 전체 통과",
          "Critical PR checks plus separate full runs, requiring full pass before release"
        ],
        [
          "전체 검사를 영구 삭제",
          "Delete the full suite permanently"
        ],
        [
          "PR을 시간만으로 승인",
          "Approve PRs based only on elapsed time"
        ],
        [
          "배포 후에만 실패 조사",
          "Investigate failures only after release"
        ]
      ],
      "explanation": [
        "빠른 피드백과 릴리스의 넓은 검증을 모두 유지합니다.",
        "Preserve fast feedback and broad release verification."
      ],
      "concept": "regression-budget",
      "reference": "https://jestjs.io/docs/cli"
    },
    {
      "prompt": [
        "버그가 특정 언어·시간대 조합에서만 재현된다. 회귀 테스트 설계는?",
        "A bug occurs only with one locale/time-zone combination. How should regression checks be designed?"
      ],
      "choices": [
        [
          "해당 조합 고정과 기본 조합 대조 검사",
          "Pin that combination and include a default-combination control"
        ],
        [
          "현재 개발자 설정에 의존",
          "Depend on the developer's current settings"
        ],
        [
          "모든 날짜를 문자열로 대체",
          "Replace all dates with strings"
        ],
        [
          "다국어 검사를 제외",
          "Exclude locale tests"
        ]
      ],
      "explanation": [
        "실패 조건을 명시하고 다른 환경의 정상 동작도 확인합니다.",
        "Make failure conditions explicit and check normal behavior elsewhere."
      ],
      "concept": "regression-environment",
      "reference": "https://jestjs.io/docs/cli"
    },
    {
      "prompt": [
        "불안정한 E2E가 배포를 막는다. 신뢰도와 추적성을 지키는 대응은?",
        "A flaky E2E test blocks releases. Which response preserves confidence and accountability?"
      ],
      "choices": [
        [
          "담당·기한을 정해 격리하고 안정적 핵심 검사 유지",
          "Quarantine with an owner and deadline; retain stable critical checks"
        ],
        [
          "무제한 재시도로 초록색 만들기",
          "Retry without limit until green"
        ],
        [
          "실패 결과를 기록하지 않기",
          "Stop recording failures"
        ],
        [
          "해당 사용자 흐름 전체 삭제",
          "Delete all checks for that user flow"
        ]
      ],
      "explanation": [
        "일시 격리에는 복구 책임과 대체 검증이 필요합니다.",
        "Temporary quarantine needs repair ownership and replacement coverage."
      ],
      "concept": "regression-quarantine",
      "reference": "https://jestjs.io/docs/cli"
    },
    {
      "prompt": [
        "업데이트 후 스냅샷 300개가 바뀌었다. 안전한 승인 방식은?",
        "An update changes 300 snapshots. What is a sound approval process?"
      ],
      "choices": [
        [
          "의도한 변화와 결함을 분류하고 의미 있는 동작 단언 실행",
          "Classify intended changes versus defects and run behavioral assertions"
        ],
        [
          "전체 자동 갱신 후 바로 배포",
          "Refresh all and immediately release"
        ],
        [
          "스냅샷 개수만 비교",
          "Compare only snapshot count"
        ],
        [
          "기대값을 구현 출력으로 매번 생성",
          "Generate expectations from implementation on every run"
        ]
      ],
      "explanation": [
        "큰 차이는 검토가 필요하며 스냅샷만으로 의미를 판단할 수 없습니다.",
        "Large diffs need review; snapshots alone do not establish correctness."
      ],
      "concept": "regression-snapshot-review",
      "reference": "https://jestjs.io/docs/cli"
    },
    {
      "prompt": [
        "결함 수정이 가격 계산에만 영향을 준다. 선택 실행과 전체 회귀의 조합은?",
        "A fix affects price calculations. How should selected and full regression runs be combined?"
      ],
      "choices": [
        [
          "관련 검사를 즉시 실행하고 릴리스 전 전체 검사",
          "Run related checks immediately and the full suite before release"
        ],
        [
          "수정 파일 테스트만 영구 실행",
          "Forever run only tests of edited files"
        ],
        [
          "전체 검사를 건너뛰고 컴파일만 확인",
          "Skip the suite and check compilation only"
        ],
        [
          "실패한 테스트만 삭제",
          "Delete only failing tests"
        ]
      ],
      "explanation": [
        "선택 실행은 빠른 진단에 좋지만 영향 분석 누락은 전체 검사가 보완합니다.",
        "Selection accelerates diagnosis; full runs cover missed dependencies."
      ],
      "concept": "regression-selection",
      "reference": "https://jestjs.io/docs/cli"
    },
    {
      "prompt": [
        "할인 버그 수정 후 테스트가 바뀐 연산자를 놓친다. 검증 강도를 확인할 방법은?",
        "After a discount fix, tests miss an intentionally altered operator. How should their strength be assessed?"
      ],
      "choices": [
        [
          "관련 변이를 실패시키는 경계 단언을 추가",
          "Add boundary assertions that kill the relevant mutation"
        ],
        [
          "성공 테스트 수만 늘리기",
          "Only increase the count of passing tests"
        ],
        [
          "기대값을 현재 출력으로 바꾸기",
          "Set expectations to current output"
        ],
        [
          "타임아웃을 늘리기",
          "Increase timeouts"
        ]
      ],
      "explanation": [
        "의미 있는 변이를 못 잡는다면 결과 검증이 부족할 수 있습니다.",
        "Missing a meaningful mutation suggests weak outcome checks."
      ],
      "concept": "regression-mutation",
      "reference": "https://jestjs.io/docs/cli"
    },
    {
      "prompt": [
        "새 캐시로 빠르게 됐지만 사용자 간 값이 섞일 위험이 있다. 회귀 검사는?",
        "A new cache is faster but may mix users' values. Which regression check is needed?"
      ],
      "choices": [
        [
          "사용자 교차 요청과 캐시 전후 결과 일관성 검사",
          "Interleave users and compare results with cold and warm caches"
        ],
        [
          "한 사용자 성공 응답만 반복",
          "Repeat only one user's success response"
        ],
        [
          "처리 속도만 측정",
          "Measure only speed"
        ],
        [
          "캐시 적중 수만 단언",
          "Assert only cache-hit counts"
        ]
      ],
      "explanation": [
        "성능 개선이 격리와 정확성을 훼손하지 않는지 확인합니다.",
        "Check that speed improvements preserve isolation and correctness."
      ],
      "concept": "regression-cache-isolation",
      "reference": "https://jestjs.io/docs/cli"
    },
    {
      "prompt": [
        "DB 마이그레이션 후 구버전 앱도 잠시 실행된다. 회귀 전략은?",
        "Old app instances remain briefly after a DB migration. Which regression strategy fits?"
      ],
      "choices": [
        [
          "이전·새 앱의 읽기·쓰기를 전환 스키마에서 검사",
          "Test old and new app reads and writes against the transition schema"
        ],
        [
          "새 앱의 시작 여부만 검사",
          "Check only that the new app starts"
        ],
        [
          "마이그레이션 파일 존재만 확인",
          "Check only that a migration file exists"
        ],
        [
          "구버전 오류는 모두 무시",
          "Ignore all old-version errors"
        ]
      ],
      "explanation": [
        "배포 중 공존하는 계약을 함께 검증해야 합니다.",
        "Verify the contracts that coexist during deployment."
      ],
      "concept": "regression-migration-matrix",
      "reference": "https://jestjs.io/docs/cli"
    },
    {
      "prompt": [
        "운영 장애를 재현하려는데 개인정보가 포함돼 있다. 회귀 사례를 남기는 방법은?",
        "Incident data contains personal information. How should a regression case be preserved?"
      ],
      "choices": [
        [
          "실패 구조를 유지한 합성 입력으로 재현·실패·수정 검증",
          "Use synthetic inputs preserving the failure shape; verify failure and fix"
        ],
        [
          "운영 원본을 저장소에 커밋",
          "Commit raw production records"
        ],
        [
          "입력을 전부 빈 값으로 변경",
          "Replace every input with empty values"
        ],
        [
          "테스트 없이 장애 번호만 기록",
          "Record only the incident number without a test"
        ]
      ],
      "explanation": [
        "최소 합성 사례로 원인을 보존하며 검증을 반복할 수 있습니다.",
        "A minimal synthetic case preserves the cause and enables repeatable checks."
      ],
      "concept": "regression-synthetic-repro",
      "reference": "https://jestjs.io/docs/cli"
    }
  ]
} satisfies AuthoredLesson;
