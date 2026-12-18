import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "미들웨어 순서와 응답 종료에 따른 결과를 예측합니다.",
    "Predict results of middleware ordering and response termination."
  ],
  "example": "parse JSON -> authenticate -> handler -> error handler",
  "questions": [
    {
      "prompt": [
        "JSON 파서 전에 핸들러가 req.body를 읽으면?",
        "A handler reads req.body before JSON-parser middleware runs. What is the likely result?"
      ],
      "choices": [
        [
          "파싱된 JSON을 사용할 수 없다",
          "Parsed JSON is unavailable"
        ],
        [
          "모든 필드가 자동 숫자 변환",
          "All fields automatically become numbers"
        ],
        [
          "응답 본문으로 JSON이 이동",
          "JSON moves to the response body"
        ],
        [
          "파서는 뒤에서 소급 적용",
          "The parser applies retroactively"
        ]
      ],
      "explanation": [
        "선행 단계가 데이터를 준비해야 소비할 수 있습니다.",
        "A preceding step must prepare data before consumption."
      ],
      "concept": "middleware-parser-order",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    },
    {
      "prompt": [
        "인증 미들웨어가 401을 보내고 next를 호출하지 않았다. 다음 핸들러는?",
        "Authentication middleware sends 401 without calling next. What happens to the next handler?"
      ],
      "choices": [
        [
          "정상적으로 실행되지 않는다",
          "It is not normally reached"
        ],
        [
          "항상 두 번 실행",
          "It always runs twice"
        ],
        [
          "요청 본문만 실행",
          "Only the request body executes"
        ],
        [
          "인증 없이 자동 실행",
          "It automatically runs without authentication"
        ]
      ],
      "explanation": [
        "응답을 종료하는 분기는 다음 단계로 넘길 필요가 없습니다.",
        "A branch ending the response need not pass control onward."
      ],
      "concept": "middleware-auth-stop",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    },
    {
      "prompt": [
        "미들웨어가 응답도 보내지 않고 next도 호출하지 않으면?",
        "Middleware neither sends a response nor calls next. What happens?"
      ],
      "choices": [
        [
          "요청이 완료되지 않고 대기할 수 있다",
          "The request can remain unfinished"
        ],
        [
          "자동 204로 완료",
          "It automatically completes with 204"
        ],
        [
          "다음 핸들러 자동 실행",
          "The next handler runs automatically"
        ],
        [
          "자동 롤백 후 200",
          "It automatically rolls back and returns 200"
        ]
      ],
      "explanation": [
        "완료하거나 제어를 전달하는 경로가 빠졌습니다.",
        "A completion or control-transfer path is missing."
      ],
      "concept": "middleware-hang",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    },
    {
      "prompt": [
        "A가 req.user를 넣고 next, B가 req.user.id를 읽는다. 필요한 순서는?",
        "A sets req.user and calls next; B reads req.user.id. Which order is required?"
      ],
      "choices": [
        [
          "A 다음 B",
          "A then B"
        ],
        [
          "B 다음 A",
          "B then A"
        ],
        [
          "항상 병렬",
          "Always parallel"
        ],
        [
          "응답 뒤 둘 다 실행",
          "Both after the response"
        ]
      ],
      "explanation": [
        "소비 전에 생산 단계가 실행돼야 합니다.",
        "The producer must run before the consumer."
      ],
      "concept": "middleware-data-order",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    },
    {
      "prompt": [
        "미들웨어가 응답을 보낸 뒤 next도 불러 다음 핸들러가 다시 응답한다. 위험은?",
        "Middleware sends a response, then calls next; the handler responds again. What is the risk?"
      ],
      "choices": [
        [
          "이미 보낸 응답에 다시 쓰기 오류",
          "An error from writing an already-sent response"
        ],
        [
          "자동 응답 병합",
          "Automatic response merging"
        ],
        [
          "두 응답이 하나의 유효 JSON",
          "The two responses become one valid JSON"
        ],
        [
          "첫 응답이 항상 취소",
          "The first response is always canceled"
        ]
      ],
      "explanation": [
        "한 요청의 응답 종료를 중복 처리하면 안 됩니다.",
        "Response completion must not be performed twice."
      ],
      "concept": "middleware-double-send",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    },
    {
      "prompt": [
        "Express에서 next(err)를 호출하면 일반 핸들러 흐름은?",
        "In Express, what does next(err) do to normal handler flow?"
      ],
      "choices": [
        [
          "오류 처리 경로로 전달",
          "Passes control to error handling"
        ],
        [
          "오류를 정상 데이터로 주입",
          "Injects the error as normal data"
        ],
        [
          "현재 요청을 새로 생성",
          "Creates a new request"
        ],
        [
          "응답을 무조건 200으로 종료",
          "Always ends with 200"
        ]
      ],
      "explanation": [
        "오류 인자는 일반 흐름과 다른 처리를 선택합니다.",
        "The error argument selects a different handling path."
      ],
      "concept": "middleware-error-next",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    },
    {
      "prompt": [
        "인증 전에 비용 큰 파일 업로드 처리를 실행한다. 비인증 요청의 결과는?",
        "Expensive upload processing runs before authentication. What happens for unauthenticated requests?"
      ],
      "choices": [
        [
          "거부되기 전에 자원을 소비할 수 있다",
          "They can consume resources before rejection"
        ],
        [
          "업로드 비용은 항상 0",
          "Upload cost is always zero"
        ],
        [
          "인증이 소급 적용돼 비용 취소",
          "Authentication retroactively cancels the cost"
        ],
        [
          "업로드가 인증을 자동 대체",
          "Uploading automatically authenticates"
        ]
      ],
      "explanation": [
        "순서는 접근 통제뿐 아니라 자원 사용에도 영향을 줍니다.",
        "Ordering affects resource use as well as access control."
      ],
      "concept": "middleware-cost-order",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    },
    {
      "prompt": [
        "요청 ID를 붙인 뒤 로거를 실행했다. 로그에는?",
        "A request ID is assigned before logging middleware runs. What can the logger include?"
      ],
      "choices": [
        [
          "같은 요청 ID",
          "The assigned request ID"
        ],
        [
          "미래 요청 ID만",
          "Only a future request ID"
        ],
        [
          "반드시 빈 ID",
          "Necessarily an empty ID"
        ],
        [
          "응답 캐시 키만",
          "Only a response cache key"
        ]
      ],
      "explanation": [
        "앞 단계가 만든 문맥을 뒤 단계가 사용할 수 있습니다.",
        "Later middleware can use context created earlier."
      ],
      "concept": "middleware-request-context",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    },
    {
      "prompt": [
        "인증을 /admin 라우터에만 적용했다. /public 요청은?",
        "Authentication is mounted only on the /admin router. What about /public requests?"
      ],
      "choices": [
        [
          "그 미들웨어를 거치지 않는다",
          "They do not pass through that middleware"
        ],
        [
          "항상 401이다",
          "They always return 401"
        ],
        [
          "관리자 권한을 자동 받는다",
          "They automatically get admin privileges"
        ],
        [
          "/admin으로 리다이렉트된다",
          "They redirect to /admin"
        ]
      ],
      "explanation": [
        "마운트 범위가 미들웨어 적용 경로를 결정합니다.",
        "Mount scope determines where middleware applies."
      ],
      "concept": "middleware-mount-scope",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    },
    {
      "prompt": [
        "타이밍 미들웨어가 시작 전에 시간을 저장하고 응답 finish에서 차이를 잰다. 측정값은?",
        "Timing middleware stores start time and measures the difference on response finish. What is measured?"
      ],
      "choices": [
        [
          "그 구간의 요청 처리 경과 시간",
          "Elapsed request handling time over that interval"
        ],
        [
          "사용자 클릭 전 대기 시간",
          "Time before the user's click"
        ],
        [
          "DB 실행 시간만",
          "Only DB execution time"
        ],
        [
          "전체 서비스 가동 시간",
          "Total service uptime"
        ]
      ],
      "explanation": [
        "측정 경계 안에 포함된 처리 시간입니다.",
        "It measures processing within the defined boundaries."
      ],
      "concept": "middleware-duration",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    }
  ]
} satisfies AuthoredLesson;
