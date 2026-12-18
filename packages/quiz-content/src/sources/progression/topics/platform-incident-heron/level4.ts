import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "장애 완화와 협업: 경계와 실패 조건을 검증한다.",
    "Incident mitigation and coordination: Verify boundaries and failure conditions."
  ],
  "example": "declare → assign lead → mitigate → verify user impact\ntimeline: UTC timestamps + actions + observations",
  "questions": [
    {
      "prompt": [
        "교대 훈련은 새 지휘자 이름만 등록했다. 기존 지휘자가 끊겼을 때 빠진 검증은?",
        "A handoff drill only records the new commander's name. What verification is missing if the old lead disconnects?"
      ],
      "choices": [
        [
          "기존 지휘자 연결을 끊고 후임의 인수 응답과 독립 지휘 결정을 확인한다",
          "Disconnect the old lead and verify successor acknowledgement and independent command decisions"
        ],
        [
          "다수 사용자 실패를 주고 선언·호출까지 걸린 시간을 측정한다",
          "Inject multi-user failures and measure time to declaration and paging"
        ],
        [
          "장기 장애 훈련에서 약속한 갱신 시각 준수를 확인한다",
          "Run a prolonged-incident drill and check promised update times"
        ],
        [
          "가짜 토큰을 넣어 마스킹과 저장소 접근 권한을 검사한다",
          "Use a synthetic token to test redaction and evidence-store access"
        ]
      ],
      "explanation": [
        "이름 등록만으로 권한 인수는 확인되지 않는다. 기존 지휘자 없이 후임이 명시적으로 인수하고 결정할 수 있어야 한다.",
        "A registered name does not verify authority transfer. The successor must explicitly accept and make decisions without the old lead."
      ],
      "concept": "platform-incident-heron/incident-commander",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "다수 사용자 실패 훈련에서 진단 완료만 확인했다. 초기 대응에서 빠진 측정은?",
        "A multi-user-failure drill checked only completed diagnosis. Which early-response measurement is missing?"
      ],
      "choices": [
        [
          "다수 사용자 실패를 주고 선언·호출까지 걸린 시간을 측정한다",
          "Inject multi-user failures and measure time to declaration and paging"
        ],
        [
          "영향받은 사용자 경로의 성공률을 조치 전후에 비교한다",
          "Compare success rates on affected user journeys before and after the action"
        ],
        [
          "조치 시각·관측 출처·시계 오차를 함께 대조한다",
          "Reconcile action times, observation sources and clock uncertainty"
        ],
        [
          "동시 조사·완화·공지 과제를 주고 각 과제의 인수 여부를 확인한다",
          "Give simultaneous investigation, mitigation and update tasks and check acceptance of each"
        ]
      ],
      "explanation": [
        "다수 사용자 실패를 주고 선언·호출까지 걸린 시간을 측정한다. 선언은 근본 원인 확정이 아니라 대응 규모를 맞추는 결정이다",
        "Inject multi-user failures and measure time to declaration and paging. Declaration scales the response; it does not establish the root cause"
      ],
      "concept": "platform-incident-heron/incident-declaration",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "롤백 명령 성공만 확인했고 결제 시험은 안 했다. 완화 검증의 공백은?",
        "Only rollback-command success was checked, with no checkout test. What is missing from mitigation verification?"
      ],
      "choices": [
        [
          "영향받은 사용자 경로의 성공률을 조치 전후에 비교한다",
          "Compare success rates on affected user journeys before and after the action"
        ],
        [
          "장기 장애 훈련에서 약속한 갱신 시각 준수를 확인한다",
          "Run a prolonged-incident drill and check promised update times"
        ],
        [
          "기본 연락 미응답을 가정하고 대체 담당자의 수신 확인을 점검한다",
          "Simulate no primary response and check backup acknowledgement"
        ],
        [
          "과부하에서 우선순위별 성공률·거절률·지연을 측정한다",
          "Measure success, rejection and latency by priority under overload"
        ]
      ],
      "explanation": [
        "영향받은 사용자 경로의 성공률을 조치 전후에 비교한다. 가역적 조치도 관측으로 효과와 부작용을 확인해야 한다",
        "Compare success rates on affected user journeys before and after the action. Even reversible actions need observation of benefits and side effects"
      ],
      "concept": "platform-incident-heron/mitigation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "공지 훈련은 첫 메시지만 확인했다. 2시간 장애에서 빠진 검증은?",
        "A communication drill checked only the first message. What is missing for a two-hour incident?"
      ],
      "choices": [
        [
          "장기 장애 훈련에서 약속한 갱신 시각 준수를 확인한다",
          "Run a prolonged-incident drill and check promised update times"
        ],
        [
          "조치 시각·관측 출처·시계 오차를 함께 대조한다",
          "Reconcile action times, observation sources and clock uncertainty"
        ],
        [
          "가짜 토큰을 넣어 마스킹과 저장소 접근 권한을 검사한다",
          "Use a synthetic token to test redaction and evidence-store access"
        ],
        [
          "한 변수를 바꾸고 같은 구간의 결과와 대조군을 비교한다",
          "Change one variable and compare outcomes with a control over the same interval"
        ]
      ],
      "explanation": [
        "장기 장애 훈련에서 약속한 갱신 시각 준수를 확인한다. 추측과 사실을 구분하면 잘못된 복구 약속을 줄일 수 있다",
        "Run a prolonged-incident drill and check promised update times. Separating guesses from facts reduces misleading recovery promises"
      ],
      "concept": "platform-incident-heron/incident-communication",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "시간순 로그는 있지만 팀별 시계 차이는 미상이다. 타임라인 검증에서 빠진 것은?",
        "Logs are sorted, but team clock offsets are unknown. What is missing from timeline verification?"
      ],
      "choices": [
        [
          "조치 시각·관측 출처·시계 오차를 함께 대조한다",
          "Reconcile action times, observation sources and clock uncertainty"
        ],
        [
          "기본 연락 미응답을 가정하고 대체 담당자의 수신 확인을 점검한다",
          "Simulate no primary response and check backup acknowledgement"
        ],
        [
          "동시 조사·완화·공지 과제를 주고 각 과제의 인수 여부를 확인한다",
          "Give simultaneous investigation, mitigation and update tasks and check acceptance of each"
        ],
        [
          "명시적 인수 확인 뒤 새 지휘자에게 결정권을 넘긴다",
          "Transfer authority after explicit handoff acknowledgement"
        ]
      ],
      "explanation": [
        "조치 시각·관측 출처·시계 오차를 함께 대조한다. 시간상 선후만으로 인과관계가 증명되지는 않는다",
        "Reconcile action times, observation sources and clock uncertainty. Temporal order alone does not prove causation"
      ],
      "concept": "platform-incident-heron/incident-timeline",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "기본 담당자의 호출 수신만 시험했다. 그 담당자가 미응답일 때 빠진 검증은?",
        "Only primary-owner page receipt was tested. What verification is missing when that owner does not respond?"
      ],
      "choices": [
        [
          "기본 연락 미응답을 가정하고 대체 담당자의 수신 확인을 점검한다",
          "Simulate no primary response and check backup acknowledgement"
        ],
        [
          "가짜 토큰을 넣어 마스킹과 저장소 접근 권한을 검사한다",
          "Use a synthetic token to test redaction and evidence-store access"
        ],
        [
          "과부하에서 우선순위별 성공률·거절률·지연을 측정한다",
          "Measure success, rejection and latency by priority under overload"
        ],
        [
          "다수 사용자 실패를 주고 선언·호출까지 걸린 시간을 측정한다",
          "Inject multi-user failures and measure time to declaration and paging"
        ]
      ],
      "explanation": [
        "기본 연락 미응답을 가정하고 대체 담당자의 수신 확인을 점검한다. 보낸 호출과 실제 인수는 서로 다른 상태다",
        "Simulate no primary response and check backup acknowledgement. Sending a page and obtaining ownership acknowledgement are different states"
      ],
      "concept": "platform-incident-heron/escalation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "증거 파일 존재만 확인했다. 토큰이 섞인 요청을 수집할 때 빠진 검증은?",
        "Only evidence-file existence was checked. What is missing when collected requests contain tokens?"
      ],
      "choices": [
        [
          "가짜 토큰을 넣어 마스킹과 저장소 접근 권한을 검사한다",
          "Use a synthetic token to test redaction and evidence-store access"
        ],
        [
          "동시 조사·완화·공지 과제를 주고 각 과제의 인수 여부를 확인한다",
          "Give simultaneous investigation, mitigation and update tasks and check acceptance of each"
        ],
        [
          "한 변수를 바꾸고 같은 구간의 결과와 대조군을 비교한다",
          "Change one variable and compare outcomes with a control over the same interval"
        ],
        [
          "영향받은 사용자 경로의 성공률을 조치 전후에 비교한다",
          "Compare success rates on affected user journeys before and after the action"
        ]
      ],
      "explanation": [
        "가짜 토큰을 넣어 마스킹과 저장소 접근 권한을 검사한다. 증거 보존은 비밀과 개인정보의 무제한 수집을 뜻하지 않는다",
        "Use a synthetic token to test redaction and evidence-store access. Evidence preservation does not justify unlimited secret or personal-data collection"
      ],
      "concept": "platform-incident-heron/evidence-preservation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "분담표는 있으나 동시 완화·조사·공지 중 미인수 작업을 확인하지 않았다. 필요한 검증은?",
        "A role list exists, but unaccepted work was not checked during parallel mitigation, investigation and updates. Which verification is needed?"
      ],
      "choices": [
        [
          "동시 조사·완화·공지 과제를 주고 각 과제의 인수 여부를 확인한다",
          "Give simultaneous investigation, mitigation and update tasks and check acceptance of each"
        ],
        [
          "과부하에서 우선순위별 성공률·거절률·지연을 측정한다",
          "Measure success, rejection and latency by priority under overload"
        ],
        [
          "명시적 인수 확인 뒤 새 지휘자에게 결정권을 넘긴다",
          "Transfer authority after explicit handoff acknowledgement"
        ],
        [
          "장기 장애 훈련에서 약속한 갱신 시각 준수를 확인한다",
          "Run a prolonged-incident drill and check promised update times"
        ]
      ],
      "explanation": [
        "동시 조사·완화·공지 과제를 주고 각 과제의 인수 여부를 확인한다. 역할은 사람이 아니라 필요한 작업의 책임을 분명히 하는 수단이다",
        "Give simultaneous investigation, mitigation and update tasks and check acceptance of each. Roles clarify responsibility for necessary work rather than defining personal status"
      ],
      "concept": "platform-incident-heron/delegating-incident-work",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "평균 부하에서는 차단이 없었다. 실제 포화 시 핵심 경로 보호의 빠진 검증은?",
        "No shedding occurred at average load. What verification is missing for critical-path protection under saturation?"
      ],
      "choices": [
        [
          "과부하에서 우선순위별 성공률·거절률·지연을 측정한다",
          "Measure success, rejection and latency by priority under overload"
        ],
        [
          "한 변수를 바꾸고 같은 구간의 결과와 대조군을 비교한다",
          "Change one variable and compare outcomes with a control over the same interval"
        ],
        [
          "다수 사용자 실패를 주고 선언·호출까지 걸린 시간을 측정한다",
          "Inject multi-user failures and measure time to declaration and paging"
        ],
        [
          "조치 시각·관측 출처·시계 오차를 함께 대조한다",
          "Reconcile action times, observation sources and clock uncertainty"
        ]
      ],
      "explanation": [
        "과부하에서 우선순위별 성공률·거절률·지연을 측정한다. 부하 감소는 전체 평균뿐 아니라 보호하려는 경로에서 확인해야 한다",
        "Measure success, rejection and latency by priority under overload. Load reduction must be verified on the protected path as well as in aggregate"
      ],
      "concept": "platform-incident-heron/load-shedding",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "두 설정을 동시에 바꾼 실험만 통과했다. 개별 원인 후보를 가를 검증은?",
        "Only an experiment changing two settings together passed. Which verification separates candidate causes?"
      ],
      "choices": [
        [
          "한 변수를 바꾸고 같은 구간의 결과와 대조군을 비교한다",
          "Change one variable and compare outcomes with a control over the same interval"
        ],
        [
          "명시적 인수 확인 뒤 새 지휘자에게 결정권을 넘긴다",
          "Transfer authority after explicit handoff acknowledgement"
        ],
        [
          "영향받은 사용자 경로의 성공률을 조치 전후에 비교한다",
          "Compare success rates on affected user journeys before and after the action"
        ],
        [
          "기본 연락 미응답을 가정하고 대체 담당자의 수신 확인을 점검한다",
          "Simulate no primary response and check backup acknowledgement"
        ]
      ],
      "explanation": [
        "한 변수를 바꾸고 같은 구간의 결과와 대조군을 비교한다. 관측과 맞는 가설도 다른 설명을 배제하기 전에는 확정 원인이 아니다",
        "Change one variable and compare outcomes with a control over the same interval. A hypothesis matching evidence is not a confirmed cause until alternatives are addressed"
      ],
      "concept": "platform-incident-heron/hypothesis-driven-investigation",
      "reference": "https://sre.google/sre-book/effective-troubleshooting/"
    }
  ]
} satisfies AuthoredLesson;
