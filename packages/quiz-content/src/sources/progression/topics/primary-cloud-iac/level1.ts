import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "클라우드 자원·선언·제공자의 역할을 구별합니다.",
    "Distinguish cloud resources, declarations and providers."
  ],
  "example": "resource \"aws_instance\" \"web\" { ami = var.ami; instance_type = \"t3.micro\" }",
  "questions": [
    {
      "prompt": [
        "IaC에서 VM 한 대는 무엇으로 모델링하는가?",
        "What models one VM in infrastructure as code?"
      ],
      "choices": [
        [
          "자원",
          "A resource"
        ],
        [
          "출력 로그",
          "An output log"
        ],
        [
          "커밋 메시지",
          "A commit message"
        ],
        [
          "워크플로 알림",
          "A workflow notification"
        ]
      ],
      "explanation": [
        "자원은 관리할 실제 인프라 객체를 나타냅니다.",
        "A resource represents a real infrastructure object to manage."
      ],
      "concept": "iac-resource",
      "reference": "https://developer.hashicorp.com/terraform/language/resources"
    },
    {
      "prompt": [
        "선언형 설정이 주로 표현하는 것은?",
        "What does declarative configuration primarily express?"
      ],
      "choices": [
        [
          "원하는 최종 상태",
          "The desired end state"
        ],
        [
          "명령 실행의 정확한 밀리초",
          "Exact execution milliseconds"
        ],
        [
          "운영 로그 전체",
          "All production logs"
        ],
        [
          "모든 HTTP 요청 본문",
          "Every HTTP request body"
        ]
      ],
      "explanation": [
        "도구가 원하는 상태로 가는 변경을 계산합니다.",
        "The tool computes changes toward the desired state."
      ],
      "concept": "iac-declarative",
      "reference": "https://developer.hashicorp.com/terraform/language/resources"
    },
    {
      "prompt": [
        "Terraform provider의 주 역할은?",
        "What is a Terraform provider's primary role?"
      ],
      "choices": [
        [
          "대상 서비스 API와 자원 관리 연결",
          "Connecting resource management to service APIs"
        ],
        [
          "소스 코드 번역",
          "Translating source code"
        ],
        [
          "모든 비밀의 자동 공개",
          "Automatically publishing all secrets"
        ],
        [
          "사용자 화면 렌더링",
          "Rendering user interfaces"
        ]
      ],
      "explanation": [
        "제공자는 특정 플랫폼의 API 동작을 구현합니다.",
        "Providers implement platform-specific API operations."
      ],
      "concept": "iac-provider",
      "reference": "https://developer.hashicorp.com/terraform/language/resources"
    },
    {
      "prompt": [
        "같은 자원 종류 두 개를 설정에서 구분하는 것은?",
        "What distinguishes two resources of the same type in configuration?"
      ],
      "choices": [
        [
          "로컬 자원 이름",
          "Their local resource names"
        ],
        [
          "항상 같은 IP",
          "An always-shared IP"
        ],
        [
          "코드 줄바꿈",
          "Code line endings"
        ],
        [
          "로그 색상",
          "Log colors"
        ]
      ],
      "explanation": [
        "종류와 이름이 자원 주소의 기본을 이룹니다.",
        "Type and name form the basis of a resource address."
      ],
      "concept": "iac-local-name",
      "reference": "https://developer.hashicorp.com/terraform/language/resources"
    },
    {
      "prompt": [
        "입력 변수의 용도는?",
        "What are input variables for?"
      ],
      "choices": [
        [
          "환경별 값을 매개변수화",
          "Parameterizing environment-specific values"
        ],
        [
          "운영 데이터를 모두 복제",
          "Replicating all production data"
        ],
        [
          "의존성 그래프 제거",
          "Removing the dependency graph"
        ],
        [
          "권한 검사 생략",
          "Skipping access checks"
        ]
      ],
      "explanation": [
        "설정을 재사용하면서 필요한 값을 바꿀 수 있습니다.",
        "They allow configuration reuse with different supplied values."
      ],
      "concept": "iac-input",
      "reference": "https://developer.hashicorp.com/terraform/language/resources"
    },
    {
      "prompt": [
        "output 블록의 용도는?",
        "What is an output block for?"
      ],
      "choices": [
        [
          "생성 결과 중 필요한 값을 노출",
          "Exposing selected values from results"
        ],
        [
          "모든 자원 삭제",
          "Deleting all resources"
        ],
        [
          "API 요청 거부",
          "Rejecting API requests"
        ],
        [
          "수동 콘솔 변경 차단",
          "Blocking all console edits"
        ]
      ],
      "explanation": [
        "출력은 자원 ID 등 다른 소비자가 쓸 값을 제공합니다.",
        "Outputs provide values such as resource IDs to consumers."
      ],
      "concept": "iac-output",
      "reference": "https://developer.hashicorp.com/terraform/language/resources"
    },
    {
      "prompt": [
        "다른 자원의 ID를 직접 참조하는 표현이 주는 정보는?",
        "What information does directly referencing another resource's ID provide?"
      ],
      "choices": [
        [
          "자원 간 의존 관계",
          "A dependency between resources"
        ],
        [
          "DB의 모든 행",
          "Every DB row"
        ],
        [
          "운영 비용 확정값",
          "An exact production cost"
        ],
        [
          "실행자의 비밀번호",
          "The operator's password"
        ]
      ],
      "explanation": [
        "참조는 생성 순서에 필요한 의존성을 알려줍니다.",
        "References communicate dependencies needed for ordering."
      ],
      "concept": "iac-reference",
      "reference": "https://developer.hashicorp.com/terraform/language/resources"
    },
    {
      "prompt": [
        "태그 Environment=dev의 주 목적은?",
        "What is the main purpose of the tag Environment=dev?"
      ],
      "choices": [
        [
          "자원을 분류·식별",
          "Classifying and identifying resources"
        ],
        [
          "네트워크 암호화",
          "Encrypting network traffic"
        ],
        [
          "자동 백업 보장",
          "Guaranteeing automatic backup"
        ],
        [
          "CPU 성능 고정",
          "Fixing CPU performance"
        ]
      ],
      "explanation": [
        "태그는 메타데이터이며 보안·백업 자체가 아닙니다.",
        "Tags are metadata, not security or backup mechanisms themselves."
      ],
      "concept": "iac-tag",
      "reference": "https://developer.hashicorp.com/terraform/language/resources"
    },
    {
      "prompt": [
        "이미 존재하는 객체의 정보를 읽는 Terraform data source는?",
        "What is a Terraform data source used to do?"
      ],
      "choices": [
        [
          "기존 객체의 정보를 조회",
          "Read information about existing objects"
        ],
        [
          "항상 해당 객체 삭제",
          "Always delete the object"
        ],
        [
          "항상 새 객체 생성",
          "Always create a new object"
        ],
        [
          "state를 공개 저장",
          "Publish state publicly"
        ]
      ],
      "explanation": [
        "데이터 소스 조회는 자원 생성 선언과 다릅니다.",
        "Reading a data source differs from declaring resource creation."
      ],
      "concept": "iac-data-source",
      "reference": "https://developer.hashicorp.com/terraform/language/resources"
    },
    {
      "prompt": [
        "IaC 파일을 버전 관리하는 핵심 이점은?",
        "What is a central benefit of version-controlling IaC?"
      ],
      "choices": [
        [
          "변경 이력과 검토 가능한 차이",
          "Change history and reviewable diffs"
        ],
        [
          "운영 장애의 자동 소멸",
          "Automatic elimination of incidents"
        ],
        [
          "자원 비용의 항상 0원화",
          "Making all resources free"
        ],
        [
          "모든 자격 증명 불필요",
          "Removing all credential requirements"
        ]
      ],
      "explanation": [
        "인프라 변경의 의도와 이력을 추적할 수 있습니다.",
        "It makes infrastructure change intent and history traceable."
      ],
      "concept": "iac-version-control",
      "reference": "https://developer.hashicorp.com/terraform/language/resources"
    }
  ]
} satisfies AuthoredLesson;
