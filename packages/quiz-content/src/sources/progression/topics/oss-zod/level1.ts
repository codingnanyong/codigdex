import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Zod의 구성 역할을 구분한다.",
    "Distinguish Zod component roles."
  ],
  "example": "// Zod 4\nconst User = z.object({ name: z.string() });",
  "questions": [
    {
      "prompt": [
        "Zod의 주 역할은?",
        "Primary role of Zod?"
      ],
      "choices": [
        [
          "런타임 데이터 스키마 검증",
          "Runtime schema validation"
        ],
        [
          "DB 거래 실행",
          "Execute DB transactions"
        ],
        [
          "UI 렌더링",
          "Render UI"
        ],
        [
          "네트워크 암호화",
          "Network encryption"
        ]
      ],
      "explanation": [
        "실제 입력값을 스키마와 대조한다.",
        "It checks actual values against schemas."
      ],
      "concept": "zod-l1-q1",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "z.string()의 기본 허용 타입은?",
        "Default accepted type of z.string()?"
      ],
      "choices": [
        [
          "문자열",
          "String"
        ],
        [
          "모든 숫자",
          "Every number"
        ],
        [
          "모든 객체",
          "Every object"
        ],
        [
          "undefined만",
          "Only undefined"
        ]
      ],
      "explanation": [
        "기본 string은 자동 문자열 변환이 아니다.",
        "Plain string schemas do not coerce."
      ],
      "concept": "zod-l1-q2",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "parse의 실패 동작은?",
        "What does parse do on validation failure?"
      ],
      "choices": [
        [
          "ZodError throw",
          "Throw ZodError"
        ],
        [
          "항상 null 반환",
          "Always return null"
        ],
        [
          "입력 자동 승인",
          "Approve input"
        ],
        [
          "서버 재시작",
          "Restart server"
        ]
      ],
      "explanation": [
        "실패는 예외 경로다.",
        "Failure uses exceptions."
      ],
      "concept": "zod-l1-q3",
      "reference": "https://zod.dev/basics"
    },
    {
      "prompt": [
        "safeParse의 반환 형태는?",
        "What does safeParse return?"
      ],
      "choices": [
        [
          "성공 여부와 data 또는 error",
          "Success discriminant with data or error"
        ],
        [
          "항상 원시 입력",
          "Always raw input"
        ],
        [
          "항상 Promise",
          "Always Promise"
        ],
        [
          "boolean만",
          "Only boolean"
        ]
      ],
      "explanation": [
        "예외 대신 판별 가능한 결과를 쓴다.",
        "It returns a discriminated result."
      ],
      "concept": "zod-l1-q4",
      "reference": "https://zod.dev/basics"
    },
    {
      "prompt": [
        "optional의 의미는?",
        "Meaning of optional?"
      ],
      "choices": [
        [
          "undefined 허용",
          "Allows undefined"
        ],
        [
          "항상 null 허용",
          "Always allows null"
        ],
        [
          "모든 빈 문자열 거절",
          "Rejects all empty strings"
        ],
        [
          "0만 허용",
          "Only allows zero"
        ]
      ],
      "explanation": [
        "누락과 null은 다르다.",
        "Missing and null differ."
      ],
      "concept": "zod-l1-q5",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "nullable의 의미는?",
        "Meaning of nullable?"
      ],
      "choices": [
        [
          "null 허용",
          "Allows null"
        ],
        [
          "항상 undefined 허용",
          "Always allows undefined"
        ],
        [
          "필드 삭제",
          "Deletes field"
        ],
        [
          "항상 빈 문자열 변환",
          "Always converts empty strings"
        ]
      ],
      "explanation": [
        "Null 허용은 optional과 다르다.",
        "Nullable differs from optional."
      ],
      "concept": "zod-l1-q6",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "z.array(schema)의 역할은?",
        "What does z.array(schema) validate?"
      ],
      "choices": [
        [
          "배열과 각 원소",
          "An array and its elements"
        ],
        [
          "모든 객체 키",
          "Every object key"
        ],
        [
          "단일 원소만",
          "Only one element"
        ],
        [
          "배열 길이만 항상",
          "Always length only"
        ]
      ],
      "explanation": [
        "각 원소에도 스키마를 적용한다.",
        "Each element is checked."
      ],
      "concept": "zod-l1-q7",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "z.enum의 용도는?",
        "Purpose of z.enum?"
      ],
      "choices": [
        [
          "허용 문자열 집합",
          "Allowed string set"
        ],
        [
          "모든 문자열 변환",
          "Convert all strings"
        ],
        [
          "숫자 평균",
          "Numeric average"
        ],
        [
          "객체 키 삭제",
          "Delete object keys"
        ]
      ],
      "explanation": [
        "열거된 값만 허용한다.",
        "Only enumerated values are accepted."
      ],
      "concept": "zod-l1-q8",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "transform의 역할은?",
        "Role of transform?"
      ],
      "choices": [
        [
          "검증 후 값 변환",
          "Transform validated data"
        ],
        [
          "DB 자동 저장",
          "Automatically save to DB"
        ],
        [
          "모든 오류 무시",
          "Ignore all errors"
        ],
        [
          "타입 선언만",
          "Type declaration only"
        ]
      ],
      "explanation": [
        "출력 타입은 입력과 달라질 수 있다.",
        "Output type can differ from input."
      ],
      "concept": "zod-l1-q9",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "refine의 역할은?",
        "Role of refine?"
      ],
      "choices": [
        [
          "추가 유효성 조건",
          "Additional validity condition"
        ],
        [
          "자동 인증",
          "Automatic authorization"
        ],
        [
          "캐시 보존",
          "Cache retention"
        ],
        [
          "코드 컴파일",
          "Code compilation"
        ]
      ],
      "explanation": [
        "업무 조건을 검증에 추가한다.",
        "It adds domain-specific checks."
      ],
      "concept": "zod-l1-q10",
      "reference": "https://zod.dev/api"
    }
  ]
} satisfies AuthoredLesson;
