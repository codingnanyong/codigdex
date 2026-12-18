import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "재시도·동시 수정·인코딩·페이지 끝 같은 경계 상황에서 REST 엔드포인트가 정의대로 동작하는지 검증해 보세요.",
    "Verify REST endpoint behavior at the edges: retries, concurrent edits, encoding, the last page and compatibility."
  ],
  "example": "PUT   /users/42  {\"name\":\"Ana\",\"plan\":\"pro\"}\nPATCH /users/42  {\"op\":\"add-credit\",\"amount\":10}\nPOST  /users/42/orders\nGET   /users?cursor=c9&limit=2\n< Link: </users?cursor=d4&limit=2>; rel=\"next\"",
  "questions": [
    {
      "prompt": [
        "검색 조건을 GET 요청의 본문에 JSON으로 담아 보내려 해요. 중간 프록시가 있을 때 이 설계는 믿을 만한가요?",
        "You plan to send search filters as a JSON body on a GET request, with proxies in between. Is this design reliable?"
      ],
      "choices": [
        [
          "아니다. GET 본문은 정의된 의미가 없어 무시·거부될 수 있으니 쿼리나 POST 검색을 쓴다",
          "No; GET content has no defined semantics and may be dropped or rejected, so use the query or a POST search"
        ],
        [
          "그렇다. GET 본문은 항상 서버까지 전달된다",
          "Yes; a GET body always reaches the server"
        ],
        [
          "그렇다. 캐시는 본문을 키로 사용한다",
          "Yes; caches key responses on the body"
        ],
        [
          "아니다. GET 요청은 쿼리 문자열도 가질 수 없다",
          "No; GET requests cannot have a query string either"
        ]
      ],
      "explanation": [
        "HTTP는 GET 본문의 의미를 정의하지 않으며, 일부 구현은 이를 거부하거나 버립니다. 캐시도 본문을 키로 쓰지 않아 다른 검색 결과가 섞일 수 있어요.",
        "HTTP defines no semantics for GET content and some implementations reject or drop it. Caches do not key on the body either, so results could mix."
      ],
      "concept": "get-content-semantics",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-9.3.1"
    },
    {
      "prompt": [
        "예시의 PATCH(add-credit 10)가 성공했지만 응답이 유실돼 클라이언트가 똑같이 재전송했어요. 다른 쓰기는 없다고 가정할 때 결과는?",
        "The example PATCH (add-credit 10) succeeded but its response was lost, so the client resent it unchanged. Assuming no other writers, what results?"
      ],
      "choices": [
        [
          "크레딧이 20 늘 수 있다. 이 PATCH는 멱등이 아니다",
          "Credit may rise by 20, because this PATCH is not idempotent"
        ],
        [
          "PATCH는 항상 멱등이라 10만 늘어난다",
          "PATCH is always idempotent, so it rises by 10"
        ],
        [
          "서버가 반드시 409를 돌려준다",
          "The server must return 409"
        ],
        [
          "두 번째 요청은 자동으로 GET이 된다",
          "The second request automatically becomes a GET"
        ]
      ],
      "explanation": [
        "PATCH는 멱등이 보장되지 않으며, '더하기' 연산은 반복하면 효과가 누적됩니다. 그래서 재시도 전 조건부 요청 같은 장치가 필요해요.",
        "PATCH is not guaranteed idempotent, and an 'add' operation accumulates when repeated. Retries need a guard such as a conditional request."
      ],
      "concept": "patch-not-idempotent",
      "reference": "https://www.rfc-editor.org/rfc/rfc5789#section-2",
      "includeExample": true
    },
    {
      "prompt": [
        "POST /users/42/orders가 타임아웃 뒤 재전송되면 주문이 중복될 수 있어요. 표준 메서드 의미만으로 안전한 재시도를 보장하는 설계는?",
        "Retrying POST /users/42/orders after a timeout may duplicate the order. Using only standard method semantics, which design makes retries safe?"
      ],
      "choices": [
        [
          "클라이언트가 주문 ID를 만들어 PUT /users/42/orders/{id}로 보낸다",
          "The client generates the order ID and sends PUT /users/42/orders/{id}"
        ],
        [
          "POST를 두 번 연속 보내 하나만 남기기를 기대한다",
          "Send POST twice and expect only one to survive"
        ],
        [
          "POST 대신 GET으로 주문을 만든다",
          "Create orders with GET instead of POST"
        ],
        [
          "재시도 간격만 늘린다",
          "Only lengthen the retry interval"
        ]
      ],
      "explanation": [
        "같은 URI에 같은 표현을 PUT하면 여러 번 보내도 결과는 한 번과 같습니다. POST는 멱등이 아니고, 간격 조정은 중복을 막지 못해요.",
        "PUTting the same representation to the same URI has the same effect however many times it is sent. POST is not idempotent, and delays do not prevent duplicates."
      ],
      "concept": "idempotent-create-with-put",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2"
    },
    {
      "prompt": [
        "이 API는 다음 페이지가 있을 때마다 Link 헤더에 rel=\"next\"를 넣는다고 문서화했어요. 클라이언트가 마지막 페이지임을 확인하는 방법은?",
        "The API documents that it adds a Link header with rel=\"next\" whenever more pages exist. How does a client confirm it reached the last page?"
      ],
      "choices": [
        [
          "응답에 rel=\"next\" 링크가 없다",
          "The response has no rel=\"next\" link"
        ],
        [
          "응답 항목 수가 limit보다 적거나 같다",
          "The item count is less than or equal to limit"
        ],
        [
          "상태 코드가 404다",
          "The status code is 404"
        ],
        [
          "cursor 값이 숫자로 바뀐다",
          "The cursor value becomes numeric"
        ]
      ],
      "explanation": [
        "문서화된 규칙상 next 링크의 부재가 끝을 뜻합니다. 항목 수가 limit와 같아도 다음 페이지가 있을 수 있어 개수만으로는 판단할 수 없어요.",
        "Under the documented rule, the absence of a next link means the end. A page can contain exactly limit items and still have more, so counts alone are unreliable."
      ],
      "concept": "link-rel-next-pagination",
      "reference": "https://www.rfc-editor.org/rfc/rfc8288#section-3"
    },
    {
      "prompt": [
        "DELETE /users/42가 첫 번째엔 204, 같은 요청 두 번째엔 404를 받았어요. DELETE가 멱등이라는 정의와 맞나요?",
        "DELETE /users/42 returns 204 the first time and 404 when repeated. Is that consistent with DELETE being idempotent?"
      ],
      "choices": [
        [
          "맞다. 멱등성은 서버 상태에 대한 효과가 같다는 뜻이지 응답이 같다는 뜻이 아니다",
          "Yes; idempotence concerns the effect on server state, not identical responses"
        ],
        [
          "틀리다. 멱등이면 응답 코드도 같아야 한다",
          "No; idempotent requests must return the same code"
        ],
        [
          "틀리다. 두 번째 응답은 반드시 500이어야 한다",
          "No; the second response must be 500"
        ],
        [
          "맞다. DELETE는 안전한 메서드이기 때문이다",
          "Yes, because DELETE is a safe method"
        ]
      ],
      "explanation": [
        "두 번 보내도 '42가 없다'는 최종 상태는 같아 멱등입니다. 응답 코드는 달라도 되며, DELETE는 상태를 바꾸므로 안전한 메서드는 아니에요.",
        "Either way the end state is 'user 42 absent', so it is idempotent; response codes may differ. DELETE changes state, so it is not safe."
      ],
      "concept": "delete-idempotent-responses",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2"
    },
    {
      "prompt": [
        "클라이언트가 ID를 정할 수 있는 API예요. 아직 없는 /users/99에 전체 표현을 PUT했고 서버가 저장에 성공했어요. 정의에 맞는 응답은?",
        "An API lets clients choose IDs. A full representation is PUT to /users/99, which did not exist, and the server stores it. What response matches the spec?"
      ],
      "choices": [
        [
          "201 Created로 새로 만들었음을 알린다",
          "201 Created, signaling it was newly created"
        ],
        [
          "대상이 없으므로 반드시 404",
          "Always 404 because the target did not exist"
        ],
        [
          "PUT은 생성에 쓸 수 없으므로 405",
          "405, because PUT cannot create"
        ],
        [
          "200 OK를 주되 아무것도 저장하지 않는다",
          "200 OK while storing nothing"
        ]
      ],
      "explanation": [
        "PUT은 대상에 표현이 없으면 새로 만들 수 있고, 그때 서버는 201로 알려야 합니다. 이 API가 클라이언트 지정 ID를 허용한다는 가정이 핵심이에요.",
        "PUT may create a representation that did not exist, and the server must then answer 201. The key assumption is that this API allows client-chosen IDs."
      ],
      "concept": "put-creates-201",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-9.3.4"
    },
    {
      "prompt": [
        "클라이언트 A와 B가 둘 다 ETag \"v1\"인 /users/42를 읽고 각각 PUT하려 해요. 늦게 쓰는 쪽이 덮어쓰지 않고 충돌을 감지하게 하려면?",
        "Clients A and B both read /users/42 at ETag \"v1\" and each plans a PUT. How can the later writer detect the conflict instead of overwriting?"
      ],
      "choices": [
        [
          "PUT에 If-Match: \"v1\"을 붙여, 이미 바뀌었으면 412를 받게 한다",
          "Send PUT with If-Match: \"v1\" so a changed resource yields 412"
        ],
        [
          "PUT에 If-None-Match: \"v1\"을 붙인다",
          "Send PUT with If-None-Match: \"v1\""
        ],
        [
          "PUT 대신 PATCH를 쓰면 자동으로 막힌다",
          "Using PATCH instead blocks it automatically"
        ],
        [
          "두 클라이언트가 PUT 전에 1초씩 기다린다",
          "Both clients wait one second before PUT"
        ]
      ],
      "explanation": [
        "If-Match는 현재 ETag가 일치할 때만 수정을 허용합니다. 먼저 쓴 쪽 때문에 ETag가 바뀌면 나중 요청은 412로 거절돼요. If-None-Match는 반대 조건이에요.",
        "If-Match allows the change only while the ETag still matches; after the first write it changes, so the second gets 412. If-None-Match is the opposite condition."
      ],
      "concept": "optimistic-concurrency-if-match",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-13.1.1"
    },
    {
      "prompt": [
        "라우트는 /users/42인데 테스트가 https://API.EXAMPLE.com/Users/42를 호출해 매칭에 실패했어요. 규칙상 불일치를 일으킬 수 있는 부분은?",
        "The route is /users/42, but a test calls https://API.EXAMPLE.com/Users/42 and it fails to match. Which part can legitimately cause the mismatch?"
      ],
      "choices": [
        [
          "경로의 대소문자(Users와 users)",
          "The case of the path (Users vs users)"
        ],
        [
          "호스트 이름의 대문자",
          "The uppercase host name"
        ],
        [
          "스킴 https",
          "The https scheme"
        ],
        [
          "숫자 42",
          "The number 42"
        ]
      ],
      "explanation": [
        "URI에서 스킴과 호스트는 대소문자를 구분하지 않지만, 경로는 서버가 구분할 수 있습니다. 그래서 /Users와 /users는 서로 다른 자원일 수 있어요.",
        "In a URI the scheme and host are case-insensitive, while the path may be case-sensitive, so /Users and /users can be different resources."
      ],
      "concept": "uri-case-sensitivity",
      "reference": "https://www.rfc-editor.org/rfc/rfc3986#section-6.2.2.1"
    },
    {
      "prompt": [
        "검색어 a&b를 그대로 `GET /items?q=a&b`로 보냈더니 서버가 q=a만 받았어요. 올바르게 보내는 형태는?",
        "Sending the term a&b as `GET /items?q=a&b` makes the server see only q=a. Which form sends it correctly?"
      ],
      "choices": [
        [
          "GET /items?q=a%26b",
          "GET /items?q=a%26b"
        ],
        [
          "GET /items?q=\"a&b\"",
          "GET /items?q=\"a&b\""
        ],
        [
          "GET /items?q=a&&b",
          "GET /items?q=a&&b"
        ],
        [
          "GET /items/q=a&b",
          "GET /items/q=a&b"
        ]
      ],
      "explanation": [
        "&는 쿼리에서 매개변수 구분자로 쓰이는 예약 문자라, 값 안에서는 %26으로 퍼센트 인코딩해야 합니다. 따옴표는 구분자 역할을 막지 못해요.",
        "& is a reserved character used as a parameter delimiter, so inside a value it must be percent-encoded as %26. Quotes do not stop it acting as a delimiter."
      ],
      "concept": "query-percent-encoding",
      "reference": "https://www.rfc-editor.org/rfc/rfc3986#section-2.2"
    },
    {
      "prompt": [
        "v1 클라이언트는 응답의 모르는 필드를 무시해요. 버전을 올리지 않고 v1에 적용해도 하위 호환이 유지되는 변경은?",
        "v1 clients ignore unknown response fields. Which change can ship in v1 without a new version and stay backward compatible?"
      ],
      "choices": [
        [
          "응답에 선택적 필드 nickname을 추가한다",
          "Add an optional nickname field to responses"
        ],
        [
          "name 필드 이름을 fullName으로 바꾼다",
          "Rename the name field to fullName"
        ],
        [
          "선택이던 요청 필드 phone을 필수로 바꾼다",
          "Make the optional request field phone required"
        ],
        [
          "id 타입을 숫자에서 문자열로 바꾼다",
          "Change the id type from number to string"
        ]
      ],
      "explanation": [
        "모르는 필드를 무시하는 클라이언트에겐 필드 추가가 무해합니다. 이름 변경·필수화·타입 변경은 기존 클라이언트의 요청이나 파싱을 깨뜨려요.",
        "Clients that ignore unknown fields are unaffected by additions. Renaming, making fields required or changing types breaks existing requests or parsing."
      ],
      "concept": "backward-compatible-change",
      "reference": "https://google.aip.dev/180"
    }
  ]
} satisfies AuthoredLesson;
