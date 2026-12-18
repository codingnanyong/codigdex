import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "설계 결정을 추적 가능한 기록으로 남기고, 대체·검증·재검토 흐름을 근거와 연결합니다.",
    "Keep design decisions as traceable records and connect supersession, verification and review to evidence."
  ],
  "example": "ADR-0012 Use event bus for fulfillment\nStatus: Accepted · Supersedes ADR-0007\nConsequences: + checkout decoupled\n              − status lag ≤ 5s; needs lag alert",
  "questions": [
    {
      "prompt": [
        "ADR-0007은 배송 연동에 동기 REST를 선택했습니다. 이제 팀이 이벤트 버스로 옮깁니다. 결정 기록은 어떻게 바꿔야 할까요?",
        "ADR-0007 chose synchronous REST for fulfillment. The team now moves to an event bus. How should the decision log change?"
      ],
      "choices": [
        [
          "새 ADR을 쓰고 0007의 상태를 'Superseded by ADR-0012'로 표시한다",
          "Write a new ADR and mark 0007 as 'Superseded by ADR-0012'"
        ],
        [
          "0007의 본문을 새 결정으로 고쳐 쓴다",
          "Rewrite 0007's body with the new decision"
        ],
        [
          "혼란을 막으려고 0007을 삭제한다",
          "Delete 0007 to avoid confusion"
        ],
        [
          "변경 이유를 코드 주석에만 남긴다",
          "Record the change only in code comments"
        ]
      ],
      "explanation": [
        "기존 기록을 고치거나 지우면 당시 왜 그렇게 결정했는지가 사라집니다. 결정 기록은 추가만 하는 로그로 두고 새 결정이 옛 결정을 대체했다고 연결합니다.",
        "Editing or deleting loses why the earlier choice was made. Keep the log append-only and link the new decision as superseding the old one."
      ],
      "concept": "adr-supersession",
      "reference": "https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record"
    },
    {
      "prompt": [
        "ADR 초안 — 배경: 체크아웃 지연. 대안: 동기 REST, 비동기 대기열. 결정: 비동기. 결과: '체크아웃이 빨라지고 확장이 단순해진다.' 검토자가 지적할 점은?",
        "Draft ADR — Context: checkout latency. Options: sync REST, async queue. Decision: async. Consequences: 'Faster checkout; simpler scaling.' What should a reviewer flag?"
      ],
      "choices": [
        [
          "결과에 상태 지연·메시지 운영 부담 같은 비용이 빠져 있다",
          "Consequences omit costs such as status lag and messaging operations"
        ],
        [
          "배경 설명이 너무 짧다",
          "The context is too short"
        ],
        [
          "결정에 구현 클래스 이름이 없다",
          "The decision lacks implementation class names"
        ],
        [
          "상태가 Accepted가 아니면 검토할 수 없다",
          "It cannot be reviewed until its status is Accepted"
        ]
      ],
      "explanation": [
        "장점만 적힌 결과는 절충을 숨겨 나중에 재검토할 근거를 없앱니다. 클래스 이름 같은 구현 세부는 결정 기록의 필수 요소가 아닙니다.",
        "Benefits-only consequences hide the trade-off and remove grounds for later review. Implementation details like class names are not required in a decision record."
      ],
      "concept": "adr-negative-consequences",
      "reference": "https://adr.github.io/"
    },
    {
      "prompt": [
        "다음 중 새 ADR이 가장 필요한 변경은?",
        "Which of these changes most warrants a new ADR?"
      ],
      "choices": [
        [
          "주문→배송 통합을 동기 REST에서 이벤트 버스로 바꾸는 선택",
          "Choosing an event bus instead of sync REST for order-to-fulfillment integration"
        ],
        [
          "버그 수정용 단위 테스트 추가",
          "Adding a unit test for a bug fix"
        ],
        [
          "로그 메시지 문구 수정",
          "Rewording a log message"
        ],
        [
          "로깅 라이브러리의 패치 버전 올리기",
          "Bumping a logging library's patch version"
        ]
      ],
      "explanation": [
        "ADR은 구조와 품질에 영향이 크고 되돌리기 어려운 결정을 위한 것입니다. 패치 업그레이드처럼 쉽게 되돌릴 수 있는 일상 변경은 일반 변경 이력으로 충분합니다.",
        "ADRs target structurally significant, hard-to-reverse decisions. Easily reversed routine changes like patch upgrades belong in normal change history."
      ],
      "concept": "architecturally-significant-decision",
      "reference": "https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record"
    },
    {
      "prompt": [
        "ADR-0004는 'Orders는 Payments 내부를 절대 가져오지 않는다'고 정했습니다. 6개월 뒤 위반 세 건이 아무도 모르게 들어왔습니다. 이 결정을 어떻게 지켜야 할까요?",
        "ADR-0004 states 'Orders must never import Payments internals.' Six months later, three violations slipped in unnoticed. How should the decision be enforced?"
      ],
      "choices": [
        [
          "ADR에 연결된 자동 의존성 규칙을 CI에서 실행해 위반 시 실패시킨다",
          "Run an automated dependency rule in CI, linked from the ADR, that fails on violations"
        ],
        [
          "팀 전체가 분기마다 ADR을 다시 읽는다",
          "Have the whole team reread the ADR quarterly"
        ],
        [
          "코드 리뷰 체크리스트에 항목을 추가한다",
          "Add an item to the code review checklist"
        ],
        [
          "ADR 상태를 Deprecated로 바꾼다",
          "Change the ADR status to Deprecated"
        ]
      ],
      "explanation": [
        "사람의 기억이나 체크리스트는 이미 세 번 놓쳤습니다. 검증 가능한 규칙은 자동 검사로 만들어 변경마다 실행해야 결정이 코드와 함께 유지됩니다.",
        "Memory and checklists already missed three times. A checkable rule should run automatically on every change so the decision stays true in code."
      ],
      "concept": "automated-decision-enforcement",
      "reference": "https://adr.github.io/"
    },
    {
      "prompt": [
        "두 설계안이 '200rps에서 p95 < 300ms' 목표를 두고 경쟁하며, 2주째 의견 논쟁만 이어집니다. ADR의 선택 근거는 무엇이어야 할까요?",
        "Two designs compete to meet 'p95 < 300ms at 200 rps'. Debate has stalled on opinions for two weeks. What should the ADR's rationale rest on?"
      ],
      "choices": [
        [
          "두 후보를 같은 목표 부하로 시험한 시간 제한 프로토타입 측정값",
          "Measurements from time-boxed prototypes of both under the target load"
        ],
        [
          "팀 투표 결과",
          "A team vote"
        ],
        [
          "가장 경험 많은 엔지니어의 판단",
          "The most senior engineer's judgment"
        ],
        [
          "다른 회사의 발표 사례",
          "A case study from another company's talk"
        ]
      ],
      "explanation": [
        "투표나 경력은 목표 수치를 검증하지 못하고, 외부 사례는 부하와 데이터가 다릅니다. 품질 목표가 명시되어 있다면 같은 조건의 측정값이 근거가 됩니다.",
        "Votes and seniority don't verify the numeric target, and outside cases differ in load and data. With a stated target, same-condition measurements are the rationale."
      ],
      "concept": "evidence-based-rationale",
      "reference": "https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record"
    },
    {
      "prompt": [
        "결정 목록: ADR-0015 '읽기 복제본 사용', 상태 Proposed, 작성 90일 경과. 운영 코드는 이미 복제본에 의존합니다. 맞는 조치는?",
        "Decision log: ADR-0015 'Use read replicas', status Proposed, 90 days old, while production code already depends on replicas. What is the right action?"
      ],
      "choices": [
        [
          "결정을 검토해 Accepted 또는 Rejected로 확정하고 구현을 그에 맞춘다",
          "Review it, settle Accepted or Rejected, and align the code accordingly"
        ],
        [
          "코드가 이미 있으니 그대로 둔다",
          "Leave it, since the code already exists"
        ],
        [
          "ADR을 삭제하고 코드 주석으로 대체한다",
          "Delete the ADR and replace it with a code comment"
        ],
        [
          "같은 내용의 새 ADR을 Proposed로 하나 더 만든다",
          "Open another ADR on the same topic, also Proposed"
        ]
      ],
      "explanation": [
        "제안 상태로 구현된 결정은 누구도 승인하지 않은 위험을 운영에 남깁니다. 상태를 확정해야 결정 기록이 실제 시스템을 설명합니다.",
        "A decision implemented while still Proposed leaves unapproved risk in production. Settling the status makes the log describe the real system."
      ],
      "concept": "adr-status-lifecycle",
      "reference": "https://adr.github.io/"
    },
    {
      "prompt": [
        "ADR이 작성자의 개인 메모 앱에 있어서, 검토자가 이력을 볼 수도 코드 변경과 연결할 수도 없습니다. ADR은 어디에 두어야 할까요?",
        "ADRs live in the author's personal notes app, so reviewers can't see history or link them to code changes. Where should they live?"
      ],
      "choices": [
        [
          "코드와 같은 저장소에서 버전 관리하고 변경 요청으로 검토한다",
          "In the code repository, versioned and reviewed via pull requests"
        ],
        [
          "팀 채팅 채널의 고정 메시지로",
          "As pinned messages in a team chat channel"
        ],
        [
          "작성자의 개인 문서 폴더에",
          "In the author's personal document folder"
        ],
        [
          "이력이 없는 공유 스프레드시트 한 장에",
          "In one shared spreadsheet without history"
        ]
      ],
      "explanation": [
        "채팅이나 개인 폴더는 이력과 변경 연결이 쉽게 사라집니다. 코드 옆에서 버전 관리해야 결정과 구현 변경을 함께 추적하고 검토할 수 있습니다.",
        "Chat and personal folders lose history and links to changes. Versioning beside the code lets decisions and implementation be traced and reviewed together."
      ],
      "concept": "adr-in-repository",
      "reference": "https://adr.github.io/"
    },
    {
      "prompt": [
        "새 엔지니어가 2년 전 ADR-0004에서 '당시 게이트웨이가 지원하지 않아' 거절된 대안을 다시 제안합니다. 타당한 대응은?",
        "A new engineer proposes an option that ADR-0004 rejected two years ago because the gateway then lacked support for it. What is the sound response?"
      ],
      "choices": [
        [
          "거절 이유가 지금도 유효한지 확인하고, 바뀌었다면 새 ADR로 재검토한다",
          "Check whether the rejection reason still holds; if it changed, revisit via a new ADR"
        ],
        [
          "이미 결정된 사안이므로 논의를 거절한다",
          "Refuse the discussion since it was already decided"
        ],
        [
          "팀이 바뀌었으니 그대로 채택한다",
          "Adopt it since the team has changed"
        ],
        [
          "다수결로 정한다",
          "Settle it by majority vote"
        ]
      ],
      "explanation": [
        "결정은 당시 가정 위에 있으므로 영구 금지도, 근거 없는 번복도 맞지 않습니다. 기록된 거절 이유를 현재 상황과 대조하는 것이 재검토의 출발점입니다.",
        "Decisions rest on their assumptions, so neither permanent refusal nor unfounded reversal fits. Comparing the recorded rejection reason with today's context starts the review."
      ],
      "concept": "revisit-rejected-alternative",
      "reference": "https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record"
    },
    {
      "prompt": [
        "ADR-0012는 비동기 처리의 결과로 '주문 상태가 최대 5초 늦을 수 있음'을 받아들였습니다. 이 불이익을 운영 가능하게 만드는 후속 조치는?",
        "ADR-0012 accepts 'order status may lag up to 5s' as a consequence of async processing. Which follow-up makes that consequence operable?"
      ],
      "choices": [
        [
          "지연이 5초를 넘으면 알리는 지표·경보와 사용자 안내를 둔다",
          "Add a lag metric and an alert above 5s, plus user-facing status messaging"
        ],
        [
          "출시 후 결과 항목에서 지연 문구를 지운다",
          "Remove the lag note from Consequences after launch"
        ],
        [
          "CPU 사용률만 감시한다",
          "Monitor CPU utilization only"
        ],
        [
          "기록을 고치지 않고 허용 지연을 30초로 늘린다",
          "Raise the allowed lag to 30s without updating the record"
        ]
      ],
      "explanation": [
        "CPU 사용률은 지연 한도 위반을 직접 보여 주지 않습니다. 받아들인 불이익에는 측정 지표와 경보가 있어야 한도를 넘었을 때 재검토를 시작할 수 있습니다.",
        "CPU utilization doesn't directly show the lag bound being breached. An accepted drawback needs a metric and alert so crossing the bound triggers review."
      ],
      "concept": "operable-consequences",
      "reference": "https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record"
    },
    {
      "prompt": [
        "ADR 하나('Architecture v2')가 DB, 메시징, 인증 선택을 모두 담고 있습니다. 이제 메시징 선택만 바꿔야 합니다. 문제와 해결책은?",
        "One ADR, 'Architecture v2', covers the database, messaging and auth choices. Now only the messaging choice must change. What is the problem and fix?"
      ],
      "choices": [
        [
          "결정을 하나씩 따로 기록해 메시징만 독립적으로 대체할 수 있게 한다",
          "Record one decision per ADR so messaging can be superseded independently"
        ],
        [
          "ADR 전체를 Superseded로 바꾸고 모든 내용을 담은 v3를 새로 쓴다",
          "Mark the whole ADR superseded and write a v3 covering everything"
        ],
        [
          "기존 ADR 안에서 메시징 부분만 고친다",
          "Edit only the messaging part inside the existing ADR"
        ],
        [
          "기록 없이 구현만 바꾼다",
          "Change the implementation without recording it"
        ]
      ],
      "explanation": [
        "묶인 ADR은 하나를 바꾸려면 전체를 대체하거나 본문을 고쳐 이력을 잃게 만듭니다. 결정 단위로 기록해야 각 결정의 상태와 근거를 따로 관리할 수 있습니다.",
        "A bundled ADR forces superseding everything or editing in place and losing history. One decision per record lets each status and rationale be managed separately."
      ],
      "concept": "adr-granularity",
      "reference": "https://adr.github.io/"
    }
  ]
} satisfies AuthoredLesson;
