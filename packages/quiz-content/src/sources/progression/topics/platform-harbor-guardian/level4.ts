import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "복구 검증과 예방: 경계와 실패 조건을 검증한다.",
    "Recovery verification and prevention: Verify boundaries and failure conditions."
  ],
  "example": "restore → user journeys + error/latency window\nfollow-up: owner + due date + reproducible verification",
  "questions": [
    {
      "prompt": [
        "지역 A 결제만 성공했다. A·B·C가 영향받은 장애에서 복구 검증의 공백은?",
        "Only region A checkout passed. What recovery coverage is missing for an incident affecting A, B and C?"
      ],
      "choices": [
        [
          "영향받은 각 지역에서 대표 사용자 거래를 수행한다",
          "Execute representative user transactions in every affected region"
        ],
        [
          "정상 트래픽에서 다음 실행 주기까지 실패와 지연을 관측한다",
          "Observe failures and latency through the next execution cycle under normal traffic"
        ],
        [
          "단계별 부하에서 대기열·지연·오류와 중단 기준을 확인한다",
          "Check queues, latency, errors and stop thresholds at each load step"
        ],
        [
          "동일 실패를 안전하게 주입해 새 경보가 담당자에게 도달하는지 본다",
          "Safely inject the same failure and check that the new alert reaches its owner"
        ]
      ],
      "explanation": [
        "영향받은 각 지역에서 대표 사용자 거래를 수행한다. 인프라 상태와 사용자 결과는 별도로 확인해야 한다",
        "Execute representative user transactions in every affected region. Infrastructure health and user outcomes require separate verification"
      ],
      "concept": "platform-harbor-guardian/recovery-criteria",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "10분마다 실패하던 작업을 복구 뒤 1분만 봤다. 빠진 지속성 검증은?",
        "A job that failed every ten minutes was observed for only one minute after recovery. What persistence check is missing?"
      ],
      "choices": [
        [
          "정상 트래픽에서 다음 실행 주기까지 실패와 지연을 관측한다",
          "Observe failures and latency through the next execution cycle under normal traffic"
        ],
        [
          "동일 기간의 결제·주문·재고를 거래 키로 대조한다",
          "Reconcile payments, orders and inventory by transaction key over one period"
        ],
        [
          "구 코드와 현재 데이터 사본에서 읽기·쓰기 회귀 시험을 실행한다",
          "Run read and write regression tests using old code and a current data copy"
        ],
        [
          "결함 버전에서 실패하고 수정 버전에서 통과하는지 본다",
          "Check that it fails on the defective version and passes on the fix"
        ]
      ],
      "explanation": [
        "정상 트래픽에서 다음 실행 주기까지 실패와 지연을 관측한다. 관측 길이는 실패 특성과 트래픽을 반영해야 한다",
        "Observe failures and latency through the next execution cycle under normal traffic. Observation duration should reflect failure behavior and traffic conditions"
      ],
      "concept": "platform-harbor-guardian/recovery-observation-window",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "결제·주문 총합만 같고 거래 키는 대조하지 않았다. 부분 성공의 빠진 검증은?",
        "Payment and order totals match, but transaction keys were not reconciled. What partial-success check is missing?"
      ],
      "choices": [
        [
          "동일 기간의 결제·주문·재고를 거래 키로 대조한다",
          "Reconcile payments, orders and inventory by transaction key over one period"
        ],
        [
          "단계별 부하에서 대기열·지연·오류와 중단 기준을 확인한다",
          "Check queues, latency, errors and stop thresholds at each load step"
        ],
        [
          "각 기여 요인에 대응하는 개선과 검증 방법을 추적한다",
          "Trace each contributing factor to an improvement and verification method"
        ],
        [
          "백업으로 별도 환경을 복원하고 데이터 일관성과 읽기·쓰기를 검사한다",
          "Restore a backup in a separate environment and test data consistency, reads and writes"
        ]
      ],
      "explanation": [
        "동일 기간의 결제·주문·재고를 거래 키로 대조한다. 합계가 같아도 개별 누락과 중복이 서로 상쇄될 수 있다",
        "Reconcile payments, orders and inventory by transaction key over one period. Equal totals can conceal offsetting missing and duplicate transactions"
      ],
      "concept": "platform-harbor-guardian/data-reconciliation",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "25% 부하에서 정상만 확인했다. 50% 재개 전 빠진 검증은?",
        "Only healthy behavior at 25% load was checked. What verification is missing before resuming at 50%?"
      ],
      "choices": [
        [
          "단계별 부하에서 대기열·지연·오류와 중단 기준을 확인한다",
          "Check queues, latency, errors and stop thresholds at each load step"
        ],
        [
          "구 코드와 현재 데이터 사본에서 읽기·쓰기 회귀 시험을 실행한다",
          "Run read and write regression tests using old code and a current data copy"
        ],
        [
          "동일 실패를 안전하게 주입해 새 경보가 담당자에게 도달하는지 본다",
          "Safely inject the same failure and check that the new alert reaches its owner"
        ],
        [
          "공지의 범위를 실제 미처리 작업과 사용자별 영향에 대조한다",
          "Compare the notice's scope with actual pending work and per-user impact"
        ]
      ],
      "explanation": [
        "단계별 부하에서 대기열·지연·오류와 중단 기준을 확인한다. 대기열 소진 자체가 새 요청을 굶기지 않도록 해야 한다",
        "Check queues, latency, errors and stop thresholds at each load step. Draining a backlog must not starve new requests"
      ],
      "concept": "platform-harbor-guardian/gradual-traffic-restoration",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "구 이미지가 시작되는 것만 확인했고 현재 스키마 쓰기는 안 했다. 복구 조합의 공백은?",
        "Only old-image startup passed; writes to the current schema were not tested. What recovery-pair check is missing?"
      ],
      "choices": [
        [
          "구 코드와 현재 데이터 사본에서 읽기·쓰기 회귀 시험을 실행한다",
          "Run read and write regression tests using old code and a current data copy"
        ],
        [
          "각 기여 요인에 대응하는 개선과 검증 방법을 추적한다",
          "Trace each contributing factor to an improvement and verification method"
        ],
        [
          "결함 버전에서 실패하고 수정 버전에서 통과하는지 본다",
          "Check that it fails on the defective version and passes on the fix"
        ],
        [
          "영향받은 각 지역에서 대표 사용자 거래를 수행한다",
          "Execute representative user transactions in every affected region"
        ]
      ],
      "explanation": [
        "구 코드와 현재 데이터 사본에서 읽기·쓰기 회귀 시험을 실행한다. 배포 이력의 이전 항목이 현재 데이터와 호환된다는 보장은 없다",
        "Run read and write regression tests using old code and a current data copy. An earlier deployment entry is not guaranteed to be compatible with current data"
      ],
      "concept": "platform-harbor-guardian/version-compatibility-during-recovery",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "검토 문서는 원인을 적었지만 개선 증거는 없다. 실행 가능성 검증은?",
        "A review lists causes but no improvement evidence. Which check verifies actionability?"
      ],
      "choices": [
        [
          "각 기여 요인에 대응하는 개선과 검증 방법을 추적한다",
          "Trace each contributing factor to an improvement and verification method"
        ],
        [
          "동일 실패를 안전하게 주입해 새 경보가 담당자에게 도달하는지 본다",
          "Safely inject the same failure and check that the new alert reaches its owner"
        ],
        [
          "백업으로 별도 환경을 복원하고 데이터 일관성과 읽기·쓰기를 검사한다",
          "Restore a backup in a separate environment and test data consistency, reads and writes"
        ],
        [
          "정상 트래픽에서 다음 실행 주기까지 실패와 지연을 관측한다",
          "Observe failures and latency through the next execution cycle under normal traffic"
        ]
      ],
      "explanation": [
        "각 기여 요인에 대응하는 개선과 검증 방법을 추적한다. 책임 있는 개선은 개인 비난 대신 실패를 허용한 조건을 다룬다",
        "Trace each contributing factor to an improvement and verification method. Accountable improvement addresses conditions permitting failure rather than personal blame"
      ],
      "concept": "platform-harbor-guardian/blameless-review",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "경보 설정 저장만 완료됐다. 실제 탐지 효과를 검증하려면?",
        "Alert-configuration saving is complete. What verifies actual detection effectiveness?"
      ],
      "choices": [
        [
          "동일 실패를 안전하게 주입해 새 경보가 담당자에게 도달하는지 본다",
          "Safely inject the same failure and check that the new alert reaches its owner"
        ],
        [
          "결함 버전에서 실패하고 수정 버전에서 통과하는지 본다",
          "Check that it fails on the defective version and passes on the fix"
        ],
        [
          "공지의 범위를 실제 미처리 작업과 사용자별 영향에 대조한다",
          "Compare the notice's scope with actual pending work and per-user impact"
        ],
        [
          "동일 기간의 결제·주문·재고를 거래 키로 대조한다",
          "Reconcile payments, orders and inventory by transaction key over one period"
        ]
      ],
      "explanation": [
        "동일 실패를 안전하게 주입해 새 경보가 담당자에게 도달하는지 본다. 완료 표시는 예방 효과의 증거와 연결돼야 한다",
        "Safely inject the same failure and check that the new alert reaches its owner. Completion status should be linked to evidence of preventive effect"
      ],
      "concept": "platform-harbor-guardian/follow-up-ownership",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "수정 버전에서만 시험이 통과했다. 그 시험이 원래 결함을 잡는지 확인할 것은?",
        "The test passes only on the fixed version. What verifies that it detects the original defect?"
      ],
      "choices": [
        [
          "결함 버전에서 실패하고 수정 버전에서 통과하는지 본다",
          "Check that it fails on the defective version and passes on the fix"
        ],
        [
          "백업으로 별도 환경을 복원하고 데이터 일관성과 읽기·쓰기를 검사한다",
          "Restore a backup in a separate environment and test data consistency, reads and writes"
        ],
        [
          "영향받은 각 지역에서 대표 사용자 거래를 수행한다",
          "Execute representative user transactions in every affected region"
        ],
        [
          "단계별 부하에서 대기열·지연·오류와 중단 기준을 확인한다",
          "Check queues, latency, errors and stop thresholds at each load step"
        ]
      ],
      "explanation": [
        "결함 버전에서 실패하고 수정 버전에서 통과하는지 본다. 결함을 잡지 못하는 통과 시험은 해당 재발 방지의 증거가 아니다",
        "Check that it fails on the defective version and passes on the fix. A passing test that cannot expose the defect does not demonstrate prevention"
      ],
      "concept": "platform-harbor-guardian/regression-test",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "백업 파일 목록만 확인했다. 암호화 키까지 포함한 복원 능력의 빠진 검증은?",
        "Only the backup-file list was checked. What verification of restore capability, including encryption keys, is missing?"
      ],
      "choices": [
        [
          "백업으로 별도 환경을 복원하고 데이터 일관성과 읽기·쓰기를 검사한다",
          "Restore a backup in a separate environment and test data consistency, reads and writes"
        ],
        [
          "공지의 범위를 실제 미처리 작업과 사용자별 영향에 대조한다",
          "Compare the notice's scope with actual pending work and per-user impact"
        ],
        [
          "정상 트래픽에서 다음 실행 주기까지 실패와 지연을 관측한다",
          "Observe failures and latency through the next execution cycle under normal traffic"
        ],
        [
          "구 코드와 현재 데이터 사본에서 읽기·쓰기 회귀 시험을 실행한다",
          "Run read and write regression tests using old code and a current data copy"
        ]
      ],
      "explanation": [
        "백업으로 별도 환경을 복원하고 데이터 일관성과 읽기·쓰기를 검사한다. 문서와 백업은 실제 복구 실행의 검증을 대신하지 못한다",
        "Restore a backup in a separate environment and test data consistency, reads and writes. Instructions and backups do not replace verification through an actual recovery exercise"
      ],
      "concept": "platform-harbor-guardian/recovery-drill",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "종료 공지는 보냈지만 미처리 알림이 남았다. 공지 정확성을 검증할 것은?",
        "A closure notice was sent while notifications remain pending. What verifies the notice's accuracy?"
      ],
      "choices": [
        [
          "공지의 범위를 실제 미처리 작업과 사용자별 영향에 대조한다",
          "Compare the notice's scope with actual pending work and per-user impact"
        ],
        [
          "영향받은 각 지역에서 대표 사용자 거래를 수행한다",
          "Execute representative user transactions in every affected region"
        ],
        [
          "동일 기간의 결제·주문·재고를 거래 키로 대조한다",
          "Reconcile payments, orders and inventory by transaction key over one period"
        ],
        [
          "각 기여 요인에 대응하는 개선과 검증 방법을 추적한다",
          "Trace each contributing factor to an improvement and verification method"
        ]
      ],
      "explanation": [
        "공지의 범위를 실제 미처리 작업과 사용자별 영향에 대조한다. 회복 선언의 범위가 실제 남은 작업을 숨기지 않아야 한다",
        "Compare the notice's scope with actual pending work and per-user impact. The scope of a recovery declaration must not hide remaining work"
      ],
      "concept": "platform-harbor-guardian/communicating-residual-risk",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    }
  ]
} satisfies AuthoredLesson;
