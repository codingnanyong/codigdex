import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "클라이언트 종류, 권한 범위, 만료, 폐기, 대상 API 같은 여러 제약을 함께 따져 토큰 운용 계획과 검증 방법을 고르세요.",
    "Weigh client type, scope, expiry, revocation and audience together to choose a token plan and how to verify it."
  ],
  "example": "POST /token grant_type=client_credentials&scope=orders:read\n< {\"access_token\":\"eyJ...\",\"expires_in\":900,\"scope\":\"orders:read\"}\nGET /orders  Authorization: Bearer eyJ...\n< 200 OK",
  "questions": [
    {
      "prompt": [
        "브라우저 SPA가 사용자를 대신해 API를 호출해야 하고, 클라이언트 비밀을 안전하게 보관할 수 없어요. 가장 알맞은 계획은?",
        "A browser SPA must call an API on a user's behalf and cannot keep a client secret. Which plan fits best?"
      ],
      "choices": [
        [
          "공개 클라이언트로 PKCE를 쓴 인가 코드 흐름과 짧은 수명의 액세스 토큰",
          "Authorization code flow with PKCE as a public client, with short-lived access tokens"
        ],
        [
          "JS 번들에 클라이언트 비밀을 넣고 client_credentials 사용",
          "Embed the client secret in the JS bundle and use client_credentials"
        ],
        [
          "URL 프래그먼트로 토큰을 받는 implicit 흐름",
          "The implicit grant returning tokens in the URL fragment"
        ],
        [
          "사용자 비밀번호를 받아 password 그랜트로 교환",
          "Collect the user's password and use the password grant"
        ]
      ],
      "explanation": [
        "OAuth 보안 모범 사례는 공개 클라이언트에 PKCE 인가 코드 흐름을 권하고, implicit와 password 그랜트는 쓰지 말라고 합니다. 브라우저에 넣은 비밀은 비밀이 아니에요.",
        "The OAuth security BCP recommends authorization code with PKCE for public clients and says not to use implicit or password grants. A secret shipped to a browser is not secret."
      ],
      "concept": "spa-auth-code-pkce",
      "reference": "https://www.rfc-editor.org/rfc/rfc9700#section-2.1.1"
    },
    {
      "prompt": [
        "사용자 없이 밤마다 도는 서버 배치가 보고서 API를 읽기만 해요. 비밀은 서버에 안전하게 보관돼요. 알맞은 토큰 획득 방식은?",
        "A nightly server batch with no user only reads a reports API, and its secret is stored safely on the server. Which way of getting a token fits?"
      ],
      "choices": [
        [
          "client_credentials 그랜트로 reports:read 범위만 요청",
          "client_credentials grant requesting only reports:read"
        ],
        [
          "관리자 개인 토큰을 복사해 영구 사용",
          "Copy an admin's personal token and use it forever"
        ],
        [
          "사용자 로그인 화면을 자동화해 인가 코드 획득",
          "Automate a user login page to obtain an authorization code"
        ],
        [
          "모든 범위를 가진 토큰을 요청해 두기",
          "Request a token with every scope just in case"
        ]
      ],
      "explanation": [
        "사용자 없이 클라이언트 자신의 권한으로 접근할 때가 client_credentials 용도입니다. 필요한 범위만 요청해야 유출 시 피해가 줄어요.",
        "client_credentials is for a client acting on its own authority with no user. Requesting only the needed scope limits the damage if the token leaks."
      ],
      "concept": "client-credentials-least-scope",
      "reference": "https://www.rfc-editor.org/rfc/rfc6749#section-4.4"
    },
    {
      "prompt": [
        "예시 토큰을 10:00:00에 받았고 작업은 10:40까지 돌아요. 끊김 없이 동작하려면?",
        "The example token was issued at 10:00:00 and the job runs until 10:40. How do you keep it working without interruption?"
      ],
      "choices": [
        [
          "10:15 전에 새 토큰을 받고, invalid_token 401이면 한 번 재발급 후 재시도",
          "Fetch a new token before 10:15; on a 401 invalid_token, re-acquire once and retry"
        ],
        [
          "24시간짜리 토큰을 요청한다",
          "Request a 24-hour token"
        ],
        [
          "401이 나면 같은 토큰으로 계속 재시도한다",
          "On 401, keep retrying with the same token"
        ],
        [
          "403이 날 때까지 토큰을 계속 쓴다",
          "Keep using the token until a 403 appears"
        ]
      ],
      "explanation": [
        "expires_in 900은 발급 후 900초, 즉 10:15에 만료된다는 뜻입니다. 만료 토큰으로 반복 재시도해도 성공하지 않고, 수명을 늘리면 유출 위험만 커져요.",
        "expires_in 900 means it expires 900 seconds after issue, at 10:15. Retrying an expired token never succeeds, and longer lifetimes only enlarge leak risk."
      ],
      "concept": "token-expiry-renewal",
      "reference": "https://www.rfc-editor.org/rfc/rfc6750#section-3.1",
      "includeExample": true
    },
    {
      "prompt": [
        "orders:read 토큰으로 DELETE /orders/5를 보내자 403과 `error=\"insufficient_scope\", scope=\"orders:write\"`가 왔어요. 최소 권한을 지키는 조치는?",
        "Using an orders:read token, DELETE /orders/5 returns 403 with `error=\"insufficient_scope\", scope=\"orders:write\"`. Which action keeps least privilege?"
      ],
      "choices": [
        [
          "삭제를 맡은 구성 요소만 orders:write 토큰을 따로 받는다",
          "Have only the deleting component obtain a separate orders:write token"
        ],
        [
          "모든 서비스 토큰에 orders:write를 추가한다",
          "Add orders:write to every service's token"
        ],
        [
          "토큰을 새로 받으면 범위가 자동으로 늘어난다",
          "Simply re-fetch the same token; scope grows automatically"
        ],
        [
          "403을 무시하고 요청을 반복한다",
          "Ignore the 403 and repeat the request"
        ]
      ],
      "explanation": [
        "insufficient_scope는 토큰 범위가 부족하다는 뜻이고, scope 속성이 필요한 범위를 알려 줍니다. 쓰기 권한은 그것이 필요한 곳에만 주는 것이 최소 권한이에요.",
        "insufficient_scope means the token lacks the scope named in the scope attribute. Least privilege grants write access only where it is actually needed."
      ],
      "concept": "insufficient-scope-403",
      "reference": "https://www.rfc-editor.org/rfc/rfc6750#section-3.1"
    },
    {
      "prompt": [
        "API 서버가 JWT 액세스 토큰을 받았어요. 수락 전에 해야 할 검증으로 가장 알맞은 조합은?",
        "An API server receives a JWT access token. Which set of checks should it make before accepting it?"
      ],
      "choices": [
        [
          "예상한 알고리즘·키로 서명 확인, exp, iss, 그리고 aud가 이 API인지 확인",
          "Verify the signature with the expected algorithm and key, plus exp, iss, and that aud names this API"
        ],
        [
          "페이로드를 디코딩해 role 클레임만 믿는다",
          "Decode the payload and trust the role claim"
        ],
        [
          "alg가 none이면 서명 검사를 건너뛴다",
          "Skip signature checks when alg is none"
        ],
        [
          "exp만 확인한다",
          "Check only exp"
        ]
      ],
      "explanation": [
        "JWT 모범 사례는 허용 알고리즘을 고정해 서명을 검증하고, 발급자와 대상(aud)을 확인하라고 합니다. 디코딩만으로는 위조 토큰을 막지 못해요.",
        "The JWT BCP says to pin allowed algorithms, verify the signature, and validate issuer and audience. Decoding alone accepts forged tokens."
      ],
      "concept": "jwt-validation-checklist",
      "reference": "https://www.rfc-editor.org/rfc/rfc8725#section-3.1"
    },
    {
      "prompt": [
        "자체 서명 JWT 액세스 토큰 수명이 1시간이에요. 탈취된 계정을 5분 안에 차단해야 하고 API는 토큰을 저장하지 않아요. 알맞은 계획은?",
        "Self-contained JWT access tokens live for 1 hour. A compromised account must be cut off within 5 minutes, and APIs store no tokens. Which plan fits?"
      ],
      "choices": [
        [
          "액세스 토큰 수명을 5분 이하로 줄이고 그 사용자의 리프레시 토큰을 폐기한다",
          "Shorten access tokens to 5 minutes or less and revoke the user's refresh token"
        ],
        [
          "DB에서 해당 JWT를 삭제한다",
          "Delete that JWT from the database"
        ],
        [
          "1시간 만료를 기다린다",
          "Wait for the 1-hour expiry"
        ],
        [
          "JWT 페이로드에 blocked=true를 써 넣는다",
          "Write blocked=true into the JWT payload"
        ]
      ],
      "explanation": [
        "자체 서명 토큰은 만료 전까지 API가 별도 조회 없이 받아들입니다. 짧은 수명과 리프레시 토큰 폐기를 결합해야 새 토큰 발급이 끊겨 5분 안에 차단돼요. 이미 발급된 토큰은 수정할 수 없어요.",
        "APIs accept a self-contained token until it expires without any lookup. Short lifetimes plus refresh-token revocation stop new tokens within 5 minutes; issued tokens cannot be edited."
      ],
      "concept": "jwt-revocation-tradeoff",
      "reference": "https://www.rfc-editor.org/rfc/rfc7009#section-2"
    },
    {
      "prompt": [
        "접근 로그에 `GET /orders?access_token=eyJ...`가 그대로 남아 있어요. 해야 할 일의 조합은?",
        "Access logs contain `GET /orders?access_token=eyJ...` verbatim. Which combination of actions is right?"
      ],
      "choices": [
        [
          "노출된 토큰을 폐기하고, Authorization 헤더로 옮기고, 로그를 정리한다",
          "Revoke the exposed tokens, move to the Authorization header, and scrub the logs"
        ],
        [
          "로그 보존 기간만 늘린다",
          "Only extend the log retention period"
        ],
        [
          "토큰을 Base64로 한 번 더 인코딩해 URL에 둔다",
          "Base64-encode the token again and keep it in the URL"
        ],
        [
          "쿼리 이름을 token으로 바꾼다",
          "Rename the query parameter to token"
        ]
      ],
      "explanation": [
        "URL의 토큰은 로그·기록에 남기 쉬워 표준도 쿼리 전달을 권하지 않습니다. 이미 남은 토큰은 유출로 보고 폐기해야 하며, 인코딩이나 이름 변경은 노출을 막지 못해요.",
        "Tokens in URLs leak into logs and history, so the standard discourages query transport. Tokens already logged must be treated as leaked and revoked; encoding or renaming hides nothing."
      ],
      "concept": "token-in-query-leak",
      "reference": "https://www.rfc-editor.org/rfc/rfc6750#section-2.3"
    },
    {
      "prompt": [
        "리프레시 토큰은 사용할 때마다 교체돼요. R2가 발급된 뒤 이미 쓴 R1이 다시 제출됐어요. 인가 서버의 알맞은 대응은?",
        "Refresh tokens rotate on each use. After R2 was issued, the already-used R1 is presented again. What should the authorization server do?"
      ],
      "choices": [
        [
          "탈취 가능성으로 보고 R2를 포함한 활성 토큰을 폐기해 재인증을 요구한다",
          "Treat it as possible theft, revoke the active tokens including R2, and require re-authentication"
        ],
        [
          "R1을 다시 받아들이고 R3를 발급한다",
          "Accept R1 again and issue R3"
        ],
        [
          "R1만 거절하고 R2는 계속 유효하게 둔다",
          "Reject only R1 and keep R2 valid"
        ],
        [
          "사용자의 비밀번호를 자동으로 바꾼다",
          "Automatically change the user's password"
        ]
      ],
      "explanation": [
        "교체된 리프레시 토큰의 재사용은 공격자와 정상 클라이언트 중 하나가 옛 토큰을 쓴다는 신호입니다. 누가 정상인지 모르므로 활성 토큰까지 폐기해야 해요.",
        "Reuse of a rotated refresh token signals that either the attacker or the client holds an old copy. The server cannot tell which, so it revokes the active token too."
      ],
      "concept": "refresh-token-rotation-reuse",
      "reference": "https://www.rfc-editor.org/rfc/rfc9700#section-4.14.2"
    },
    {
      "prompt": [
        "게이트웨이가 토큰을 검증하고 X-User-Id 헤더를 붙여 내부 서비스로 넘겨요. 이 서비스는 사내망에서 직접 접근도 돼요. 알맞은 계획과 검증은?",
        "A gateway validates tokens and forwards X-User-Id to an internal service, which is also reachable directly on the internal network. Which plan and check fit?"
      ],
      "choices": [
        [
          "게이트웨이 우회 경로를 막거나 서비스도 토큰을 검증하고, 위조 X-User-Id 직접 호출이 거부되는지 테스트",
          "Block paths that bypass the gateway or validate tokens in the service, then test that a direct call with a forged X-User-Id is rejected"
        ],
        [
          "X-User-Id 이름을 추측하기 어렵게 바꾼다",
          "Rename X-User-Id to something hard to guess"
        ],
        [
          "게이트웨이 로그만 확인한다",
          "Only review the gateway logs"
        ],
        [
          "서비스에서 X-User-Id가 있으면 무조건 신뢰한다",
          "Trust X-User-Id unconditionally whenever present"
        ]
      ],
      "explanation": [
        "내부에서 직접 호출할 수 있으면 누구나 헤더를 위조해 다른 사용자로 행세할 수 있습니다. 헤더 이름을 숨기는 것은 통제가 아니므로, 우회 차단이나 자체 검증 후 위조 호출로 확인해야 해요.",
        "If the service is directly reachable, anyone can forge the header and impersonate users. Obscuring the name is not a control; block bypasses or validate in-service, then test with a forged call."
      ],
      "concept": "gateway-bypass-trust",
      "reference": "https://owasp.org/API-Security/editions/2023/en/0xa2-broken-authentication/"
    },
    {
      "prompt": [
        "aud가 https://api-a인 토큰을 받은 서비스 A가 같은 토큰을 서비스 B(https://api-b)에 그대로 전달하려 해요. 알맞은 설계와 검증은?",
        "Service A receives a token with aud https://api-a and wants to forward it unchanged to service B (https://api-b). Which design and check fit?"
      ],
      "choices": [
        [
          "A가 B용 토큰을 따로 받고, B는 aud가 자신이 아닌 토큰을 거부하는지 테스트",
          "A obtains a separate token for B, and B is tested to reject tokens whose aud is not B"
        ],
        [
          "B가 aud 검사를 끄고 A의 토큰을 받는다",
          "B disables audience checks and accepts A's token"
        ],
        [
          "토큰을 복사해 aud만 api-b로 고쳐 보낸다",
          "Copy the token and edit aud to api-b"
        ],
        [
          "B가 서명 검증 없이 A를 신뢰한다",
          "B trusts A and skips signature verification"
        ]
      ],
      "explanation": [
        "aud는 토큰을 쓸 수 있는 대상을 제한해 한 서비스의 토큰이 다른 곳에서 재사용되지 않게 합니다. 서명된 토큰의 aud를 고치면 서명이 깨져 거부돼요.",
        "aud limits where a token may be used so one service's token cannot be replayed elsewhere. Editing aud in a signed token breaks the signature and it is rejected."
      ],
      "concept": "jwt-audience-restriction",
      "reference": "https://www.rfc-editor.org/rfc/rfc8725#section-3.9"
    }
  ]
} satisfies AuthoredLesson;
