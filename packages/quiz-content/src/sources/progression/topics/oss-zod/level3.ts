import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Zod 관측 증거로 원인을 진단한다.",
    "Diagnose Zod from observed evidence."
  ],
  "example": "if (!result.success) showIssues(result.error.issues);",
  "questions": [
    {
      "prompt": [
        "API 타입 선언은 있는데 숫자 대신 문자열이 온다. 조치는?",
        "API has TypeScript types but returns strings instead of numbers. Action?"
      ],
      "choices": [
        [
          "경계에서 실제 payload 검증",
          "Validate actual payload at boundary"
        ],
        [
          "타입 단언만",
          "Type assertion only"
        ],
        [
          "interface 이름 변경",
          "Rename interface"
        ],
        [
          "응답 무조건 승인",
          "Approve every response"
        ]
      ],
      "explanation": [
        "정적 타입은 네트워크 입력을 검증하지 않는다.",
        "Static types do not validate network input."
      ],
      "concept": "zod-l3-q1",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "parse 오류가 UI를 중단시킨다. 값 오류를 표시하려면?",
        "parse errors interrupt the UI. How to show validation errors?"
      ],
      "choices": [
        [
          "safeParse 결과 분기",
          "Branch on safeParse result"
        ],
        [
          "오류 모두 숨김",
          "Hide all errors"
        ],
        [
          "스키마 제거",
          "Remove schema"
        ],
        [
          "입력 전체 승인",
          "Accept every input"
        ]
      ],
      "explanation": [
        "실패를 명시적 UI 상태로 다룬다.",
        "Handle failure as explicit UI state."
      ],
      "concept": "zod-l3-q2",
      "reference": "https://zod.dev/basics"
    },
    {
      "prompt": [
        "비동기 refine에서 동기 parse가 실패한다. 수정은?",
        "Synchronous parse fails with an async refinement. Fix?"
      ],
      "choices": [
        [
          "parseAsync/safeParseAsync",
          "parseAsync/safeParseAsync"
        ],
        [
          "refine 결과 무시",
          "Ignore refinement result"
        ],
        [
          "스키마를 any로",
          "Change schema to any"
        ],
        [
          "Promise를 문자열로",
          "Turn Promise into string"
        ]
      ],
      "explanation": [
        "비동기 검증은 await해야 한다.",
        "Async validation must be awaited."
      ],
      "concept": "zod-l3-q3",
      "reference": "https://zod.dev/basics"
    },
    {
      "prompt": [
        "선택 필드가 null인데 optional만 써서 실패한다. 원인은?",
        "A field is null but only optional was declared. Cause?"
      ],
      "choices": [
        [
          "Null은 별도 허용 필요",
          "Null requires separate allowance"
        ],
        [
          "Optional이 빈 배열만",
          "Optional accepts only empty arrays"
        ],
        [
          "모든 필드 필수",
          "Every field is required"
        ],
        [
          "키 길이 제한",
          "Key-length limit"
        ]
      ],
      "explanation": [
        "Undefined와 null을 구별한다.",
        "Distinguish undefined from null."
      ],
      "concept": "zod-l3-q4",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "extra 필드가 저장 결과에서 사라졌다. 기본 object를 쓴다. 이유는?",
        "Extra fields disappear from parsed output using a default object. Why?"
      ],
      "choices": [
        [
          "Unknown-key stripping",
          "Unknown-key stripping"
        ],
        [
          "DB 장애 확정",
          "Certainly DB failure"
        ],
        [
          "Refine 자동 삭제",
          "Refine automatically deletes"
        ],
        [
          "입력 암호화",
          "Input encryption"
        ]
      ],
      "explanation": [
        "필요한 키 정책을 명시한다.",
        "Choose an explicit unknown-key policy."
      ],
      "concept": "zod-l3-q5",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "문자열 \"false\"를 coerce.boolean으로 처리하니 true다. 이유는?",
        "coerce.boolean maps \"false\" to true. Why?"
      ],
      "choices": [
        [
          "비어 있지 않은 문자열은 truthy",
          "Nonempty strings are truthy"
        ],
        [
          "문자열 내용 자동 해석",
          "String text automatically interpreted"
        ],
        [
          "Boolean 역전 버그 확정",
          "Certainly boolean inversion bug"
        ],
        [
          "enum이 바꿈",
          "Enum changes it"
        ]
      ],
      "explanation": [
        "JavaScript Boolean 변환 규칙이다.",
        "It follows JavaScript Boolean conversion."
      ],
      "concept": "zod-l3-q6",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "비밀번호 확인이 다른데 둘 다 string이라 통과한다. 추가할 것은?",
        "Password and confirmation differ but both strings pass. Add?"
      ],
      "choices": [
        [
          "두 필드 비교 refinement",
          "Cross-field equality refinement"
        ],
        [
          "문자열 타입만 반복",
          "Repeat string type"
        ],
        [
          "필드 이름만 변경",
          "Rename field"
        ],
        [
          "모든 입력 trim만",
          "Trim all input only"
        ]
      ],
      "explanation": [
        "개별 타입 검사는 관계를 검증하지 않는다.",
        "Individual types do not validate relationships."
      ],
      "concept": "zod-l3-q7",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "오류가 items[2].price에 있다. UI에서 쓸 정보는?",
        "Error concerns items[2].price. What locates it in the UI?"
      ],
      "choices": [
        [
          "Issue path",
          "Issue path"
        ],
        [
          "스키마 변수명",
          "Schema variable name"
        ],
        [
          "파일 수정 시간",
          "File modification time"
        ],
        [
          "파싱 횟수",
          "Parse count"
        ]
      ],
      "explanation": [
        "Path는 중첩 위치를 나타낸다.",
        "Paths identify nested locations."
      ],
      "concept": "zod-l3-q8",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "Transform 뒤 타입이 number인데 원본 string을 저장했다. 수정은?",
        "Transform outputs number but raw string was saved. Fix?"
      ],
      "choices": [
        [
          "파싱 결과 data 사용",
          "Use parsed data"
        ],
        [
          "스키마 이름 변경",
          "Rename schema"
        ],
        [
          "타입 단언 추가",
          "Add type assertion"
        ],
        [
          "변환 제거 무조건",
          "Always remove transform"
        ]
      ],
      "explanation": [
        "검증된 출력과 원본 입력은 다를 수 있다.",
        "Validated output may differ from raw input."
      ],
      "concept": "zod-l3-q9",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "빈 문자열을 coerce.number로 처리하니 0이다. 점검은?",
        "coerce.number converts an empty string to 0. Check?"
      ],
      "choices": [
        [
          "변환 전 빈값 정책",
          "Empty-input policy before coercion"
        ],
        [
          "자동 유효 입력 확정",
          "Automatically valid input"
        ],
        [
          "키 순서만",
          "Key order only"
        ],
        [
          "스키마 파일명만",
          "Schema filename only"
        ]
      ],
      "explanation": [
        "변환 성공이 업무상 유효함을 뜻하지 않는다.",
        "Successful coercion does not prove domain validity."
      ],
      "concept": "zod-l3-q10",
      "reference": "https://zod.dev/api"
    }
  ]
} satisfies AuthoredLesson;
