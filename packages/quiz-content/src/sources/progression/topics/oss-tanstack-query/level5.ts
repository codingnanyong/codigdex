import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "TanStack Query 제약을 통합해 계획하고 검증한다.",
    "Plan and verify TanStack Query under combined constraints."
  ],
  "example": "cancel -> snapshot -> optimistic update -> rollback or reconcile",
  "questions": [
    {
      "prompt": [
        "계정 전환 시 A 주문 노출과 B 재로그인 시 불필요한 전체 재다운로드를 함께 줄일 설계는?\n\nPrivate orders; server enforces account authorization; cache may survive route changes.",
        "Which design prevents A's orders flashing during account changes while avoiding unnecessary refetches for B?\n\nPrivate orders; server enforces account authorization; cache may survive route changes."
      ],
      "choices": [
        [
          "계정별 키와 전환 중 표시 차단·민감 캐시 정리 정책",
          "Account-scoped keys plus transition gating and a private-cache cleanup policy"
        ],
        [
          "공용 ['orders'] 키와 gcTime 1시간",
          "One shared ['orders'] key with one-hour gcTime"
        ],
        [
          "사용자 이름만 UI에서 교체하고 캐시 유지",
          "Change only the visible username"
        ],
        [
          "모든 계정 데이터를 한 쿼리에 합쳐 필터링",
          "Fetch all accounts and filter in the client"
        ]
      ],
      "explanation": [
        "서버 권한과 별도로 캐시 소유권과 전환 중 표시를 관리합니다.",
        "Manage cache ownership and transition rendering in addition to server authorization."
      ],
      "concept": "tanstack-query-l5-q1",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "상품 편집 A와 B가 겹친다. A 실패가 성공한 B를 덮지 않아야 한다. 가장 타당한 조합은?\n\nSame entity; server supports revision preconditions; latest confirmed revision must win.",
        "Edits A and B overlap. A's failure must not overwrite successful B. Which combination fits?\n\nSame entity; server supports revision preconditions; latest confirmed revision must win."
      ],
      "choices": [
        [
          "엔티티 버전 조건·변경별 복구 후 서버 값 재조정",
          "Entity revision preconditions, mutation-aware recovery, then server reconciliation"
        ],
        [
          "매 실패마다 최초 전체 스냅샷 복원",
          "Restore the first whole snapshot on every failure"
        ],
        [
          "클라이언트 완료 순서만으로 최신 판정",
          "Treat callback completion order as the latest revision"
        ],
        [
          "모든 응답을 같은 객체에 직접 대입",
          "Mutate one cached object with every response"
        ]
      ],
      "explanation": [
        "서버 버전과 변경 단위를 이용해야 오래된 복구가 최신 성공을 지우지 않습니다.",
        "Server revisions and mutation-specific recovery prevent stale rollback from erasing newer success."
      ],
      "concept": "tanstack-query-l5-q2",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates"
    },
    {
      "prompt": [
        "가격 오차는 결제 시 0이어야 하고 목록은 60초 캐시해도 된다. 설계는?\n\nList rendering budget 100 ms; server owns authoritative price.",
        "Checkout must use the exact current price; a product list may be cached for 60 seconds. Which design fits?\n\nList rendering budget 100 ms; server owns authoritative price."
      ],
      "choices": [
        [
          "목록 캐시와 결제 서버의 가격 재검증을 분리",
          "Cache the list and revalidate authoritative prices at checkout"
        ],
        [
          "목록 staleTime 60초면 결제 가격도 확정",
          "Treat a 60-second staleTime as checkout certainty"
        ],
        [
          "모든 목록 조회마다 결제 트랜잭션 실행",
          "Execute checkout transactions on every list read"
        ],
        [
          "gcTime을 0으로 두어 서버 검증 대체",
          "Replace server checks with zero gcTime"
        ]
      ],
      "explanation": [
        "표시 최신성 예산과 결제의 권위 있는 검증은 다른 요구입니다.",
        "Display freshness and authoritative checkout validation are different requirements."
      ],
      "concept": "tanstack-query-l5-q3",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "SSR에서 사용자 간 누출 없이 hydration 후 중복 요청도 줄여야 한다. 무엇을 검증하는가?\n\nTwo concurrent users; private query; suitable nonzero staleTime.",
        "SSR must avoid cross-user leakage and reduce redundant requests after hydration. What should be tested?\n\nTwo concurrent users; private query; suitable nonzero staleTime."
      ],
      "choices": [
        [
          "요청별 QueryClient·해당 사용자만 dehydrate·클라이언트 hydration과 freshness",
          "Per-request clients, user-scoped dehydration, and client hydration/freshness"
        ],
        [
          "전역 QueryClient 하나와 모든 사용자 dehydrate",
          "One global client and dehydration of all users"
        ],
        [
          "브라우저 쿠키만 검사하고 SSR 캐시 공유",
          "Check browser cookies while sharing the SSR cache"
        ],
        [
          "SSR 캐시를 영구 저장하고 무조건 fresh 처리",
          "Persist the SSR cache and always treat it as fresh"
        ]
      ],
      "explanation": [
        "격리와 재사용은 각각 요청 경계 및 hydration/freshness로 검증합니다.",
        "Validate isolation at the request boundary and reuse through hydration and freshness."
      ],
      "concept": "tanstack-query-l5-q4",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "결제 요청의 응답만 유실됐다. 재접속 복구 설계는?\n\nServer stores results by idempotency key; client persisted pending key K.",
        "Only a payment response was lost. Which reconnection recovery is appropriate?\n\nServer stores results by idempotency key; client persisted pending key K."
      ],
      "choices": [
        [
          "K 상태 조회 후 필요하면 같은 K로 재시도",
          "Query K's status and retry with K if needed"
        ],
        [
          "새 키 K2로 즉시 재시도",
          "Immediately retry with a new K2"
        ],
        [
          "로컬 캐시 성공으로 결제 확정",
          "Confirm payment from local cache success"
        ],
        [
          "실패 토스트만 띄우고 결제 내역 무시",
          "Show an error and ignore the payment ledger"
        ]
      ],
      "explanation": [
        "같은 요청의 결과를 조정해야 중복 청구를 막습니다.",
        "Reconcile the same operation to avoid a second charge."
      ],
      "concept": "tanstack-query-l5-q5",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "상품 이름 변경 후 목록·상세·검색이 서로 달라졌다. 정확성과 요청 비용을 함께 관리할 방법은?\n\nServer returns confirmed entity; search lists may have different filters.",
        "Renaming a product leaves list, detail, and search inconsistent. How should correctness and request cost be managed?\n\nServer returns confirmed entity; search lists may have different filters."
      ],
      "choices": [
        [
          "상세 확정 값 갱신·영향받는 목록 키 무효화",
          "Update confirmed detail data and invalidate affected list keys"
        ],
        [
          "전체 QueryClient를 매번 새로 생성",
          "Recreate the entire client on every edit"
        ],
        [
          "이름 문자열만 모든 캐시 객체에서 치환",
          "Replace matching strings in every cache object"
        ],
        [
          "검색 키만 유지하고 상세를 영구 fresh 처리",
          "Keep search unchanged and mark detail permanently fresh"
        ]
      ],
      "explanation": [
        "확정 엔티티와 파생 목록을 구분해 영향 범위를 갱신합니다.",
        "Handle the confirmed entity separately from affected derived lists."
      ],
      "concept": "tanstack-query-l5-q6",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "빠른 검색에서 오래된 결과가 뒤늦게 보인다. 각 검색어 키는 분리했다. 다음 조합은?\n\nFetch accepts AbortSignal; rendering must correspond to current input; malformed results must fail.",
        "Rapid searches show outdated results late. Keys already include the search term. Which combination completes the design?\n\nFetch accepts AbortSignal; rendering must correspond to current input; malformed results must fail."
      ],
      "choices": [
        [
          "입력 지연 제어·signal 전달·현재 키 표시·응답 검증",
          "Debounce input, pass signal, render the current key, and validate results"
        ],
        [
          "키를 ['search'] 하나로 합치고 재시도 증가",
          "Merge all terms into ['search'] and increase retries"
        ],
        [
          "취소만 호출하고 UI의 이전 검색어 무시",
          "Call cancel but ignore the displayed term"
        ],
        [
          "gcTime을 늘리고 스키마 검증 생략",
          "Increase gcTime and skip validation"
        ]
      ],
      "explanation": [
        "요청 비용·취소·표시 소유권·응답 계약을 함께 다룹니다.",
        "Address request cost, cancellation, result ownership, and response contracts together."
      ],
      "concept": "tanstack-query-l5-q7",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "영속 캐시의 price 단위가 원에서 센트로 바뀐다. 배포 시 위험을 줄이는 선택은?\n\nOld entries lack a unit field; clients can retain cache across deployment.",
        "A persisted cache changes price units from won to cents. Which rollout avoids reinterpreting old values?\n\nOld entries lack a unit field; clients can retain cache across deployment."
      ],
      "choices": [
        [
          "캐시 스키마 버전으로 이전 값을 폐기·변환하고 단위 검증",
          "Version the cache schema, discard or migrate old entries, and validate units"
        ],
        [
          "필드 이름이 같으니 기존 숫자를 그대로 사용",
          "Keep every old number because the field name matches"
        ],
        [
          "staleTime을 무한대로 늘림",
          "Set infinite staleTime"
        ],
        [
          "UI에서 통화 기호만 바꿈",
          "Change only the currency symbol"
        ]
      ],
      "explanation": [
        "저장된 데이터의 의미 변경은 버전과 변환 경계가 필요합니다.",
        "A semantic change in persisted data requires versioning and a migration boundary."
      ],
      "concept": "tanstack-query-l5-q8",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "포커스 복귀마다 요청이 늘었다. 신선도 30초와 요청 상한을 지키며 원인을 확인하려면?\n\nDefault focus refetch; staleTime=0; unstable QueryClient created on render may also exist.",
        "Requests spike on focus return. How should a 30-second freshness budget and request limit be investigated?\n\nDefault focus refetch; staleTime=0; unstable QueryClient created on render may also exist."
      ],
      "choices": [
        [
          "클라이언트 수명·키·stale/refetch 이벤트를 계측한 뒤 30초 정책 검증",
          "Inspect client lifetime, keys, and stale/refetch events, then test the 30-second policy"
        ],
        [
          "모든 refetch를 영구 금지하고 완료",
          "Disable every refetch forever"
        ],
        [
          "retry를 10으로 늘려 비용 감소",
          "Raise retries to ten to reduce cost"
        ],
        [
          "네트워크 요청 수 대신 화면 속도만 비교",
          "Compare only rendering speed"
        ]
      ],
      "explanation": [
        "이벤트와 클라이언트 수명 원인을 분리하고 허용 신선도 안에서 조정합니다.",
        "Separate lifecycle and event causes, then tune within the allowed freshness window."
      ],
      "concept": "tanstack-query-l5-q9",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "낙관적 주문 UI를 쓰면서 성공 안내를 정확히 하려면?\n\nUI inserts temporary order T; server can reject stock or accept with order O.",
        "How should an optimistic order UI provide an accurate success confirmation?\n\nUI inserts temporary order T; server can reject stock or accept with order O."
      ],
      "choices": [
        [
          "T를 pending으로 표시하고 서버 확정 O로 교체·실패 복구",
          "Mark T pending, replace it with confirmed O, and recover on failure"
        ],
        [
          "T가 보이면 성공 메일 발송",
          "Send a success email as soon as T appears"
        ],
        [
          "캐시 저장 완료를 서버 승인으로 취급",
          "Treat cache insertion as server acceptance"
        ],
        [
          "확정 응답보다 먼저 영수증 번호 생성",
          "Invent a receipt before confirmation"
        ]
      ],
      "explanation": [
        "빠른 피드백과 권위 있는 성공 상태를 구분해야 합니다.",
        "Separate immediate feedback from authoritative confirmation."
      ],
      "concept": "tanstack-query-l5-q10",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    }
  ]
} satisfies AuthoredLesson;
