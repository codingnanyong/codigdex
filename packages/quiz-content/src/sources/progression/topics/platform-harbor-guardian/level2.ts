import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "복구 검증과 예방: 구체적인 입력으로 결과를 예측한다.",
    "Recovery verification and prevention: Predict results from concrete inputs."
  ],
  "example": "restore → user journeys + error/latency window\nfollow-up: owner + due date + reproducible verification",
  "questions": [
    {
      "prompt": [
        "프로세스는 정상이나 결제 시험은 실패한다. 복구 판단은?",
        "Processes are healthy but checkout tests fail. What is the recovery judgement?"
      ],
      "choices": [
        [
          "핵심 사용자 경로가 아직 회복되지 않았다",
          "The critical user journey has not recovered"
        ],
        [
          "프로세스가 살아 있으니 종료한다",
          "Close because processes are alive"
        ],
        [
          "배포 표시가 초록이니 종료한다",
          "Close because deployment is green"
        ],
        [
          "HTTP 포트가 열렸으니 종료한다",
          "Close because the HTTP port is open"
        ]
      ],
      "explanation": [
        "핵심 사용자 경로가 아직 회복되지 않았다. 인프라 상태와 사용자 결과는 별도로 확인해야 한다",
        "The critical user journey has not recovered. Infrastructure health and user outcomes require separate verification"
      ],
      "concept": "platform-harbor-guardian/recovery-criteria",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "오류가 매 10분마다 재발했다. 롤백 뒤 30초 정상만으로 종료할 수 있는가?",
        "Errors recurred every ten minutes. Is 30 seconds of health after rollback enough to close?"
      ],
      "choices": [
        [
          "아니다. 재발 주기를 포함하는 관측이 필요하다",
          "No; observation must cover the recurrence cycle"
        ],
        [
          "30초면 모든 주기를 대표한다",
          "Thirty seconds represents every cycle"
        ],
        [
          "오류 0건이면 표본과 무관하다",
          "Zero errors suffice regardless of sample"
        ],
        [
          "다음 실패 가능성은 완전히 배제됐다",
          "Future recurrence is fully ruled out"
        ]
      ],
      "explanation": [
        "아니다. 재발 주기를 포함하는 관측이 필요하다. 관측 길이는 실패 특성과 트래픽을 반영해야 한다",
        "No; observation must cover the recurrence cycle. Observation duration should reflect failure behavior and traffic conditions"
      ],
      "concept": "platform-harbor-guardian/recovery-observation-window",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "결제 100건과 주문 98건이 같은 범위에서 집계됐다. 무엇을 조사할까?",
        "The same scope contains 100 payments and 98 orders. What should be investigated?"
      ],
      "choices": [
        [
          "누락 또는 중복된 거래를 식별자로 대조한다",
          "Reconcile transaction identifiers for missing or duplicated outcomes"
        ],
        [
          "HTTP 성공 코드만 다시 센다",
          "Recount only successful HTTP codes"
        ],
        [
          "합계를 맞추려고 두 주문을 삭제한다",
          "Delete two orders to align totals"
        ],
        [
          "식별자 대조 없이 차이를 무시한다",
          "Ignore differences without ID reconciliation"
        ]
      ],
      "explanation": [
        "누락 또는 중복된 거래를 식별자로 대조한다. 합계가 같아도 개별 누락과 중복이 서로 상쇄될 수 있다",
        "Reconcile transaction identifiers for missing or duplicated outcomes. Equal totals can conceal offsetting missing and duplicate transactions"
      ],
      "concept": "platform-harbor-guardian/data-reconciliation",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "의존 서비스 용량은 아직 절반이다. 트래픽 재개 방법은?",
        "The dependency has only half its capacity restored. How should traffic resume?"
      ],
      "choices": [
        [
          "제한된 트래픽부터 늘리며 포화 지표를 관측한다",
          "Start with limited traffic and increase while observing saturation"
        ],
        [
          "즉시 100% 트래픽을 재개한다",
          "Restore 100% traffic immediately"
        ],
        [
          "큐 크기와 무관하게 재개한다",
          "Restore regardless of queue size"
        ],
        [
          "한 인스턴스 정상만으로 확대한다",
          "Expand based on one healthy instance"
        ]
      ],
      "explanation": [
        "제한된 트래픽부터 늘리며 포화 지표를 관측한다. 대기열 소진 자체가 새 요청을 굶기지 않도록 해야 한다",
        "Start with limited traffic and increase while observing saturation. Draining a backlog must not starve new requests"
      ],
      "concept": "platform-harbor-guardian/gradual-traffic-restoration",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "새 필수 열이 생겼고 구 버전이 이를 모른다. 단순 이미지 롤백 전 확인은?",
        "A new required column exists and old code does not know it. What must precede an image rollback?"
      ],
      "choices": [
        [
          "구 코드와 현재 스키마의 호환성을 확인한다",
          "Check compatibility of old code with the current schema"
        ],
        [
          "구 이미지 다운로드만 확인한다",
          "Check only old-image download"
        ],
        [
          "새 열을 검증 없이 삭제한다",
          "Delete the new column without verification"
        ],
        [
          "읽기 성공만으로 쓰기 호환을 간주한다",
          "Infer write compatibility from successful reads"
        ]
      ],
      "explanation": [
        "구 코드와 현재 스키마의 호환성을 확인한다. 배포 이력의 이전 항목이 현재 데이터와 호환된다는 보장은 없다",
        "Check compatibility of old code with the current schema. An earlier deployment entry is not guaranteed to be compatible with current data"
      ],
      "concept": "platform-harbor-guardian/version-compatibility-during-recovery",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "잘못된 버튼을 누른 운영자가 있다. 재발 방지에 유용한 질문은?",
        "An operator pressed the wrong button. Which question helps prevent recurrence?"
      ],
      "choices": [
        [
          "왜 그 선택이 가능했고 보호 장치가 막지 못했는지 묻는다",
          "Ask why that choice was possible and why safeguards did not prevent it"
        ],
        [
          "실수한 사람 이름만 찾는다",
          "Identify only the person who erred"
        ],
        [
          "당시 정보를 보지 않고 결과만 비난한다",
          "Blame the outcome without examining available information"
        ],
        [
          "보호 장치 대신 기억력만 요구한다",
          "Require better memory instead of safeguards"
        ]
      ],
      "explanation": [
        "왜 그 선택이 가능했고 보호 장치가 막지 못했는지 묻는다. 책임 있는 개선은 개인 비난 대신 실패를 허용한 조건을 다룬다",
        "Ask why that choice was possible and why safeguards did not prevent it. Accountable improvement addresses conditions permitting failure rather than personal blame"
      ],
      "concept": "platform-harbor-guardian/blameless-review",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "보고서에 모니터링 개선만 적혀 있다. 실행 가능하게 만들려면?",
        "A report only says improve monitoring. What makes it actionable?"
      ],
      "choices": [
        [
          "담당자·기한·탐지 시험을 명시한다",
          "Specify an owner, deadline and detection test"
        ],
        [
          "담당자 없이 문구만 자세히 쓴다",
          "Add detail without an owner"
        ],
        [
          "설정 저장을 탐지 효과로 간주한다",
          "Treat saved configuration as proof of detection"
        ],
        [
          "기한만 정하고 합격 기준은 뺀다",
          "Set only a deadline without acceptance criteria"
        ]
      ],
      "explanation": [
        "담당자·기한·탐지 시험을 명시한다. 완료 표시는 예방 효과의 증거와 연결돼야 한다",
        "Specify an owner, deadline and detection test. Completion status should be linked to evidence of preventive effect"
      ],
      "concept": "platform-harbor-guardian/follow-up-ownership",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "빈 설정에서만 장애가 났다. 어떤 회귀 사례를 추가할까?",
        "The incident occurred only with empty configuration. Which regression case should be added?"
      ],
      "choices": [
        [
          "빈 설정의 명시적 기본 동작 또는 거부를 검증한다",
          "Verify the explicit default behavior or rejection for empty configuration"
        ],
        [
          "기존 정상 입력만 반복한다",
          "Repeat only already-valid inputs"
        ],
        [
          "빈 설정 사례를 시험에서 뺀다",
          "Exclude empty configuration from tests"
        ],
        [
          "실행 여부 없이 시험 이름만 추가한다",
          "Add a test name without executing it"
        ]
      ],
      "explanation": [
        "빈 설정의 명시적 기본 동작 또는 거부를 검증한다. 결함을 잡지 못하는 통과 시험은 해당 재발 방지의 증거가 아니다",
        "Verify the explicit default behavior or rejection for empty configuration. A passing test that cannot expose the defect does not demonstrate prevention"
      ],
      "concept": "platform-harbor-guardian/regression-test",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "복구 문서는 있으나 아무도 실행한 적이 없다. 무엇을 할까?",
        "Recovery instructions exist but nobody has executed them. What should happen?"
      ],
      "choices": [
        [
          "격리 환경에서 절차를 실행하고 누락과 시간을 기록한다",
          "Execute them in an isolated environment and record gaps and duration"
        ],
        [
          "문서가 있으니 추가 검증은 생략한다",
          "Skip checks because documentation exists"
        ],
        [
          "파일 크기만 보고 복원 가능으로 본다",
          "Infer recoverability only from file size"
        ],
        [
          "실제 복구 때 처음 실행한다",
          "Execute it first during a real recovery"
        ]
      ],
      "explanation": [
        "격리 환경에서 절차를 실행하고 누락과 시간을 기록한다. 문서와 백업은 실제 복구 실행의 검증을 대신하지 못한다",
        "Execute them in an isolated environment and record gaps and duration. Instructions and backups do not replace verification through an actual recovery exercise"
      ],
      "concept": "platform-harbor-guardian/recovery-drill",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "주요 기능은 회복됐지만 지연된 알림이 남았다. 종료 공지에 무엇을 담을까?",
        "Core functions recovered but delayed notifications remain. What belongs in closure communication?"
      ],
      "choices": [
        [
          "남은 영향과 처리 계획을 구체적으로 알린다",
          "State the remaining impact and processing plan explicitly"
        ],
        [
          "남은 영향 없이 완전 정상이라고 쓴다",
          "Claim complete normality with no remaining impact"
        ],
        [
          "알림 문제는 공지에서 제외한다",
          "Exclude the notification issue from the notice"
        ],
        [
          "남은 작업의 담당자를 정하지 않는다",
          "Leave remaining work unowned"
        ]
      ],
      "explanation": [
        "남은 영향과 처리 계획을 구체적으로 알린다. 회복 선언의 범위가 실제 남은 작업을 숨기지 않아야 한다",
        "State the remaining impact and processing plan explicitly. The scope of a recovery declaration must not hide remaining work"
      ],
      "concept": "platform-harbor-guardian/communicating-residual-risk",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    }
  ]
} satisfies AuthoredLesson;
