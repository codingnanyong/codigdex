import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "쿠키·세션·토큰 설정과 숫자를 보고 로그인 결과를 예측해요.",
    "Predict login outcomes from given cookie, session and token settings and numbers."
  ],
  "example": "Set-Cookie: sid=9f2c; Secure; HttpOnly; SameSite=Lax; Path=/\nidle_timeout=15m  absolute_timeout=8h\nlimits: 5 fails/account/15m, 20 fails/IP/15m",
  "questions": [
    {
      "prompt": [
        "로그인이 비밀번호를 받은 뒤 '처음 다닌 학교 이름은?'을 물어요. 인증 요소 종류는 몇 가지인가요?",
        "A login asks for a password, then 'Name of your first school?'. How many distinct factor types is that?"
      ],
      "choices": [
        [
          "한 가지: 둘 다 '알고 있는 것'이다",
          "One: both are something you know"
        ],
        [
          "두 가지: 지식과 보안 질문이다",
          "Two: knowledge plus a security question"
        ],
        [
          "두 가지: 화면이 두 단계로 나뉘어 있다",
          "Two: the steps are on separate screens"
        ],
        [
          "세 가지: 아이디까지 센다",
          "Three: counting the username"
        ]
      ],
      "explanation": [
        "단계 수가 아니라 증거 종류가 기준이에요. 비밀번호와 보안 질문은 모두 지식 요소이므로 다단계 인증이 아니에요.",
        "What counts is the kind of evidence, not the number of steps. A password and a security question are both knowledge, so this is not MFA."
      ],
      "concept": "mfa-factor-types",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "예시의 쿠키가 설정된 HTTPS 페이지에서 스크립트가 document.cookie를 읽으면 sid는 어떻게 보일까요?",
        "With the example cookie set, a script on the HTTPS page reads document.cookie. How does sid appear?"
      ],
      "choices": [
        [
          "문자열에 sid가 아예 없다",
          "sid is absent from the string"
        ],
        [
          "sid=9f2c가 그대로 보인다",
          "sid=9f2c appears as-is"
        ],
        [
          "sid가 암호화된 값으로 보인다",
          "sid appears in encrypted form"
        ],
        [
          "보안 예외가 발생한다",
          "A security exception is thrown"
        ]
      ],
      "explanation": [
        "HttpOnly 쿠키는 스크립트 API에서 빠질 뿐 예외를 일으키지 않아요. 요청에는 계속 실리고, 값이 암호화되는 것도 아니에요.",
        "An HttpOnly cookie is simply omitted from the script API without an exception. It is still sent with requests and is not encrypted."
      ],
      "concept": "httponly-cookie",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie",
      "includeExample": true
    },
    {
      "prompt": [
        "SameSite=Lax인 sid 쿠키가 있어요. 다른 사이트에서 시작된 요청 중 sid가 실리는 것은?",
        "sid has SameSite=Lax. Which request started from another site carries sid?"
      ],
      "choices": [
        [
          "사용자가 링크를 눌러 이동하는 최상위 GET 요청",
          "A top-level GET navigation when the user clicks a link"
        ],
        [
          "자동 제출되는 POST 폼",
          "A form auto-submitted with POST"
        ],
        [
          "이 사이트 주소를 불러오는 <img> 태그",
          "An <img> tag loading a URL on the site"
        ],
        [
          "credentials:'include'를 쓴 fetch()",
          "A fetch() with credentials:'include'"
        ]
      ],
      "explanation": [
        "Lax는 교차 사이트 하위 요청과 POST에는 쿠키를 빼고, 사용자의 최상위 링크 이동(GET)에만 보내요.",
        "Lax withholds the cookie from cross-site subrequests and POSTs, and sends it only on top-level GET navigations."
      ],
      "concept": "samesite-lax",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie"
    },
    {
      "prompt": [
        "유휴 15분, 절대 8시간 제한이에요. 09:00에 로그인해 몇 분마다 클릭했고 마지막 클릭은 16:58이에요. 17:03에 다시 클릭하면?",
        "Idle timeout 15 min, absolute 8 h. A user logs in at 09:00 and clicks every few minutes; last click 16:58. They click again at 17:03. Result?"
      ],
      "choices": [
        [
          "거부된다: 17:00에 8시간 절대 제한이 끝났다",
          "Rejected: the 8-hour absolute limit ended at 17:00"
        ],
        [
          "허용된다: 유휴 시간이 5분뿐이다",
          "Accepted: only 5 minutes idle"
        ],
        [
          "허용된다: 클릭할 때마다 두 타이머가 모두 초기화된다",
          "Accepted: every click resets both timers"
        ],
        [
          "거부된다: 유휴 제한을 넘었다",
          "Rejected: the idle limit was exceeded"
        ]
      ],
      "explanation": [
        "활동은 유휴 타이머만 늘려 줘요. 절대 제한은 로그인 시점부터 세므로 활동과 상관없이 17:00에 끝나요.",
        "Activity extends only the idle timer. The absolute limit counts from login, so it ends at 17:00 regardless of activity."
      ],
      "concept": "session-timeouts",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "TOTP는 Unix 시간 기준 30초 단위이고 서버는 현재 단위만 받아요. t=58초에 생성한 코드를 t=61초에 제출하면?",
        "TOTP uses 30-second steps from Unix time, and the server accepts only the current step. A code made at t=58 s is submitted at t=61 s. Result?"
      ],
      "choices": [
        [
          "거부된다: 이전 단위(30~59초)의 코드다",
          "Rejected: it belongs to the previous step (30–59 s)"
        ],
        [
          "허용된다: 생성 후 30초가 안 지났다",
          "Accepted: fewer than 30 seconds since it was made"
        ],
        [
          "허용된다: 코드는 60초 동안 유효하다",
          "Accepted: codes stay valid for 60 seconds"
        ],
        [
          "허용된다: 단위는 로그인 시점부터 센다",
          "Accepted: steps are counted from the time of login"
        ]
      ],
      "explanation": [
        "단위는 생성 시점이 아니라 고정된 시간 경계로 나뉘어요. 60초에 새 단위가 시작됐으니, 허용 오차 창이 없다면 3초 만에도 무효가 돼요.",
        "Steps follow fixed time boundaries, not the moment a code was made. A new step began at 60 s, so with no drift window it fails after 3 seconds."
      ],
      "concept": "totp-time-step",
      "reference": "https://www.rfc-editor.org/rfc/rfc6238"
    },
    {
      "prompt": [
        "재설정 토큰은 1회용이고 20분 뒤 만료돼요. 10:00에 받은 링크로 10:05에 재설정한 뒤, 10:10에 같은 링크를 다시 누르면?",
        "Reset tokens are single-use and expire after 20 min. A user resets at 10:05 with a link issued at 10:00, then opens the same link at 10:10. Result?"
      ],
      "choices": [
        [
          "거부된다: 10:05에 이미 사용됐다",
          "Rejected: the token was consumed at 10:05"
        ],
        [
          "허용된다: 아직 20분이 안 지났다",
          "Accepted: still within 20 minutes"
        ],
        [
          "허용되지만 이전 비밀번호를 보여 준다",
          "Accepted, and it shows the old password"
        ],
        [
          "거부된다: 첫 클릭 5분 뒤 만료된다",
          "Rejected: links expire 5 minutes after the first click"
        ]
      ],
      "explanation": [
        "1회용 토큰은 만료 시간이 남아도 사용 즉시 무효가 돼요. 비밀번호를 보여 주는 재설정 흐름은 있어서는 안 돼요.",
        "A single-use token is invalid once used, even if its expiry has not passed. No reset flow should ever display a password."
      ],
      "concept": "reset-token-single-use",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "정책: 최소 8자, 문자 조합 규칙 없음, 'Summer2024!'가 든 유출 비밀번호 목록과 일치하면 거부. 거부되는 것은?",
        "Policy: at least 8 characters, no composition rules, reject anything on a breached list that contains 'Summer2024!'. Which is rejected?"
      ],
      "choices": [
        [
          "Summer2024!",
          "Summer2024!"
        ],
        [
          "blue otter canyon",
          "blue otter canyon"
        ],
        [
          "correcthorsebattery",
          "correcthorsebattery"
        ],
        [
          "7 Ridge Lane fog",
          "7 Ridge Lane fog"
        ]
      ],
      "explanation": [
        "대문자·숫자·기호가 섞여 있어도 유출 목록에 있으면 거부돼요. 공백이나 조합 규칙 미충족은 이 정책에서 거부 사유가 아니에요.",
        "Mixed case, digits and symbols do not matter once a password is on the breached list. Spaces or missing character classes are not rejection reasons here."
      ],
      "concept": "breached-password-blocklist",
      "reference": "https://pages.nist.gov/800-63-4/sp800-63b.html"
    },
    {
      "prompt": [
        "공개 클라이언트가 PKCE(S256)를 써요. 공격자가 리디렉트에서 인가 코드는 훔쳤지만 code_verifier는 없어요. 코드를 토큰으로 바꾸려 하면?",
        "A public client uses PKCE (S256). An attacker steals the authorization code from the redirect but not the code_verifier. What happens when they redeem it?"
      ],
      "choices": [
        [
          "실패한다: 자기 verifier의 SHA-256이 code_challenge와 맞지 않는다",
          "It fails: SHA-256 of their verifier does not match the code_challenge"
        ],
        [
          "성공한다: 코드만 있으면 충분하다",
          "It succeeds: the code alone is enough"
        ],
        [
          "진짜 앱보다 먼저 쓰면 성공한다",
          "It succeeds if they redeem before the real app"
        ],
        [
          "사용자가 먼저 로그아웃했을 때만 실패한다",
          "It fails only if the user logged out first"
        ]
      ],
      "explanation": [
        "토큰 엔드포인트는 verifier를 해시해 처음 보낸 challenge와 비교해요. 먼저 쓰더라도 verifier가 없으면 통과할 수 없어요.",
        "The token endpoint hashes the verifier and compares it with the original challenge. Redeeming first does not help without the verifier."
      ],
      "concept": "oauth-pkce",
      "reference": "https://www.rfc-editor.org/rfc/rfc7636"
    },
    {
      "prompt": [
        "로그인 전 브라우저에 공격자가 심은 sid=A가 있어요. 앱은 로그인 시 B를 새로 발급하고 A를 폐기해요. 이후 공격자가 sid=A로 요청하면?",
        "Before login the browser holds sid=A, planted by an attacker. On login the app issues B and invalidates A. The attacker then sends sid=A. Result?"
      ],
      "choices": [
        [
          "유효한 세션이 없는 비로그인 요청으로 처리된다",
          "It is treated as having no valid session (not logged in)"
        ],
        [
          "피해자로 로그인된다",
          "They are logged in as the victim"
        ],
        [
          "A의 원래 만료 시각까지 로그인 상태다",
          "They stay logged in until A's original expiry"
        ],
        [
          "B가 만료되면 피해자 세션을 넘겨받는다",
          "They inherit the victim's session once B expires"
        ]
      ],
      "explanation": [
        "인증 상태는 새 식별자 B에만 묶이고 A는 서버에서 폐기됐어요. 그래서 미리 심은 식별자로는 아무것도 얻지 못해요(세션 고정 방어).",
        "The authenticated state is bound only to B, and the server discarded A, so a pre-planted id gains nothing (session fixation defense)."
      ],
      "concept": "session-id-rotation",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "제한: 계정당 15분에 실패 5회, 출발 IP당 15분에 실패 20회. 한 IP에서 5분 동안 계정 50개에 'Winter2025'를 한 번씩 넣으면?",
        "Limits: 5 failures per account per 15 min, 20 per source IP per 15 min. From one IP, an attacker tries 'Winter2025' once on each of 50 accounts within 5 min. Result?"
      ],
      "choices": [
        [
          "21~50번째 시도는 IP 제한에 막히고 계정 잠금은 일어나지 않는다",
          "Attempts 21–50 are blocked by the IP limit; no account limit triggers"
        ],
        [
          "각 계정이 첫 실패 후 잠긴다",
          "Every account locks after its first failure"
        ],
        [
          "계정마다 한 번씩만 실패했으니 50번 모두 통과한다",
          "All 50 go through because each account failed only once"
        ],
        [
          "6번째 시도가 계정 제한에 막힌다",
          "The 6th attempt is blocked by the account limit"
        ]
      ],
      "explanation": [
        "계정마다 실패가 1회뿐이라 계정 제한은 걸리지 않아요. 같은 IP의 실패 누적이 20회를 넘는 순간 IP 제한이 막아요.",
        "Each account sees only one failure, so the account limit never fires. The IP limit blocks once that address passes 20 failures."
      ],
      "concept": "password-spraying-limits",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html"
    }
  ]
} satisfies AuthoredLesson;
