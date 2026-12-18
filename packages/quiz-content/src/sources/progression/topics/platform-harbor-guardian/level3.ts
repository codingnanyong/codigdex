import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "복구 검증과 예방: 관측 증거로 가능한 원인을 좁힌다.",
    "Recovery verification and prevention: Narrow explanations using observed evidence."
  ],
  "example": "restore → user journeys + error/latency window\nfollow-up: owner + due date + reproducible verification",
  "questions": [
    {
      "prompt": [
        "대시보드는 초록색인데 지역 B 실패율은 20%다. 무엇이 확인되는가?",
        "The dashboard is green but region B has a 20% failure rate. What is established?"
      ],
      "choices": [
        [
          "전체 표시가 지역별 잔여 피해를 가린다",
          "The aggregate display hides remaining regional impact"
        ],
        [
          "지역 A 성공이 모든 지역을 보장한다",
          "Region A success guarantees all regions"
        ],
        [
          "지역 B는 영향 범위에 포함되지 않는다",
          "Region B is outside the impact scope"
        ],
        [
          "초록 표시는 실제 실패를 반증한다",
          "A green display disproves real failures"
        ]
      ],
      "explanation": [
        "전체 표시가 지역별 잔여 피해를 가린다. 인프라 상태와 사용자 결과는 별도로 확인해야 한다",
        "The aggregate display hides remaining regional impact. Infrastructure health and user outcomes require separate verification"
      ],
      "concept": "platform-harbor-guardian/recovery-criteria",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "롤백 뒤 2분 정상, 8분 뒤 같은 오류가 재발했다. 무엇이 드러나는가?",
        "Two healthy minutes follow rollback, then the same error returns eight minutes later. What is evident?"
      ],
      "choices": [
        [
          "짧은 정상 구간이 지속 복구를 입증하지 못했다",
          "The brief healthy interval did not establish sustained recovery"
        ],
        [
          "첫 2분이 지속 복구를 증명했다",
          "The first two minutes proved sustained recovery"
        ],
        [
          "재발은 반드시 무관한 새 장애다",
          "Recurrence must be unrelated"
        ],
        [
          "오류 관측보다 배포 상태가 우선이다",
          "Deployment state overrides error observations"
        ]
      ],
      "explanation": [
        "짧은 정상 구간이 지속 복구를 입증하지 못했다. 관측 길이는 실패 특성과 트래픽을 반영해야 한다",
        "The brief healthy interval did not establish sustained recovery. Observation duration should reflect failure behavior and traffic conditions"
      ],
      "concept": "platform-harbor-guardian/recovery-observation-window",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "HTTP 성공률은 정상이나 두 결제에 주문이 없다. 무엇이 확인되는가?",
        "HTTP success is normal but two payments have no orders. What is established?"
      ],
      "choices": [
        [
          "응답 성공만으로 데이터 일관성을 보장하지 못한다",
          "Response success does not guarantee data consistency"
        ],
        [
          "HTTP 성공이 모든 데이터의 일치를 증명했다",
          "HTTP success proved all data consistency"
        ],
        [
          "두 누락은 합계가 같으면 무시 가능하다",
          "Two missing outcomes are irrelevant if totals match"
        ],
        [
          "결제와 주문은 대조할 수 없다",
          "Payments and orders cannot be reconciled"
        ]
      ],
      "explanation": [
        "응답 성공만으로 데이터 일관성을 보장하지 못한다. 합계가 같아도 개별 누락과 중복이 서로 상쇄될 수 있다",
        "Response success does not guarantee data consistency. Equal totals can conceal offsetting missing and duplicate transactions"
      ],
      "concept": "platform-harbor-guardian/data-reconciliation",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "트래픽 25%에서 정상, 50%에서 대기열 급증이다. 근거 있는 해석은?",
        "At 25% traffic the service is healthy; at 50% queues surge. Which interpretation is supported?"
      ],
      "choices": [
        [
          "현재 조건에서 50% 부하는 회복 용량을 넘을 수 있다",
          "At current conditions, 50% load may exceed recovered capacity"
        ],
        [
          "50%에서 정상 용량이 충분함이 증명됐다",
          "50% load proved capacity sufficient"
        ],
        [
          "25% 성공이면 100%도 보장된다",
          "25% success guarantees 100%"
        ],
        [
          "큐 증가는 복구와 무관하다",
          "Queue growth is unrelated to recovery"
        ]
      ],
      "explanation": [
        "현재 조건에서 50% 부하는 회복 용량을 넘을 수 있다. 대기열 소진 자체가 새 요청을 굶기지 않도록 해야 한다",
        "At current conditions, 50% load may exceed recovered capacity. Draining a backlog must not starve new requests"
      ],
      "concept": "platform-harbor-guardian/gradual-traffic-restoration",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "이전 이미지로 되돌리자 쓰기만 실패한다. 무엇을 우선 조사할까?",
        "After restoring the old image, only writes fail. What should be investigated first?"
      ],
      "choices": [
        [
          "현재 스키마·설정과 구 코드의 쓰기 계약을 대조한다",
          "Compare the current schema and settings with the old code's write contract"
        ],
        [
          "구 이미지 자체가 반드시 손상됐다",
          "The old image must be corrupted"
        ],
        [
          "현재 데이터는 검증에서 제외해도 된다",
          "Current data can be excluded"
        ],
        [
          "배포 성공이 쓰기 호환성을 보장한다",
          "Deployment success guarantees write compatibility"
        ]
      ],
      "explanation": [
        "현재 스키마·설정과 구 코드의 쓰기 계약을 대조한다. 배포 이력의 이전 항목이 현재 데이터와 호환된다는 보장은 없다",
        "Compare the current schema and settings with the old code's write contract. An earlier deployment entry is not guaranteed to be compatible with current data"
      ],
      "concept": "platform-harbor-guardian/version-compatibility-during-recovery",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "검토 문서는 사람 이름만 적고 경보 누락은 다루지 않는다. 어떤 한계가 있는가?",
        "The review names a person but ignores missing alerts. What limitation follows?"
      ],
      "choices": [
        [
          "시스템 차원의 기여 요인을 놓친다",
          "It misses system-level contributing factors"
        ],
        [
          "기여 요인이 모두 검토됐다",
          "All contributing factors were reviewed"
        ],
        [
          "이름 기록만으로 재발 방지가 확인됐다",
          "Recording a name verified prevention"
        ],
        [
          "경보 누락은 원인 분석 범위 밖이다",
          "Missing alerts are outside causal analysis"
        ]
      ],
      "explanation": [
        "시스템 차원의 기여 요인을 놓친다. 책임 있는 개선은 개인 비난 대신 실패를 허용한 조건을 다룬다",
        "It misses system-level contributing factors. Accountable improvement addresses conditions permitting failure rather than personal blame"
      ],
      "concept": "platform-harbor-guardian/blameless-review",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "조치가 완료로 표시됐지만 검증 기록이 없다. 무엇을 알 수 없는가?",
        "An action is marked complete but has no verification record. What remains unknown?"
      ],
      "choices": [
        [
          "의도한 실패를 실제로 탐지하는지는 확인되지 않았다",
          "Whether it detects the intended failure is unverified"
        ],
        [
          "완료 표시는 탐지를 자동 증명한다",
          "A completion flag automatically proves detection"
        ],
        [
          "검증 기록은 담당자 존재로 대체된다",
          "Ownership substitutes for verification evidence"
        ],
        [
          "경보 설정이 저장되면 오류가 사라진다",
          "Saved alert configuration removes failures"
        ]
      ],
      "explanation": [
        "의도한 실패를 실제로 탐지하는지는 확인되지 않았다. 완료 표시는 예방 효과의 증거와 연결돼야 한다",
        "Whether it detects the intended failure is unverified. Completion status should be linked to evidence of preventive effect"
      ],
      "concept": "platform-harbor-guardian/follow-up-ownership",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "정상 설정 시험만 통과하고 빈 설정은 다시 실패한다. 무엇이 부족한가?",
        "Normal-configuration tests pass but empty configuration fails again. What is missing?"
      ],
      "choices": [
        [
          "실제 장애 경계 조건의 시험 범위가 부족하다",
          "Coverage of the actual failure boundary is missing"
        ],
        [
          "정상 입력 통과가 빈 설정도 보장한다",
          "Passing valid inputs covers empty configuration"
        ],
        [
          "실제 장애 경계는 재현할 필요 없다",
          "The incident boundary need not be reproduced"
        ],
        [
          "빈 설정 실패는 회귀와 무관하다",
          "Empty-configuration failure is unrelated to regression"
        ]
      ],
      "explanation": [
        "실제 장애 경계 조건의 시험 범위가 부족하다. 결함을 잡지 못하는 통과 시험은 해당 재발 방지의 증거가 아니다",
        "Coverage of the actual failure boundary is missing. A passing test that cannot expose the defect does not demonstrate prevention"
      ],
      "concept": "platform-harbor-guardian/regression-test",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "복원 파일은 있지만 암호화 키 접근이 막혔다. 무엇이 확인되는가?",
        "A restore file exists but its encryption key is inaccessible. What is established?"
      ],
      "choices": [
        [
          "파일 존재만으로 복원 가능성이 입증되지 않는다",
          "File existence alone does not establish recoverability"
        ],
        [
          "파일 존재가 복원 능력을 보장한다",
          "File existence guarantees restoration"
        ],
        [
          "키 접근 없이도 복호화는 보장된다",
          "Decryption is guaranteed without key access"
        ],
        [
          "복원 파일이 있으면 훈련은 불필요하다",
          "A restore file makes drills unnecessary"
        ]
      ],
      "explanation": [
        "파일 존재만으로 복원 가능성이 입증되지 않는다. 문서와 백업은 실제 복구 실행의 검증을 대신하지 못한다",
        "File existence alone does not establish recoverability. Instructions and backups do not replace verification through an actual recovery exercise"
      ],
      "concept": "platform-harbor-guardian/recovery-drill",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "완료 공지 뒤 지연 알림 문의가 계속된다. 무엇이 드러나는가?",
        "Questions about delayed notifications continue after a closure notice. What is evident?"
      ],
      "choices": [
        [
          "종료 범위와 잔여 영향 전달을 점검해야 한다",
          "Closure scope and communication of remaining impact need review"
        ],
        [
          "종료 메시지가 모든 잔여 영향을 제거했다",
          "The notice eliminated all remaining impact"
        ],
        [
          "문의는 실제 적체와 무관하다고 확정됐다",
          "Questions are proven unrelated to backlog"
        ],
        [
          "주요 기능 회복은 모든 작업 완료와 같다",
          "Core recovery equals completion of all work"
        ]
      ],
      "explanation": [
        "종료 범위와 잔여 영향 전달을 점검해야 한다. 회복 선언의 범위가 실제 남은 작업을 숨기지 않아야 한다",
        "Closure scope and communication of remaining impact need review. The scope of a recovery declaration must not hide remaining work"
      ],
      "concept": "platform-harbor-guardian/communicating-residual-risk",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    }
  ]
} satisfies AuthoredLesson;
