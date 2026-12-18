import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "OpenTofu의 구성 역할을 구분한다.",
    "Distinguish OpenTofu component roles."
  ],
  "example": "resource -> provider API\nstate -> object mapping",
  "questions": [
    {
      "prompt": [
        "OpenTofu의 주 역할은?",
        "Primary role of OpenTofu?"
      ],
      "choices": [
        [
          "선언형 인프라 관리",
          "Declarative infrastructure management"
        ],
        [
          "앱 요청 처리",
          "Handle app requests"
        ],
        [
          "로그 검색",
          "Search logs"
        ],
        [
          "컨테이너 내부 코드 실행",
          "Execute container business code"
        ]
      ],
      "explanation": [
        "구성과 실제 인프라를 조정한다.",
        "It reconciles configuration and infrastructure."
      ],
      "concept": "opentofu-l1-q1",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "Provider는?",
        "What is a provider?"
      ],
      "choices": [
        [
          "플랫폼 API 연동 플러그인",
          "Platform API integration plugin"
        ],
        [
          "상태 파일 자체",
          "State file itself"
        ],
        [
          "입력값 하나",
          "One input value"
        ],
        [
          "출력 요약만",
          "Only output summary"
        ]
      ],
      "explanation": [
        "Provider가 대상 API를 다룬다.",
        "Providers operate target APIs."
      ],
      "concept": "opentofu-l1-q2",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "Resource block은?",
        "What does a resource block declare?"
      ],
      "choices": [
        [
          "관리할 인프라 객체",
          "An infrastructure object to manage"
        ],
        [
          "읽기 전용 검색만",
          "Only read-only lookup"
        ],
        [
          "CLI 별칭만",
          "CLI alias only"
        ],
        [
          "백업 파일만",
          "Backup file only"
        ]
      ],
      "explanation": [
        "생명주기를 관리할 객체를 선언한다.",
        "It declares an object with managed lifecycle."
      ],
      "concept": "opentofu-l1-q3",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "OpenTofu에서 기존 이미지 ID를 조회만 하려 한다. 적절한 구성 요소는?",
        "Which OpenTofu construct reads an existing image ID without managing its creation?"
      ],
      "choices": [
        [
          "data source",
          "data source"
        ],
        [
          "resource 생성",
          "resource creation"
        ],
        [
          "state 삭제",
          "state deletion"
        ],
        [
          "provider 제거",
          "provider removal"
        ]
      ],
      "explanation": [
        "data source 조회와 resource의 생명주기 관리는 다릅니다.",
        "Reading a data source differs from managing a resource lifecycle."
      ],
      "concept": "opentofu-l1-q4",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "State의 목적은?",
        "What is state for?"
      ],
      "choices": [
        [
          "설정 주소와 실제 객체 연결",
          "Map configuration addresses to real objects"
        ],
        [
          "모든 소스 코드 백업",
          "Back up all source code"
        ],
        [
          "실제 서버 전체 이미지",
          "Full images of servers"
        ],
        [
          "권한 자동 승인",
          "Automatically approve access"
        ]
      ],
      "explanation": [
        "State는 관리 관계를 추적한다.",
        "State tracks management relationships."
      ],
      "concept": "opentofu-l1-q5",
      "reference": "https://opentofu.org/docs/language/state/"
    },
    {
      "prompt": [
        "Plan의 역할은?",
        "What does a plan show?"
      ],
      "choices": [
        [
          "예상 인프라 변경",
          "Proposed infrastructure changes"
        ],
        [
          "실행 완료 보장",
          "Proof execution finished"
        ],
        [
          "자동 비용 결제",
          "Automatic billing"
        ],
        [
          "전체 장애 복구",
          "Complete disaster recovery"
        ]
      ],
      "explanation": [
        "계획과 적용은 다르다.",
        "Planning differs from applying."
      ],
      "concept": "opentofu-l1-q6",
      "reference": "https://opentofu.org/docs/cli/commands/plan/"
    },
    {
      "prompt": [
        "Apply의 역할은?",
        "What does apply do?"
      ],
      "choices": [
        [
          "계획된 변경 실행",
          "Execute planned changes"
        ],
        [
          "HCL 문법만 출력",
          "Only print HCL syntax"
        ],
        [
          "Git branch 생성",
          "Create Git branch"
        ],
        [
          "Metric만 수집",
          "Only collect metrics"
        ]
      ],
      "explanation": [
        "Apply가 API를 통해 변경한다.",
        "Apply changes infrastructure through APIs."
      ],
      "concept": "opentofu-l1-q7",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "Module의 용도는?",
        "Purpose of a module?"
      ],
      "choices": [
        [
          "관련 인프라 구성 재사용",
          "Reuse related infrastructure configuration"
        ],
        [
          "State 암호화만",
          "Only state encryption"
        ],
        [
          "비밀번호 저장만",
          "Only password storage"
        ],
        [
          "API 응답 캐시만",
          "Only API response cache"
        ]
      ],
      "explanation": [
        "구성 묶음의 재사용 단위다.",
        "Modules are reusable configuration units."
      ],
      "concept": "opentofu-l1-q8",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "Input variable의 역할은?",
        "What does an input variable provide?"
      ],
      "choices": [
        [
          "구성 입력 매개변수",
          "Configuration input parameter"
        ],
        [
          "항상 비밀 저장소",
          "Always a secret store"
        ],
        [
          "실제 객체 ID만",
          "Only real object ID"
        ],
        [
          "Plan 승인자",
          "Plan approver"
        ]
      ],
      "explanation": [
        "변수는 구성을 매개변수화한다.",
        "Variables parameterize configuration."
      ],
      "concept": "opentofu-l1-q9",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "Output의 역할은?",
        "What does an output expose?"
      ],
      "choices": [
        [
          "계산된 구성 결과값",
          "Computed configuration results"
        ],
        [
          "모든 state 자동 삭제",
          "Automatically delete state"
        ],
        [
          "Provider 구현 코드",
          "Provider implementation code"
        ],
        [
          "모든 API 기록",
          "All API records"
        ]
      ],
      "explanation": [
        "결과값을 호출자·사용자에게 전달한다.",
        "Outputs expose values to callers and users."
      ],
      "concept": "opentofu-l1-q10",
      "reference": "https://opentofu.org/docs/intro/"
    }
  ]
} satisfies AuthoredLesson;
