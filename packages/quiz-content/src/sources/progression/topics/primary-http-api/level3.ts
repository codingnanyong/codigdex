import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "요청·응답 로그의 헤더를 근거로, 증상과 가장 잘 맞는 원인과 수정을 찾아 보세요.",
    "Use header evidence in request/response logs to find the cause and fix most consistent with each symptom."
  ],
  "example": "> POST /api/items\n> Content-Type: text/plain\n> {\"name\":\"pen\"}\n< HTTP/1.1 415 Unsupported Media Type\n< Accept-Post: application/json",
  "questions": [
    {
      "prompt": [
        "예시 로그에서 JSON 본문을 보냈는데 415가 왔어요. 증거에 맞는 수정은?",
        "In the example log a JSON body got 415. Which fix matches the evidence?"
      ],
      "choices": [
        [
          "Content-Type을 application/json으로 보낸다",
          "Send Content-Type: application/json"
        ],
        [
          "Accept: application/json을 추가한다",
          "Add Accept: application/json"
        ],
        [
          "본문 길이를 줄인다",
          "Shorten the body"
        ],
        [
          "메서드를 GET으로 바꾼다",
          "Change the method to GET"
        ]
      ],
      "explanation": [
        "서버는 본문 형식을 Content-Type으로 판단하는데 text/plain이라고 선언됐습니다. Accept는 원하는 응답 형식이라 요청 본문 문제를 고치지 못해요.",
        "The server judges the body by Content-Type, which declares text/plain. Accept states the desired response format, so it cannot fix the request body."
      ],
      "concept": "content-type-mismatch",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-8.3",
      "includeExample": true
    },
    {
      "prompt": [
        "요청에 Accept: application/xml이 있고, JSON만 만드는 서버가 406을 돌려줬어요. 가장 일관된 설명은?",
        "A request has Accept: application/xml, and a JSON-only server returns 406. What is the most consistent explanation?"
      ],
      "choices": [
        [
          "클라이언트가 서버가 만들 수 없는 응답 형식을 요구했다",
          "The client asked for a response format the server cannot produce"
        ],
        [
          "요청 본문의 JSON 문법이 틀렸다",
          "The JSON syntax of the request body is wrong"
        ],
        [
          "Authorization 헤더가 없다",
          "The Authorization header is missing"
        ],
        [
          "요청의 Content-Type이 틀렸다",
          "The request's Content-Type is wrong"
        ]
      ],
      "explanation": [
        "406은 Accept 같은 협상 헤더를 만족하는 응답을 만들 수 없을 때입니다. 본문·형식 오류는 400/415, 인증 누락은 401로 드러나요.",
        "406 means no response can satisfy negotiation headers like Accept. Body or media-type errors show as 400/415, and missing auth as 401."
      ],
      "concept": "accept-negotiation-406",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-12.5.1"
    },
    {
      "prompt": [
        "https://app.example의 fetch가 https://api.example로 갔어요. 네트워크 탭엔 200과 JSON이 보이지만 JS는 CORS 오류를 받고, 응답에 Access-Control-Allow-Origin이 없어요. 판단은?",
        "A fetch from https://app.example to https://api.example shows 200 and JSON in the network tab, but JS gets a CORS error and the response lacks Access-Control-Allow-Origin. Diagnosis?"
      ],
      "choices": [
        [
          "서버는 처리했지만 ACAO가 없어 브라우저가 스크립트에 응답을 넘기지 않았다",
          "The server processed it, but the browser withheld the response from script because ACAO is missing"
        ],
        [
          "서버가 요청을 거부해 응답이 생성되지 않았다",
          "The server rejected the request, so no response was produced"
        ],
        [
          "응답의 Content-Type을 바꿔야 한다",
          "The response needs a different Content-Type"
        ],
        [
          "메서드를 OPTIONS로 바꾸면 해결된다",
          "Switching the method to OPTIONS fixes it"
        ]
      ],
      "explanation": [
        "200이 보였으니 요청은 서버에 도달해 처리됐습니다. CORS는 브라우저가 응답을 스크립트에 공개할지 결정하는 규칙이고, 그 허가가 ACAO 헤더예요.",
        "The visible 200 shows the server received and handled it. CORS governs whether the browser exposes the response to script, and ACAO is that permission."
      ],
      "concept": "cors-acao-missing",
      "reference": "https://fetch.spec.whatwg.org/#http-cors-protocol"
    },
    {
      "prompt": [
        "사전 요청에 Access-Control-Request-Headers: authorization이 있었고, 응답엔 ACAO는 맞지만 Access-Control-Allow-Headers: content-type만 있어요. 본 요청이 안 갔어요. 원인은?",
        "The preflight sent Access-Control-Request-Headers: authorization; the reply has a correct ACAO but Access-Control-Allow-Headers: content-type only. The real request was never sent. Cause?"
      ],
      "choices": [
        [
          "authorization 헤더가 허용 목록에 없다",
          "The authorization header is not in the allowed list"
        ],
        [
          "ACAO 값이 틀렸다",
          "The ACAO value is wrong"
        ],
        [
          "사전 요청은 GET이어야 한다",
          "The preflight must be a GET"
        ],
        [
          "Content-Type을 허용하면 안 된다",
          "Content-Type must not be allowed"
        ]
      ],
      "explanation": [
        "브라우저는 사전 응답이 요청한 헤더를 모두 허용할 때만 본 요청을 보냅니다. ACAO는 이미 맞다고 주어졌으니, 빠진 authorization이 원인이에요.",
        "The browser sends the real request only if the preflight allows every requested header. ACAO is stated as correct, so the missing authorization entry is the cause."
      ],
      "concept": "cors-preflight-allow-headers",
      "reference": "https://fetch.spec.whatwg.org/#http-cors-protocol"
    },
    {
      "prompt": [
        "fetch에 credentials: 'include'를 썼고 응답이 Access-Control-Allow-Origin: * 와 Access-Control-Allow-Credentials: true를 보냈는데도 차단됐어요. 이유는?",
        "A fetch uses credentials: 'include'; the response sends Access-Control-Allow-Origin: * and Access-Control-Allow-Credentials: true, yet it is blocked. Why?"
      ],
      "choices": [
        [
          "자격 증명이 포함된 요청엔 와일드카드 *가 허용되지 않는다",
          "Credentialed requests do not accept the * wildcard origin"
        ],
        [
          "Allow-Credentials 값은 대문자 TRUE여야 한다",
          "Allow-Credentials must be uppercase TRUE"
        ],
        [
          "쿠키는 CORS 요청에 절대 실을 수 없다",
          "Cookies can never be sent on CORS requests"
        ],
        [
          "Access-Control-Allow-Origin은 요청 헤더다",
          "Access-Control-Allow-Origin is a request header"
        ]
      ],
      "explanation": [
        "자격 증명 요청이면 서버는 *가 아닌 정확한 출처(예: https://app.example)를 돌려줘야 합니다. 쿠키 전송 자체는 이 조합으로 허용될 수 있어요.",
        "For credentialed requests the server must echo the exact origin, e.g. https://app.example, not *. Cookies can be sent with that combination."
      ],
      "concept": "cors-credentials-wildcard",
      "reference": "https://fetch.spec.whatwg.org/#cors-protocol-and-credentials"
    },
    {
      "prompt": [
        "프로필을 수정해도 사용자가 이전 값을 봐요. GET /me 응답에 Cache-Control: public, max-age=86400이 있어요. 증거와 맞는 판단은?",
        "Users still see old data after editing their profile. GET /me responds with Cache-Control: public, max-age=86400. Which judgment fits?"
      ],
      "choices": [
        [
          "공유 캐시를 포함해 24시간 재사용이 허용됐다. 개인 데이터엔 private 또는 no-store가 맞다",
          "Reuse for 24h, even by shared caches, is allowed; personal data needs private or no-store"
        ],
        [
          "max-age 단위가 밀리초라 1분 남짓이다",
          "max-age is in milliseconds, so it is about a minute"
        ],
        [
          "Cache-Control은 POST 응답에만 적용된다",
          "Cache-Control applies only to POST responses"
        ],
        [
          "브라우저는 Cache-Control을 무시한다",
          "Browsers ignore Cache-Control"
        ]
      ],
      "explanation": [
        "max-age는 초 단위라 86400은 하루입니다. public은 공유 캐시 저장까지 허락하므로 사용자별 응답에 쓰면 오래된 값이나 남의 데이터가 노출될 위험이 있어요.",
        "max-age is in seconds, so 86400 is a day. public even lets shared caches store it, risking stale or cross-user data on per-user responses."
      ],
      "concept": "cache-control-personalized",
      "reference": "https://www.rfc-editor.org/rfc/rfc9111#section-5.2.2.7"
    },
    {
      "prompt": [
        "요청 로그에 `Authorisation: Bearer abc123`이 찍혔고 서버는 '자격 증명 없음'으로 401을 돌려줬어요. 가장 일관된 원인은?",
        "The request log shows `Authorisation: Bearer abc123`, and the server returns 401 for 'no credentials'. What is the most consistent cause?"
      ],
      "choices": [
        [
          "헤더 이름 철자가 틀려 서버가 Authorization 필드를 받지 못했다",
          "The header name is misspelled, so the server never saw an Authorization field"
        ],
        [
          "토큰이 만료됐다",
          "The token has expired"
        ],
        [
          "Bearer는 소문자로만 써야 한다",
          "Bearer must be written in lowercase"
        ],
        [
          "토큰은 URL에 넣어야 한다",
          "The token must go in the URL"
        ]
      ],
      "explanation": [
        "표준 이름은 Authorization이고, 다른 철자는 서버가 알 수 없는 별도 필드입니다. 인증 스킴 이름은 대소문자를 가리지 않으며, '자격 증명 없음'은 만료와도 맞지 않아요.",
        "The standard name is Authorization; another spelling is just an unknown field. Auth-scheme names are case-insensitive, and 'no credentials' does not indicate expiry."
      ],
      "concept": "authorization-field-name",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-11.6.2"
    },
    {
      "prompt": [
        "CDN이 gzip 압축된 응답을 Accept-Encoding 없이 요청한 클라이언트에게도 줘서 글자가 깨졌어요. 원 응답엔 Vary가 없었어요. 원인은?",
        "A CDN served a gzip-compressed response to a client that sent no Accept-Encoding, and it looked garbled. The origin response had no Vary. Cause?"
      ],
      "choices": [
        [
          "Vary: Accept-Encoding이 없어 캐시가 압축 여부를 키로 구분하지 못했다",
          "Without Vary: Accept-Encoding the cache did not key on encoding"
        ],
        [
          "gzip은 HTTP/1.1에서 지원되지 않는다",
          "gzip is not supported in HTTP/1.1"
        ],
        [
          "Content-Length가 너무 작았다",
          "Content-Length was too small"
        ],
        [
          "클라이언트가 Accept: text/html을 보냈다",
          "The client sent Accept: text/html"
        ]
      ],
      "explanation": [
        "Vary는 어떤 요청 헤더에 따라 응답이 달라지는지 캐시에 알려 줍니다. 그 정보가 없으면 캐시는 한 버전을 모든 요청에 재사용할 수 있어요.",
        "Vary tells caches which request headers change the response. Without it, a cache may reuse one variant for every request."
      ],
      "concept": "vary-accept-encoding",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-12.5.5"
    },
    {
      "prompt": [
        "서버 로그: 응답 헤더 Content-Length: 120, 실제 보낸 본문 80바이트, 연결 유지. 클라이언트가 응답을 끝내지 못하고 대기해요. 설명은?",
        "Server log: response header Content-Length: 120, actual body 80 bytes, connection kept open. The client keeps waiting. Explanation?"
      ],
      "choices": [
        [
          "클라이언트가 선언된 나머지 40바이트를 기다리고 있다",
          "The client is waiting for the 40 declared bytes still missing"
        ],
        [
          "Content-Length는 압축 전 크기라 무관하다",
          "Content-Length counts uncompressed size, so it is irrelevant"
        ],
        [
          "Content-Length는 참고용이라 무시된다",
          "Content-Length is advisory and ignored"
        ],
        [
          "본문이 JSON이 아니라서 기다린다",
          "It waits because the body is not JSON"
        ]
      ],
      "explanation": [
        "Content-Length는 본문의 끝을 정하는 길이입니다. 선언보다 적게 오면 수신자는 메시지가 아직 안 끝났다고 보고 기다려요.",
        "Content-Length defines where the body ends. If fewer bytes arrive, the recipient treats the message as incomplete and waits."
      ],
      "concept": "content-length-framing",
      "reference": "https://www.rfc-editor.org/rfc/rfc9112#section-6.3"
    },
    {
      "prompt": [
        "응답이 `Set-Cookie: sid=abc; Secure; Path=/api`를 줬는데, 이후 http://site.example/api/x (평문 HTTP) 요청에 쿠키가 안 실려요. 원인은?",
        "A response set `Set-Cookie: sid=abc; Secure; Path=/api`, but a later request to http://site.example/api/x (plain HTTP) lacks the cookie. Cause?"
      ],
      "choices": [
        [
          "Secure 속성 때문에 보안 채널(HTTPS) 요청에만 실린다",
          "The Secure attribute limits it to secure (HTTPS) requests"
        ],
        [
          "Path=/api가 /api/x를 제외한다",
          "Path=/api excludes /api/x"
        ],
        [
          "쿠키는 POST 요청에만 실린다",
          "Cookies are sent only with POST"
        ],
        [
          "서버가 매 응답마다 Set-Cookie를 다시 보내야 한다",
          "The server must resend Set-Cookie on every response"
        ]
      ],
      "explanation": [
        "Secure 쿠키는 보안 채널로만 전송됩니다. /api/x는 /api 경로 아래라 Path 조건은 만족하므로 원인이 아니에요.",
        "Secure cookies are only sent over secure channels. /api/x is under /api, so the Path condition is satisfied and is not the cause."
      ],
      "concept": "cookie-secure-attribute",
      "reference": "https://www.rfc-editor.org/rfc/rfc6265#section-4.1.2.5"
    }
  ]
} satisfies AuthoredLesson;
