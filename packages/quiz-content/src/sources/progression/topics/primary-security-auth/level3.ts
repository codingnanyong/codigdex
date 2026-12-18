import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그와 코드를 읽고 접근 판단이 어디서 잘못됐는지 증거만으로 찾아요.",
    "Read logs and code to find where an access decision failed, using only the evidence shown."
  ],
  "example": "GET /api/invoices/1043  user=u17  -> 200\ninvoice 1043 owner=u22\nhandler: const inv = await Invoice.findById(req.params.id); res.json(inv)",
  "questions": [
    {
      "prompt": [
        "예시처럼 u17이 u22 소유의 청구서 1043을 200으로 받았어요. 증거가 보여 주는 것은?",
        "As in the example, u17 receives invoice 1043, owned by u22, with a 200. What does the evidence show?"
      ],
      "choices": [
        [
          "핸들러가 id로만 조회하고 소유자를 세션 사용자와 비교하지 않는다",
          "The handler loads by id and never compares the owner with the session user"
        ],
        [
          "u17이 u22의 비밀번호를 훔쳤다",
          "u17 stole u22's password"
        ],
        [
          "DB 복제가 행을 다른 사용자에게 넘겼다",
          "Database replication moved the row to another user"
        ],
        [
          "세션 쿠키에 HttpOnly가 없다",
          "The session cookie lacks HttpOnly"
        ]
      ],
      "explanation": [
        "로그상 요청자는 u17 본인이고, 코드에는 소유권 검사가 없어요. 다른 원인은 이 증거로 뒷받침되지 않아요(IDOR).",
        "The log shows u17 acting as itself, and the code has no ownership check. The other causes are not supported by this evidence (IDOR)."
      ],
      "concept": "idor-missing-ownership",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html",
      "includeExample": true
    },
    {
      "prompt": [
        "코드: if (user.role = \"admin\") { next(); } 이후 viewer 사용자도 관리 화면에 들어오고, 그 사용자의 role이 'admin'으로 바뀌어 있어요. 원인은?",
        "Code: if (user.role = \"admin\") { next(); }. Afterward viewer users reach admin pages, and their role now reads 'admin'. Cause?"
      ],
      "choices": [
        [
          "=가 비교 대신 'admin'을 대입하고, 그 값이 참으로 평가된다",
          "= assigns 'admin' instead of comparing, and that value is truthy"
        ],
        [
          "role 열이 캐시에서 오래된 값을 읽었다",
          "The role column was read from a stale cache"
        ],
        [
          "문자열 비교가 대소문자를 무시했다",
          "The string comparison ignored case"
        ],
        [
          "next()가 조건과 상관없이 항상 호출되도록 프레임워크가 강제한다",
          "The framework forces next() to run regardless of the condition"
        ]
      ],
      "explanation": [
        "대입식은 대입한 값을 돌려주고, 비어 있지 않은 문자열은 참이에요. 그래서 모두 통과하고 role까지 바뀌어요. ===를 써야 해요.",
        "An assignment returns the assigned value, and a non-empty string is truthy, so everyone passes and the role is overwritten. Use ===."
      ],
      "concept": "assignment-in-authz-check",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Assignment"
    },
    {
      "prompt": [
        "PATCH /users/me 본문 {\"name\":\"Ana\",\"role\":\"admin\"}이 200을 받고 Ana가 관리자가 됐어요. 핸들러는 Object.assign(user, req.body); save(user). 진단은?",
        "PATCH /users/me with {\"name\":\"Ana\",\"role\":\"admin\"} returns 200 and Ana becomes admin. Handler: Object.assign(user, req.body); save(user). Diagnosis?"
      ],
      "choices": [
        [
          "대량 할당: 본문의 모든 필드가 role까지 그대로 복사된다",
          "Mass assignment: every body field, including role, is copied onto the user"
        ],
        [
          "다른 사이트에서 보낸 CSRF 요청이다",
          "A CSRF request from another site"
        ],
        [
          "JWT가 위조됐다",
          "The JWT was forged"
        ],
        [
          "name 필드에 SQL 인젝션이 있다",
          "There is SQL injection in the name field"
        ]
      ],
      "explanation": [
        "요청자는 자기 계정을 정상적으로 수정했고, 코드가 허용 필드를 거르지 않아요. 바꿀 수 있는 필드를 목록으로 정해야 해요.",
        "The requester legitimately edited their own record, and the code never filters fields. Copy only an allow list of editable fields."
      ],
      "concept": "mass-assignment",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "Express 코드: app.get('/admin/stats', statsHandler); 다음 줄에 app.use('/admin', requireAdmin);. 관리자가 아닌 사용자도 통계를 받아요. 이유는?",
        "Express code: app.get('/admin/stats', statsHandler); then app.use('/admin', requireAdmin);. Non-admins receive the stats. Why?"
      ],
      "choices": [
        [
          "라우트가 requireAdmin보다 먼저 등록돼 먼저 응답해 버린다",
          "The route is registered before requireAdmin, so it responds first"
        ],
        [
          "app.use('/admin')는 하위 경로와 일치하지 않는다",
          "app.use('/admin') does not match sub-paths"
        ],
        [
          "requireAdmin은 실행되지만 GET에서는 결과가 무시된다",
          "requireAdmin runs, but GET ignores its result"
        ],
        [
          "Express는 미들웨어를 등록 역순으로 실행한다",
          "Express runs middleware in reverse registration order"
        ]
      ],
      "explanation": [
        "Express는 등록 순서대로 실행해요. app.use('/admin')는 /admin/stats와도 일치하지만, 핸들러가 이미 응답을 끝내서 검사가 실행되지 않아요.",
        "Express runs handlers in registration order. app.use('/admin') does match /admin/stats, but the earlier handler already ended the response."
      ],
      "concept": "middleware-order",
      "reference": "https://expressjs.com/en/guide/using-middleware.html"
    },
    {
      "prompt": [
        "라우트: GET·PUT /posts/:id에는 requireOwner, DELETE /posts/:id에는 destroy만 있어요. 감사 로그: u5의 PUT /posts/88 → 403, u5의 DELETE /posts/88 → 204. 진단은?",
        "Routes: GET and PUT /posts/:id use requireOwner; DELETE /posts/:id has only destroy. Audit: PUT /posts/88 by u5 -> 403, DELETE /posts/88 by u5 -> 204. Diagnosis?"
      ],
      "choices": [
        [
          "DELETE 라우트에만 소유권 검사가 빠져 있다",
          "Only the DELETE route lacks the ownership check"
        ],
        [
          "requireOwner가 모든 메서드에서 고장 났다",
          "requireOwner is broken for every method"
        ],
        [
          "u5가 소유자의 세션을 탈취했다",
          "u5 hijacked the owner's session"
        ],
        [
          "204는 요청이 거부됐다는 뜻이다",
          "A 204 means the request was refused"
        ]
      ],
      "explanation": [
        "같은 사용자의 PUT이 403이므로 requireOwner는 작동해요. 204는 성공 응답이에요. 검사가 붙지 않은 메서드로 우회된 거예요.",
        "The same user's PUT got 403, so requireOwner works, and 204 means success. The bypass came through the unguarded method."
      ],
      "concept": "per-method-authorization",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "API는 jwt.decode(token)로 역할을 읽고 jwt.verify는 호출하지 않아요. 사용자가 페이로드를 role:'admin'으로 고치고 기존 서명을 그대로 붙였는데 관리자 권한을 얻었어요. 진단은?",
        "The API reads roles with jwt.decode(token) and never calls jwt.verify. A user edits the payload to role:'admin', keeps the old signature, and gains admin. Diagnosis?"
      ],
      "choices": [
        [
          "서명을 검증하지 않아 페이로드 주장을 그대로 믿는다",
          "The signature is never checked, so payload claims are trusted as-is"
        ],
        [
          "토큰이 만료됐다",
          "The token had expired"
        ],
        [
          "HS256이 RS256보다 약해서다",
          "HS256 is weaker than RS256"
        ],
        [
          "공격자가 서명 키를 알아냈다",
          "The attacker recovered the signing key"
        ]
      ],
      "explanation": [
        "예전 서명은 바뀐 페이로드와 맞지 않으니, 받아들여졌다는 것 자체가 검증이 없다는 증거예요. 키 유출은 이 증거로 알 수 없어요.",
        "The old signature cannot match the edited payload, so its acceptance proves nothing was verified. A key leak is not shown by this evidence."
      ],
      "concept": "jwt-signature-verification",
      "reference": "https://www.rfc-editor.org/rfc/rfc8725"
    },
    {
      "prompt": [
        "사용자 B가 A의 주문 목록을 봤어요. GET /api/me/orders 응답에 Cache-Control: public, max-age=300이 있고 CDN 기록은 캐시 HIT예요. 진단은?",
        "User B sees user A's orders. The GET /api/me/orders response has Cache-Control: public, max-age=300, and the CDN logs a cache HIT. Diagnosis?"
      ],
      "choices": [
        [
          "공유 캐시가 개인화된 응답을 저장해 다른 사용자에게 내줬다",
          "A shared cache stored a personalized response and served it to another user"
        ],
        [
          "B의 역할에 전체 주문 조회 권한이 있다",
          "B's role grants read access to all orders"
        ],
        [
          "DB 쿼리가 user_id 조건을 빠뜨렸다",
          "The database query omitted the user_id filter"
        ],
        [
          "B의 브라우저 쿠키가 A의 것으로 바뀌었다",
          "B's browser cookie was swapped for A's"
        ]
      ],
      "explanation": [
        "HIT는 원본 서버를 거치지 않고 캐시가 응답했다는 뜻이에요. 사용자별 응답에는 private이나 no-store를 써야 해요.",
        "A HIT means the cache answered without reaching the origin, so server-side checks never ran. Per-user responses need private or no-store."
      ],
      "concept": "shared-cache-personal-data",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control"
    },
    {
      "prompt": [
        "역할 표: support → ['ticket:read','refund:*']. 의도는 '환불 조회만'이에요. 로그: 'authz allow support refund:create (matched refund:*)', POST /refunds → 201. 진단은?",
        "Role table: support -> ['ticket:read','refund:*']. Intent: view refunds only. Log: 'authz allow support refund:create (matched refund:*)', POST /refunds -> 201. Diagnosis?"
      ],
      "choices": [
        [
          "와일드카드가 refund:create까지 허용해 권한이 의도보다 넓다",
          "The wildcard also grants refund:create, so the grant is broader than intended"
        ],
        [
          "엔드포인트가 인가 검사를 건너뛰었다",
          "The endpoint skipped the authorization check"
        ],
        [
          "상담원 토큰이 관리자 것이었다",
          "The agent's token belonged to an admin"
        ],
        [
          "RBAC로는 조회 전용 권한을 표현할 수 없다",
          "RBAC cannot express read-only permissions"
        ]
      ],
      "explanation": [
        "로그를 보면 검사는 실행됐고 refund:*에 일치해 허용됐어요. 역할 정의를 refund:read로 좁혀야 해요.",
        "The log shows the check ran and matched refund:*. The fix is narrowing the role definition to refund:read."
      ],
      "concept": "overbroad-wildcard-grant",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "코드: const tenant = req.query.tenantId; db.query('SELECT * FROM docs WHERE tenant_id=$1 AND id=$2', [tenant, id]). tenant-7 사용자가 ?tenantId=9로 9번 테넌트 문서를 읽었어요. 진단은?",
        "Code: const tenant = req.query.tenantId; db.query('SELECT * FROM docs WHERE tenant_id=$1 AND id=$2', [tenant, id]). A tenant-7 user reads tenant-9 docs with ?tenantId=9. Diagnosis?"
      ],
      "choices": [
        [
          "테넌트 범위를 인증된 세션이 아닌 클라이언트 입력에서 가져온다",
          "The tenant scope comes from client input instead of the authenticated session"
        ],
        [
          "매개변수화 쿼리가 SQL 인젝션에 취약하다",
          "The parameterized query is vulnerable to SQL injection"
        ],
        [
          "저장 데이터 암호화가 필요하다",
          "Encryption at rest is needed"
        ],
        [
          "id를 추측할 수 있으니 UUID만 쓰면 해결된다",
          "The id is guessable, so switching to UUIDs fixes it"
        ]
      ],
      "explanation": [
        "쿼리 자체는 안전하지만 범위를 정하는 값을 공격자가 고를 수 있어요. UUID는 추측을 늦출 뿐 범위를 강제하지 않아요.",
        "The query itself is safe, but the scoping value is attacker-chosen. UUIDs only slow guessing and do not enforce scope."
      ],
      "concept": "tenant-scope-from-session",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "피해자가 다른 사이트를 방문한 직후 이메일이 바뀌었어요. 로그: POST /settings/email, Origin: https://evil.example, 유효한 sid 쿠키, CSRF 토큰 없음. 쿠키는 SameSite=None; Secure. 진단은?",
        "A victim's email changed right after visiting another site. Log: POST /settings/email, Origin: https://evil.example, valid sid cookie, no CSRF token. Cookie is SameSite=None; Secure. Diagnosis?"
      ],
      "choices": [
        [
          "CSRF: 브라우저가 쿠키를 붙였고 서버는 토큰도 Origin도 확인하지 않았다",
          "CSRF: the browser attached the cookie and the server checked no token or Origin"
        ],
        [
          "우리 사이트의 XSS가 쿠키를 훔쳤다",
          "XSS on our site stole the cookie"
        ],
        [
          "피해자의 비밀번호가 추측당했다",
          "The victim's password was guessed"
        ],
        [
          "서버 TLS 인증서가 만료됐다",
          "The server's TLS certificate expired"
        ]
      ],
      "explanation": [
        "Origin이 외부 사이트이므로 요청은 우리 페이지가 아닌 곳에서 왔어요. 쿠키는 브라우저가 자동으로 붙였을 뿐 탈취 증거는 없어요.",
        "The Origin is another site, so the request did not come from our page. The browser attached the cookie automatically; nothing shows theft."
      ],
      "concept": "csrf-diagnosis",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html"
    }
  ]
} satisfies AuthoredLesson;
