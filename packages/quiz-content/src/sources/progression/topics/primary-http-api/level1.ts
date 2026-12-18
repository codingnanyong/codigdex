import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "요청과 응답에서 누가 무엇을 보내는지, 메서드·경로·상태 줄의 역할을 구체적으로 구분해 보세요.",
    "Tell apart who sends what in a request/response pair and the roles of the method, path and status line."
  ],
  "example": "GET /books?page=2 HTTP/1.1\nHost: api.example.com\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"items\":[...]}",
  "questions": [
    {
      "prompt": [
        "예시에서 클라이언트가 서버로 보내는 줄은 무엇인가요?",
        "In the example, which line is sent by the client to the server?"
      ],
      "choices": [
        [
          "GET /books?page=2 HTTP/1.1",
          "GET /books?page=2 HTTP/1.1"
        ],
        [
          "HTTP/1.1 200 OK",
          "HTTP/1.1 200 OK"
        ],
        [
          "Content-Type: application/json",
          "Content-Type: application/json"
        ],
        [
          "{\"items\":[...]}",
          "{\"items\":[...]}"
        ]
      ],
      "explanation": [
        "메서드와 경로로 시작하는 요청 줄만 클라이언트가 보냅니다. 상태 줄, 그 아래 헤더, JSON 본문은 모두 서버 응답의 일부예요.",
        "Only the request line, starting with a method and path, comes from the client. The status line, the header below it and the JSON body all belong to the server's response."
      ],
      "concept": "request-line-vs-status-line",
      "reference": "https://www.rfc-editor.org/rfc/rfc9112#section-3",
      "includeExample": true
    },
    {
      "prompt": [
        "HTTP/1.1에서 한 IP 주소에 여러 사이트가 있을 때, 요청이 어느 사이트용인지 서버에 알려 주는 것은?",
        "In HTTP/1.1, when one IP address hosts many sites, what tells the server which site a request is for?"
      ],
      "choices": [
        [
          "Host 헤더",
          "The Host header"
        ],
        [
          "요청 경로 /books",
          "The request path /books"
        ],
        [
          "응답 상태 코드",
          "The response status code"
        ],
        [
          "쿼리 문자열 page=2",
          "The query string page=2"
        ]
      ],
      "explanation": [
        "Host 헤더가 대상 호스트 이름을 전달합니다. 경로와 쿼리는 같은 호스트 안의 자원만 가리키고, 상태 코드는 응답에만 있어요.",
        "The Host header carries the target host name. The path and query only identify a resource within a host, and the status code exists only in the response."
      ],
      "concept": "host-header-virtual-hosting",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-7.2"
    },
    {
      "prompt": [
        "예시의 200이라는 숫자는 누가 정해서 어디에 넣나요?",
        "Who decides the number 200 in the example, and where is it placed?"
      ],
      "choices": [
        [
          "서버가 응답의 상태 줄에 넣는다",
          "The server, in the response status line"
        ],
        [
          "클라이언트가 요청 줄에 넣는다",
          "The client, in the request line"
        ],
        [
          "Host 헤더 값으로 계산된다",
          "It is computed from the Host header value"
        ],
        [
          "JSON 본문의 첫 필드에서 읽는다",
          "It is read from the first field of the JSON body"
        ]
      ],
      "explanation": [
        "상태 코드는 요청을 처리한 서버가 결과를 알리려고 응답 상태 줄에 씁니다. 요청에는 상태 코드가 없고, 본문 값과도 별개예요.",
        "The server that handled the request writes the status code in the response status line. Requests never carry a status code, and it is separate from body values."
      ],
      "concept": "status-code-set-by-server",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-15",
      "includeExample": true
    },
    {
      "prompt": [
        "다음 중 HTTP 정의상 '안전한(safe)' 요청, 즉 읽기 의도만 가진 요청은?",
        "Which request is 'safe' by HTTP definition, meaning it only intends to read?"
      ],
      "choices": [
        [
          "GET /books?page=2",
          "GET /books?page=2"
        ],
        [
          "POST /books",
          "POST /books"
        ],
        [
          "DELETE /books/7",
          "DELETE /books/7"
        ],
        [
          "PATCH /books/7",
          "PATCH /books/7"
        ]
      ],
      "explanation": [
        "GET, HEAD, OPTIONS, TRACE가 안전한 메서드입니다. POST·DELETE·PATCH는 서버 상태 변경을 요청하므로 안전하지 않아요.",
        "GET, HEAD, OPTIONS and TRACE are the safe methods. POST, DELETE and PATCH request a state change on the server, so they are not safe."
      ],
      "concept": "safe-methods",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-9.2.1"
    },
    {
      "prompt": [
        "`DELETE /carts/3/items/8` 요청에서 '무엇을 할지'와 '어떤 대상에'를 각각 나타내는 부분은?",
        "In `DELETE /carts/3/items/8`, which parts express 'what to do' and 'to which target'?"
      ],
      "choices": [
        [
          "DELETE가 동작, /carts/3/items/8이 대상 자원",
          "DELETE is the action; /carts/3/items/8 is the target resource"
        ],
        [
          "/carts가 동작, DELETE가 대상",
          "/carts is the action; DELETE is the target"
        ],
        [
          "8이 동작, 3이 대상",
          "8 is the action; 3 is the target"
        ],
        [
          "둘 다 경로가 표현한다",
          "The path expresses both"
        ]
      ],
      "explanation": [
        "메서드가 요청의 의미(동작)를, 요청 대상 경로가 그 동작을 적용할 자원을 나타냅니다. 경로 안의 숫자는 자원 식별자일 뿐이에요.",
        "The method defines the request's semantics (the action) and the target path identifies the resource it applies to. Numbers in the path are just identifiers."
      ],
      "concept": "method-vs-target",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-9.1"
    },
    {
      "prompt": [
        "클라이언트가 report.pdf를 내려받지 않고 크기와 형식만 알고 싶어요. 알맞은 요청은?",
        "A client wants only the size and type of report.pdf without downloading it. Which request fits?"
      ],
      "choices": [
        [
          "HEAD /report.pdf",
          "HEAD /report.pdf"
        ],
        [
          "GET /report.pdf?body=false",
          "GET /report.pdf?body=false"
        ],
        [
          "OPTIONS /report.pdf",
          "OPTIONS /report.pdf"
        ],
        [
          "POST /report.pdf",
          "POST /report.pdf"
        ]
      ],
      "explanation": [
        "HEAD는 GET과 같은 헤더를 돌려주되 본문을 보내지 않습니다. body=false 같은 쿼리는 서버가 따로 구현하지 않으면 의미가 없고, OPTIONS는 지원 기능을 묻는 요청이에요.",
        "HEAD returns the same header fields as GET but no content. A query like body=false means nothing unless the server implements it, and OPTIONS asks about supported capabilities."
      ],
      "concept": "head-method",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-9.3.2"
    },
    {
      "prompt": [
        "쿠키나 토큰 없이 같은 앱에서 요청 두 개가 왔어요. HTTP만으로 서버가 같은 사용자임을 알 수 있나요?",
        "Two requests arrive from the same app with no cookie or token. Can the server tell from HTTP alone that they come from the same user?"
      ],
      "choices": [
        [
          "알 수 없다. 요청마다 쿠키·토큰 같은 식별 정보를 실어야 한다",
          "No; each request must carry identifying data such as a cookie or token"
        ],
        [
          "TCP 연결이 항상 사용자를 식별해 준다",
          "Yes; the TCP connection always identifies the user"
        ],
        [
          "HTTP가 세션을 자동으로 유지한다",
          "Yes; HTTP keeps a session automatically"
        ],
        [
          "Host 헤더가 사용자를 식별한다",
          "Yes; the Host header identifies the user"
        ]
      ],
      "explanation": [
        "HTTP는 무상태 프로토콜이라 각 요청을 독립적으로 이해할 수 있어야 합니다. 연결은 재사용·공유될 수 있어 사용자 식별 수단이 아니고, Host는 사이트를 가리킬 뿐이에요.",
        "HTTP is stateless, so each request must be understandable on its own. Connections may be reused or shared and do not identify users; Host only names the site."
      ],
      "concept": "statelessness",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-3.3"
    },
    {
      "prompt": [
        "응답 줄이 `HTTP/1.1 404 Not Found`일 때, 프로그램이 분기 조건으로 써야 하는 부분은?",
        "Given the line `HTTP/1.1 404 Not Found`, which part should a program branch on?"
      ],
      "choices": [
        [
          "숫자 코드 404",
          "The numeric code 404"
        ],
        [
          "문구 Not Found",
          "The text Not Found"
        ],
        [
          "버전 HTTP/1.1",
          "The version HTTP/1.1"
        ],
        [
          "줄 전체의 길이",
          "The length of the whole line"
        ]
      ],
      "explanation": [
        "이유 문구는 사람이 읽기 위한 것이라 서버마다 달라질 수 있고 클라이언트는 무시해야 합니다. 의미는 숫자 상태 코드가 전달해요.",
        "The reason phrase is for humans, may vary by server, and clients should ignore it. The numeric status code carries the meaning."
      ],
      "concept": "status-code-vs-reason-phrase",
      "reference": "https://www.rfc-editor.org/rfc/rfc9112#section-4"
    },
    {
      "prompt": [
        "캐시가 없는 브라우저가 page.html을 열었는데, 이 HTML이 style.css와 logo.png를 참조해요. 필요한 요청·응답 교환은 최소 몇 번인가요?",
        "A browser with an empty cache opens page.html, which references style.css and logo.png. At minimum, how many request/response exchanges are needed?"
      ],
      "choices": [
        [
          "세 번: 자원마다 한 번씩",
          "Three: one per resource"
        ],
        [
          "한 번: 서버가 HTML과 함께 모두 보낸다",
          "One: the server sends every file with the HTML"
        ],
        [
          "두 번: HTML 한 번, 나머지 자원 묶어서 한 번",
          "Two: one for the HTML and one for all assets"
        ],
        [
          "한 번: 자원은 HTML 텍스트 안에 들어 있다",
          "One: the assets are inside the HTML text"
        ]
      ],
      "explanation": [
        "HTML은 다른 자원의 주소만 담고 있고, 각 자원은 고유 URI로 따로 요청됩니다. 그래서 세 자원에 세 번의 교환이 필요해요.",
        "HTML only contains the addresses of other resources, and each resource is requested separately by its own URI, so three resources need three exchanges."
      ],
      "concept": "one-request-per-resource",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-3.1"
    },
    {
      "prompt": [
        "HTTPS로 통신할 때 전송 중 제3자가 읽지 못하도록 보호되는 것은?",
        "With HTTPS, which of these is protected from being read in transit?"
      ],
      "choices": [
        [
          "요청 경로, 헤더, 본문",
          "The request path, headers and body"
        ],
        [
          "서버의 IP 주소",
          "The server's IP address"
        ],
        [
          "연결이 있었다는 사실 자체",
          "The fact that a connection happened"
        ],
        [
          "주고받은 전체 데이터 양",
          "The total amount of data exchanged"
        ]
      ],
      "explanation": [
        "TLS는 HTTP 메시지(경로·헤더·본문)를 암호화합니다. 하지만 IP 주소, 연결 여부, 대략적인 데이터 크기는 네트워크에서 여전히 관찰될 수 있어요.",
        "TLS encrypts the HTTP message (path, headers and body). IP addresses, the existence of a connection and rough traffic volume remain observable on the network."
      ],
      "concept": "https-protection-scope",
      "reference": "https://www.rfc-editor.org/rfc/rfc9110#section-4.2.2"
    }
  ]
} satisfies AuthoredLesson;
