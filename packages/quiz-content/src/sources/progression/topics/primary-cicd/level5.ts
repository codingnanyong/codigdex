import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "복구 시간·데이터 상태·아티팩트를 묶어 롤백을 설계합니다.",
    "Design rollback around recovery time, data state and artifacts."
  ],
  "example": "detect -> stop rollout -> restore known artifact -> verify recovery",
  "questions": [
    {
      "prompt": [
        "새 앱 오류가 급증했고 이전 아티팩트와 스키마는 호환된다. 복구 절차는?",
        "New-app errors surge; the old artifact is schema-compatible. What recovery sequence fits?"
      ],
      "choices": [
        [
          "확산 중지·이전 아티팩트 전환·오류와 핵심 흐름 확인",
          "Stop rollout, restore the old artifact, verify errors and critical flows"
        ],
        [
          "소스만 되돌리고 배포는 유지",
          "Revert source while leaving deployment unchanged"
        ],
        [
          "새 배포를 더 확대",
          "Expand the new release"
        ],
        [
          "로그만 지우기",
          "Only clear logs"
        ]
      ],
      "explanation": [
        "롤백 완료는 실제 서비스 회복으로 확인합니다.",
        "A rollback is complete when service recovery is verified."
      ],
      "concept": "rollback-recovery-flow",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment"
    },
    {
      "prompt": [
        "새 버전이 데이터를 되돌릴 수 없게 변환했다. 코드 롤백 전 판단은?",
        "A new version irreversibly transformed data. What must be considered before code rollback?"
      ],
      "choices": [
        [
          "구버전 데이터 호환성과 별도 데이터 복구 계획",
          "Old-version data compatibility and a separate data recovery plan"
        ],
        [
          "태그 이름이 짧은지만",
          "Only whether the tag is short"
        ],
        [
          "컨테이너 수만",
          "Only container count"
        ],
        [
          "테스트 파일 개수만",
          "Only test-file count"
        ]
      ],
      "explanation": [
        "코드 교체는 이미 변경한 데이터를 자동 복원하지 않습니다.",
        "Replacing code does not automatically restore modified data."
      ],
      "concept": "rollback-data-transform",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment"
    },
    {
      "prompt": [
        "10분 내 복구가 목표인데 이전 이미지를 찾는 데 20분 걸린다. 개선은?",
        "Recovery target is ten minutes, but locating the old image takes twenty. What should change?"
      ],
      "choices": [
        [
          "검증된 이전 다이제스트·설정 보존과 시간 측정 훈련",
          "Retain verified prior digests and config; rehearse and time recovery"
        ],
        [
          "복구 목표 숫자만 숨기기",
          "Only hide the recovery target"
        ],
        [
          "태그를 전부 latest로 변경",
          "Change every tag to latest"
        ],
        [
          "이전 이미지 삭제",
          "Delete the prior image"
        ]
      ],
      "explanation": [
        "복구 준비는 실제 목표 시간 안에 실행 가능해야 합니다.",
        "Recovery preparation must be executable within the target time."
      ],
      "concept": "rollback-rto-drill",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment"
    },
    {
      "prompt": [
        "이전 앱으로 전환했지만 새 기능 플래그가 켜져 오류가 남는다. 조치는?",
        "After restoring the old app, a new feature flag still causes errors. What should be done?"
      ],
      "choices": [
        [
          "코드와 호환되는 설정도 복원하고 사용자 흐름 확인",
          "Restore compatible configuration too and verify user flows"
        ],
        [
          "같은 코드를 반복 재배포",
          "Repeatedly redeploy the same code"
        ],
        [
          "DB 인덱스 전부 삭제",
          "Delete every DB index"
        ],
        [
          "오류 경보 비활성화",
          "Disable error alerts"
        ]
      ],
      "explanation": [
        "릴리스 상태에는 코드 외 설정도 포함됩니다.",
        "Release state includes configuration as well as code."
      ],
      "concept": "rollback-config",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment"
    },
    {
      "prompt": [
        "결제 장애 중 요청이 재전송된다. 롤백과 함께 필요한 검증은?",
        "Payment requests are retried during an incident. What must accompany rollback?"
      ],
      "choices": [
        [
          "중복 결제 방지와 처리 상태 대사",
          "Duplicate-payment prevention and state reconciliation"
        ],
        [
          "응답 크기만 비교",
          "Compare response size only"
        ],
        [
          "모든 결제를 무조건 재실행",
          "Unconditionally replay every payment"
        ],
        [
          "요청 ID를 제거",
          "Remove request IDs"
        ]
      ],
      "explanation": [
        "복구 중 재처리의 업무 부수 효과를 통제해야 합니다.",
        "Recovery must control business side effects of replay."
      ],
      "concept": "rollback-payment-replay",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment"
    },
    {
      "prompt": [
        "일부 리전만 새 버전에서 실패한다. 안전한 조치는?",
        "Only one region fails on the new version. What response is sound?"
      ],
      "choices": [
        [
          "해당 리전 확산 중지·검증된 버전 복구·리전별 검증",
          "Stop rollout there, restore a known version and verify by region"
        ],
        [
          "전체 평균만 보고 계속 진행",
          "Continue based only on the global average"
        ],
        [
          "실패 리전 로그만 삭제",
          "Delete only that region's logs"
        ],
        [
          "모든 리전 설정 무작위 변경",
          "Randomly change every region's config"
        ]
      ],
      "explanation": [
        "영향 범위를 제어하고 그 범위의 회복을 측정합니다.",
        "Control the affected scope and measure recovery within it."
      ],
      "concept": "rollback-region",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment"
    },
    {
      "prompt": [
        "보안 수정 배포가 성능 장애를 냈다. 취약 버전 롤백 외 선택을 평가하려면?",
        "A security fix causes a performance incident. What should guide options beyond restoring a vulnerable version?"
      ],
      "choices": [
        [
          "취약점 위험·완화책·복구 검증을 함께 비교",
          "Compare vulnerability risk, mitigations and recovery evidence"
        ],
        [
          "성능 수치 하나만 비교",
          "Compare only one performance number"
        ],
        [
          "배포 순번만 비교",
          "Compare only release sequence numbers"
        ],
        [
          "이전 버전을 항상 자동 승인",
          "Always automatically approve the prior version"
        ]
      ],
      "explanation": [
        "복구 선택은 가용성과 보안 제약을 함께 충족해야 합니다.",
        "Recovery choices must consider both availability and security constraints."
      ],
      "concept": "rollback-security-tradeoff",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment"
    },
    {
      "prompt": [
        "앱만 되돌렸는데 새 워커가 호환 안 되는 메시지를 계속 만든다. 계획은?",
        "The app is rolled back, but new workers still produce incompatible messages. What is needed?"
      ],
      "choices": [
        [
          "생산자·소비자 버전 조정과 큐 메시지 호환성 확인",
          "Coordinate producer and consumer versions and verify queued-message compatibility"
        ],
        [
          "웹 앱만 반복 재시작",
          "Repeatedly restart only the web app"
        ],
        [
          "큐를 확인 없이 전부 삭제",
          "Delete the entire queue without inspection"
        ],
        [
          "메시지 타입 검사 제거",
          "Remove message-type checks"
        ]
      ],
      "explanation": [
        "비동기 경로의 버전과 남아 있는 데이터도 복구 범위입니다.",
        "Async component versions and queued data are part of recovery."
      ],
      "concept": "rollback-async-contract",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment"
    },
    {
      "prompt": [
        "자동 롤백이 순간적 지표 잡음에도 반복된다. 조정과 검증은?",
        "Automatic rollback repeatedly triggers on momentary metric noise. What should be changed and verified?"
      ],
      "choices": [
        [
          "지속 조건·표본 수 기준 조정 후 장애·잡음 양쪽 시험",
          "Tune duration and sample criteria, then test incidents and noise"
        ],
        [
          "임계값을 무한대로 변경",
          "Set the threshold to infinity"
        ],
        [
          "경보 결과를 항상 성공 처리",
          "Always mark alerts successful"
        ],
        [
          "기록 보관 중지",
          "Stop keeping records"
        ]
      ],
      "explanation": [
        "탐지 민감도와 오탐 억제를 함께 검증합니다.",
        "Verify sensitivity and false-positive resistance together."
      ],
      "concept": "rollback-trigger-noise",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment"
    },
    {
      "prompt": [
        "롤백 명령은 성공했지만 오류율이 여전하다. 다음 판단은?",
        "The rollback command succeeds, but error rate remains high. What is the next judgment?"
      ],
      "choices": [
        [
          "실행 버전·설정·의존성을 확인하며 회복 여부 계속 검증",
          "Check running versions, config and dependencies; continue recovery validation"
        ],
        [
          "명령 성공이므로 장애 종료",
          "Declare recovery because the command succeeded"
        ],
        [
          "오류 지표 삭제",
          "Delete error metrics"
        ],
        [
          "즉시 같은 새 버전 확대",
          "Immediately expand the same new version"
        ]
      ],
      "explanation": [
        "제어 명령 성공은 사용자 서비스 회복을 보장하지 않습니다.",
        "A successful control command does not guarantee user-facing recovery."
      ],
      "concept": "rollback-observed-recovery",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/#rolling-back-a-deployment"
    }
  ]
} satisfies AuthoredLesson;
