import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "TanStack Query 경계 조건과 실패 의미를 판단한다.",
    "Reason about TanStack Query limits and failure semantics."
  ],
  "example": "fetch(url, { signal })",
  "questions": [
    {
      "prompt": [
        "화면을 떠난 지 30초다. 캐시가 남아 있는 이유는?\n\nstaleTime: 10_000; gcTime: 300_000; no observers; no manual removal",
        "The screen has been unmounted for 30 seconds. Why can its cached data still exist?\n\nstaleTime: 10_000; gcTime: 300_000; no observers; no manual removal"
      ],
      "choices": [
        [
          "stale 판정과 비활성 캐시 삭제 시점이 다르다",
          "Staleness and inactive-cache collection use different clocks"
        ],
        [
          "staleTime이 gcTime을 덮어쓴다",
          "staleTime overrides gcTime"
        ],
        [
          "관찰자가 없으면 stale 판정도 중단된다",
          "Staleness stops without observers"
        ],
        [
          "30초 동안 캐시가 항상 fresh다",
          "The cache must remain fresh for 30 seconds"
        ]
      ],
      "explanation": [
        "10초 뒤 stale이어도 비활성 5분 전에는 GC 대상이 아닙니다.",
        "Data can be stale after ten seconds while remaining in the inactive cache for five minutes."
      ],
      "concept": "tanstack-query-l4-q1",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "A 계정 로그아웃 후 B가 같은 브라우저에서 로그인했다. 서버는 B를 인증하는데 A의 주문이 잠시 보인다. 원인은?\n\nqueryKey: ['orders']; stale cached result belongs to A",
        "B signs in after A signs out in the same browser. The server authenticates B, but A's orders briefly appear. What explains it?\n\nqueryKey: ['orders']; stale cached result belongs to A"
      ],
      "choices": [
        [
          "사용자 범위가 없는 캐시 키와 남은 데이터",
          "An unscoped cache key and retained data"
        ],
        [
          "B의 토큰이 있으면 모든 캐시가 자동 삭제된다",
          "B's token automatically clears every cache"
        ],
        [
          "stale 데이터는 화면에 표시될 수 없다",
          "Stale data cannot be rendered"
        ],
        [
          "서버 인증이 주문 캐시의 소유자를 바꾼다",
          "Server authentication changes cached ownership"
        ]
      ],
      "explanation": [
        "인증과 캐시 격리는 별도입니다. 계정 범위 키와 전환 시 캐시 처리가 필요합니다.",
        "Authentication does not partition cached results; scope keys by account and handle cached data on transitions."
      ],
      "concept": "tanstack-query-l4-q2",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "낙관적 변경 두 개가 겹쳤다. 첫 요청 실패 때 전체 스냅샷을 복원하면 어떤 오류가 생기는가?\n\nInitial [a]; edit1 adds b; edit2 adds c and succeeds; edit1 fails; snapshot1=[a]",
        "Two optimistic edits overlap. What can restoring the entire first snapshot erase?\n\nInitial [a]; edit1 adds b; edit2 adds c and succeeds; edit1 fails; snapshot1=[a]"
      ],
      "choices": [
        [
          "성공한 c까지 사라진다",
          "The successful c disappears too"
        ],
        [
          "b만 제거된다",
          "Only b is removed"
        ],
        [
          "서버의 c도 반드시 삭제된다",
          "The server's c must also be deleted"
        ],
        [
          "실패한 요청이 자동 재실행된다",
          "The failed request automatically reruns"
        ]
      ],
      "explanation": [
        "오래된 전체 스냅샷은 나중 성공을 덮습니다. 변경별 롤백이나 동시성 제어가 필요합니다.",
        "An old full snapshot overwrites a later success; use mutation-aware rollback or concurrency control."
      ],
      "concept": "tanstack-query-l4-q3",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "서버가 주문 생성을 완료한 뒤 브라우저가 fetch를 abort했다. 무엇을 결론 내릴 수 있는가?\n\nServer committed order O7; response was not received.",
        "The server completes an order before the browser aborts fetch. What follows?\n\nServer committed order O7; response was not received."
      ],
      "choices": [
        [
          "취소만으로 O7 생성이 취소되지는 않는다",
          "Cancellation does not undo creation of O7"
        ],
        [
          "AbortSignal이 서버 트랜잭션도 되돌린다",
          "AbortSignal rolls back the server transaction"
        ],
        [
          "O7을 새 키로 재요청해야 한다",
          "O7 must be retried with a new key"
        ],
        [
          "캐시 삭제가 O7을 삭제한다",
          "Removing cached data deletes O7"
        ]
      ],
      "explanation": [
        "전송 취소와 서버 부작용 취소는 다릅니다. 저장 여부를 조회해야 합니다.",
        "Transport cancellation does not reverse committed effects; reconcile the order's status."
      ],
      "concept": "tanstack-query-l4-q4",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates"
    },
    {
      "prompt": [
        "캐시 배열을 직접 push하고 같은 객체를 반환했다. 안전한 수정은?\n\nsetQueryData(key, old => { old.items.push(x); return old; })",
        "A cache updater pushes into the existing array and returns it. Which replacement respects immutable updates?\n\nsetQueryData(key, old => { old.items.push(x); return old; })"
      ],
      "choices": [
        [
          "old => ({ ...old, items: [...old.items, x] })",
          "old => ({ ...old, items: [...old.items, x] })"
        ],
        [
          "old => { old.items.push(x); return old }",
          "old => { old.items.push(x); return old }"
        ],
        [
          "old => { old.items = [...old.items, x]; return old }",
          "old => { old.items = [...old.items, x]; return old }"
        ],
        [
          "old => Object.assign(old, { items: [...old.items, x] })",
          "old => Object.assign(old, { items: [...old.items, x] })"
        ]
      ],
      "explanation": [
        "바깥 객체와 변경 배열 모두 새 참조로 만듭니다.",
        "Create new references for both the outer object and the changed array."
      ],
      "concept": "tanstack-query-l4-q5",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates"
    },
    {
      "prompt": [
        "SSR에서 모듈 전역 QueryClient 하나를 여러 사용자에게 재사용한다. 캐시 키가 같을 때 경계 위험은?\n\nRequest A fetches private profile; request B uses ['profile'] on the same client.",
        "SSR reuses one module-global QueryClient across users. What boundary can identical keys violate?\n\nRequest A fetches private profile; request B uses ['profile'] on the same client."
      ],
      "choices": [
        [
          "요청 사이에 개인 데이터가 섞일 수 있다",
          "Private data can cross request boundaries"
        ],
        [
          "브라우저 쿠키가 서버 캐시를 분리한다",
          "Browser cookies partition the server cache"
        ],
        [
          "hydrate가 항상 전역 캐시를 초기화한다",
          "Hydration always resets the global cache"
        ],
        [
          "staleTime을 늘리면 격리된다",
          "A longer staleTime provides isolation"
        ]
      ],
      "explanation": [
        "서버 요청별 클라이언트와 적절한 키가 필요합니다.",
        "Use request-scoped clients and appropriate keys on the server."
      ],
      "concept": "tanstack-query-l4-q6",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation"
    },
    {
      "prompt": [
        "queryFn이 200 응답의 JSON을 그대로 반환했다. 런타임 객체가 TS 타입과 다른데도 success인 이유는?\n\nExpected {price:number}; received {price:'unknown'}; no validation",
        "queryFn returns JSON from HTTP 200 directly. Why can it report success with a shape that violates its TypeScript type?\n\nExpected {price:number}; received {price:'unknown'}; no validation"
      ],
      "choices": [
        [
          "타입 선언은 런타임 응답을 검사하지 않는다",
          "A type annotation does not validate runtime data"
        ],
        [
          "Query가 숫자 문자열을 모두 숫자로 바꾼다",
          "Query converts every numeric string"
        ],
        [
          "HTTP 200이면 스키마가 검증된다",
          "HTTP 200 validates the schema"
        ],
        [
          "캐시가 자동으로 잘못된 필드를 제거한다",
          "The cache automatically removes invalid fields"
        ]
      ],
      "explanation": [
        "queryFn에서 응답 스키마를 검증하고 실패를 명시해야 합니다.",
        "Validate the response in queryFn and surface a validation failure."
      ],
      "concept": "tanstack-query-l4-q7",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "목록만 무효화했더니 상세 화면에 옛 제목이 남는다. 왜 가능한가?\n\nlist=['posts']; detail=['post',7]; invalidation queryKey=['posts']",
        "Only the list was invalidated. Why can the detail screen retain the old title?\n\nlist=['posts']; detail=['post',7]; invalidation queryKey=['posts']"
      ],
      "choices": [
        [
          "두 키가 서로 다른 캐시 항목이기 때문이다",
          "They are separate cache entries"
        ],
        [
          "무효화가 데이터베이스를 롤백했기 때문이다",
          "Invalidation rolled back the database"
        ],
        [
          "상세 쿼리는 항상 비활성이다",
          "Detail queries are always inactive"
        ],
        [
          "단수 키는 TanStack Query에서 금지된다",
          "Singular keys are prohibited"
        ]
      ],
      "explanation": [
        "관련 키를 함께 갱신하거나 무효화해야 합니다.",
        "Update or invalidate both affected key families."
      ],
      "concept": "tanstack-query-l4-q8",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "새로 고침 때 수량이 다시 3으로 돌아온다. setQueryData(5) 이후 서버 요청은 없었다. 원인은?\n\nServer quantity=3; cache was locally changed to 5",
        "A refresh restores quantity 3 after setQueryData displayed 5. No server write occurred. Why?\n\nServer quantity=3; cache was locally changed to 5"
      ],
      "choices": [
        [
          "로컬 캐시 변경은 서버 저장이 아니다",
          "A local cache update is not a server write"
        ],
        [
          "새로 고침이 서버 값을 5에서 3으로 바꿨다",
          "Refreshing changed the server from 5 to 3"
        ],
        [
          "gcTime이 서버 트랜잭션을 취소했다",
          "gcTime cancelled the server transaction"
        ],
        [
          "낙관적 화면이면 저장 성공이다",
          "An optimistic view proves persistence"
        ]
      ],
      "explanation": [
        "사용자에게 저장 성공을 알리려면 서버 결과를 확인해야 합니다.",
        "Confirm the server outcome before reporting persistence."
      ],
      "concept": "tanstack-query-l4-q9",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "실패한 결제 mutation에 retry:3을 추가하려 한다. 서버 멱등성은 없다. 핵심 위험은?\n\nPayment may commit even when its response is lost.",
        "A failed payment mutation is configured with retry:3 without server idempotency. What is the key risk?\n\nPayment may commit even when its response is lost."
      ],
      "choices": [
        [
          "재시도가 동일 결제를 중복 실행할 수 있다",
          "Retries can execute the same payment more than once"
        ],
        [
          "mutation 재시도는 서버에 도달하지 않는다",
          "Mutation retries never reach the server"
        ],
        [
          "retry가 결제 키를 자동 생성한다",
          "retry automatically creates payment keys"
        ],
        [
          "실패 응답은 미결제를 보장한다",
          "A failed response guarantees no charge"
        ]
      ],
      "explanation": [
        "불확실한 저장 결과에는 안정적 요청 키와 상태 조회가 필요합니다.",
        "An ambiguous commit requires a stable request key and status reconciliation."
      ],
      "concept": "tanstack-query-l4-q10",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    }
  ]
} satisfies AuthoredLesson;
