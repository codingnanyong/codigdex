import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "구체적인 요청에서 라우트·매개변수·본문을 구분합니다.",
    "Distinguish routes, parameters and bodies in concrete requests."
  ],
  "example": "GET /books/7?lang=ko -> route GET /books/:id",
  "questions": [
    {
      "prompt": [
        "GET /books/7?lang=ko에서 경로 매개변수 id는?",
        "For GET /books/7?lang=ko, what is the path parameter id?"
      ],
      "choices": [
        [
          "7",
          "7"
        ],
        [
          "ko",
          "ko"
        ],
        [
          "GET",
          "GET"
        ],
        [
          "books",
          "books"
        ]
      ],
      "explanation": [
        ":id 위치에 있는 경로 조각이 값입니다.",
        "The segment at the :id position supplies its value."
      ],
      "concept": "route-path-param",
      "reference": "https://expressjs.com/en/guide/routing.html"
    },
    {
      "prompt": [
        "같은 경로의 조회와 생성을 구분하는 요청 요소는?",
        "Which request element distinguishes reading and creating at the same path?"
      ],
      "choices": [
        [
          "HTTP 메서드",
          "HTTP method"
        ],
        [
          "클라이언트 IP만",
          "Only client IP"
        ],
        [
          "응답 Content-Type만",
          "Only response Content-Type"
        ],
        [
          "URL fragment만",
          "Only URL fragment"
        ]
      ],
      "explanation": [
        "라우트는 일반적으로 메서드와 경로를 함께 선택합니다.",
        "Routes normally match both method and path."
      ],
      "concept": "route-method",
      "reference": "https://expressjs.com/en/guide/routing.html"
    },
    {
      "prompt": [
        "GET /books?limit=10의 limit는?",
        "What is limit in GET /books?limit=10?"
      ],
      "choices": [
        [
          "쿼리 매개변수",
          "Query parameter"
        ],
        [
          "경로 매개변수",
          "Path parameter"
        ],
        [
          "응답 헤더",
          "Response header"
        ],
        [
          "본문 필드",
          "Body field"
        ]
      ],
      "explanation": [
        "물음표 뒤 값은 쿼리 문자열입니다.",
        "Values after the question mark belong to the query string."
      ],
      "concept": "route-query",
      "reference": "https://expressjs.com/en/guide/routing.html"
    },
    {
      "prompt": [
        "POST /books의 JSON {title:'A'}에서 title은?",
        "Where does title belong in POST /books with JSON {title:'A'}?"
      ],
      "choices": [
        [
          "요청 본문",
          "Request body"
        ],
        [
          "경로 매개변수",
          "Path parameter"
        ],
        [
          "응답 상태 줄",
          "Response status line"
        ],
        [
          "HTTP 메서드",
          "HTTP method"
        ]
      ],
      "explanation": [
        "JSON은 요청의 데이터 본문입니다.",
        "The JSON is the request's data body."
      ],
      "concept": "route-body",
      "reference": "https://expressjs.com/en/guide/routing.html"
    },
    {
      "prompt": [
        "/books/:id에 /authors/7을 보내면 경로 일치는?",
        "Does /authors/7 match /books/:id?"
      ],
      "choices": [
        [
          "일치하지 않는다",
          "It does not match"
        ],
        [
          "id=authors로 일치",
          "It matches with id=authors"
        ],
        [
          "id=books로 일치",
          "It matches with id=books"
        ],
        [
          "메서드와 무관하게 항상 일치",
          "It always matches regardless of method"
        ]
      ],
      "explanation": [
        "고정 경로 조각 books가 다릅니다.",
        "The literal books segment differs."
      ],
      "concept": "route-literal",
      "reference": "https://expressjs.com/en/guide/routing.html"
    },
    {
      "prompt": [
        "경로의 '7'을 정수 ID로 사용하기 전 필요한 것은?",
        "What is needed before using path value '7' as an integer ID?"
      ],
      "choices": [
        [
          "명시적 변환과 유효성 검사",
          "Explicit conversion and validation"
        ],
        [
          "응답 상태만 변경",
          "Only changing response status"
        ],
        [
          "문자열 그대로 산술 가정",
          "Assuming string arithmetic is integer arithmetic"
        ],
        [
          "본문에서 같은 키 삭제",
          "Deleting the same key from the body"
        ]
      ],
      "explanation": [
        "경로 값은 보통 문자열이므로 숫자 계약을 확인합니다.",
        "Path values are usually strings, so verify the numeric contract."
      ],
      "concept": "route-param-type",
      "reference": "https://expressjs.com/en/guide/routing.html"
    },
    {
      "prompt": [
        "GET /books/7과 GET /books/8은 어떤 라우트로 처리 가능한가?",
        "Which route can handle both GET /books/7 and GET /books/8?"
      ],
      "choices": [
        [
          "GET /books/:id",
          "GET /books/:id"
        ],
        [
          "POST /books/:id",
          "POST /books/:id"
        ],
        [
          "GET /authors/:id",
          "GET /authors/:id"
        ],
        [
          "GET /books",
          "GET /books"
        ]
      ],
      "explanation": [
        "변수 조각이 다른 ID 값을 받습니다.",
        "The variable segment accepts different IDs."
      ],
      "concept": "route-variable",
      "reference": "https://expressjs.com/en/guide/routing.html"
    },
    {
      "prompt": [
        "매칭되는 라우트가 없는 요청의 일반적 HTTP 결과는?",
        "What is a typical HTTP result when no route matches?"
      ],
      "choices": [
        [
          "404",
          "404"
        ],
        [
          "201",
          "201"
        ],
        [
          "204",
          "204"
        ],
        [
          "304",
          "304"
        ]
      ],
      "explanation": [
        "찾는 리소스에 대한 처리 경로가 없습니다.",
        "No matching resource handler was found."
      ],
      "concept": "route-not-found",
      "reference": "https://expressjs.com/en/guide/routing.html"
    },
    {
      "prompt": [
        "GET /items/:id에서 :id의 의미는?",
        "What does :id mean in GET /items/:id?"
      ],
      "choices": [
        [
          "요청 경로에서 값을 추출하는 자리",
          "A placeholder extracting a value from the path"
        ],
        [
          "항상 문자열 id 자체",
          "Always the literal string id"
        ],
        [
          "응답 본문 전체",
          "The entire response body"
        ],
        [
          "인증 헤더 이름",
          "An authentication header name"
        ]
      ],
      "explanation": [
        "동적 경로 부분을 이름으로 참조합니다.",
        "It names a dynamic part of the path."
      ],
      "concept": "route-placeholder",
      "reference": "https://expressjs.com/en/guide/routing.html"
    },
    {
      "prompt": [
        "GET /health가 상태만 반환하고 DB를 바꾸지 않는다. 이 라우트의 역할은?",
        "GET /health reports status without modifying the DB. What role does this route serve?"
      ],
      "choices": [
        [
          "상태 조회 엔드포인트",
          "A health-query endpoint"
        ],
        [
          "계정 생성 엔드포인트",
          "An account-creation endpoint"
        ],
        [
          "파일 삭제 엔드포인트",
          "A file-deletion endpoint"
        ],
        [
          "결제 실행 엔드포인트",
          "A payment-execution endpoint"
        ]
      ],
      "explanation": [
        "요청의 의도는 상태를 읽는 것입니다.",
        "The request's intent is to read status."
      ],
      "concept": "route-health",
      "reference": "https://expressjs.com/en/guide/routing.html"
    }
  ]
} satisfies AuthoredLesson;
