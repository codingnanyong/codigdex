import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "OpenTofu 코드와 설정의 결과를 예측한다.",
    "Predict OpenTofu code and configuration results."
  ],
  "example": "tofu init\ntofu plan -out=reviewed.plan",
  "questions": [
    {
      "prompt": [
        "count=3인 resource의 인스턴스 수는?",
        "A resource has count=3. Instance count?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "1",
          "1"
        ],
        [
          "2",
          "2"
        ],
        [
          "0",
          "0"
        ]
      ],
      "explanation": [
        "Count는 인스턴스 수다.",
        "Count determines instance count."
      ],
      "concept": "opentofu-l2-q1",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "for_each 키가 dev,prod다. 주소 식별 기준은?",
        "for_each keys are dev and prod. Address identity uses?"
      ],
      "choices": [
        [
          "키 문자열",
          "Key strings"
        ],
        [
          "정렬 후 순번만",
          "Only sorted positions"
        ],
        [
          "API 응답 시간",
          "API response time"
        ],
        [
          "Provider 버전만",
          "Only provider version"
        ]
      ],
      "explanation": [
        "For_each는 키로 인스턴스를 식별한다.",
        "For_each identifies instances by key."
      ],
      "concept": "opentofu-l2-q2",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "B가 A.id를 참조한다. 의존 관계는?",
        "B references A.id. Dependency?"
      ],
      "choices": [
        [
          "B가 A에 의존",
          "B depends on A"
        ],
        [
          "A가 B에 의존",
          "A depends on B"
        ],
        [
          "항상 무관",
          "Always independent"
        ],
        [
          "항상 순환",
          "Always cyclic"
        ]
      ],
      "explanation": [
        "표현식 참조가 의존성을 만든다.",
        "Expression references create dependencies."
      ],
      "concept": "opentofu-l2-q3",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "tofu init의 일반 결과는?",
        "What does tofu init normally prepare?"
      ],
      "choices": [
        [
          "Backend·provider·module 초기화",
          "Initialize backend, providers and modules"
        ],
        [
          "모든 리소스 생성",
          "Create all resources"
        ],
        [
          "모든 서버 삭제",
          "Delete all servers"
        ],
        [
          "Plan 자동 승인",
          "Automatically approve plan"
        ]
      ],
      "explanation": [
        "Init는 작업 디렉터리를 준비한다.",
        "Init prepares the working directory."
      ],
      "concept": "opentofu-l2-q4",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "tofu plan -out=reviewed.plan의 용도는?",
        "Purpose of tofu plan -out=reviewed.plan?"
      ],
      "choices": [
        [
          "검토한 계획 저장",
          "Save a reviewable plan"
        ],
        [
          "State만 삭제",
          "Delete state only"
        ],
        [
          "API 토큰 발급",
          "Issue API token"
        ],
        [
          "Provider 소스 수정",
          "Edit provider source"
        ]
      ],
      "explanation": [
        "저장 계획은 후속 apply에 쓸 수 있다.",
        "A saved plan can be applied later."
      ],
      "concept": "opentofu-l2-q5",
      "reference": "https://opentofu.org/docs/cli/commands/plan/"
    },
    {
      "prompt": [
        "var.n=4에서 local.x=var.n*2다. x는?",
        "var.n=4; local.x=var.n*2. x?"
      ],
      "choices": [
        [
          "8",
          "8"
        ],
        [
          "4",
          "4"
        ],
        [
          "2",
          "2"
        ],
        [
          "6",
          "6"
        ]
      ],
      "explanation": [
        "로컬 식은 입력값으로 계산된다.",
        "Local expressions compute from inputs."
      ],
      "concept": "opentofu-l2-q6",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "sensitive=true 변수의 출력 효과는?",
        "What does sensitive=true primarily do to CLI display?"
      ],
      "choices": [
        [
          "민감값 표시 제한",
          "Redact sensitive display"
        ],
        [
          "State에서 항상 제거",
          "Always remove from state"
        ],
        [
          "API에 전송 안 함",
          "Never send to APIs"
        ],
        [
          "자동 비밀 회전",
          "Automatically rotate secrets"
        ]
      ],
      "explanation": [
        "표시 제한과 저장 제거는 다르다.",
        "Redaction differs from removing stored values."
      ],
      "concept": "opentofu-l2-q7",
      "reference": "https://opentofu.org/docs/language/values/variables/"
    },
    {
      "prompt": [
        "일반 resource block을 제거하고 apply한다. 보통 계획은?",
        "A normal resource block is removed, then applied. Typical plan?"
      ],
      "choices": [
        [
          "관리 객체 삭제",
          "Destroy the managed object"
        ],
        [
          "항상 그대로 보존",
          "Always preserve it"
        ],
        [
          "이름만 변경",
          "Only rename"
        ],
        [
          "State 암호화",
          "Encrypt state"
        ]
      ],
      "explanation": [
        "제거는 삭제 의도로 해석될 수 있다.",
        "Removal can express destruction intent."
      ],
      "concept": "opentofu-l2-q8",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "라이브 객체를 기존 구성에 연결하려면?",
        "How to associate an existing live object with matching configuration?"
      ],
      "choices": [
        [
          "Import",
          "Import"
        ],
        [
          "Destroy",
          "Destroy"
        ],
        [
          "Format만",
          "Format only"
        ],
        [
          "Output만",
          "Output only"
        ]
      ],
      "explanation": [
        "Import는 기존 객체를 state에 연결한다.",
        "Import associates existing objects with state."
      ],
      "concept": "opentofu-l2-q9",
      "reference": "https://opentofu.org/docs/language/state/"
    },
    {
      "prompt": [
        "tofu fmt의 목적은?",
        "Purpose of tofu fmt?"
      ],
      "choices": [
        [
          "구성 문법 형식 정리",
          "Canonical formatting"
        ],
        [
          "API 연결 검증 전부",
          "Complete API validation"
        ],
        [
          "인프라 변경 적용",
          "Apply infrastructure"
        ],
        [
          "State 복원",
          "Restore state"
        ]
      ],
      "explanation": [
        "형식 정리와 실제 검증은 다르다.",
        "Formatting differs from runtime validation."
      ],
      "concept": "opentofu-l2-q10",
      "reference": "https://opentofu.org/docs/intro/"
    }
  ]
} satisfies AuthoredLesson;
