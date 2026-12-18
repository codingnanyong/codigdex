import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "장애 완화와 협업: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Incident mitigation and coordination: Combine constraints into an action and verification plan."
  ],
  "example": "declare → assign lead → mitigate → verify user impact\ntimeline: UTC timestamps + actions + observations",
  "questions": [
    {
      "prompt": [
        "세 팀이 복구 중이고 지휘자는 곧 퇴근한다. 어떤 계획이 적절한가?",
        "Three teams are restoring service and the commander must leave soon. Which plan fits?"
      ],
      "choices": [
        [
          "후임과 현황·결정을 공유하고 인수 확인 후 역할 목록을 점검한다",
          "Share status and decisions with a successor, confirm acceptance, then check the role list"
        ],
        [
          "영향 기준으로 대응을 시작하고 역할 배정과 호출 수신을 확인한다",
          "Start response using impact criteria, then verify role assignment and page acknowledgement"
        ],
        [
          "전달 담당자를 지정하고 확인된 사실과 갱신 시각을 공동 기록과 대조한다",
          "Assign a communicator and reconcile confirmed facts and update times with the shared log"
        ],
        [
          "필요 범위만 마스킹해 보존하고 접근·삭제 시점과 조사 가능성을 검증한다",
          "Preserve the necessary redacted subset and verify access, deletion timing and investigability"
        ]
      ],
      "explanation": [
        "후임과 현황·결정을 공유하고 인수 확인 후 역할 목록을 점검한다. 단일 조정 창구는 충돌을 줄이지만 모든 작업을 지휘자가 직접 할 필요는 없다",
        "Share status and decisions with a successor, confirm acceptance, then check the role list. One coordination point reduces conflict without requiring the commander to perform every task"
      ],
      "concept": "platform-incident-heron/incident-commander",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "원인은 미상이며 피해가 커진다. 선언을 미루자는 제안에 대한 실행 계획은?",
        "The cause is unknown and impact is growing. How should a proposal to delay declaration be handled?"
      ],
      "choices": [
        [
          "영향 기준으로 대응을 시작하고 역할 배정과 호출 수신을 확인한다",
          "Start response using impact criteria, then verify role assignment and page acknowledgement"
        ],
        [
          "문제 기능을 끄고 주요 경로와 데이터 무결성으로 효과를 확인한다",
          "Disable the affected feature and verify key journeys and data integrity"
        ],
        [
          "확인된 순서와 불확실한 구간을 나눠 기록하고 원본 출처와 대조한다",
          "Mark confirmed ordering and uncertain intervals separately, then reconcile source records"
        ],
        [
          "피해 완화에 우선 담당자를 두고 나머지 작업의 책임과 진척을 주기적으로 확인한다",
          "Prioritize a mitigation owner and periodically check ownership and progress of remaining work"
        ]
      ],
      "explanation": [
        "영향 기준으로 대응을 시작하고 역할 배정과 호출 수신을 확인한다. 선언은 근본 원인 확정이 아니라 대응 규모를 맞추는 결정이다",
        "Start response using impact criteria, then verify role assignment and page acknowledgement. Declaration scales the response; it does not establish the root cause"
      ],
      "concept": "platform-incident-heron/incident-declaration",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "데이터 마이그레이션 때문에 즉시 롤백은 위험하고 기능 플래그는 가역적이다. 계획은?",
        "A migration makes immediate rollback risky; the feature flag is reversible. Which plan fits?"
      ],
      "choices": [
        [
          "문제 기능을 끄고 주요 경로와 데이터 무결성으로 효과를 확인한다",
          "Disable the affected feature and verify key journeys and data integrity"
        ],
        [
          "전달 담당자를 지정하고 확인된 사실과 갱신 시각을 공동 기록과 대조한다",
          "Assign a communicator and reconcile confirmed facts and update times with the shared log"
        ],
        [
          "대체 경로로 권한 있는 담당자를 호출하고 책임 인수와 접근 가능 여부를 확인한다",
          "Use the backup route to engage an authorized owner and verify acceptance and access"
        ],
        [
          "우선순위 제한과 제한된 백오프를 적용하고 과부하 시험으로 회복을 확인한다",
          "Apply priority limits and bounded backoff, then verify recovery with an overload test"
        ]
      ],
      "explanation": [
        "문제 기능을 끄고 주요 경로와 데이터 무결성으로 효과를 확인한다. 가역적 조치도 관측으로 효과와 부작용을 확인해야 한다",
        "Disable the affected feature and verify key journeys and data integrity. Even reversible actions need observation of benefits and side effects"
      ],
      "concept": "platform-incident-heron/mitigation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "조사자는 바쁘고 고객 문의가 늘어난다. 어떻게 분담하고 검증할까?",
        "Investigators are busy and customer questions are rising. How should work be divided and checked?"
      ],
      "choices": [
        [
          "전달 담당자를 지정하고 확인된 사실과 갱신 시각을 공동 기록과 대조한다",
          "Assign a communicator and reconcile confirmed facts and update times with the shared log"
        ],
        [
          "확인된 순서와 불확실한 구간을 나눠 기록하고 원본 출처와 대조한다",
          "Mark confirmed ordering and uncertain intervals separately, then reconcile source records"
        ],
        [
          "필요 범위만 마스킹해 보존하고 접근·삭제 시점과 조사 가능성을 검증한다",
          "Preserve the necessary redacted subset and verify access, deletion timing and investigability"
        ],
        [
          "가설별 예상 신호를 기록하고 조건이 맞는 대조 표본으로 검증한다",
          "Record predicted signals for each hypothesis and test against comparable controls"
        ]
      ],
      "explanation": [
        "전달 담당자를 지정하고 확인된 사실과 갱신 시각을 공동 기록과 대조한다. 추측과 사실을 구분하면 잘못된 복구 약속을 줄일 수 있다",
        "Assign a communicator and reconcile confirmed facts and update times with the shared log. Separating guesses from facts reduces misleading recovery promises"
      ],
      "concept": "platform-incident-heron/incident-communication",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "분산 시스템 시계가 어긋나고 로그 일부가 없다. 어떤 기록 계획이 적절한가?",
        "Distributed clocks differ and some logs are missing. Which recording plan is appropriate?"
      ],
      "choices": [
        [
          "확인된 순서와 불확실한 구간을 나눠 기록하고 원본 출처와 대조한다",
          "Mark confirmed ordering and uncertain intervals separately, then reconcile source records"
        ],
        [
          "대체 경로로 권한 있는 담당자를 호출하고 책임 인수와 접근 가능 여부를 확인한다",
          "Use the backup route to engage an authorized owner and verify acceptance and access"
        ],
        [
          "피해 완화에 우선 담당자를 두고 나머지 작업의 책임과 진척을 주기적으로 확인한다",
          "Prioritize a mitigation owner and periodically check ownership and progress of remaining work"
        ],
        [
          "후임과 현황·결정을 공유하고 인수 확인 후 역할 목록을 점검한다",
          "Share status and decisions with a successor, confirm acceptance, then check the role list"
        ]
      ],
      "explanation": [
        "확인된 순서와 불확실한 구간을 나눠 기록하고 원본 출처와 대조한다. 시간상 선후만으로 인과관계가 증명되지는 않는다",
        "Mark confirmed ordering and uncertain intervals separately, then reconcile source records. Temporal order alone does not prove causation"
      ],
      "concept": "platform-incident-heron/incident-timeline",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "장애가 다른 팀 경계를 넘고 기본 담당자가 응답하지 않는다. 계획은?",
        "The incident crosses team boundaries and the primary owner is not responding. Which plan fits?"
      ],
      "choices": [
        [
          "대체 경로로 권한 있는 담당자를 호출하고 책임 인수와 접근 가능 여부를 확인한다",
          "Use the backup route to engage an authorized owner and verify acceptance and access"
        ],
        [
          "필요 범위만 마스킹해 보존하고 접근·삭제 시점과 조사 가능성을 검증한다",
          "Preserve the necessary redacted subset and verify access, deletion timing and investigability"
        ],
        [
          "우선순위 제한과 제한된 백오프를 적용하고 과부하 시험으로 회복을 확인한다",
          "Apply priority limits and bounded backoff, then verify recovery with an overload test"
        ],
        [
          "영향 기준으로 대응을 시작하고 역할 배정과 호출 수신을 확인한다",
          "Start response using impact criteria, then verify role assignment and page acknowledgement"
        ]
      ],
      "explanation": [
        "대체 경로로 권한 있는 담당자를 호출하고 책임 인수와 접근 가능 여부를 확인한다. 보낸 호출과 실제 인수는 서로 다른 상태다",
        "Use the backup route to engage an authorized owner and verify acceptance and access. Sending a page and obtaining ownership acknowledgement are different states"
      ],
      "concept": "platform-incident-heron/escalation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "개인정보가 포함된 로그가 필요하고 보존 기간은 제한적이다. 계획은?",
        "Useful logs contain personal data and retention is limited. Which plan fits?"
      ],
      "choices": [
        [
          "필요 범위만 마스킹해 보존하고 접근·삭제 시점과 조사 가능성을 검증한다",
          "Preserve the necessary redacted subset and verify access, deletion timing and investigability"
        ],
        [
          "피해 완화에 우선 담당자를 두고 나머지 작업의 책임과 진척을 주기적으로 확인한다",
          "Prioritize a mitigation owner and periodically check ownership and progress of remaining work"
        ],
        [
          "가설별 예상 신호를 기록하고 조건이 맞는 대조 표본으로 검증한다",
          "Record predicted signals for each hypothesis and test against comparable controls"
        ],
        [
          "문제 기능을 끄고 주요 경로와 데이터 무결성으로 효과를 확인한다",
          "Disable the affected feature and verify key journeys and data integrity"
        ]
      ],
      "explanation": [
        "필요 범위만 마스킹해 보존하고 접근·삭제 시점과 조사 가능성을 검증한다. 증거 보존은 비밀과 개인정보의 무제한 수집을 뜻하지 않는다",
        "Preserve the necessary redacted subset and verify access, deletion timing and investigability. Evidence preservation does not justify unlimited secret or personal-data collection"
      ],
      "concept": "platform-incident-heron/evidence-preservation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "대응 인력이 적고 조사도 필요하다. 어떤 배분·검증 계획이 적절한가?",
        "Staff are limited and investigation is also necessary. Which allocation and check plan fits?"
      ],
      "choices": [
        [
          "피해 완화에 우선 담당자를 두고 나머지 작업의 책임과 진척을 주기적으로 확인한다",
          "Prioritize a mitigation owner and periodically check ownership and progress of remaining work"
        ],
        [
          "우선순위 제한과 제한된 백오프를 적용하고 과부하 시험으로 회복을 확인한다",
          "Apply priority limits and bounded backoff, then verify recovery with an overload test"
        ],
        [
          "후임과 현황·결정을 공유하고 인수 확인 후 역할 목록을 점검한다",
          "Share status and decisions with a successor, confirm acceptance, then check the role list"
        ],
        [
          "전달 담당자를 지정하고 확인된 사실과 갱신 시각을 공동 기록과 대조한다",
          "Assign a communicator and reconcile confirmed facts and update times with the shared log"
        ]
      ],
      "explanation": [
        "피해 완화에 우선 담당자를 두고 나머지 작업의 책임과 진척을 주기적으로 확인한다. 역할은 사람이 아니라 필요한 작업의 책임을 분명히 하는 수단이다",
        "Prioritize a mitigation owner and periodically check ownership and progress of remaining work. Roles clarify responsibility for necessary work rather than defining personal status"
      ],
      "concept": "platform-incident-heron/delegating-incident-work",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "포화 상태에서 재시도가 부하를 더한다. 핵심 요청을 보호할 계획은?",
        "Retries amplify saturation. Which plan protects critical requests?"
      ],
      "choices": [
        [
          "우선순위 제한과 제한된 백오프를 적용하고 과부하 시험으로 회복을 확인한다",
          "Apply priority limits and bounded backoff, then verify recovery with an overload test"
        ],
        [
          "가설별 예상 신호를 기록하고 조건이 맞는 대조 표본으로 검증한다",
          "Record predicted signals for each hypothesis and test against comparable controls"
        ],
        [
          "영향 기준으로 대응을 시작하고 역할 배정과 호출 수신을 확인한다",
          "Start response using impact criteria, then verify role assignment and page acknowledgement"
        ],
        [
          "확인된 순서와 불확실한 구간을 나눠 기록하고 원본 출처와 대조한다",
          "Mark confirmed ordering and uncertain intervals separately, then reconcile source records"
        ]
      ],
      "explanation": [
        "우선순위 제한과 제한된 백오프를 적용하고 과부하 시험으로 회복을 확인한다. 부하 감소는 전체 평균뿐 아니라 보호하려는 경로에서 확인해야 한다",
        "Apply priority limits and bounded backoff, then verify recovery with an overload test. Load reduction must be verified on the protected path as well as in aggregate"
      ],
      "concept": "platform-incident-heron/load-shedding",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "재현이 어렵고 트래픽 조건도 변한다. 어떤 조사 계획이 적절한가?",
        "Reproduction is difficult and traffic conditions change. Which investigation plan fits?"
      ],
      "choices": [
        [
          "가설별 예상 신호를 기록하고 조건이 맞는 대조 표본으로 검증한다",
          "Record predicted signals for each hypothesis and test against comparable controls"
        ],
        [
          "후임과 현황·결정을 공유하고 인수 확인 후 역할 목록을 점검한다",
          "Share status and decisions with a successor, confirm acceptance, then check the role list"
        ],
        [
          "문제 기능을 끄고 주요 경로와 데이터 무결성으로 효과를 확인한다",
          "Disable the affected feature and verify key journeys and data integrity"
        ],
        [
          "대체 경로로 권한 있는 담당자를 호출하고 책임 인수와 접근 가능 여부를 확인한다",
          "Use the backup route to engage an authorized owner and verify acceptance and access"
        ]
      ],
      "explanation": [
        "가설별 예상 신호를 기록하고 조건이 맞는 대조 표본으로 검증한다. 관측과 맞는 가설도 다른 설명을 배제하기 전에는 확정 원인이 아니다",
        "Record predicted signals for each hypothesis and test against comparable controls. A hypothesis matching evidence is not a confirmed cause until alternatives are addressed"
      ],
      "concept": "platform-incident-heron/hypothesis-driven-investigation",
      "reference": "https://sre.google/sre-book/effective-troubleshooting/"
    }
  ]
} satisfies AuthoredLesson;
