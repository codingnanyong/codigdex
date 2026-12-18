import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Zod 경계 조건과 실패 의미를 판단한다.",
    "Reason about Zod limits and failure semantics."
  ],
  "example": "z.string().transform(s => s.length).prefault('cat')",
  "questions": [
    {
      "prompt": [
        "문자열 ID 스키마는 통과했지만 로그인 사용자가 다른 사용자의 주문 ID를 보냈다. 차단 위치는?\n\nparsed input={orderId:'o2'}; session user=u1; order o2 owner=u2",
        "A string-ID schema passes, but the signed-in user supplied another user's order ID. Where must access be rejected?\n\nparsed input={orderId:'o2'}; session user=u1; order o2 owner=u2"
      ],
      "choices": [
        [
          "서버의 객체 소유권·권한 검사",
          "Server-side object ownership/authorization checks"
        ],
        [
          "문자열 검증에서 자동 차단",
          "Automatically in string validation"
        ],
        [
          "프런트 버튼 숨김만",
          "Only by hiding a frontend button"
        ],
        [
          "타입 선언 파일만",
          "Only in a type declaration"
        ]
      ],
      "explanation": [
        "자료형 검증은 권한 검사가 아닙니다. 파싱 결과와 인증된 주체를 서버 권한 규칙으로 연결해야 합니다.",
        "Type validation is not authorization. Apply server policy to parsed input and the authenticated principal."
      ],
      "concept": "zod-l4-q1",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "Zod 4에서 undefined 입력의 결과는?\n\nz.string().trim().toUpperCase().default(' tuna ').parse(undefined)",
        "What is the result for undefined input in Zod 4?\n\nz.string().trim().toUpperCase().default(' tuna ').parse(undefined)"
      ],
      "choices": [
        [
          "' tuna '",
          "' tuna '"
        ],
        [
          "'TUNA'",
          "'TUNA'"
        ],
        [
          "undefined",
          "undefined"
        ],
        [
          "ZodError",
          "ZodError"
        ]
      ],
      "explanation": [
        "default는 undefined에서 출력 기본값을 바로 반환합니다. 이 값에 앞의 변환이 다시 실행되는 것은 아닙니다.",
        "default returns its output default directly for undefined; preceding transforms do not run again on that value."
      ],
      "concept": "zod-l4-q2",
      "reference": "https://zod.dev/api#defaults"
    },
    {
      "prompt": [
        "같은 변환에 prefault를 사용한 Zod 4 코드의 결과는?\n\nz.string().trim().toUpperCase().prefault(' tuna ').parse(undefined)",
        "What does this Zod 4 prefault case produce?\n\nz.string().trim().toUpperCase().prefault(' tuna ').parse(undefined)"
      ],
      "choices": [
        [
          "'TUNA'",
          "'TUNA'"
        ],
        [
          "' tuna '",
          "' tuna '"
        ],
        [
          "undefined",
          "undefined"
        ],
        [
          "ZodError",
          "ZodError"
        ]
      ],
      "explanation": [
        "prefault는 입력 대체값을 파싱 경로에 통과시키므로 trim과 대문자 변환이 적용됩니다.",
        "prefault supplies an input to the parsing path, so trimming and uppercasing apply."
      ],
      "concept": "zod-l4-q3",
      "reference": "https://zod.dev/api#prefaults"
    },
    {
      "prompt": [
        "두 요청이 email 사용 가능 검사를 동시에 통과했다. 동일 email 계정이 한 개만 생기도록 확정할 경계는?\n\nBoth Zod parses succeed before either INSERT commits.",
        "Two requests pass the email-availability check concurrently. Which boundary ensures only one account with that email exists?\n\nBoth Zod parses succeed before either INSERT commits."
      ],
      "choices": [
        [
          "DB 고유 제약과 충돌 처리",
          "A database unique constraint and conflict handling"
        ],
        [
          "클라이언트 버튼 비활성화만",
          "Only disable the client button"
        ],
        [
          "서버 Zod 파싱만 두 번 실행",
          "Only run server parsing twice"
        ],
        [
          "응답 시간을 늘림",
          "Increase response delay"
        ]
      ],
      "explanation": [
        "선행 조회 뒤 삽입 사이에는 경쟁이 있습니다. 동시 쓰기의 고유성은 DB 제약으로 지키고 충돌을 처리해야 합니다.",
        "A check-then-insert race remains. Enforce uniqueness at the database write boundary and handle conflicts."
      ],
      "concept": "zod-l4-q4",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "결제 수량에 catch(1)을 사용했다. 입력이 'many'일 때 조용히 1개 주문이 만들어지는 문제를 막으려면?\n\nPolicy: missing quantity may default to 1; invalid supplied quantity must fail.",
        "Quantity uses catch(1). Invalid input 'many' silently creates a one-item order. How should this be prevented?\n\nPolicy: missing quantity may default to 1; invalid supplied quantity must fail."
      ],
      "choices": [
        [
          "누락 기본값과 제공된 잘못된 값의 실패 경로를 분리",
          "Separate missing defaults from rejection of invalid supplied values"
        ],
        [
          "모든 실패를 1로 유지",
          "Keep mapping every failure to 1"
        ],
        [
          "invalid 값을 null로 바꿔 성공",
          "Convert invalid values to null and succeed"
        ],
        [
          "로그만 남기고 계속 결제",
          "Log and continue payment"
        ]
      ],
      "explanation": [
        "누락과 유효하지 않은 입력은 다른 계약입니다. 광범위한 fallback은 입력 오류를 유효한 주문으로 바꿀 수 있습니다.",
        "Missing and invalid are different contracts. Broad fallback can turn input errors into valid orders."
      ],
      "concept": "zod-l4-q5",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "양의 정수 수량만 허용하는 정책에서 z.number()만으로 놓치는 입력 집합은?\n\nTest inputs: -1, 0, 1.5, 2",
        "Which inputs are missed if a positive-integer quantity policy uses only z.number()?\n\nTest inputs: -1, 0, 1.5, 2"
      ],
      "choices": [
        [
          "-1, 0, 1.5",
          "-1, 0, 1.5"
        ],
        [
          "2만",
          "Only 2"
        ],
        [
          "네 값 모두 거부",
          "All four are rejected"
        ],
        [
          "숫자형은 모두 양의 정수",
          "Every number is a positive integer"
        ]
      ],
      "explanation": [
        "숫자형과 양수·정수 제약은 별도입니다. 경계 0과 분수도 시험해야 합니다.",
        "Number type, positivity, and integrality are separate. Test zero and fractional boundaries."
      ],
      "concept": "zod-l4-q6",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "trim 변환은 성공했지만 이후 코드가 원래 req.body.name을 저장한다. 무엇을 시험해야 하는가?\n\ninput name='  Ada  '; parsed name='Ada'",
        "Trimming succeeds but later code stores the original req.body.name. What should be tested?\n\ninput name='  Ada  '; parsed name='Ada'"
      ],
      "choices": [
        [
          "저장 결과가 파싱 출력 Ada인지",
          "Whether persistence uses parsed output Ada"
        ],
        [
          "원본 객체가 자동 수정됐는지만",
          "Only whether the original object was mutated automatically"
        ],
        [
          "HTTP 상태 코드만",
          "Only HTTP status"
        ],
        [
          "스키마 변수 이름만",
          "Only the schema variable name"
        ]
      ],
      "explanation": [
        "파싱의 성공과 실제 소비한 값은 구분해야 합니다. 변환된 출력이 저장 경로까지 전달되는지 확인합니다.",
        "Parsing success and consumed data are different. Verify that transformed output reaches persistence."
      ],
      "concept": "zod-l4-q7",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "응답의 type='paid'인데 receipt 필드가 없다. type별로 다른 필수 필드를 검증하려면?\n\npending requires type='pending'; paid requires type='paid' and receipt:string",
        "A response has type='paid' but lacks receipt. Which schema structure validates branch-specific required fields?\n\npending requires type='pending'; paid requires type='paid' and receipt:string"
      ],
      "choices": [
        [
          "type literal로 분기하는 discriminated union",
          "A discriminated union with literal type branches"
        ],
        [
          "type을 제거한 아무 객체",
          "Any object with type removed"
        ],
        [
          "receipt를 모든 분기에서 optional",
          "Make receipt optional in every branch"
        ],
        [
          "응답 전체를 catch({})",
          "Catch every response as {}"
        ]
      ],
      "explanation": [
        "분기 식별자와 분기별 계약을 함께 검증해야 잘못된 상태 조합을 막습니다.",
        "Validate the discriminator together with branch contracts to reject invalid state combinations."
      ],
      "concept": "zod-l4-q8",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "브라우저 검증을 우회한 직접 HTTP 요청이 들어온다. 신뢰 경계를 지키는 처리 순서는?\n\nThe endpoint writes inventory; the caller controls its request body.",
        "A direct HTTP request bypasses browser validation. Which sequence preserves the trust boundary?\n\nThe endpoint writes inventory; the caller controls its request body."
      ],
      "choices": [
        [
          "서버 파싱·권한·업무 제약을 통과한 출력만 쓰기",
          "Write only output passing server parsing, authorization, and business constraints"
        ],
        [
          "원문 저장 후 클라이언트에 검증 요청",
          "Store raw input, then ask the client to validate"
        ],
        [
          "클라이언트 스키마 이름만 확인",
          "Only check the client schema name"
        ],
        [
          "User-Agent가 브라우저면 허용",
          "Allow whenever User-Agent says browser"
        ]
      ],
      "explanation": [
        "클라이언트 검증은 서버 검증을 대체하지 않습니다. 저장 전 서버에서 실제 데이터를 검증해야 합니다.",
        "Client validation does not replace server validation. Validate actual data on the server before persistence."
      ],
      "concept": "zod-l4-q9",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "상품 원산지 필드가 z.string()을 통과했다. 허위 원산지를 막기 위해 추가로 필요한 근거는?\n\nThe seller can submit any string; origin accuracy affects approval.",
        "A product-origin field passes z.string(). What additional evidence is needed to prevent a false origin claim?\n\nThe seller can submit any string; origin accuracy affects approval."
      ],
      "choices": [
        [
          "권한 있는 출처·업무 검증과 증빙 대조",
          "Authorized provenance, business validation, and evidence reconciliation"
        ],
        [
          "문자열 길이만 늘리기",
          "Only increase string length"
        ],
        [
          "parse 성공만 승인 근거로 사용",
          "Approve solely on parse success"
        ],
        [
          "type assertion 추가",
          "Add a type assertion"
        ]
      ],
      "explanation": [
        "형식의 유효성과 사실의 진위는 다릅니다. 승인에 필요한 외부·업무 근거를 대조해야 합니다.",
        "Valid form differs from factual truth. Reconcile the evidence required for the business decision."
      ],
      "concept": "zod-l4-q10",
      "reference": "https://zod.dev/api"
    }
  ]
} satisfies AuthoredLesson;
