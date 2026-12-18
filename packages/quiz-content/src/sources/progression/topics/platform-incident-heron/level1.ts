import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "장애 완화와 협업: 기본 역할을 구분한다.",
    "Incident mitigation and coordination: Distinguish basic roles."
  ],
  "example": "declare → assign lead → mitigate → verify user impact\ntimeline: UTC timestamps + actions + observations",
  "questions": [
    {
      "prompt": [
        "장애 지휘자의 역할은?",
        "What is the role of an incident commander?"
      ],
      "choices": [
        [
          "우선순위와 역할을 조정한다",
          "Coordinate priorities and response roles"
        ],
        [
          "공동 대응 절차를 시작한다",
          "Start a coordinated response procedure"
        ],
        [
          "확인된 영향과 다음 갱신 시점을 공유한다",
          "Share confirmed impact and the next update time"
        ],
        [
          "조사 가능한 원본 맥락을 남긴다",
          "Retain original context for investigation"
        ]
      ],
      "explanation": [
        "우선순위와 역할을 조정한다. 단일 조정 창구는 충돌을 줄이지만 모든 작업을 지휘자가 직접 할 필요는 없다",
        "Coordinate priorities and response roles. One coordination point reduces conflict without requiring the commander to perform every task"
      ],
      "concept": "platform-incident-heron/incident-commander",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "장애 선언의 역할은?",
        "What is the role of incident declaration?"
      ],
      "choices": [
        [
          "공동 대응 절차를 시작한다",
          "Start a coordinated response procedure"
        ],
        [
          "진행 중인 사용자 피해를 줄인다",
          "Reduce ongoing user impact"
        ],
        [
          "관측과 조치를 시간순으로 남긴다",
          "Record observations and actions chronologically"
        ],
        [
          "독립 작업의 책임자를 명확히 한다",
          "Assign explicit owners to independent work"
        ]
      ],
      "explanation": [
        "공동 대응 절차를 시작한다. 선언은 근본 원인 확정이 아니라 대응 규모를 맞추는 결정이다",
        "Start a coordinated response procedure. Declaration scales the response; it does not establish the root cause"
      ],
      "concept": "platform-incident-heron/incident-declaration",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "완화의 역할은?",
        "What is the role of mitigation?"
      ],
      "choices": [
        [
          "진행 중인 사용자 피해를 줄인다",
          "Reduce ongoing user impact"
        ],
        [
          "확인된 영향과 다음 갱신 시점을 공유한다",
          "Share confirmed impact and the next update time"
        ],
        [
          "필요한 권한과 전문성을 가진 지원을 부른다",
          "Engage support with the required authority and expertise"
        ],
        [
          "감당할 수 없는 작업 일부를 제한한다",
          "Limit work that exceeds available capacity"
        ]
      ],
      "explanation": [
        "진행 중인 사용자 피해를 줄인다. 가역적 조치도 관측으로 효과와 부작용을 확인해야 한다",
        "Reduce ongoing user impact. Even reversible actions need observation of benefits and side effects"
      ],
      "concept": "platform-incident-heron/mitigation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "대외 상황 전달의 역할은?",
        "What is the role of incident communication?"
      ],
      "choices": [
        [
          "확인된 영향과 다음 갱신 시점을 공유한다",
          "Share confirmed impact and the next update time"
        ],
        [
          "관측과 조치를 시간순으로 남긴다",
          "Record observations and actions chronologically"
        ],
        [
          "조사 가능한 원본 맥락을 남긴다",
          "Retain original context for investigation"
        ],
        [
          "검증 가능한 예측으로 원인 후보를 좁힌다",
          "Narrow candidate causes through testable predictions"
        ]
      ],
      "explanation": [
        "확인된 영향과 다음 갱신 시점을 공유한다. 추측과 사실을 구분하면 잘못된 복구 약속을 줄일 수 있다",
        "Share confirmed impact and the next update time. Separating guesses from facts reduces misleading recovery promises"
      ],
      "concept": "platform-incident-heron/incident-communication",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "장애 타임라인의 역할은?",
        "What is the role of an incident timeline?"
      ],
      "choices": [
        [
          "관측과 조치를 시간순으로 남긴다",
          "Record observations and actions chronologically"
        ],
        [
          "필요한 권한과 전문성을 가진 지원을 부른다",
          "Engage support with the required authority and expertise"
        ],
        [
          "독립 작업의 책임자를 명확히 한다",
          "Assign explicit owners to independent work"
        ],
        [
          "우선순위와 역할을 조정한다",
          "Coordinate priorities and response roles"
        ]
      ],
      "explanation": [
        "관측과 조치를 시간순으로 남긴다. 시간상 선후만으로 인과관계가 증명되지는 않는다",
        "Record observations and actions chronologically. Temporal order alone does not prove causation"
      ],
      "concept": "platform-incident-heron/incident-timeline",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "에스컬레이션의 역할은?",
        "What is the role of escalation?"
      ],
      "choices": [
        [
          "필요한 권한과 전문성을 가진 지원을 부른다",
          "Engage support with the required authority and expertise"
        ],
        [
          "조사 가능한 원본 맥락을 남긴다",
          "Retain original context for investigation"
        ],
        [
          "감당할 수 없는 작업 일부를 제한한다",
          "Limit work that exceeds available capacity"
        ],
        [
          "공동 대응 절차를 시작한다",
          "Start a coordinated response procedure"
        ]
      ],
      "explanation": [
        "필요한 권한과 전문성을 가진 지원을 부른다. 보낸 호출과 실제 인수는 서로 다른 상태다",
        "Engage support with the required authority and expertise. Sending a page and obtaining ownership acknowledgement are different states"
      ],
      "concept": "platform-incident-heron/escalation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "증거 보존의 역할은?",
        "What is the role of evidence preservation?"
      ],
      "choices": [
        [
          "조사 가능한 원본 맥락을 남긴다",
          "Retain original context for investigation"
        ],
        [
          "독립 작업의 책임자를 명확히 한다",
          "Assign explicit owners to independent work"
        ],
        [
          "검증 가능한 예측으로 원인 후보를 좁힌다",
          "Narrow candidate causes through testable predictions"
        ],
        [
          "진행 중인 사용자 피해를 줄인다",
          "Reduce ongoing user impact"
        ]
      ],
      "explanation": [
        "조사 가능한 원본 맥락을 남긴다. 증거 보존은 비밀과 개인정보의 무제한 수집을 뜻하지 않는다",
        "Retain original context for investigation. Evidence preservation does not justify unlimited secret or personal-data collection"
      ],
      "concept": "platform-incident-heron/evidence-preservation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "작업 분리의 역할은?",
        "What is the role of delegating incident work?"
      ],
      "choices": [
        [
          "독립 작업의 책임자를 명확히 한다",
          "Assign explicit owners to independent work"
        ],
        [
          "감당할 수 없는 작업 일부를 제한한다",
          "Limit work that exceeds available capacity"
        ],
        [
          "우선순위와 역할을 조정한다",
          "Coordinate priorities and response roles"
        ],
        [
          "확인된 영향과 다음 갱신 시점을 공유한다",
          "Share confirmed impact and the next update time"
        ]
      ],
      "explanation": [
        "독립 작업의 책임자를 명확히 한다. 역할은 사람이 아니라 필요한 작업의 책임을 분명히 하는 수단이다",
        "Assign explicit owners to independent work. Roles clarify responsibility for necessary work rather than defining personal status"
      ],
      "concept": "platform-incident-heron/delegating-incident-work",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "부하 차단의 역할은?",
        "What is the role of load shedding?"
      ],
      "choices": [
        [
          "감당할 수 없는 작업 일부를 제한한다",
          "Limit work that exceeds available capacity"
        ],
        [
          "검증 가능한 예측으로 원인 후보를 좁힌다",
          "Narrow candidate causes through testable predictions"
        ],
        [
          "공동 대응 절차를 시작한다",
          "Start a coordinated response procedure"
        ],
        [
          "관측과 조치를 시간순으로 남긴다",
          "Record observations and actions chronologically"
        ]
      ],
      "explanation": [
        "감당할 수 없는 작업 일부를 제한한다. 부하 감소는 전체 평균뿐 아니라 보호하려는 경로에서 확인해야 한다",
        "Limit work that exceeds available capacity. Load reduction must be verified on the protected path as well as in aggregate"
      ],
      "concept": "platform-incident-heron/load-shedding",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "가설 기반 조사의 역할은?",
        "What is the role of hypothesis-driven investigation?"
      ],
      "choices": [
        [
          "검증 가능한 예측으로 원인 후보를 좁힌다",
          "Narrow candidate causes through testable predictions"
        ],
        [
          "우선순위와 역할을 조정한다",
          "Coordinate priorities and response roles"
        ],
        [
          "진행 중인 사용자 피해를 줄인다",
          "Reduce ongoing user impact"
        ],
        [
          "필요한 권한과 전문성을 가진 지원을 부른다",
          "Engage support with the required authority and expertise"
        ]
      ],
      "explanation": [
        "검증 가능한 예측으로 원인 후보를 좁힌다. 관측과 맞는 가설도 다른 설명을 배제하기 전에는 확정 원인이 아니다",
        "Narrow candidate causes through testable predictions. A hypothesis matching evidence is not a confirmed cause until alternatives are addressed"
      ],
      "concept": "platform-incident-heron/hypothesis-driven-investigation",
      "reference": "https://sre.google/sre-book/effective-troubleshooting/"
    }
  ]
} satisfies AuthoredLesson;
