import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Zod 제약을 통합해 계획하고 검증한다.",
    "Plan and verify Zod under combined constraints."
  ],
  "example": "validate -> use parsed output -> enforce storage constraints",
  "questions": [
    {
      "prompt": [
        "외부 API가 HTTP 200으로 오류 HTML을 반환할 수 있다. 계좌 잔액을 표시하는 안전한 파이프라인은?\n\nExpected payload={balanceMinor:integer,currency:string}; stale data must not be labelled current.",
        "An external API can return error HTML with HTTP 200. Which pipeline safely displays an account balance?\n\nExpected payload={balanceMinor:integer,currency:string}; stale data must not be labelled current."
      ],
      "choices": [
        [
          "전송·본문 해석·스키마를 검증하고 오류·오래된 값 상태를 분리해 파싱 출력을 사용",
          "Validate transport/body/schema, distinguish errors and staleness, and consume parsed output"
        ],
        [
          "상태 코드만 검사 후 number로 단언",
          "Check status and assert the payload type"
        ],
        [
          "HTML도 0원으로 표시",
          "Display HTML as a zero balance"
        ],
        [
          "모든 실패를 이전 값의 현재 시각으로 표시",
          "Label every failure with the old value and current timestamp"
        ]
      ],
      "explanation": [
        "전송 성공·형식·업무 의미·신선도는 다른 조건입니다. 실패를 정상 값으로 바꾸면 잘못된 잔액이 표시됩니다.",
        "Transport, shape, business meaning, and freshness are separate conditions. Turning failures into normal values misrepresents balances."
      ],
      "concept": "zod-l5-q1",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "웹 폼과 서버가 다른 email 규칙을 써서 클라이언트 성공 뒤 서버가 거부한다. 오프라인 구 앱도 남아 있다. 이행 계획은?\n\nThe server remains authoritative; old clients cannot update immediately.",
        "Form and server email rules differ, causing server rejection after client success. Old offline clients remain. Which migration fits?\n\nThe server remains authoritative; old clients cannot update immediately."
      ],
      "choices": [
        [
          "공유 계약·서버 검증·필드 오류 매핑을 두고 지원 버전 fixture로 이행 검증",
          "Use a shared contract, server validation, field-error mapping, and supported-version migration fixtures"
        ],
        [
          "클라이언트 검증을 서버 권한으로 간주",
          "Treat client validation as server authority"
        ],
        [
          "서버 검증을 전부 제거",
          "Remove all server validation"
        ],
        [
          "구 앱 요청은 모두 성공으로 위장",
          "Pretend every old-client request succeeded"
        ]
      ],
      "explanation": [
        "규칙 공유만 아니라 실제 서버 오류와 지원 버전의 동작을 함께 검증해야 합니다.",
        "Verify actual server errors and supported-client behavior, not just shared rule definitions."
      ],
      "concept": "zod-l5-q2",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "수량은 문자열로 오며 공백은 거부하고 1–100 정수만 허용한다. 어떤 파싱 흐름이 맞는가?\n\nInputs include '', '  ', '0', '1.5', '100', '101'.",
        "Quantity arrives as text; blanks must fail and only integers 1–100 are allowed. Which parsing flow fits?\n\nInputs include '', '  ', '0', '1.5', '100', '101'."
      ],
      "choices": [
        [
          "문자열 공백 거부 후 숫자 변환·정수·범위 검사, 경계 fixture 시험",
          "Reject blank strings, convert to number, enforce integer/range checks, test boundary fixtures"
        ],
        [
          "coerce 후 아무 숫자나 허용",
          "Coerce and allow any number"
        ],
        [
          "공백을 기본 수량 1로 바꿔 통과",
          "Default blanks to 1"
        ],
        [
          "parseInt만 써서 소수도 허용",
          "Use only parseInt, allowing fractional input"
        ]
      ],
      "explanation": [
        "강제 변환 전에 공백 의미를 정해야 하고 정수와 범위를 따로 검증해야 합니다.",
        "Define blank semantics before coercion, then separately enforce integrality and bounds."
      ],
      "concept": "zod-l5-q3",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "서버에 새 필수 필드를 추가하되 30일간 구 앱을 지원해야 한다. 어떤 릴리스 순서가 안전한가?\n\nOld apps omit the field; newer apps can send it; removal before day 30 is forbidden.",
        "A server needs a new required field while supporting old apps for thirty days. Which release sequence is safe?\n\nOld apps omit the field; newer apps can send it; removal before day 30 is forbidden."
      ],
      "choices": [
        [
          "지원 창 동안 명시적 기본값·버전 계약을 유지하고 소비자 전환 검증 후 강화",
          "Keep an explicit default/version contract through the support window, verify migration, then tighten"
        ],
        [
          "첫날 즉시 모든 요청에 필수화",
          "Require it for every request on day one"
        ],
        [
          "클라이언트 타입만 변경",
          "Only change the client type"
        ],
        [
          "누락과 잘못된 값을 모두 임의 값으로 변환",
          "Convert missing and invalid values to arbitrary values"
        ]
      ],
      "explanation": [
        "지원 계약과 최종 강제 규칙의 적용 시점을 분리해야 합니다.",
        "Separate the support-period contract from the timing of final enforcement."
      ],
      "concept": "zod-l5-q4",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "로그로 필드 오류를 추적해야 하지만 비밀번호·결제 토큰 원문은 남기면 안 된다. 오류 로깅 설계는?\n\nOperators need request correlation and invalid field paths, not submitted secret values.",
        "Field failures must be diagnosable without logging raw passwords or payment tokens. Which error-logging design fits?\n\nOperators need request correlation and invalid field paths, not submitted secret values."
      ],
      "choices": [
        [
          "상관 ID·필드 경로·안전한 코드만 기록하고 민감값 누락을 fixture로 시험",
          "Log correlation ID, field paths, and safe codes; test that sensitive values are absent"
        ],
        [
          "전체 원문과 스택을 모든 사용자에게 공개",
          "Expose complete raw requests and stacks to every user"
        ],
        [
          "운영 오류 로그를 전부 제거",
          "Remove all operational error logs"
        ],
        [
          "비밀을 base64로 바꿔 공개",
          "Publish secrets after base64 encoding"
        ]
      ],
      "explanation": [
        "진단에 필요한 구조는 유지하면서 비밀 원문은 수집하지 않는 경계를 검증해야 합니다.",
        "Retain diagnostic structure while verifying a boundary that excludes secret contents."
      ],
      "concept": "zod-l5-q5",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "사용자명이 길면 외부 검사가 비싸고 DB 고유성도 지켜야 한다. 요청 폭주·동시 등록에 맞는 순서는?\n\nShape/length checks are local; external check can time out; concurrent inserts may race.",
        "External username checks are expensive and database uniqueness is required. Which order handles load and concurrent registration?\n\nShape/length checks are local; external check can time out; concurrent inserts may race."
      ],
      "choices": [
        [
          "값싼 형태 검사→제한된 비동기 검사→DB 제약과 충돌 처리, 각 실패 경계 시험",
          "Cheap shape checks, bounded async checks, then database constraints/conflict handling; test each failure boundary"
        ],
        [
          "외부 호출 무제한 후 고유성 조회만",
          "Unlimited external calls followed only by an availability query"
        ],
        [
          "스키마 성공이면 DB 제약 생략",
          "Omit database constraints after schema success"
        ],
        [
          "클라이언트 결과만 신뢰",
          "Trust only the client result"
        ]
      ],
      "explanation": [
        "검사 비용의 순서를 통제해도 쓰기 경쟁은 남습니다. 시간·동시성·DB 경계를 함께 처리해야 합니다.",
        "Ordering validation costs does not eliminate write races. Handle time, concurrency, and the database boundary together."
      ],
      "concept": "zod-l5-q6",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "결제 응답의 pending·paid·failed를 분기해 표시한다. 잘못된 paid 데이터와 새 미지원 상태가 와도 성공으로 보이지 않게 하려면?\n\npaid requires receipt; unknown branches must produce an explicit unsupported/error state.",
        "Payment responses render pending, paid, or failed. How can malformed paid data and a new unsupported state avoid appearing successful?\n\npaid requires receipt; unknown branches must produce an explicit unsupported/error state."
      ],
      "choices": [
        [
          "구분자·분기 필수 필드 검증 후 파싱된 분기를 빠짐없이 처리하고 미지원 경로 시험",
          "Validate discriminators/required branch fields, exhaustively handle parsed branches, and test unsupported states"
        ],
        [
          "알 수 없는 type은 paid로 기본값",
          "Default unknown types to paid"
        ],
        [
          "type만 문자열이면 모든 분기 성공",
          "Accept every branch when type is a string"
        ],
        [
          "receipt 누락을 빈 문자열로 숨김",
          "Hide missing receipts as empty strings"
        ]
      ],
      "explanation": [
        "분기 선택뿐 아니라 선택한 분기의 자료와 미지원 상태 정책까지 확인해야 합니다.",
        "Validate branch data and unsupported-state policy as well as branch selection."
      ],
      "concept": "zod-l5-q7",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "스키마 업그레이드가 trim과 기본값 의미를 바꾼다. 현재 정상 요청이 통과한다는 것만으로 부족한 이유와 인수 범위는?\n\nDownstream code stores parsed output; old clients send missing/null values.",
        "A schema upgrade changes trimming and default semantics. Why is passing current valid requests insufficient, and what acceptance scope is needed?\n\nDownstream code stores parsed output; old clients send missing/null values."
      ],
      "choices": [
        [
          "유효·무효·누락·null·경계 입력과 최종 출력·저장 결과를 버전별 비교",
          "Compare valid/invalid/missing/null/boundary inputs and final parsed/persisted outputs across versions"
        ],
        [
          "성공 요청 개수만 비교",
          "Compare only successful-request counts"
        ],
        [
          "타입 오류가 없으면 종료",
          "Stop once types compile"
        ],
        [
          "HTTP 200 비율만 비교",
          "Compare only HTTP 200 rate"
        ]
      ],
      "explanation": [
        "통과 여부가 같아도 변환 출력과 기본값은 바뀔 수 있습니다. 최종 소비 값까지 검증합니다.",
        "Pass/fail can remain unchanged while transforms/defaults change. Verify the values actually consumed."
      ],
      "concept": "zod-l5-q8",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "동일 요청이 타임아웃 뒤 재전송된다. Zod 검증은 모두 성공한다. 재고를 두 번 차감하지 않는 설계는?\n\nThe first request may have committed; one logical purchase must have one effect.",
        "A timed-out request is resent and both Zod parses pass. Which design prevents double inventory decrement?\n\nThe first request may have committed; one logical purchase must have one effect."
      ],
      "choices": [
        [
          "파싱 출력·요청 키·트랜잭션·고유 제약을 결합하고 응답 유실·동시 재시도를 대사",
          "Combine parsed output, operation key, transaction, and uniqueness; reconcile lost-response/concurrent-retry cases"
        ],
        [
          "검증 성공마다 다시 차감",
          "Decrement after each successful parse"
        ],
        [
          "타임아웃이면 첫 요청 실패로 단정",
          "Assume the first request failed on timeout"
        ],
        [
          "새 요청 키를 매 재시도 생성",
          "Generate a new logical key on each retry"
        ]
      ],
      "explanation": [
        "형식 검증은 업무 멱등성을 제공하지 않습니다. 불확정 결과와 동시 실행을 쓰기 경계에서 처리해야 합니다.",
        "Shape validation does not provide business idempotency. Handle uncertain outcomes and concurrency at the write boundary."
      ],
      "concept": "zod-l5-q9",
      "reference": "https://zod.dev/api"
    },
    {
      "prompt": [
        "설정에서 누락은 기본 10, null은 명시적 비활성, 잘못된 문자열은 오류여야 한다. 배포 전 필요한 시험은?\n\nInputs: omitted, null, 'bad', 0, 10; transformed output is consumed by a scheduler.",
        "Configuration semantics require missing→10, null→explicitly disabled, and invalid text→error. What must be tested before deployment?\n\nInputs: omitted, null, 'bad', 0, 10; transformed output is consumed by a scheduler."
      ],
      "choices": [
        [
          "각 입력의 파싱 결과와 스케줄러 동작을 구분해 확인",
          "Verify each parsed outcome and corresponding scheduler behavior separately"
        ],
        [
          "누락 한 가지 사례만",
          "Only the omitted case"
        ],
        [
          "모든 실패를 10으로 대체",
          "Replace every failure with 10"
        ],
        [
          "null과 누락을 같은 것으로 문서화",
          "Treat null and omission as identical"
        ]
      ],
      "explanation": [
        "누락·null·무효를 같은 fallback으로 처리하면 계약을 어깁니다. 출력 이후의 실제 동작도 확인해야 합니다.",
        "One fallback for missing, null, and invalid breaks the contract. Verify downstream behavior too."
      ],
      "concept": "zod-l5-q10",
      "reference": "https://zod.dev/api"
    }
  ]
} satisfies AuthoredLesson;
