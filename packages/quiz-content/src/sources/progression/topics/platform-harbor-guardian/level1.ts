import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "복구 검증과 예방: 기본 역할을 구분한다.",
    "Recovery verification and prevention: Distinguish basic roles."
  ],
  "example": "restore → user journeys + error/latency window\nfollow-up: owner + due date + reproducible verification",
  "questions": [
    {
      "prompt": [
        "복구 기준의 역할은?",
        "What is the role of recovery criteria?"
      ],
      "choices": [
        [
          "사용자 기능이 회복됐는지 판단하는 조건이다",
          "Conditions for deciding whether user functionality has recovered"
        ],
        [
          "일시적 개선과 지속 회복을 구분한다",
          "Distinguish brief improvement from sustained recovery"
        ],
        [
          "회복 용량 안에서 트래픽을 단계적으로 늘린다",
          "Increase traffic in steps within recovered capacity"
        ],
        [
          "개선 작업의 담당자와 완료 증거를 정한다",
          "Assign improvement owners and completion evidence"
        ]
      ],
      "explanation": [
        "사용자 기능이 회복됐는지 판단하는 조건이다. 인프라 상태와 사용자 결과는 별도로 확인해야 한다",
        "Conditions for deciding whether user functionality has recovered. Infrastructure health and user outcomes require separate verification"
      ],
      "concept": "platform-harbor-guardian/recovery-criteria",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "관측 구간의 역할은?",
        "What is the role of a recovery observation window?"
      ],
      "choices": [
        [
          "일시적 개선과 지속 회복을 구분한다",
          "Distinguish brief improvement from sustained recovery"
        ],
        [
          "기록과 실제 업무 결과의 일치를 확인한다",
          "Check agreement between records and business outcomes"
        ],
        [
          "코드·설정·데이터의 조합이 동작하는지 확인한다",
          "Check that code, configuration and data work together"
        ],
        [
          "기존 실패가 다시 생기는지 자동 확인한다",
          "Automatically check whether an earlier failure returns"
        ]
      ],
      "explanation": [
        "일시적 개선과 지속 회복을 구분한다. 관측 길이는 실패 특성과 트래픽을 반영해야 한다",
        "Distinguish brief improvement from sustained recovery. Observation duration should reflect failure behavior and traffic conditions"
      ],
      "concept": "platform-harbor-guardian/recovery-observation-window",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "데이터 대조의 역할은?",
        "What is the role of data reconciliation?"
      ],
      "choices": [
        [
          "기록과 실제 업무 결과의 일치를 확인한다",
          "Check agreement between records and business outcomes"
        ],
        [
          "회복 용량 안에서 트래픽을 단계적으로 늘린다",
          "Increase traffic in steps within recovered capacity"
        ],
        [
          "행동 당시의 정보와 시스템 조건을 분석한다",
          "Analyze information and system conditions available at the time"
        ],
        [
          "절차와 복구 능력을 안전하게 연습한다",
          "Practice recovery procedures and capability safely"
        ]
      ],
      "explanation": [
        "기록과 실제 업무 결과의 일치를 확인한다. 합계가 같아도 개별 누락과 중복이 서로 상쇄될 수 있다",
        "Check agreement between records and business outcomes. Equal totals can conceal offsetting missing and duplicate transactions"
      ],
      "concept": "platform-harbor-guardian/data-reconciliation",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "점진적 재개의 역할은?",
        "What is the role of gradual traffic restoration?"
      ],
      "choices": [
        [
          "회복 용량 안에서 트래픽을 단계적으로 늘린다",
          "Increase traffic in steps within recovered capacity"
        ],
        [
          "코드·설정·데이터의 조합이 동작하는지 확인한다",
          "Check that code, configuration and data work together"
        ],
        [
          "개선 작업의 담당자와 완료 증거를 정한다",
          "Assign improvement owners and completion evidence"
        ],
        [
          "회복 후 남은 제약과 후속 감시를 공유한다",
          "Share remaining limitations and follow-up monitoring after recovery"
        ]
      ],
      "explanation": [
        "회복 용량 안에서 트래픽을 단계적으로 늘린다. 대기열 소진 자체가 새 요청을 굶기지 않도록 해야 한다",
        "Increase traffic in steps within recovered capacity. Draining a backlog must not starve new requests"
      ],
      "concept": "platform-harbor-guardian/gradual-traffic-restoration",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "복구 시 버전 호환성의 역할은?",
        "What is the role of version compatibility during recovery?"
      ],
      "choices": [
        [
          "코드·설정·데이터의 조합이 동작하는지 확인한다",
          "Check that code, configuration and data work together"
        ],
        [
          "행동 당시의 정보와 시스템 조건을 분석한다",
          "Analyze information and system conditions available at the time"
        ],
        [
          "기존 실패가 다시 생기는지 자동 확인한다",
          "Automatically check whether an earlier failure returns"
        ],
        [
          "사용자 기능이 회복됐는지 판단하는 조건이다",
          "Conditions for deciding whether user functionality has recovered"
        ]
      ],
      "explanation": [
        "코드·설정·데이터의 조합이 동작하는지 확인한다. 배포 이력의 이전 항목이 현재 데이터와 호환된다는 보장은 없다",
        "Check that code, configuration and data work together. An earlier deployment entry is not guaranteed to be compatible with current data"
      ],
      "concept": "platform-harbor-guardian/version-compatibility-during-recovery",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "비난 없는 검토의 역할은?",
        "What is the role of a blameless review?"
      ],
      "choices": [
        [
          "행동 당시의 정보와 시스템 조건을 분석한다",
          "Analyze information and system conditions available at the time"
        ],
        [
          "개선 작업의 담당자와 완료 증거를 정한다",
          "Assign improvement owners and completion evidence"
        ],
        [
          "절차와 복구 능력을 안전하게 연습한다",
          "Practice recovery procedures and capability safely"
        ],
        [
          "일시적 개선과 지속 회복을 구분한다",
          "Distinguish brief improvement from sustained recovery"
        ]
      ],
      "explanation": [
        "행동 당시의 정보와 시스템 조건을 분석한다. 책임 있는 개선은 개인 비난 대신 실패를 허용한 조건을 다룬다",
        "Analyze information and system conditions available at the time. Accountable improvement addresses conditions permitting failure rather than personal blame"
      ],
      "concept": "platform-harbor-guardian/blameless-review",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "후속 조치 소유권의 역할은?",
        "What is the role of follow-up ownership?"
      ],
      "choices": [
        [
          "개선 작업의 담당자와 완료 증거를 정한다",
          "Assign improvement owners and completion evidence"
        ],
        [
          "기존 실패가 다시 생기는지 자동 확인한다",
          "Automatically check whether an earlier failure returns"
        ],
        [
          "회복 후 남은 제약과 후속 감시를 공유한다",
          "Share remaining limitations and follow-up monitoring after recovery"
        ],
        [
          "기록과 실제 업무 결과의 일치를 확인한다",
          "Check agreement between records and business outcomes"
        ]
      ],
      "explanation": [
        "개선 작업의 담당자와 완료 증거를 정한다. 완료 표시는 예방 효과의 증거와 연결돼야 한다",
        "Assign improvement owners and completion evidence. Completion status should be linked to evidence of preventive effect"
      ],
      "concept": "platform-harbor-guardian/follow-up-ownership",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "재발 방지 시험의 역할은?",
        "What is the role of a regression test?"
      ],
      "choices": [
        [
          "기존 실패가 다시 생기는지 자동 확인한다",
          "Automatically check whether an earlier failure returns"
        ],
        [
          "절차와 복구 능력을 안전하게 연습한다",
          "Practice recovery procedures and capability safely"
        ],
        [
          "사용자 기능이 회복됐는지 판단하는 조건이다",
          "Conditions for deciding whether user functionality has recovered"
        ],
        [
          "회복 용량 안에서 트래픽을 단계적으로 늘린다",
          "Increase traffic in steps within recovered capacity"
        ]
      ],
      "explanation": [
        "기존 실패가 다시 생기는지 자동 확인한다. 결함을 잡지 못하는 통과 시험은 해당 재발 방지의 증거가 아니다",
        "Automatically check whether an earlier failure returns. A passing test that cannot expose the defect does not demonstrate prevention"
      ],
      "concept": "platform-harbor-guardian/regression-test",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "복구 훈련의 역할은?",
        "What is the role of a recovery drill?"
      ],
      "choices": [
        [
          "절차와 복구 능력을 안전하게 연습한다",
          "Practice recovery procedures and capability safely"
        ],
        [
          "회복 후 남은 제약과 후속 감시를 공유한다",
          "Share remaining limitations and follow-up monitoring after recovery"
        ],
        [
          "일시적 개선과 지속 회복을 구분한다",
          "Distinguish brief improvement from sustained recovery"
        ],
        [
          "코드·설정·데이터의 조합이 동작하는지 확인한다",
          "Check that code, configuration and data work together"
        ]
      ],
      "explanation": [
        "절차와 복구 능력을 안전하게 연습한다. 문서와 백업은 실제 복구 실행의 검증을 대신하지 못한다",
        "Practice recovery procedures and capability safely. Instructions and backups do not replace verification through an actual recovery exercise"
      ],
      "concept": "platform-harbor-guardian/recovery-drill",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "잔여 위험 전달의 역할은?",
        "What is the role of communicating residual risk?"
      ],
      "choices": [
        [
          "회복 후 남은 제약과 후속 감시를 공유한다",
          "Share remaining limitations and follow-up monitoring after recovery"
        ],
        [
          "사용자 기능이 회복됐는지 판단하는 조건이다",
          "Conditions for deciding whether user functionality has recovered"
        ],
        [
          "기록과 실제 업무 결과의 일치를 확인한다",
          "Check agreement between records and business outcomes"
        ],
        [
          "행동 당시의 정보와 시스템 조건을 분석한다",
          "Analyze information and system conditions available at the time"
        ]
      ],
      "explanation": [
        "회복 후 남은 제약과 후속 감시를 공유한다. 회복 선언의 범위가 실제 남은 작업을 숨기지 않아야 한다",
        "Share remaining limitations and follow-up monitoring after recovery. The scope of a recovery declaration must not hide remaining work"
      ],
      "concept": "platform-harbor-guardian/communicating-residual-risk",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    }
  ]
} satisfies AuthoredLesson;
