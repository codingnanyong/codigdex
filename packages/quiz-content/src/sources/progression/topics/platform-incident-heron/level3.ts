import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "장애 완화와 협업: 관측 증거로 가능한 원인을 좁힌다.",
    "Incident mitigation and coordination: Narrow explanations using observed evidence."
  ],
  "example": "declare → assign lead → mitigate → verify user impact\ntimeline: UTC timestamps + actions + observations",
  "questions": [
    {
      "prompt": [
        "기록: A팀 라우팅 변경 10:02, B팀 같은 설정 변경 10:02. 무엇이 드러나는가?",
        "Log: team A changes routing at 10:02; team B edits the same setting at 10:02. What is evident?"
      ],
      "choices": [
        [
          "변경 조정이 부족하며 효과 구분이 어렵다",
          "Changes lack coordination, making their effects hard to separate"
        ],
        [
          "두 변경의 개별 효과가 명확하다",
          "The individual effects are clear"
        ],
        [
          "같은 시각이면 변경 충돌은 불가능하다",
          "Simultaneous changes cannot conflict"
        ],
        [
          "한 팀의 변경만 적용됐음이 증명됐다",
          "Only one team's change is proven applied"
        ]
      ],
      "explanation": [
        "변경 조정이 부족하며 효과 구분이 어렵다. 단일 조정 창구는 충돌을 줄이지만 모든 작업을 지휘자가 직접 할 필요는 없다",
        "Changes lack coordination, making their effects hard to separate. One coordination point reduces conflict without requiring the commander to perform every task"
      ],
      "concept": "platform-incident-heron/incident-commander",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "로그: 12분간 여러 팀에 개인 메시지만 보내고 공통 채널은 없다. 어떤 문제가 확인되는가?",
        "Log: responders send private messages for 12 minutes without a shared channel. What problem is established?"
      ],
      "choices": [
        [
          "공통 상황 인식이 분산되어 있다",
          "Shared situational awareness is fragmented"
        ],
        [
          "모든 팀이 같은 현황을 확인했다",
          "All teams confirmed the same status"
        ],
        [
          "개인 메시지만으로 지휘 인수가 확인됐다",
          "Private messages prove command acceptance"
        ],
        [
          "공통 기록 없이도 작업 중복은 배제됐다",
          "Duplication is ruled out without shared records"
        ]
      ],
      "explanation": [
        "공통 상황 인식이 분산되어 있다. 선언은 근본 원인 확정이 아니라 대응 규모를 맞추는 결정이다",
        "Shared situational awareness is fragmented. Declaration scales the response; it does not establish the root cause"
      ],
      "concept": "platform-incident-heron/incident-declaration",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "롤백 뒤 오류율이 낮아졌다. 이 관측만으로 말할 수 있는 것은?",
        "The error rate fell after rollback. What does that observation alone support?"
      ],
      "choices": [
        [
          "롤백이 완화와 연관되지만 정확한 결함은 아직 미확정이다",
          "Rollback is associated with mitigation, but the exact defect remains unproven"
        ],
        [
          "정확한 결함 코드가 확정됐다",
          "The exact faulty code is established"
        ],
        [
          "우연이나 다른 변화는 배제됐다",
          "Coincidence and other changes are ruled out"
        ],
        [
          "롤백 전 버전에는 결함이 없었다",
          "The earlier version had no defects"
        ]
      ],
      "explanation": [
        "롤백이 완화와 연관되지만 정확한 결함은 아직 미확정이다. 가역적 조치도 관측으로 효과와 부작용을 확인해야 한다",
        "Rollback is associated with mitigation, but the exact defect remains unproven. Even reversible actions need observation of benefits and side effects"
      ],
      "concept": "platform-incident-heron/mitigation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "공지는 복구 완료라지만 배송 실패가 계속된다. 어떤 결론이 타당한가?",
        "The notice says resolved, but deliveries still fail. Which conclusion is warranted?"
      ],
      "choices": [
        [
          "공지가 관측된 사용자 영향과 맞지 않는다",
          "The notice does not match observed user impact"
        ],
        [
          "복구 완료가 사용자 시험으로 확인됐다",
          "Recovery was verified through user tests"
        ],
        [
          "고객 문의만 잘못됐다",
          "Only customer reports are wrong"
        ],
        [
          "남은 실패는 반드시 다른 장애다",
          "Remaining failures must be another incident"
        ]
      ],
      "explanation": [
        "공지가 관측된 사용자 영향과 맞지 않는다. 추측과 사실을 구분하면 잘못된 복구 약속을 줄일 수 있다",
        "The notice does not match observed user impact. Separating guesses from facts reduces misleading recovery promises"
      ],
      "concept": "platform-incident-heron/incident-communication",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "A 로그는 09:00 KST, B 로그는 00:00 UTC다. 같은 시각일 수 있는가?",
        "Log A says 09:00 KST and log B says 00:00 UTC. Can they represent the same instant?"
      ],
      "choices": [
        [
          "그렇다. 표기 시간대가 달라 보일 수 있다",
          "Yes; different time zones can explain the displayed difference"
        ],
        [
          "서로 9시간 떨어진 사건이다",
          "They are necessarily nine hours apart"
        ],
        [
          "KST와 UTC를 직접 비교할 수 없다",
          "KST and UTC cannot be compared"
        ],
        [
          "두 기록 중 하나는 반드시 틀렸다",
          "One record must be wrong"
        ]
      ],
      "explanation": [
        "그렇다. 표기 시간대가 달라 보일 수 있다. 시간상 선후만으로 인과관계가 증명되지는 않는다",
        "Yes; different time zones can explain the displayed difference. Temporal order alone does not prove causation"
      ],
      "concept": "platform-incident-heron/incident-timeline",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "호출 기록은 있으나 응답 확인이 없고 15분이 지났다. 확인된 공백은?",
        "A page was sent 15 minutes ago but has no acknowledgement. What gap is confirmed?"
      ],
      "choices": [
        [
          "담당자가 실제 대응을 맡았는지 확인되지 않았다",
          "It is unconfirmed whether anyone has accepted the response"
        ],
        [
          "호출 전송으로 책임 인수가 끝났다",
          "Sending the page completed acceptance"
        ],
        [
          "미응답은 문제가 해결됐다는 뜻이다",
          "No response means resolution"
        ],
        [
          "담당자가 복구를 완료했다",
          "The owner completed recovery"
        ]
      ],
      "explanation": [
        "담당자가 실제 대응을 맡았는지 확인되지 않았다. 보낸 호출과 실제 인수는 서로 다른 상태다",
        "It is unconfirmed whether anyone has accepted the response. Sending a page and obtaining ownership acknowledgement are different states"
      ],
      "concept": "platform-incident-heron/escalation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "재시작 뒤 오류가 사라졌지만 이전 스택은 없다. 무엇이 한계인가?",
        "Errors disappear after restart but earlier stacks are missing. What is the limitation?"
      ],
      "choices": [
        [
          "사라진 증거 때문에 정확한 실패 경로를 확인하기 어렵다",
          "Missing evidence limits confirmation of the exact failure path"
        ],
        [
          "재시작이 정확한 원인을 증명했다",
          "Restart proved the exact cause"
        ],
        [
          "증거 손실은 조사에 영향이 없다",
          "Evidence loss does not affect investigation"
        ],
        [
          "이전 오류가 없었다고 결론낼 수 있다",
          "One can conclude there was no earlier error"
        ]
      ],
      "explanation": [
        "사라진 증거 때문에 정확한 실패 경로를 확인하기 어렵다. 증거 보존은 비밀과 개인정보의 무제한 수집을 뜻하지 않는다",
        "Missing evidence limits confirmation of the exact failure path. Evidence preservation does not justify unlimited secret or personal-data collection"
      ],
      "concept": "platform-incident-heron/evidence-preservation",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "두 조사자가 같은 실험을 반복하고 복구 담당자는 없다. 무엇이 드러나는가?",
        "Two investigators repeat one experiment while mitigation has no owner. What is evident?"
      ],
      "choices": [
        [
          "작업 배분에 중복과 공백이 있다",
          "Task allocation has both duplication and a coverage gap"
        ],
        [
          "복구 책임도 자동 배정됐다",
          "Mitigation ownership was automatically assigned"
        ],
        [
          "조사 중복은 모든 공백을 해결한다",
          "Duplicated investigation fixes all gaps"
        ],
        [
          "역할 목록 없이 완화가 확인됐다",
          "Mitigation is verified without a role list"
        ]
      ],
      "explanation": [
        "작업 배분에 중복과 공백이 있다. 역할은 사람이 아니라 필요한 작업의 책임을 분명히 하는 수단이다",
        "Task allocation has both duplication and a coverage gap. Roles clarify responsibility for necessary work rather than defining personal status"
      ],
      "concept": "platform-incident-heron/delegating-incident-work",
      "reference": "https://sre.google/workbook/incident-response/"
    },
    {
      "prompt": [
        "부하 제한 뒤 대기열은 줄었지만 일부 요청은 거절된다. 무엇을 확인했는가?",
        "After load shedding, queues shrink but some requests are rejected. What is established?"
      ],
      "choices": [
        [
          "대기와 거절 사이의 영향이 달라졌으므로 사용자별 효과를 확인해야 한다",
          "The balance of waiting and rejection changed; user-segment effects still need checking"
        ],
        [
          "모든 사용자의 성공이 확인됐다",
          "Success is verified for every user"
        ],
        [
          "거절 요청은 사용자 영향이 아니다",
          "Rejected requests have no user impact"
        ],
        [
          "큐 감소가 정확한 원인을 증명했다",
          "Queue reduction proved the exact cause"
        ]
      ],
      "explanation": [
        "대기와 거절 사이의 영향이 달라졌으므로 사용자별 효과를 확인해야 한다. 부하 감소는 전체 평균뿐 아니라 보호하려는 경로에서 확인해야 한다",
        "The balance of waiting and rejection changed; user-segment effects still need checking. Load reduction must be verified on the protected path as well as in aggregate"
      ],
      "concept": "platform-incident-heron/load-shedding",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "실패가 캐시 미적중에서도 발생한다. 모든 실패가 캐시 적중 때문이라는 주장은?",
        "Failures also occur on cache misses. What about the claim that every failure is caused by a cache hit?"
      ],
      "choices": [
        [
          "그 주장은 관측과 맞지 않는다",
          "That claim conflicts with the observations"
        ],
        [
          "모든 실패가 캐시 적중 때문임이 증명됐다",
          "Cache hits are proven to cause every failure"
        ],
        [
          "캐시 미적중 실패는 분석에서 빼야 한다",
          "Cache-miss failures should be excluded"
        ],
        [
          "관측과 무관하게 가설을 유지한다",
          "Keep the hypothesis regardless of observations"
        ]
      ],
      "explanation": [
        "그 주장은 관측과 맞지 않는다. 관측과 맞는 가설도 다른 설명을 배제하기 전에는 확정 원인이 아니다",
        "That claim conflicts with the observations. A hypothesis matching evidence is not a confirmed cause until alternatives are addressed"
      ],
      "concept": "platform-incident-heron/hypothesis-driven-investigation",
      "reference": "https://sre.google/sre-book/effective-troubleshooting/"
    }
  ]
} satisfies AuthoredLesson;
