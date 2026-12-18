import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "모듈 경계·입력·출력·업그레이드의 경계를 검증합니다.",
    "Verify module boundaries, inputs, outputs and upgrades."
  ],
  "example": "module \"network\" { source = \"./network\"; cidr = \"10.0.0.0/16\" }",
  "questions": [
    {
      "prompt": [
        "재사용 네트워크 모듈에서 겹치는 CIDR을 막으려면?",
        "How should a reusable network module reject invalid CIDR inputs?"
      ],
      "choices": [
        [
          "입력 검증과 실제 잘못된 입력 테스트",
          "Input validation plus tests of invalid inputs"
        ],
        [
          "README 이름만 변경",
          "Only rename the README"
        ],
        [
          "모든 입력을 any로 변경",
          "Change every input to any"
        ],
        [
          "plan 로그만 숨기기",
          "Hide plan logs"
        ]
      ],
      "explanation": [
        "모듈 계약은 잘못된 입력에 대한 거부도 검증해야 합니다.",
        "A module contract includes rejection of invalid inputs."
      ],
      "concept": "module-validation",
      "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
    },
    {
      "prompt": [
        "모듈 버전 업그레이드가 변수 이름을 바꿨다. 전환 검증은?",
        "A module upgrade renames a variable. What verification is needed?"
      ],
      "choices": [
        [
          "새 입력 계약에 맞춰 수정하고 대표 환경 plan 검토",
          "Update to the new input contract and review plans for representative environments"
        ],
        [
          "버전만 올리고 바로 apply",
          "Only raise the version and apply immediately"
        ],
        [
          "state 삭제 후 재시작",
          "Delete state and restart"
        ],
        [
          "출력 이름만 모두 숨기기",
          "Hide all output names"
        ]
      ],
      "explanation": [
        "버전 고정만으로 업그레이드 호환성까지 보장되지는 않습니다.",
        "Pinning does not establish compatibility of an upgrade."
      ],
      "concept": "module-breaking-input",
      "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
    },
    {
      "prompt": [
        "상위 모듈이 하위 내부 자원 주소를 직접 가정한다. 더 안정적인 계약은?",
        "A caller assumes an internal resource address inside a module. What is a more stable contract?"
      ],
      "choices": [
        [
          "필요한 값을 명시적 output으로 제공",
          "Expose required values through explicit outputs"
        ],
        [
          "내부 이름을 문서에서 숨기기만",
          "Only hide internal names in prose"
        ],
        [
          "원격 ID를 하드코딩",
          "Hardcode remote IDs"
        ],
        [
          "모듈 안 state 공개",
          "Publish internal state"
        ]
      ],
      "explanation": [
        "출력 계약을 쓰면 내부 구성 변경과 소비자를 분리합니다.",
        "Output contracts separate consumers from internal arrangement."
      ],
      "concept": "module-output-boundary",
      "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
    },
    {
      "prompt": [
        "모듈을 dev·prod에 재사용한다. 환경 분리 검증은?",
        "A module is reused in dev and prod. What isolation should be checked?"
      ],
      "choices": [
        [
          "별도 상태·대상 계정과 환경 입력",
          "Separate state, target accounts and environment inputs"
        ],
        [
          "같은 소스라서 자동 격리라고 가정",
          "Assume shared source automatically isolates environments"
        ],
        [
          "모든 자원 이름을 동일하게 고정",
          "Force identical resource names everywhere"
        ],
        [
          "provider 설정 제거",
          "Remove provider configuration"
        ]
      ],
      "explanation": [
        "코드 재사용이 운영 상태 격리를 자동 제공하지 않습니다.",
        "Code reuse does not automatically isolate operational state."
      ],
      "concept": "module-environment",
      "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
    },
    {
      "prompt": [
        "모듈에 광범위 관리자 정책이 기본이다. 검증할 개선은?",
        "A module defaults to broad administrator permissions. Which improvement should be verified?"
      ],
      "choices": [
        [
          "필요한 작업만 허용하고 불필요 작업 거부",
          "Permit required actions and deny unnecessary ones"
        ],
        [
          "정책 이름만 readonly로 변경",
          "Only rename the policy readonly"
        ],
        [
          "모든 오류 무시",
          "Ignore all errors"
        ],
        [
          "더 많은 관리자 계정 생성",
          "Create more admin accounts"
        ]
      ],
      "explanation": [
        "권한 의미를 실제 허용·거부로 검증해야 합니다.",
        "Verify permission semantics through actual allowed and denied actions."
      ],
      "concept": "module-permission",
      "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
    },
    {
      "prompt": [
        "for_each 키를 사용자 이름에서 안정적 ID로 바꾼다. 데이터 보존 검증은?",
        "for_each keys change from usernames to stable IDs. How should preservation be verified?"
      ],
      "choices": [
        [
          "주소 이동 매핑 후 불필요 교체 없는 plan 확인",
          "Map address moves and verify no unintended replacements"
        ],
        [
          "키 순서만 정렬",
          "Only sort keys"
        ],
        [
          "모든 state 항목 제거",
          "Remove every state entry"
        ],
        [
          "인스턴스 수만 비교",
          "Compare only instance counts"
        ]
      ],
      "explanation": [
        "키는 자원 정체성에 영향을 주므로 주소 변화를 다뤄야 합니다.",
        "Keys affect identity, requiring explicit handling of address changes."
      ],
      "concept": "module-key-move",
      "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
    },
    {
      "prompt": [
        "네트워크 모듈 출력이 빈 subnet 목록이다. 소비자 검증은?",
        "A network module outputs an empty subnet list. What should consumer checks include?"
      ],
      "choices": [
        [
          "빈 목록의 허용 여부와 명확한 실패 조건",
          "Whether emptiness is allowed and clear failure conditions"
        ],
        [
          "첫 요소를 무조건 사용",
          "Always use the first element"
        ],
        [
          "빈 목록을 모든 subnet으로 해석",
          "Interpret empty as every subnet"
        ],
        [
          "검증 없이 apply",
          "Apply without validation"
        ]
      ],
      "explanation": [
        "출력 경계에서 빈 값도 계약에 포함됩니다.",
        "Empty values are part of the output contract."
      ],
      "concept": "module-empty-output",
      "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
    },
    {
      "prompt": [
        "테스트가 모듈 생성 성공만 확인한다. 삭제 안전성도 확인하려면?",
        "Module tests only check creation success. What adds deletion-safety coverage?"
      ],
      "choices": [
        [
          "중요 데이터 보존·보호 설정과 destroy 계획 검토",
          "Check data retention and protection settings and review destroy plans"
        ],
        [
          "리소스 개수만 늘리기",
          "Only increase resource count"
        ],
        [
          "에러 메시지 숨기기",
          "Hide error messages"
        ],
        [
          "계획 단계를 제거",
          "Remove planning"
        ]
      ],
      "explanation": [
        "생성 성공은 파괴적 수명주기 동작을 검증하지 않습니다.",
        "Creation success does not verify destructive lifecycle behavior."
      ],
      "concept": "module-destroy-safety",
      "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
    },
    {
      "prompt": [
        "모듈이 특정 리전에 하드코딩돼 있다. 재사용 검증은?",
        "A module hardcodes a region. How should portability be verified?"
      ],
      "choices": [
        [
          "적절한 provider 전달과 대표 리전별 plan",
          "Pass appropriate provider configurations and plan in representative regions"
        ],
        [
          "모듈 폴더 이름만 변경",
          "Only rename the module folder"
        ],
        [
          "모든 리소스를 전역이라고 가정",
          "Assume every resource is global"
        ],
        [
          "리전 오류를 무시",
          "Ignore region errors"
        ]
      ],
      "explanation": [
        "대상 위치는 명시적 구성과 해당 자원 지원 여부로 확인합니다.",
        "Verify location through explicit configuration and resource support."
      ],
      "concept": "module-provider-region",
      "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
    },
    {
      "prompt": [
        "모듈 output에 sensitive를 붙였다. 보안 검증 결론은?",
        "A module output is marked sensitive. What security conclusion is valid?"
      ],
      "choices": [
        [
          "표시를 숨겨도 state 접근 보호는 별도 필요",
          "Display is redacted, but state access still needs protection"
        ],
        [
          "state 값도 자동 삭제된다",
          "The value is automatically removed from state"
        ],
        [
          "API 인가가 자동 강화된다",
          "API authorization automatically tightens"
        ],
        [
          "원격 객체가 암호화된다",
          "The remote object becomes encrypted"
        ]
      ],
      "explanation": [
        "sensitive는 표시 제어이며 저장소 인가를 대체하지 않습니다.",
        "sensitive controls display; it does not replace storage authorization."
      ],
      "concept": "module-sensitive-boundary",
      "reference": "https://developer.hashicorp.com/terraform/language/modules/develop"
    }
  ]
} satisfies AuthoredLesson;
