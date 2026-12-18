import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 요청 예시를 보고 서버가 돌려줄 상태 코드와 그 결과를 예측해 보세요.",
    "Predict the status code a server returns, and what it means for the client, from small request examples."
  ],
  "example": "POST   /orders     -> created order 91\nGET    /orders/91  -> found\nDELETE /orders/91  -> deleted, no body\nGET    /orders/91  -> ?",
  "questions": [
    {
      "prompt": [
        "POST /orders가 주문 91을 새로 만들었어요. 가장 알맞은 응답은?",
        "POST /orders created order 91. Which response is most appropriate?"
      ],
      "choices": [
        [
          "201 Created와 Location: /orders/91",
          "201 Created with Location: /orders/91"
        ],
        [
          "200 OK와 Location: /orders/91",
          "200 OK with Location: /orders/91"
        ],
        [
          "204 No Content",
          "204 No Content"
        ],
        [
          "302 Found와 Location: /orders/91",
          "302 Found with Location: /orders/91"
        ]
      ],
      "explanation": [
        "새 자원이 생겼으면 201이 맞고, Location으로 새 자원 주소를 알려 줍니다. 302는 '다른 곳으로 가라'는 리다이렉트라 생성 결과를 뜻하지 않아요.",
        "A newly created resource calls for 201, with Location pointing to it. 302 is a redirect telling the client to go elsewhere, not a creation result."
      ],
      "concept": "201-created-location",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-15.3.2"
    },
    {
      "prompt": [
        "예시 마지막 줄: 삭제 후 서버는 주문 91의 기록을 전혀 남기지 않았어요. GET /orders/91의 응답은?",
        "Last line of the example: after deletion the server keeps no record of order 91. What does GET /orders/91 return?"
      ],
      "choices": [
        [
          "404 Not Found",
          "404 Not Found"
        ],
        [
          "410 Gone",
          "410 Gone"
        ],
        [
          "204 No Content",
          "204 No Content"
        ],
        [
          "400 Bad Request",
          "400 Bad Request"
        ]
      ],
      "explanation": [
        "410은 서버가 '영구히 사라졌다'는 사실을 알고 있을 때 씁니다. 기록이 없어 그 사실을 알 수 없다면 404가 맞아요. 요청 형식은 정상이라 400도 아닙니다.",
        "410 is for when the server knows the resource is permanently gone. With no record it cannot know that, so 404 applies. The request itself is well-formed, so not 400."
      ],
      "concept": "404-vs-410",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-15.5.11",
      "includeExample": true
    },
    {
      "prompt": [
        "JSON을 지원하는 엔드포인트에 Content-Type: application/json과 본문 `{\"qty\": 3` (닫는 괄호 없음)을 보냈어요. 응답 코드는?",
        "An endpoint that supports JSON receives Content-Type: application/json with body `{\"qty\": 3` (missing closing brace). Which status fits?"
      ],
      "choices": [
        [
          "400 Bad Request",
          "400 Bad Request"
        ],
        [
          "415 Unsupported Media Type",
          "415 Unsupported Media Type"
        ],
        [
          "422 Unprocessable Content",
          "422 Unprocessable Content"
        ],
        [
          "500 Internal Server Error",
          "500 Internal Server Error"
        ]
      ],
      "explanation": [
        "문법이 깨진 본문은 요청 오류인 400입니다. 415는 형식 자체를 지원하지 않을 때, 422는 문법은 맞지만 내용 처리가 불가할 때 써요. 서버 고장이 아니니 500도 아닙니다.",
        "A syntactically broken body is a malformed request: 400. 415 is for an unsupported media type, 422 for well-formed content that cannot be processed. The server did not fail, so not 500."
      ],
      "concept": "400-malformed-syntax",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-15.5.1"
    },
    {
      "prompt": [
        "JSON만 받는 엔드포인트에 Content-Type: text/csv 본문을 보냈어요. 서버의 응답은?",
        "A JSON-only endpoint receives a body with Content-Type: text/csv. What does the server return?"
      ],
      "choices": [
        [
          "415 Unsupported Media Type",
          "415 Unsupported Media Type"
        ],
        [
          "406 Not Acceptable",
          "406 Not Acceptable"
        ],
        [
          "405 Method Not Allowed",
          "405 Method Not Allowed"
        ],
        [
          "404 Not Found",
          "404 Not Found"
        ]
      ],
      "explanation": [
        "요청 본문의 형식을 받을 수 없을 때가 415입니다. 406은 클라이언트가 원하는 '응답' 형식을 만들 수 없을 때라서 방향이 반대예요.",
        "415 is for a request body format the server will not accept. 406 is the opposite direction: the server cannot produce the response format the client asked for."
      ],
      "concept": "415-request-media-type",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-15.5.16"
    },
    {
      "prompt": [
        "서버는 /orders 컬렉션에 GET과 POST만 지원해요. DELETE /orders 요청에 알맞은 응답은?",
        "The server supports only GET and POST on the /orders collection. What fits a DELETE /orders request?"
      ],
      "choices": [
        [
          "405와 Allow: GET, POST",
          "405 with Allow: GET, POST"
        ],
        [
          "404 Not Found",
          "404 Not Found"
        ],
        [
          "501 Not Implemented",
          "501 Not Implemented"
        ],
        [
          "403 Forbidden",
          "403 Forbidden"
        ]
      ],
      "explanation": [
        "자원은 있지만 그 메서드를 지원하지 않으면 405이고, Allow 헤더로 가능한 메서드를 알려야 합니다. 501은 서버가 메서드 자체를 전혀 모를 때예요.",
        "The resource exists but does not support the method: 405, with an Allow header listing valid methods. 501 is for a method the server does not recognize at all."
      ],
      "concept": "405-allow",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-15.5.6"
    },
    {
      "prompt": [
        "GET /orders/91에 If-None-Match: \"v7\"을 보냈고, 현재 ETag도 \"v7\"이에요. 응답은?",
        "GET /orders/91 is sent with If-None-Match: \"v7\", and the current ETag is also \"v7\". What is the response?"
      ],
      "choices": [
        [
          "304 Not Modified, 본문 없음",
          "304 Not Modified, with no body"
        ],
        [
          "200 OK와 빈 본문",
          "200 OK with an empty body"
        ],
        [
          "204 No Content",
          "204 No Content"
        ],
        [
          "412 Precondition Failed",
          "412 Precondition Failed"
        ]
      ],
      "explanation": [
        "태그가 일치하면 클라이언트 사본이 최신이므로 304로 캐시 재사용을 알립니다. GET에서 If-None-Match가 일치할 때는 412가 아니라 304예요.",
        "A matching tag means the client's copy is current, so 304 tells it to reuse the cache. For GET with a matching If-None-Match the answer is 304, not 412."
      ],
      "concept": "304-conditional-get",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-15.4.5"
    },
    {
      "prompt": [
        "12:00:00에 보낸 요청이 429와 Retry-After: 30을 받았어요. 다시 시도해도 되는 가장 이른 시각은?",
        "A request sent at 12:00:00 gets 429 with Retry-After: 30. What is the earliest time to retry?"
      ],
      "choices": [
        [
          "12:00:30",
          "12:00:30"
        ],
        [
          "즉시",
          "Immediately"
        ],
        [
          "12:30:00",
          "12:30:00"
        ],
        [
          "다시 시도하면 안 된다",
          "Never retry"
        ]
      ],
      "explanation": [
        "Retry-After의 숫자는 초 단위 지연입니다. 30분이 아니라 30초 뒤이고, 429는 영구 거부가 아니라 잠시 기다리라는 뜻이에요.",
        "A numeric Retry-After is a delay in seconds, so 30 seconds rather than 30 minutes. 429 means wait, not a permanent refusal."
      ],
      "concept": "429-retry-after",
      "reference": "https://www.rfc-editor.org/rfc/rfc6585#section-4"
    },
    {
      "prompt": [
        "게이트웨이 서버가 뒤쪽 주문 서비스의 응답을 제한 시간 안에 받지 못했어요. 게이트웨이가 클라이언트에 줄 코드는?",
        "A gateway did not receive a response from the upstream order service in time. Which code does the gateway return to the client?"
      ],
      "choices": [
        [
          "504 Gateway Timeout",
          "504 Gateway Timeout"
        ],
        [
          "502 Bad Gateway",
          "502 Bad Gateway"
        ],
        [
          "408 Request Timeout",
          "408 Request Timeout"
        ],
        [
          "503 Service Unavailable",
          "503 Service Unavailable"
        ]
      ],
      "explanation": [
        "업스트림이 제때 응답하지 않으면 504입니다. 502는 업스트림이 잘못된 응답을 보냈을 때, 408은 클라이언트가 요청을 늦게 보냈을 때예요.",
        "An upstream that did not answer in time means 504. 502 is for an invalid upstream response, and 408 is for a client that was too slow to send its request."
      ],
      "concept": "504-gateway-timeout",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-15.6.5"
    },
    {
      "prompt": [
        "POST /reports가 보고서 생성을 접수만 하고 아직 처리 중이에요. 알맞은 응답은?",
        "POST /reports has queued a report for processing but it is not finished yet. Which response fits?"
      ],
      "choices": [
        [
          "202 Accepted",
          "202 Accepted"
        ],
        [
          "201 Created",
          "201 Created"
        ],
        [
          "200 OK",
          "200 OK"
        ],
        [
          "204 No Content",
          "204 No Content"
        ]
      ],
      "explanation": [
        "요청을 받아들였지만 처리가 끝나지 않았다면 202입니다. 201은 자원이 이미 만들어졌다는 뜻이라 아직 없는 보고서에는 맞지 않아요.",
        "Accepted but not yet completed is 202. 201 says the resource already exists, which is untrue for a report still being built."
      ],
      "concept": "202-accepted",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-15.3.3"
    },
    {
      "prompt": [
        "POST /v1/upload가 영구히 /v2/upload로 옮겨졌고, 클라이언트가 POST 메서드를 유지한 채 따라가야 해요. 알맞은 코드는?",
        "POST /v1/upload moved permanently to /v2/upload, and clients must follow while keeping the POST method. Which code fits?"
      ],
      "choices": [
        [
          "308 Permanent Redirect",
          "308 Permanent Redirect"
        ],
        [
          "301 Moved Permanently",
          "301 Moved Permanently"
        ],
        [
          "307 Temporary Redirect",
          "307 Temporary Redirect"
        ],
        [
          "302 Found",
          "302 Found"
        ]
      ],
      "explanation": [
        "308은 영구 이동이면서 메서드를 바꾸지 말라고 보장합니다. 301은 역사적으로 클라이언트가 POST를 GET으로 바꿀 수 있고, 307은 임시 이동이에요.",
        "308 is permanent and forbids changing the method. With 301 clients have historically switched POST to GET, and 307 is only temporary."
      ],
      "concept": "308-method-preserving",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-15.4.9"
    }
  ]
} satisfies AuthoredLesson;
