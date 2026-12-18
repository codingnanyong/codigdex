import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Zod 코드와 설정의 결과를 예측한다.",
    "Predict Zod code and configuration results."
  ],
  "example": "const result = User.safeParse(payload);",
  "questions": [
    {
      "prompt": [
        "z.number().parse(\"3\")의 결과는?",
        "Result of z.number().parse(\"3\")?"
      ],
      "choices": [
        [
          "검증 실패",
          "Validation failure"
        ],
        [
          "숫자 3",
          "Number 3"
        ],
        [
          "문자열 3",
          "String 3"
        ],
        [
          "undefined",
          "undefined"
        ]
      ],
      "explanation": [
        "일반 number는 문자열을 강제 변환하지 않는다.",
        "Plain number does not coerce strings."
      ],
      "concept": "zod-l2-q1",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "z.coerce.number().parse(\"3\")의 결과는?",
        "Result of z.coerce.number().parse(\"3\")?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "문자열 3",
          "String 3"
        ],
        [
          "항상 오류",
          "Always error"
        ],
        [
          "null",
          "null"
        ]
      ],
      "explanation": [
        "Coerce가 Number 변환을 적용한다.",
        "Coercion applies Number conversion."
      ],
      "concept": "zod-l2-q2",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "z.string().min(2).safeParse(\"a\").success는?",
        "z.string().min(2).safeParse(\"a\").success?"
      ],
      "choices": [
        [
          "false",
          "false"
        ],
        [
          "true",
          "true"
        ],
        [
          "undefined",
          "undefined"
        ],
        [
          "2",
          "2"
        ]
      ],
      "explanation": [
        "한 글자는 최소 두 글자보다 짧다.",
        "One character is shorter than two."
      ],
      "concept": "zod-l2-q3",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "z.string().optional().parse(undefined)는?",
        "Result of z.string().optional().parse(undefined)?"
      ],
      "choices": [
        [
          "undefined",
          "undefined"
        ],
        [
          "null",
          "null"
        ],
        [
          "빈 문자열",
          "Empty string"
        ],
        [
          "항상 오류",
          "Always error"
        ]
      ],
      "explanation": [
        "Optional은 undefined를 허용한다.",
        "Optional accepts undefined."
      ],
      "concept": "zod-l2-q4",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "z.string().nullable().parse(null)은?",
        "Result of z.string().nullable().parse(null)?"
      ],
      "choices": [
        [
          "null",
          "null"
        ],
        [
          "undefined",
          "undefined"
        ],
        [
          "문자열 null",
          "String null"
        ],
        [
          "항상 오류",
          "Always error"
        ]
      ],
      "explanation": [
        "Nullable은 null을 그대로 허용한다.",
        "Nullable accepts null as is."
      ],
      "concept": "zod-l2-q5",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "Zod 4 z.object({a:z.number()}).parse({a:1,b:2})는?",
        "Zod 4 z.object({a:z.number()}).parse({a:1,b:2})?"
      ],
      "choices": [
        [
          "{a:1}",
          "{a:1}"
        ],
        [
          "{a:1,b:2}",
          "{a:1,b:2}"
        ],
        [
          "항상 오류",
          "Always error"
        ],
        [
          "{}",
          "{}"
        ]
      ],
      "explanation": [
        "기본 object는 알 수 없는 키를 제거한다.",
        "Default objects strip unknown keys."
      ],
      "concept": "zod-l2-q6",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "Zod 4 z.strictObject({a:z.number()})에 b도 넣으면?",
        "Zod 4 z.strictObject({a:z.number()}) also receives b. Result?"
      ],
      "choices": [
        [
          "오류",
          "Error"
        ],
        [
          "b 제거 후 성공",
          "Success after stripping b"
        ],
        [
          "b 항상 유지",
          "Always preserve b"
        ],
        [
          "a 삭제",
          "Delete a"
        ]
      ],
      "explanation": [
        "Strict object는 알 수 없는 키를 거절한다.",
        "Strict objects reject unknown keys."
      ],
      "concept": "zod-l2-q7",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "z.string().transform(s=>s.length).parse(\"cat\")은?",
        "Result of z.string().transform(s=>s.length).parse(\"cat\")?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "cat",
          "cat"
        ],
        [
          "true",
          "true"
        ],
        [
          "항상 오류",
          "Always error"
        ]
      ],
      "explanation": [
        "변환 출력은 문자열 길이다.",
        "The output is the string length."
      ],
      "concept": "zod-l2-q8",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "z.enum([\"red\",\"blue\"]).safeParse(\"green\").success는?",
        "z.enum([\"red\",\"blue\"]).safeParse(\"green\").success?"
      ],
      "choices": [
        [
          "false",
          "false"
        ],
        [
          "true",
          "true"
        ],
        [
          "green",
          "green"
        ],
        [
          "blue",
          "blue"
        ]
      ],
      "explanation": [
        "선언된 값 밖이다.",
        "The value is outside the declared set."
      ],
      "concept": "zod-l2-q9",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "Zod 4 z.string().default(\"x\").parse(undefined)는?",
        "Zod 4 z.string().default(\"x\").parse(undefined)?"
      ],
      "choices": [
        [
          "x",
          "x"
        ],
        [
          "undefined",
          "undefined"
        ],
        [
          "null",
          "null"
        ],
        [
          "항상 오류",
          "Always error"
        ]
      ],
      "explanation": [
        "Default는 undefined에 기본값을 준다.",
        "Default supplies a value for undefined."
      ],
      "concept": "zod-l2-q10",
      "reference": "https://zod.dev/api"
    }
  ]
} satisfies AuthoredLesson;
