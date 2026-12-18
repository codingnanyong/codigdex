import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "불변 인프라의 교체·데이터·복구·비용을 함께 설계합니다.",
    "Integrate replacement, data, recovery and cost for immutable infrastructure."
  ],
  "example": "build versioned machine image -> create replacement -> verify -> shift traffic",
  "questions": [
    {
      "prompt": [
        "VM을 직접 패치하지 않고 교체한다. 안전한 절차는?",
        "VMs are replaced rather than patched in place. What is a safe sequence?"
      ],
      "choices": [
        [
          "새 이미지·인스턴스 검증 후 트래픽 전환",
          "Verify the new image and instances, then switch traffic"
        ],
        [
          "기존 VM 먼저 모두 삭제",
          "Delete all existing VMs first"
        ],
        [
          "운영 파일만 수동 수정",
          "Only edit production files manually"
        ],
        [
          "검사 없이 최신 이미지 사용",
          "Use the latest image without checks"
        ]
      ],
      "explanation": [
        "교체 전 검증이 사용자 영향과 실패 위험을 줄입니다.",
        "Pre-cutover verification reduces user impact and failure risk."
      ],
      "concept": "immutable-cutover",
      "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
    },
    {
      "prompt": [
        "create_before_destroy를 켰지만 고정 이름이 중복 불가다. 설계는?",
        "create_before_destroy is enabled, but a fixed name must be unique. What is needed?"
      ],
      "choices": [
        [
          "고유 이름과 동시 용량 가능성을 설계·검증",
          "Design and verify unique names and capacity for coexistence"
        ],
        [
          "옵션이 이름 충돌을 해결한다고 가정",
          "Assume the option resolves name conflicts"
        ],
        [
          "state를 삭제",
          "Delete state"
        ],
        [
          "오류를 성공 처리",
          "Mark errors as success"
        ]
      ],
      "explanation": [
        "수명주기 옵션이 제공자 제약을 없애지는 않습니다.",
        "Lifecycle options do not remove provider constraints."
      ],
      "concept": "immutable-name-conflict",
      "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
    },
    {
      "prompt": [
        "앱 VM의 로컬 디스크에 주문이 있다. 교체 전략의 전제는?",
        "Orders reside on an app VM's local disk. What must a replacement strategy address?"
      ],
      "choices": [
        [
          "영속 데이터 분리·이전과 복구 시험",
          "Separate or migrate durable data and test recovery"
        ],
        [
          "이미지 태그만 고정",
          "Only pin the image tag"
        ],
        [
          "VM 이름만 유지",
          "Only keep the VM name"
        ],
        [
          "더 빠른 종료",
          "Faster shutdown"
        ]
      ],
      "explanation": [
        "불변 앱 교체가 영속 데이터 손실을 일으키지 않아야 합니다.",
        "Immutable app replacement must preserve durable data."
      ],
      "concept": "immutable-state",
      "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
    },
    {
      "prompt": [
        "기존 VM 수동 수정이 새 이미지에 없다. 교체하면?",
        "A manual VM fix is absent from the machine image. What should be done before replacement?"
      ],
      "choices": [
        [
          "수정을 코드·이미지에 반영하고 새 인스턴스 검증",
          "Capture the fix in code and image, then verify new instances"
        ],
        [
          "현재 VM만 백업 없이 삭제",
          "Delete the current VM without backup"
        ],
        [
          "수동 수정은 자동 전파된다고 가정",
          "Assume manual edits propagate automatically"
        ],
        [
          "계획 출력을 숨기기",
          "Hide plan output"
        ]
      ],
      "explanation": [
        "재현 가능한 원본에 없는 변경은 교체 시 사라집니다.",
        "Changes absent from reproducible sources disappear on replacement."
      ],
      "concept": "immutable-snowflake",
      "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
    },
    {
      "prompt": [
        "새 이미지에 긴급 보안 패치가 필요하다. 절차는?",
        "An urgent security patch is needed in machine images. What process fits?"
      ],
      "choices": [
        [
          "패치 이미지 빌드·검사·단계 교체와 버전 확인",
          "Build and test a patched image, replace progressively and verify versions"
        ],
        [
          "모든 VM을 개별 수정 후 코드 방치",
          "Patch each VM separately and leave code stale"
        ],
        [
          "이미지 설명만 갱신",
          "Only update image descriptions"
        ],
        [
          "기존 이미지 ID의 내용이 바뀌길 대기",
          "Wait for existing image IDs to change contents"
        ]
      ],
      "explanation": [
        "수정은 다음 교체에도 유지되는 이미지 원본에 반영합니다.",
        "Capture the patch in the image source used for future replacements."
      ],
      "concept": "immutable-patch",
      "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
    },
    {
      "prompt": [
        "블루·그린 동시 운영은 비용 한도를 넘긴다. 전환 설계는?",
        "Running full blue and green fleets exceeds the budget. How should cutover be designed?"
      ],
      "choices": [
        [
          "제한된 단계 교체와 가용성·여유 용량 검증",
          "Use bounded staged replacement and verify availability and headroom"
        ],
        [
          "최대 복제를 무조건 두 배",
          "Always double maximum capacity"
        ],
        [
          "검증 없이 기존 전량 삭제",
          "Delete the whole old fleet without checks"
        ],
        [
          "비용 지표를 숨기기",
          "Hide cost metrics"
        ]
      ],
      "explanation": [
        "전환 중 추가 자원과 필요한 가용성을 함께 만족시켜야 합니다.",
        "Transition capacity must fit both budget and availability needs."
      ],
      "concept": "immutable-budget",
      "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
    },
    {
      "prompt": [
        "새 이미지가 기존 DB 스키마와 호환되지 않는다. 롤아웃 조건은?",
        "A new image is incompatible with the current DB schema. What must gate rollout?"
      ],
      "choices": [
        [
          "공존 가능한 스키마 전환과 양 버전 검사",
          "A coexistence-compatible schema transition and tests of both versions"
        ],
        [
          "이미지 크기만 같게",
          "Only match image sizes"
        ],
        [
          "VM 태그만 변경",
          "Only change VM tags"
        ],
        [
          "검증 없이 전체 교체",
          "Replace everything without checks"
        ]
      ],
      "explanation": [
        "불변 교체 중에도 상태 저장소와 버전 호환성이 필요합니다.",
        "Immutable replacement still requires compatibility with state stores."
      ],
      "concept": "immutable-schema",
      "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
    },
    {
      "prompt": [
        "장애 시 이전 이미지로 복구하지만 외부 설정이 삭제됐다. 준비는?",
        "Rollback uses an old image, but its external configuration is gone. What preparation is needed?"
      ],
      "choices": [
        [
          "이미지·설정 버전 쌍 보존과 복구 훈련",
          "Retain image/configuration version pairs and rehearse recovery"
        ],
        [
          "이미지 ID만 보존",
          "Retain only image IDs"
        ],
        [
          "인스턴스 이름만 기록",
          "Record only instance names"
        ],
        [
          "새 설정을 무조건 재사용",
          "Always reuse new configuration"
        ]
      ],
      "explanation": [
        "복구 단위에는 실행에 필요한 설정도 포함됩니다.",
        "Recovery units include required runtime configuration."
      ],
      "concept": "immutable-config-pair",
      "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
    },
    {
      "prompt": [
        "교체 성공률은 높지만 사용자 요청이 끊긴다. 개선·검증은?",
        "Replacement jobs succeed, but user requests are interrupted. What should improve?"
      ],
      "choices": [
        [
          "준비 검사·트래픽 배출·실제 사용자 오류 측정",
          "Readiness, traffic draining and measurement of user-facing errors"
        ],
        [
          "명령 성공률만 유지",
          "Track only command success"
        ],
        [
          "종료를 더 빠르게",
          "Terminate faster"
        ],
        [
          "모든 요청 재시도 무제한",
          "Retry every request without limit"
        ]
      ],
      "explanation": [
        "인프라 작업 성공과 사용자 연속성은 별도 검증이 필요합니다.",
        "Infrastructure operation success and user continuity need separate validation."
      ],
      "concept": "immutable-user-continuity",
      "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
    },
    {
      "prompt": [
        "이미지에 취약점이 발견돼 이전 버전도 못 쓴다. 복구 선택은?",
        "A vulnerability makes old images unusable too. What recovery choice fits?"
      ],
      "choices": [
        [
          "검증된 안전 이미지와 완화책을 준비하고 복구 시간 확인",
          "Prepare a verified safe image and mitigations, then check recovery time"
        ],
        [
          "취약 이미지로 무조건 복귀",
          "Always revert to a vulnerable image"
        ],
        [
          "모든 버전 기록 삭제",
          "Delete all version records"
        ],
        [
          "태그만 바꿔 안전하다고 간주",
          "Treat a renamed tag as safe"
        ]
      ],
      "explanation": [
        "복구 후보도 보안과 가용성 제약을 함께 충족해야 합니다.",
        "Recovery candidates must satisfy security and availability constraints together."
      ],
      "concept": "immutable-safe-recovery",
      "reference": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
    }
  ]
} satisfies AuthoredLesson;
