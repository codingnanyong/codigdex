import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "TanStack Query의 구성 역할을 구분한다.",
    "Distinguish TanStack Query component roles."
  ],
  "example": "// React Query v5\nuseQuery({ queryKey: ['todo', id], queryFn: () => fetchTodo(id) })",
  "questions": [
    {
      "prompt": [
        "TanStack Query의 주 대상 상태는?",
        "Primary state managed by TanStack Query?"
      ],
      "choices": [
        [
          "비동기 서버 상태",
          "Asynchronous server state"
        ],
        [
          "모든 로컬 입력",
          "Every local input"
        ],
        [
          "DOM 레이아웃",
          "DOM layout"
        ],
        [
          "앱 소스 코드",
          "Application source code"
        ]
      ],
      "explanation": [
        "서버 데이터 수명주기를 관리한다.",
        "It manages server-data lifecycles."
      ],
      "concept": "tanstack-query-l1-q1",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "Query key의 역할은?",
        "Role of a query key?"
      ],
      "choices": [
        [
          "캐시 항목 식별",
          "Identify cached queries"
        ],
        [
          "HTTP 인증 대신",
          "Replace HTTP authentication"
        ],
        [
          "화면 위치 지정",
          "Set screen position"
        ],
        [
          "DB 잠금",
          "Database lock"
        ]
      ],
      "explanation": [
        "키가 데이터의 캐시 정체성이다.",
        "The key identifies cached data."
      ],
      "concept": "tanstack-query-l1-q2",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/query-keys"
    },
    {
      "prompt": [
        "queryFn의 역할은?",
        "Role of queryFn?"
      ],
      "choices": [
        [
          "데이터를 비동기로 가져옴",
          "Asynchronously retrieve data"
        ],
        [
          "항상 화면 렌더",
          "Always render a view"
        ],
        [
          "캐시 전부 삭제",
          "Delete all cache"
        ],
        [
          "사용자 권한 발급",
          "Issue user permissions"
        ]
      ],
      "explanation": [
        "Promise의 결과를 query 데이터로 쓴다.",
        "Its promise result becomes query data."
      ],
      "concept": "tanstack-query-l1-q3",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "Mutation의 일반 용도는?",
        "Typical use of a mutation?"
      ],
      "choices": [
        [
          "서버 데이터 변경",
          "Change server data"
        ],
        [
          "자동 DOM 측정",
          "Automatically measure DOM"
        ],
        [
          "읽기 cache key만",
          "Only read cache keys"
        ],
        [
          "CSS 갱신",
          "Update CSS"
        ]
      ],
      "explanation": [
        "쓰기 작업의 상태를 관리한다.",
        "Mutations manage write-operation state."
      ],
      "concept": "tanstack-query-l1-q4",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "QueryClient의 역할은?",
        "Role of QueryClient?"
      ],
      "choices": [
        [
          "캐시·조회 동작 관리",
          "Manage cache and query operations"
        ],
        [
          "브라우저 엔진",
          "Browser engine"
        ],
        [
          "DB 서버",
          "Database server"
        ],
        [
          "로그인 토큰 발행",
          "Issue login tokens"
        ]
      ],
      "explanation": [
        "캐시 접근과 무효화 등을 제공한다.",
        "It provides cache access and invalidation."
      ],
      "concept": "tanstack-query-l1-q5",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "staleTime의 의미는?",
        "Meaning of staleTime?"
      ],
      "choices": [
        [
          "데이터를 fresh로 보는 시간",
          "Duration data is considered fresh"
        ],
        [
          "네트워크 timeout",
          "Network timeout"
        ],
        [
          "항상 캐시 삭제 시간",
          "Always cache deletion time"
        ],
        [
          "로그인 만료",
          "Login expiry"
        ]
      ],
      "explanation": [
        "Fresh 판정과 보존 기간은 다르다.",
        "Freshness differs from retention."
      ],
      "concept": "tanstack-query-l1-q6",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "v5 gcTime의 의미는?",
        "Meaning of gcTime in v5?"
      ],
      "choices": [
        [
          "비활성 캐시 정리까지 시간",
          "Time until inactive cache collection"
        ],
        [
          "요청 timeout",
          "Request timeout"
        ],
        [
          "정확도 평가 시간",
          "Accuracy evaluation time"
        ],
        [
          "활성 query 최대 수명",
          "Maximum active-query lifetime"
        ]
      ],
      "explanation": [
        "비활성 상태의 보존에 관여한다.",
        "It governs inactive-cache retention."
      ],
      "concept": "tanstack-query-l1-q7",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "Invalidate의 목적은?",
        "Purpose of invalidation?"
      ],
      "choices": [
        [
          "기존 데이터가 오래됐음을 표시",
          "Mark existing data stale"
        ],
        [
          "서버 행 삭제",
          "Delete server rows"
        ],
        [
          "항상 캐시 즉시 삭제",
          "Always instantly delete cache"
        ],
        [
          "HTTP 토큰 갱신",
          "Refresh HTTP token"
        ]
      ],
      "explanation": [
        "무효화는 삭제와 다르다.",
        "Invalidation differs from deletion."
      ],
      "concept": "tanstack-query-l1-q8",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation"
    },
    {
      "prompt": [
        "enabled의 용도는?",
        "Purpose of enabled?"
      ],
      "choices": [
        [
          "자동 query 실행 조건",
          "Condition for automatic execution"
        ],
        [
          "서버 권한 부여",
          "Grant server authorization"
        ],
        [
          "캐시 암호화",
          "Encrypt cache"
        ],
        [
          "모든 mutation 취소",
          "Cancel every mutation"
        ]
      ],
      "explanation": [
        "클라이언트 실행 조건이며 보안 경계는 아니다.",
        "It controls execution, not authorization."
      ],
      "concept": "tanstack-query-l1-q9",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "Optimistic update의 의미는?",
        "Meaning of an optimistic update?"
      ],
      "choices": [
        [
          "서버 확정 전 예상 UI 반영",
          "Show expected state before server confirmation"
        ],
        [
          "서버 성공 보장",
          "Guarantee server success"
        ],
        [
          "검증 생략 승인",
          "Authorize skipping validation"
        ],
        [
          "항상 cache 삭제",
          "Always delete cache"
        ]
      ],
      "explanation": [
        "예상 반영에는 실패 복구가 필요하다.",
        "Optimistic changes need failure recovery."
      ],
      "concept": "tanstack-query-l1-q10",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates"
    }
  ]
} satisfies AuthoredLesson;
