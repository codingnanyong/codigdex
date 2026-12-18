import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "TanStack Query 관측 증거로 원인을 진단한다.",
    "Diagnose TanStack Query from observed evidence."
  ],
  "example": "if (!response.ok) throw new Error('HTTP failure')",
  "questions": [
    {
      "prompt": [
        "사용자 전환 뒤 이전 사용자 자료가 보인다. 키가 ['profile']뿐이다. 원인은?",
        "Old user's data appears after account switch; key is only ['profile']. Cause?"
      ],
      "choices": [
        [
          "사용자 의존성 키 누락",
          "Missing user dependency in key"
        ],
        [
          "staleTime 단위만",
          "Only staleTime unit"
        ],
        [
          "Mutation 이름 길이",
          "Mutation-name length"
        ],
        [
          "Cache 존재 자체 오류",
          "Cache existence itself is wrong"
        ]
      ],
      "explanation": [
        "사용자별 데이터 정체성을 구별해야 한다.",
        "Distinguish user-specific data identity."
      ],
      "concept": "tanstack-query-l3-q1",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/query-keys"
    },
    {
      "prompt": [
        "Mutation 성공 뒤 목록이 그대로다. 다음은?",
        "List remains unchanged after a successful mutation. Next?"
      ],
      "choices": [
        [
          "관련 캐시 갱신·무효화",
          "Update or invalidate affected cache"
        ],
        [
          "권한 전부 확대",
          "Expand all permissions"
        ],
        [
          "queryFn 제거",
          "Remove queryFn"
        ],
        [
          "키를 랜덤으로",
          "Randomize every key"
        ]
      ],
      "explanation": [
        "서버 변경이 모든 캐시를 자동 정규화하지 않는다.",
        "Server changes do not automatically normalize all caches."
      ],
      "concept": "tanstack-query-l3-q2",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation"
    },
    {
      "prompt": [
        "HTTP 404인데 UI는 success다. queryFn이 response.json만 반환한다. 수정은?",
        "HTTP 404 appears successful; queryFn only returns response.json. Fix?"
      ],
      "choices": [
        [
          "response.ok 검사 후 throw",
          "Check response.ok and throw"
        ],
        [
          "staleTime만 0",
          "Only staleTime=0"
        ],
        [
          "gcTime만 증가",
          "Only increase gcTime"
        ],
        [
          "키에 오류문 추가",
          "Add error text to key"
        ]
      ],
      "explanation": [
        "Fetch는 HTTP 오류만으로 자동 reject하지 않는다.",
        "Fetch does not reject solely on HTTP error status."
      ],
      "concept": "tanstack-query-l3-q3",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "창 focus마다 요청한다. 데이터가 stale다. 확인은?",
        "Window focus triggers fetches while data is stale. Check?"
      ],
      "choices": [
        [
          "Freshness·focus refetch 정책",
          "Freshness and focus-refetch policy"
        ],
        [
          "서버가 중복 데이터 생성 확정",
          "Server certainly creates duplicates"
        ],
        [
          "Mutation queue만",
          "Mutation queue only"
        ],
        [
          "키 정렬만",
          "Key sorting only"
        ]
      ],
      "explanation": [
        "Stale query의 재조회 정책을 검토한다.",
        "Review stale-query refetch policy."
      ],
      "concept": "tanstack-query-l3-q4",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "Optimistic 값이 늦은 조회 결과에 덮였다. 누락은?",
        "A late fetch overwrites an optimistic update. Missing step?"
      ],
      "choices": [
        [
          "관련 in-flight query 취소",
          "Cancel relevant in-flight queries"
        ],
        [
          "GC 시간 증가",
          "Increase GC time"
        ],
        [
          "오류 메시지 숨김",
          "Hide error message"
        ],
        [
          "Mutation key 삭제",
          "Delete mutation key"
        ]
      ],
      "explanation": [
        "진행 중 조회와 예상 업데이트를 조정한다.",
        "Coordinate in-flight reads with optimistic changes."
      ],
      "concept": "tanstack-query-l3-q5",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates"
    },
    {
      "prompt": [
        "실패한 mutation 뒤 예상 값이 남는다. 누락은?",
        "Optimistic state persists after mutation failure. Missing?"
      ],
      "choices": [
        [
          "Snapshot·rollback 경로",
          "Snapshot and rollback path"
        ],
        [
          "더 긴 staleTime만",
          "Only longer staleTime"
        ],
        [
          "새로운 query 이름",
          "New query name"
        ],
        [
          "자동 DB index",
          "Automatic DB index"
        ]
      ],
      "explanation": [
        "실패 시 이전 상태를 복원해야 한다.",
        "Restore prior state on failure."
      ],
      "concept": "tanstack-query-l3-q6",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates"
    },
    {
      "prompt": [
        "페이지 번호가 바뀌는데 같은 자료다. 키에 page가 없다. 수정은?",
        "Page changes but data does not; key lacks page. Fix?"
      ],
      "choices": [
        [
          "페이지를 키에 포함",
          "Include page in key"
        ],
        [
          "모든 query 삭제만",
          "Only delete all queries"
        ],
        [
          "Mutation 사용만",
          "Only use mutation"
        ],
        [
          "Retry 무한",
          "Infinite retry"
        ]
      ],
      "explanation": [
        "페이지별 응답은 다른 캐시 정체성이다.",
        "Different pages have different cache identities."
      ],
      "concept": "tanstack-query-l3-q7",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/query-keys"
    },
    {
      "prompt": [
        "취소했지만 HTTP 요청은 계속된다. queryFn이 signal을 무시한다. 수정은?",
        "Cancellation leaves HTTP running; queryFn ignores signal. Fix?"
      ],
      "choices": [
        [
          "AbortSignal을 fetch에 전달",
          "Pass AbortSignal to fetch"
        ],
        [
          "키 문자열 변경",
          "Change key text"
        ],
        [
          "GC 시간만 감소",
          "Only reduce GC time"
        ],
        [
          "Mutation 추가",
          "Add mutation"
        ]
      ],
      "explanation": [
        "실제 전송 취소는 signal 소비가 필요하다.",
        "Transport cancellation needs signal consumption."
      ],
      "concept": "tanstack-query-l3-q8",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation"
    },
    {
      "prompt": [
        "SSR에서 사용자 데이터가 섞인다. QueryClient가 전역이다. 확인은?",
        "SSR mixes users' data; QueryClient is global. Check?"
      ],
      "choices": [
        [
          "요청별 캐시 격리",
          "Per-request cache isolation"
        ],
        [
          "모든 staleTime 무한",
          "Infinite staleTime everywhere"
        ],
        [
          "query 이름 축약",
          "Shorten query names"
        ],
        [
          "Retry 횟수만",
          "Retry count only"
        ]
      ],
      "explanation": [
        "공유 서버 캐시는 사용자 경계를 넘을 수 있다.",
        "Shared server caches can cross user boundaries."
      ],
      "concept": "tanstack-query-l3-q9",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "같은 키의 소비자가 다른 shape를 기대한다. 문제는?",
        "Consumers use one key but expect different data shapes. Problem?"
      ],
      "choices": [
        [
          "캐시 계약 충돌",
          "Cache contract conflict"
        ],
        [
          "항상 자동 변환",
          "Always auto-transformed"
        ],
        [
          "서버가 타입 선택",
          "Server selects types"
        ],
        [
          "키는 shape와 무관",
          "Keys unrelated to shapes"
        ]
      ],
      "explanation": [
        "하나의 캐시 정체성은 호환 데이터 계약이 필요하다.",
        "One cache identity requires compatible data contracts."
      ],
      "concept": "tanstack-query-l3-q10",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    }
  ]
} satisfies AuthoredLesson;
