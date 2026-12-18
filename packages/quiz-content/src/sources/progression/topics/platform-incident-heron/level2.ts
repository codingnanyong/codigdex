import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "장애 완화와 협업: 구체적인 입력으로 결과를 예측한다.",
    "Incident mitigation and coordination: Predict results from concrete inputs."
  ],
  "example": "declare → assign lead → mitigate → verify user impact\ntimeline: UTC timestamps + actions + observations",
  "questions": [
    {
      "prompt": [
        "두 팀이 같은 라우터를 동시에 바꾸려 한다. 먼저 할 일은?",
        "Two teams want to change the same router simultaneously. What comes first?"
      ],
      "choices": [
        [
          "지휘자를 정하고 변경 순서를 합의한다",
          "Assign a commander and agree on the change sequence"
        ],
        [
          "각 팀이 동시에 바꾸게 한다",
          "Let both teams change it simultaneously"
        ],
        [
          "한 팀이 몰래 먼저 바꾼다",
          "Let one team change it without coordination"
        ],
        [
          "원인 확정까지 조정을 미룬다",
          "Delay coordination until cause confirmation"
        ]
      ],
      "explanation": [
        "지휘자를 정하고 변경 순서를 합의한다. 단일 조정 창구는 충돌을 줄이지만 모든 작업을 지휘자가 직접 할 필요는 없다",
        "Assign a commander and agree on the change sequence. One coordination point reduces conflict without requiring the commander to perform every task"
      ],
      "concept": "platform-incident-heron/incident-commander",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "결제 실패가 여러 고객에게 확산됐고 당직자 혼자 해결하기 어렵다. 무엇을 시작할까?",
        "Payment failures affect multiple customers and exceed one responder's capacity. What should start?"
      ],
      "choices": [
        [
          "정해 둔 기준에 따라 장애를 선언하고 지원을 요청한다",
          "Declare an incident under agreed criteria and request help"
        ],
        [
          "개인 조사만 계속한다",
          "Continue individual investigation only"
        ],
        [
          "원인 확정 뒤 지원을 부른다",
          "Request help only after confirming the cause"
        ],
        [
          "모든 사용자의 신고를 기다린다",
          "Wait for reports from every user"
        ]
      ],
      "explanation": [
        "정해 둔 기준에 따라 장애를 선언하고 지원을 요청한다. 선언은 근본 원인 확정이 아니라 대응 규모를 맞추는 결정이다",
        "Declare an incident under agreed criteria and request help. Declaration scales the response; it does not establish the root cause"
      ],
      "concept": "platform-incident-heron/incident-declaration",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "새 버전 뒤 오류가 늘었고 이전 버전은 호환된다. 가장 빠른 가역 조치는?",
        "Errors rose after a release and the previous version is compatible. What is a quick reversible action?"
      ],
      "choices": [
        [
          "승인된 절차로 이전 버전으로 되돌린다",
          "Roll back using the approved procedure"
        ],
        [
          "새 버전을 전체에 다시 배포한다",
          "Redeploy the new version everywhere"
        ],
        [
          "완전한 원인 보고서부터 쓴다",
          "Write a complete root-cause report first"
        ],
        [
          "실패한 기능의 트래픽을 늘린다",
          "Increase traffic to the failing feature"
        ]
      ],
      "explanation": [
        "승인된 절차로 이전 버전으로 되돌린다. 가역적 조치도 관측으로 효과와 부작용을 확인해야 한다",
        "Roll back using the approved procedure. Even reversible actions need observation of benefits and side effects"
      ],
      "concept": "platform-incident-heron/mitigation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "원인 불명인 배송 장애에서 고객 공지에 넣을 것은?",
        "What belongs in a customer update about a delivery outage with unknown cause?"
      ],
      "choices": [
        [
          "영향 범위·현재 조치·다음 공지 시각을 알린다",
          "State impact, current response and the next update time"
        ],
        [
          "추정 원인을 사실로 공지한다",
          "Announce the suspected cause as fact"
        ],
        [
          "확정되지 않은 복구 시각을 약속한다",
          "Promise an unconfirmed recovery time"
        ],
        [
          "정보가 완벽해질 때까지 침묵한다",
          "Stay silent until information is complete"
        ]
      ],
      "explanation": [
        "영향 범위·현재 조치·다음 공지 시각을 알린다. 추측과 사실을 구분하면 잘못된 복구 약속을 줄일 수 있다",
        "State impact, current response and the next update time. Separating guesses from facts reduces misleading recovery promises"
      ],
      "concept": "platform-incident-heron/incident-communication",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "서로 다른 시간대의 두 팀 로그를 합칠 때 필요한 준비는?",
        "What is needed before merging logs from teams in different time zones?"
      ],
      "choices": [
        [
          "시간대와 시계 차이를 확인해 기준 시간을 맞춘다",
          "Align timestamps after checking time zones and clock offsets"
        ],
        [
          "시간대 없이 문자열로 정렬한다",
          "Sort strings without timezones"
        ],
        [
          "모든 로그를 현지 날짜로만 묶는다",
          "Group logs only by local date"
        ],
        [
          "같은 숫자 시각을 같은 순간으로 본다",
          "Treat identical clock displays as identical instants"
        ]
      ],
      "explanation": [
        "시간대와 시계 차이를 확인해 기준 시간을 맞춘다. 시간상 선후만으로 인과관계가 증명되지는 않는다",
        "Align timestamps after checking time zones and clock offsets. Temporal order alone does not prove causation"
      ],
      "concept": "platform-incident-heron/incident-timeline",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "당직자에게 데이터베이스 복구 권한이 없다. 다음 단계는?",
        "The on-call engineer lacks database recovery permission. What comes next?"
      ],
      "choices": [
        [
          "정해진 경로로 데이터베이스 담당자를 호출한다",
          "Page the database owner through the established path"
        ],
        [
          "권한 없이 복구 명령을 우회한다",
          "Bypass permissions to run recovery"
        ],
        [
          "권한 문제가 사라질 때까지 기다린다",
          "Wait for the permission issue to disappear"
        ],
        [
          "전문성 없이 모든 변경을 직접 한다",
          "Perform all changes without relevant expertise"
        ]
      ],
      "explanation": [
        "정해진 경로로 데이터베이스 담당자를 호출한다. 보낸 호출과 실제 인수는 서로 다른 상태다",
        "Page the database owner through the established path. Sending a page and obtaining ownership acknowledgement are different states"
      ],
      "concept": "platform-incident-heron/escalation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "재시작하면 휘발 로그가 사라진다. 복구를 크게 늦추지 않는 준비는?",
        "Restarting will erase volatile logs. What preparation avoids a major recovery delay?"
      ],
      "choices": [
        [
          "필요한 로그와 상태를 짧게 캡처하고 접근을 제한한다",
          "Briefly capture relevant logs and state with restricted access"
        ],
        [
          "캡처 없이 즉시 모든 증거를 지운다",
          "Erase all evidence without capturing it"
        ],
        [
          "전체 로그를 공개 채널에 복사한다",
          "Copy all logs to a public channel"
        ],
        [
          "모든 메모리 보존까지 복구를 무기한 미룬다",
          "Delay recovery indefinitely to preserve all memory"
        ]
      ],
      "explanation": [
        "필요한 로그와 상태를 짧게 캡처하고 접근을 제한한다. 증거 보존은 비밀과 개인정보의 무제한 수집을 뜻하지 않는다",
        "Briefly capture relevant logs and state with restricted access. Evidence preservation does not justify unlimited secret or personal-data collection"
      ],
      "concept": "platform-incident-heron/evidence-preservation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "한 사람에게 복구·조사·공지가 모두 몰렸다. 어떤 분담이 적합한가?",
        "One person handles mitigation, investigation and updates. What division fits?"
      ],
      "choices": [
        [
          "각 작업에 담당자를 정하고 공유 채널에 진행 상황을 모은다",
          "Assign owners to each task and consolidate progress in the shared channel"
        ],
        [
          "모든 사람이 같은 조사만 맡는다",
          "Assign everyone to the same investigation"
        ],
        [
          "공지와 복구 책임을 비워 둔다",
          "Leave communication and mitigation unowned"
        ],
        [
          "책임 없이 자유롭게 중복 작업한다",
          "Duplicate work freely without ownership"
        ]
      ],
      "explanation": [
        "각 작업에 담당자를 정하고 공유 채널에 진행 상황을 모은다. 역할은 사람이 아니라 필요한 작업의 책임을 분명히 하는 수단이다",
        "Assign owners to each task and consolidate progress in the shared channel. Roles clarify responsibility for necessary work rather than defining personal status"
      ],
      "concept": "platform-incident-heron/delegating-incident-work",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "의존 서비스가 포화돼 저우선순위 요청이 핵심 결제를 막는다. 가역 조치는?",
        "A saturated dependency lets low-priority requests block checkout. Which reversible action fits?"
      ],
      "choices": [
        [
          "저우선순위 트래픽을 제한해 핵심 경로 여유를 확보한다",
          "Limit low-priority traffic to reserve capacity for the critical path"
        ],
        [
          "핵심 결제를 먼저 차단한다",
          "Block critical checkout first"
        ],
        [
          "모든 요청을 무제한 대기시킨다",
          "Queue all requests without bounds"
        ],
        [
          "포화 의존성에 즉시 재시도를 늘린다",
          "Increase immediate retries to the saturated dependency"
        ]
      ],
      "explanation": [
        "저우선순위 트래픽을 제한해 핵심 경로 여유를 확보한다. 부하 감소는 전체 평균뿐 아니라 보호하려는 경로에서 확인해야 한다",
        "Limit low-priority traffic to reserve capacity for the critical path. Load reduction must be verified on the protected path as well as in aggregate"
      ],
      "concept": "platform-incident-heron/load-shedding",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "캐시 오류를 의심한다. 어떤 다음 행동이 가장 유용한가?",
        "A cache defect is suspected. Which next action is most useful?"
      ],
      "choices": [
        [
          "캐시 적중 여부별 실패율을 비교하는 예측을 세운다",
          "Form a prediction comparing failures for cache hits and misses"
        ],
        [
          "실험 없이 캐시를 원인으로 확정한다",
          "Confirm cache as the cause without testing"
        ],
        [
          "관련 없는 전체 평균만 비교한다",
          "Compare only an unrelated overall mean"
        ],
        [
          "두 설정을 동시에 바꿔 원인을 정한다",
          "Change two settings together to establish cause"
        ]
      ],
      "explanation": [
        "캐시 적중 여부별 실패율을 비교하는 예측을 세운다. 관측과 맞는 가설도 다른 설명을 배제하기 전에는 확정 원인이 아니다",
        "Form a prediction comparing failures for cache hits and misses. A hypothesis matching evidence is not a confirmed cause until alternatives are addressed"
      ],
      "concept": "platform-incident-heron/hypothesis-driven-investigation",
      "reference": "https://sre.google/sre-book/effective-troubleshooting/"
    }
  ]
} satisfies AuthoredLesson;
