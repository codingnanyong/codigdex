import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "복구 검증과 예방: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Recovery verification and prevention: Combine constraints into an action and verification plan."
  ],
  "example": "restore → user journeys + error/latency window\nfollow-up: owner + due date + reproducible verification",
  "questions": [
    {
      "prompt": [
        "일부 지역만 회복됐고 고객은 여러 지역에 있다. 종료 전 계획은?",
        "Only some regions recovered and customers span regions. What should happen before closure?"
      ],
      "choices": [
        [
          "지역별 성공·오류·지연을 확인하고 미회복 지역 조치를 계속한다",
          "Verify success, errors and latency by region and continue mitigation where needed"
        ],
        [
          "대표 부하 시험과 충분한 관측을 결합하고 잔여 불확실성을 기록한다",
          "Combine representative load tests with an adequate window and record remaining uncertainty"
        ],
        [
          "대기열 처리량을 제한하고 새 요청 여유를 유지하며 지연·적체 감소를 확인한다",
          "Limit backlog processing, preserve headroom for new requests and verify latency and backlog reduction"
        ],
        [
          "위험 기준으로 우선순위를 정하고 각 조치에 담당자와 합격 증거를 붙인다",
          "Prioritize by risk and attach an owner and acceptance evidence to each action"
        ]
      ],
      "explanation": [
        "지역별 성공·오류·지연을 확인하고 미회복 지역 조치를 계속한다. 인프라 상태와 사용자 결과는 별도로 확인해야 한다",
        "Verify success, errors and latency by region and continue mitigation where needed. Infrastructure health and user outcomes require separate verification"
      ],
      "concept": "platform-harbor-guardian/recovery-criteria",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "사용량이 적은 밤에 복구됐다. 다음 피크를 기다리기 어렵다면 계획은?",
        "Recovery occurs overnight with little traffic. Waiting for the next peak is difficult. Which plan fits?"
      ],
      "choices": [
        [
          "대표 부하 시험과 충분한 관측을 결합하고 잔여 불확실성을 기록한다",
          "Combine representative load tests with an adequate window and record remaining uncertainty"
        ],
        [
          "차이를 먼저 식별하고 멱등 재처리 후 거래별 최종 상태를 대조한다",
          "Identify discrepancies first, replay idempotently, then reconcile each final transaction state"
        ],
        [
          "호환되는 복구 조합을 사전 시험하고 데이터 보존과 주요 쓰기를 검증한다",
          "Pretest a compatible recovery combination and verify data preservation and key writes"
        ],
        [
          "실제 설정 계약을 통합 시험에 포함하고 결함·수정 버전 양쪽에서 검증한다",
          "Include the real configuration contract in integration tests and verify both defective and fixed versions"
        ]
      ],
      "explanation": [
        "대표 부하 시험과 충분한 관측을 결합하고 잔여 불확실성을 기록한다. 관측 길이는 실패 특성과 트래픽을 반영해야 한다",
        "Combine representative load tests with an adequate window and record remaining uncertainty. Observation duration should reflect failure behavior and traffic conditions"
      ],
      "concept": "platform-harbor-guardian/recovery-observation-window",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "재처리 후보가 많고 중복 결제가 위험하다. 계획은?",
        "Many transactions need replay and duplicate charging is dangerous. Which plan fits?"
      ],
      "choices": [
        [
          "차이를 먼저 식별하고 멱등 재처리 후 거래별 최종 상태를 대조한다",
          "Identify discrepancies first, replay idempotently, then reconcile each final transaction state"
        ],
        [
          "대기열 처리량을 제한하고 새 요청 여유를 유지하며 지연·적체 감소를 확인한다",
          "Limit backlog processing, preserve headroom for new requests and verify latency and backlog reduction"
        ],
        [
          "당시 맥락을 수집하고 보호 장치 개선의 담당자와 재현 시험을 정한다",
          "Collect the context and assign owners and reproduction tests for safeguards"
        ],
        [
          "병목 단계를 개선하고 같은 규모의 복원 훈련으로 목표 충족을 재측정한다",
          "Improve bottleneck stages and repeat a comparable restore drill to remeasure the target"
        ]
      ],
      "explanation": [
        "차이를 먼저 식별하고 멱등 재처리 후 거래별 최종 상태를 대조한다. 합계가 같아도 개별 누락과 중복이 서로 상쇄될 수 있다",
        "Identify discrepancies first, replay idempotently, then reconcile each final transaction state. Equal totals can conceal offsetting missing and duplicate transactions"
      ],
      "concept": "platform-harbor-guardian/data-reconciliation",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "대기열이 쌓였고 새 요청도 들어온다. 안전한 재개 계획은?",
        "A backlog exists while new requests keep arriving. Which restoration plan is safe?"
      ],
      "choices": [
        [
          "대기열 처리량을 제한하고 새 요청 여유를 유지하며 지연·적체 감소를 확인한다",
          "Limit backlog processing, preserve headroom for new requests and verify latency and backlog reduction"
        ],
        [
          "호환되는 복구 조합을 사전 시험하고 데이터 보존과 주요 쓰기를 검증한다",
          "Pretest a compatible recovery combination and verify data preservation and key writes"
        ],
        [
          "위험 기준으로 우선순위를 정하고 각 조치에 담당자와 합격 증거를 붙인다",
          "Prioritize by risk and attach an owner and acceptance evidence to each action"
        ],
        [
          "핵심 회복과 적체 해소를 구분해 알리고 처리 담당자·진척·완료 증거를 추적한다",
          "Distinguish core recovery from backlog clearance and track its owner, progress and completion evidence"
        ]
      ],
      "explanation": [
        "대기열 처리량을 제한하고 새 요청 여유를 유지하며 지연·적체 감소를 확인한다. 대기열 소진 자체가 새 요청을 굶기지 않도록 해야 한다",
        "Limit backlog processing, preserve headroom for new requests and verify latency and backlog reduction. Draining a backlog must not starve new requests"
      ],
      "concept": "platform-harbor-guardian/gradual-traffic-restoration",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "데이터 변경은 비가역적이고 설정은 되돌릴 수 있다. 계획은?",
        "The data change is irreversible but configuration is reversible. Which plan fits?"
      ],
      "choices": [
        [
          "호환되는 복구 조합을 사전 시험하고 데이터 보존과 주요 쓰기를 검증한다",
          "Pretest a compatible recovery combination and verify data preservation and key writes"
        ],
        [
          "당시 맥락을 수집하고 보호 장치 개선의 담당자와 재현 시험을 정한다",
          "Collect the context and assign owners and reproduction tests for safeguards"
        ],
        [
          "실제 설정 계약을 통합 시험에 포함하고 결함·수정 버전 양쪽에서 검증한다",
          "Include the real configuration contract in integration tests and verify both defective and fixed versions"
        ],
        [
          "지역별 성공·오류·지연을 확인하고 미회복 지역 조치를 계속한다",
          "Verify success, errors and latency by region and continue mitigation where needed"
        ]
      ],
      "explanation": [
        "호환되는 복구 조합을 사전 시험하고 데이터 보존과 주요 쓰기를 검증한다. 배포 이력의 이전 항목이 현재 데이터와 호환된다는 보장은 없다",
        "Pretest a compatible recovery combination and verify data preservation and key writes. An earlier deployment entry is not guaranteed to be compatible with current data"
      ],
      "concept": "platform-harbor-guardian/version-compatibility-during-recovery",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "운영 실수가 있었지만 경고도 없었다. 어떤 검토 계획이 적절한가?",
        "An operator erred and no warning was available. Which review plan fits?"
      ],
      "choices": [
        [
          "당시 맥락을 수집하고 보호 장치 개선의 담당자와 재현 시험을 정한다",
          "Collect the context and assign owners and reproduction tests for safeguards"
        ],
        [
          "위험 기준으로 우선순위를 정하고 각 조치에 담당자와 합격 증거를 붙인다",
          "Prioritize by risk and attach an owner and acceptance evidence to each action"
        ],
        [
          "병목 단계를 개선하고 같은 규모의 복원 훈련으로 목표 충족을 재측정한다",
          "Improve bottleneck stages and repeat a comparable restore drill to remeasure the target"
        ],
        [
          "대표 부하 시험과 충분한 관측을 결합하고 잔여 불확실성을 기록한다",
          "Combine representative load tests with an adequate window and record remaining uncertainty"
        ]
      ],
      "explanation": [
        "당시 맥락을 수집하고 보호 장치 개선의 담당자와 재현 시험을 정한다. 책임 있는 개선은 개인 비난 대신 실패를 허용한 조건을 다룬다",
        "Collect the context and assign owners and reproduction tests for safeguards. Accountable improvement addresses conditions permitting failure rather than personal blame"
      ],
      "concept": "platform-harbor-guardian/blameless-review",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "개선 목록이 많고 인력이 적다. 실행·검증 계획은?",
        "There are many improvements and limited staff. Which execution and verification plan fits?"
      ],
      "choices": [
        [
          "위험 기준으로 우선순위를 정하고 각 조치에 담당자와 합격 증거를 붙인다",
          "Prioritize by risk and attach an owner and acceptance evidence to each action"
        ],
        [
          "실제 설정 계약을 통합 시험에 포함하고 결함·수정 버전 양쪽에서 검증한다",
          "Include the real configuration contract in integration tests and verify both defective and fixed versions"
        ],
        [
          "핵심 회복과 적체 해소를 구분해 알리고 처리 담당자·진척·완료 증거를 추적한다",
          "Distinguish core recovery from backlog clearance and track its owner, progress and completion evidence"
        ],
        [
          "차이를 먼저 식별하고 멱등 재처리 후 거래별 최종 상태를 대조한다",
          "Identify discrepancies first, replay idempotently, then reconcile each final transaction state"
        ]
      ],
      "explanation": [
        "위험 기준으로 우선순위를 정하고 각 조치에 담당자와 합격 증거를 붙인다. 완료 표시는 예방 효과의 증거와 연결돼야 한다",
        "Prioritize by risk and attach an owner and acceptance evidence to each action. Completion status should be linked to evidence of preventive effect"
      ],
      "concept": "platform-harbor-guardian/follow-up-ownership",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "단위 시험은 통과하지만 배포 설정에서만 재현된다. 계획은?",
        "Unit tests pass but the issue reproduces only with deployment settings. Which plan fits?"
      ],
      "choices": [
        [
          "실제 설정 계약을 통합 시험에 포함하고 결함·수정 버전 양쪽에서 검증한다",
          "Include the real configuration contract in integration tests and verify both defective and fixed versions"
        ],
        [
          "병목 단계를 개선하고 같은 규모의 복원 훈련으로 목표 충족을 재측정한다",
          "Improve bottleneck stages and repeat a comparable restore drill to remeasure the target"
        ],
        [
          "지역별 성공·오류·지연을 확인하고 미회복 지역 조치를 계속한다",
          "Verify success, errors and latency by region and continue mitigation where needed"
        ],
        [
          "대기열 처리량을 제한하고 새 요청 여유를 유지하며 지연·적체 감소를 확인한다",
          "Limit backlog processing, preserve headroom for new requests and verify latency and backlog reduction"
        ]
      ],
      "explanation": [
        "실제 설정 계약을 통합 시험에 포함하고 결함·수정 버전 양쪽에서 검증한다. 결함을 잡지 못하는 통과 시험은 해당 재발 방지의 증거가 아니다",
        "Include the real configuration contract in integration tests and verify both defective and fixed versions. A passing test that cannot expose the defect does not demonstrate prevention"
      ],
      "concept": "platform-harbor-guardian/regression-test",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "복구 목표 30분인데 최근 훈련은 45분이다. 계획은?",
        "The recovery target is 30 minutes but the latest drill took 45. Which plan fits?"
      ],
      "choices": [
        [
          "병목 단계를 개선하고 같은 규모의 복원 훈련으로 목표 충족을 재측정한다",
          "Improve bottleneck stages and repeat a comparable restore drill to remeasure the target"
        ],
        [
          "핵심 회복과 적체 해소를 구분해 알리고 처리 담당자·진척·완료 증거를 추적한다",
          "Distinguish core recovery from backlog clearance and track its owner, progress and completion evidence"
        ],
        [
          "대표 부하 시험과 충분한 관측을 결합하고 잔여 불확실성을 기록한다",
          "Combine representative load tests with an adequate window and record remaining uncertainty"
        ],
        [
          "호환되는 복구 조합을 사전 시험하고 데이터 보존과 주요 쓰기를 검증한다",
          "Pretest a compatible recovery combination and verify data preservation and key writes"
        ]
      ],
      "explanation": [
        "병목 단계를 개선하고 같은 규모의 복원 훈련으로 목표 충족을 재측정한다. 문서와 백업은 실제 복구 실행의 검증을 대신하지 못한다",
        "Improve bottleneck stages and repeat a comparable restore drill to remeasure the target. Instructions and backups do not replace verification through an actual recovery exercise"
      ],
      "concept": "platform-harbor-guardian/recovery-drill",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    },
    {
      "prompt": [
        "핵심 경로는 정상이나 이틀치 적체가 남았다. 종료와 후속 운영 계획은?",
        "The critical path is healthy but two days of backlog remain. Which closure and follow-up plan fits?"
      ],
      "choices": [
        [
          "핵심 회복과 적체 해소를 구분해 알리고 처리 담당자·진척·완료 증거를 추적한다",
          "Distinguish core recovery from backlog clearance and track its owner, progress and completion evidence"
        ],
        [
          "지역별 성공·오류·지연을 확인하고 미회복 지역 조치를 계속한다",
          "Verify success, errors and latency by region and continue mitigation where needed"
        ],
        [
          "차이를 먼저 식별하고 멱등 재처리 후 거래별 최종 상태를 대조한다",
          "Identify discrepancies first, replay idempotently, then reconcile each final transaction state"
        ],
        [
          "당시 맥락을 수집하고 보호 장치 개선의 담당자와 재현 시험을 정한다",
          "Collect the context and assign owners and reproduction tests for safeguards"
        ]
      ],
      "explanation": [
        "핵심 회복과 적체 해소를 구분해 알리고 처리 담당자·진척·완료 증거를 추적한다. 회복 선언의 범위가 실제 남은 작업을 숨기지 않아야 한다",
        "Distinguish core recovery from backlog clearance and track its owner, progress and completion evidence. The scope of a recovery declaration must not hide remaining work"
      ],
      "concept": "platform-harbor-guardian/communicating-residual-risk",
      "reference": "https://sre.google/workbook/postmortem-culture/"
    }
  ]
} satisfies AuthoredLesson;
