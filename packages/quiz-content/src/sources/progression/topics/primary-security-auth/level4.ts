import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "검증기를 통과하는 경계 입력을 찾고, 수정이 막아야 할 경계를 확인해요.",
    "Find the exact input that slips past a validator, and the boundary a fix must cover."
  ],
  "example": "const p = path.resolve('/srv/uploads', name);\nif (!p.startsWith('/srv/uploads')) throw new Error('bad path');\nfs.readFile(p)",
  "questions": [
    {
      "prompt": [
        "예시의 검사를 쓸 때, 업로드 폴더를 벗어나면서도 검사를 통과하는 name은?",
        "Using the example check, which name escapes the upload folder yet passes?"
      ],
      "choices": [
        [
          "../uploads_old/secret.txt",
          "../uploads_old/secret.txt"
        ],
        [
          "../../etc/passwd",
          "../../etc/passwd"
        ],
        [
          "photos/../a.png",
          "photos/../a.png"
        ],
        [
          "a.png",
          "a.png"
        ]
      ],
      "explanation": [
        "/srv/uploads_old/secret.txt도 '/srv/uploads'로 시작해요. /etc/passwd는 막히고 photos/../a.png는 폴더 안이에요. 구분자까지 포함해 비교해야 해요.",
        "/srv/uploads_old/secret.txt also starts with '/srv/uploads'. /etc/passwd is blocked and photos/../a.png stays inside. Compare including the path separator."
      ],
      "concept": "path-prefix-check-bypass",
      "reference": "https://owasp.org/www-community/attacks/Path_Traversal",
      "includeExample": true
    },
    {
      "prompt": [
        "검증기: /[a-z0-9]{3,16}/.test(username). 잘못 통과하는 입력은?",
        "Validator: /[a-z0-9]{3,16}/.test(username). Which input wrongly passes?"
      ],
      "choices": [
        [
          "<b>bob</b>",
          "<b>bob</b>"
        ],
        [
          "ab",
          "ab"
        ],
        [
          "AB_CD",
          "AB_CD"
        ],
        [
          "a-b-c",
          "a-b-c"
        ]
      ],
      "explanation": [
        "^와 $가 없으면 문자열 일부만 맞아도 통과해요. 'bob'이 들어 있어 태그째 통과해요. 나머지는 소문자·숫자 3자가 연속으로 없어요.",
        "Without ^ and $, a match anywhere passes. 'bob' inside the tags is enough. The others have no run of three lowercase letters or digits."
      ],
      "concept": "regex-anchoring",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test"
    },
    {
      "prompt": [
        "역추적 방식 정규식 엔진에서 /^(a+)+$/로 입력을 검사해요. 처리 시간이 폭증할 위험이 있는 입력은?",
        "A backtracking regex engine checks input with /^(a+)+$/. Which input risks extremely long processing?"
      ],
      "choices": [
        [
          "a 30개 뒤에 !가 붙은 문자열",
          "Thirty 'a' characters followed by '!'"
        ],
        [
          "a 30개만 있는 문자열",
          "Exactly thirty 'a' characters"
        ],
        [
          "! 한 글자",
          "A single '!'"
        ],
        [
          "b 뒤에 a 30개가 붙은 문자열",
          "'b' followed by thirty 'a' characters"
        ]
      ],
      "explanation": [
        "끝에서 실패하면 중첩된 + 때문에 a를 나누는 모든 방법을 시도해요. a만 있으면 바로 맞고, 첫 글자가 다르면 바로 실패해요.",
        "A failure at the end makes the nested + try every way to split the a's. All-a input matches at once, and a wrong first character fails at once."
      ],
      "concept": "redos-boundary",
      "reference": "https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS"
    },
    {
      "prompt": [
        "코드: const q = Number(s); if (q >= 1 && q <= 100) accept(q). 주문 수량은 정수여야 해요. 잘못 허용되는 s는?",
        "Code: const q = Number(s); if (q >= 1 && q <= 100) accept(q). Quantities must be whole numbers. Which s is wrongly accepted?"
      ],
      "choices": [
        [
          "\"2.5\"",
          "\"2.5\""
        ],
        [
          "\"abc\"",
          "\"abc\""
        ],
        [
          "\"0\"",
          "\"0\""
        ],
        [
          "\"101\"",
          "\"101\""
        ]
      ],
      "explanation": [
        "범위만 보고 정수 여부를 확인하지 않아 2.5가 들어와요. 'abc'는 NaN이라 비교가 모두 거짓이고, 0과 101은 범위 밖이에요.",
        "Only the range is checked, not integrality, so 2.5 gets in. 'abc' becomes NaN and fails every comparison; 0 and 101 are out of range."
      ],
      "concept": "numeric-type-and-range",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger"
    },
    {
      "prompt": [
        "가입 시 이름 'admin'만 정확히 거부해요. 저장할 때는 NFKC 정규화 후 소문자로 바꿔요. 저장 뒤 'admin'이 되는 입력은?",
        "Signup rejects the exact name 'admin'. Storage then applies NFKC normalization and lowercasing. Which input becomes 'admin' once stored?"
      ],
      "choices": [
        [
          "ａｄｍｉｎ (전각 문자)",
          "ａｄｍｉｎ (full-width letters)"
        ],
        [
          "admin_",
          "admin_"
        ],
        [
          "adm1n",
          "adm1n"
        ],
        [
          "a d m i n",
          "a d m i n"
        ]
      ],
      "explanation": [
        "NFKC는 전각 라틴 문자를 일반 ASCII로 바꿔요. 검증은 정규화가 끝난 최종 형태에 해야 해요. 나머지는 변환 후에도 'admin'이 아니에요.",
        "NFKC maps full-width Latin letters to plain ASCII, so validate the final canonical form. The others are still not 'admin' after conversion."
      ],
      "concept": "canonicalize-before-validate",
      "reference": "https://unicode.org/reports/tr15/"
    },
    {
      "prompt": [
        "API가 ?sort=name 값으로 ORDER BY를 만들어요. 자리표시자는 값을 묶을 뿐 열 이름은 묶지 못해요. 동작하면서 안전한 방법은?",
        "An API builds ORDER BY from ?sort=name. Placeholders bind values, not column names. Which approach both works and is safe?"
      ],
      "choices": [
        [
          "{name:'name', date:'created_at'} 같은 고정 목록으로 매핑하고 나머지는 거부한다",
          "Map sort through a fixed list like {name:'name', date:'created_at'} and reject anything else"
        ],
        [
          "sort 값의 따옴표를 이스케이프하고 이어 붙인다",
          "Escape quotes in the sort value, then concatenate it"
        ],
        [
          "sort 값을 $1 자리표시자로 넘긴다",
          "Pass the sort value as a $1 placeholder"
        ],
        [
          "20자가 넘는 값만 거부하고 이어 붙인다",
          "Reject values over 20 characters, then concatenate"
        ]
      ],
      "explanation": [
        "식별자는 바인딩 대상이 아니라서 $1은 열 정렬이 되지 않아요. 이스케이프나 길이 제한은 식별자 주입을 막지 못해요. 허용 목록이 정답이에요.",
        "Identifiers cannot be bound, so $1 will not sort by a column. Escaping and length limits do not stop identifier injection. Use an allow list."
      ],
      "concept": "identifier-allow-list",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "템플릿이 & < > \" '를 HTML 이스케이프한 뒤 <a href=\"{{url}}\">로 출력해요. 클릭하면 스크립트가 실행되는 값은?",
        "A template HTML-escapes & < > \" ' and renders <a href=\"{{url}}\">. Which value still runs script when clicked?"
      ],
      "choices": [
        [
          "javascript:alert(1)",
          "javascript:alert(1)"
        ],
        [
          "\"><script>alert(1)</script>",
          "\"><script>alert(1)</script>"
        ],
        [
          "https://ex.com/?q=<x>",
          "https://ex.com/?q=<x>"
        ],
        [
          "/profile?id=5",
          "/profile?id=5"
        ]
      ],
      "explanation": [
        "javascript: 값에는 이스케이프할 특수문자가 없어요. URL 속성에서는 http/https 같은 스킴을 따로 허용 목록으로 검사해야 해요. 둘째 값은 이스케이프돼 무력해져요.",
        "javascript: contains nothing to escape. URL attributes also need a scheme allow list such as http/https. The second value is neutralized by escaping."
      ],
      "concept": "xss-url-context",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "업로드 검사: name.toLowerCase().endsWith('.png'), 내용은 확인하지 않아요. PNG 이미지가 아닌데도 받아들여지는 파일은?",
        "Upload check: name.toLowerCase().endsWith('.png'); content is not inspected. Which file is accepted though it is not a PNG image?"
      ],
      "choices": [
        [
          "HTML 텍스트가 든 report.html.png",
          "report.html.png containing HTML text"
        ],
        [
          "실제 PNG 데이터가 든 photo.PNG",
          "photo.PNG containing real PNG data"
        ],
        [
          "photo.png.html",
          "photo.png.html"
        ],
        [
          "photo.jpeg",
          "photo.jpeg"
        ]
      ],
      "explanation": [
        "이름 끝만 보면 내용은 무엇이든 통과해요. photo.PNG는 진짜 PNG이고 나머지 둘은 거부돼요. 내용 형식(시그니처)도 검사해야 해요.",
        "Checking only the name's ending lets any content through. photo.PNG is a real PNG and the other two are rejected. Inspect the content's file signature too."
      ],
      "concept": "upload-content-validation",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "검증기: s.length <= 10. DB 열은 UTF-8 기준 최대 20바이트예요. 입력 '€€€€€€€€€€'의 결과는?",
        "Validator: s.length <= 10. The DB column holds at most 20 bytes of UTF-8. Input: '€€€€€€€€€€'. Outcome?"
      ],
      "choices": [
        [
          "검증은 통과(10)하지만 30바이트라 DB가 거부하거나 잘라 낸다",
          "It passes the validator (10) but is 30 bytes, so the DB rejects or truncates it"
        ],
        [
          "20글자로 세어져 검증에서 실패한다",
          "It counts as 20 characters and fails validation"
        ],
        [
          "10바이트라 여유 있게 들어간다",
          "It is 10 bytes and fits easily"
        ],
        [
          "정확히 20바이트라 딱 맞게 들어간다",
          "It is exactly 20 bytes and fits"
        ]
      ],
      "explanation": [
        "length는 UTF-16 단위를 세고 한글 음절은 1이에요. UTF-8로는 음절당 3바이트라 30바이트가 돼요. 저장 단위와 같은 기준으로 검사해야 해요.",
        "length counts UTF-16 units, and each Hangul syllable is 1. In UTF-8 each is 3 bytes, giving 30. Validate in the same unit the storage uses."
      ],
      "concept": "length-units-boundary",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length"
    },
    {
      "prompt": [
        "가져오기 기능이 url.startsWith('https://api.partner.com')인 URL만 허용해요. 검사를 통과하면서 다른 호스트로 연결되는 URL은?",
        "A fetcher allows URLs where url.startsWith('https://api.partner.com'). Which URL passes yet connects to another host?"
      ],
      "choices": [
        [
          "https://api.partner.com@169.254.169.254/latest",
          "https://api.partner.com@169.254.169.254/latest"
        ],
        [
          "https://api.partner.com/v1/items",
          "https://api.partner.com/v1/items"
        ],
        [
          "http://api.partner.com/v1",
          "http://api.partner.com/v1"
        ],
        [
          "https://partner.com/v1",
          "https://partner.com/v1"
        ]
      ],
      "explanation": [
        "@ 앞부분은 사용자 정보이고 실제 호스트는 169.254.169.254예요. URL을 파싱해 hostname을 정확히 비교해야 해요. 셋째와 넷째는 접두어 검사에서 막혀요.",
        "Everything before @ is userinfo, so the real host is 169.254.169.254. Parse the URL and compare the hostname exactly. The last two fail the prefix check."
      ],
      "concept": "ssrf-url-parsing",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html"
    }
  ]
} satisfies AuthoredLesson;
