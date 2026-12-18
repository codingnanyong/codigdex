import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "TanStack Query 코드와 설정의 결과를 예측한다.",
    "Predict TanStack Query code and configuration results."
  ],
  "example": "useQuery({ queryKey: ['todo', id], queryFn, staleTime: 60000, gcTime: 300000 })",
  "questions": [
    {
      "prompt": [
        "키 ['todo',1]과 ['todo',2]는?",
        "Keys ['todo',1] and ['todo',2] identify?"
      ],
      "choices": [
        [
          "서로 다른 캐시",
          "Different caches"
        ],
        [
          "항상 같은 캐시",
          "Always same cache"
        ],
        [
          "두 mutation만",
          "Only two mutations"
        ],
        [
          "서버 행 잠금",
          "Server row locks"
        ]
      ],
      "explanation": [
        "키 값 차이가 캐시를 구별한다.",
        "Different key values distinguish caches."
      ],
      "concept": "tanstack-query-l2-q1",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/query-keys"
    },
    {
      "prompt": [
        "queryFn이 userId를 읽는다. 키에 필요한 것은?",
        "queryFn depends on userId. What belongs in its key?"
      ],
      "choices": [
        [
          "userId",
          "userId"
        ],
        [
          "랜덤값만",
          "Only random value"
        ],
        [
          "함수 이름만",
          "Only function name"
        ],
        [
          "빈 배열만",
          "Only empty array"
        ]
      ],
      "explanation": [
        "데이터를 바꾸는 의존성을 키에 넣는다.",
        "Include dependencies that change fetched data."
      ],
      "concept": "tanstack-query-l2-q2",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/query-keys"
    },
    {
      "prompt": [
        "staleTime=60000, 성공 후 10초 지났다. invalidation 없다. 판정은?",
        "staleTime=60000; 10s after success, no invalidation. State?"
      ],
      "choices": [
        [
          "Fresh",
          "Fresh"
        ],
        [
          "Stale 확정",
          "Certainly stale"
        ],
        [
          "삭제됨",
          "Deleted"
        ],
        [
          "항상 Error",
          "Always error"
        ]
      ],
      "explanation": [
        "60초 전까지는 fresh다.",
        "It remains fresh within 60 seconds."
      ],
      "concept": "tanstack-query-l2-q3",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "gcTime=5분이고 관찰자가 계속 있다. 5분 후 삭제되는가?",
        "gcTime=5m with a continuously active observer. Deleted after 5m?"
      ],
      "choices": [
        [
          "아니며 비활성 정리 기준",
          "No; GC concerns inactivity"
        ],
        [
          "항상 삭제",
          "Always deleted"
        ],
        [
          "서버 행 삭제",
          "Server row deleted"
        ],
        [
          "Query key 변경",
          "Query key changes"
        ]
      ],
      "explanation": [
        "활성 시간 만료 옵션이 아니다.",
        "It is not an active-data expiry option."
      ],
      "concept": "tanstack-query-l2-q4",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "invalidateQueries({queryKey:['todos']})의 prefix 대상은?",
        "Prefix target of invalidateQueries({queryKey:['todos']})? "
      ],
      "choices": [
        [
          "['todos']로 시작하는 키",
          "Keys beginning with ['todos']"
        ],
        [
          "모든 user 키",
          "Every user key"
        ],
        [
          "서버 모든 표",
          "All server tables"
        ],
        [
          "이름이 다른 모든 query",
          "All differently named queries"
        ]
      ],
      "explanation": [
        "일치 prefix의 query를 찾는다.",
        "It matches query-key prefixes."
      ],
      "concept": "tanstack-query-l2-q5",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation"
    },
    {
      "prompt": [
        "retry:2이며 매번 실패한다. 최초 포함 최대 시도는?",
        "retry:2 and every attempt fails. Maximum attempts including initial?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "2",
          "2"
        ],
        [
          "1",
          "1"
        ],
        [
          "4",
          "4"
        ]
      ],
      "explanation": [
        "최초 한 번에 재시도 두 번이다.",
        "One initial attempt plus two retries."
      ],
      "concept": "tanstack-query-l2-q6",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "setQueryData(key, next)의 직접 효과는?",
        "Direct effect of setQueryData(key,next)?"
      ],
      "choices": [
        [
          "해당 캐시 데이터 변경",
          "Change that cached data"
        ],
        [
          "서버 DB 저장 보장",
          "Guaranteed server DB write"
        ],
        [
          "항상 HTTP 요청",
          "Always HTTP request"
        ],
        [
          "모든 캐시 삭제",
          "Delete all cache"
        ]
      ],
      "explanation": [
        "캐시 변경은 서버 저장이 아니다.",
        "Cache updates are not server writes."
      ],
      "concept": "tanstack-query-l2-q7",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "select: rows=>rows.length의 관찰 결과는?",
        "With select: rows=>rows.length, what does the observer receive?"
      ],
      "choices": [
        [
          "행 수",
          "Row count"
        ],
        [
          "항상 원본 배열",
          "Always raw array"
        ],
        [
          "자동 mutation",
          "Automatic mutation"
        ],
        [
          "서버 행 삭제",
          "Deleted server rows"
        ]
      ],
      "explanation": [
        "Select는 소비자가 보는 결과를 변환한다.",
        "Select transforms the observer's result."
      ],
      "concept": "tanstack-query-l2-q8",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "enabled: !!userId이고 userId가 undefined다. 자동 실행은?",
        "enabled:!!userId and userId is undefined. Automatic fetch?"
      ],
      "choices": [
        [
          "비활성",
          "Disabled"
        ],
        [
          "항상 실행",
          "Always runs"
        ],
        [
          "서버 권한 승인",
          "Server access approved"
        ],
        [
          "캐시 전부 삭제",
          "All cache deleted"
        ]
      ],
      "explanation": [
        "조건이 거짓이므로 자동 query는 대기한다.",
        "A false condition disables automatic fetching."
      ],
      "concept": "tanstack-query-l2-q9",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    },
    {
      "prompt": [
        "fetch 응답 500에서 queryFn이 throw한다. query 의미는?",
        "queryFn throws for an HTTP 500 response. Query outcome?"
      ],
      "choices": [
        [
          "오류로 처리",
          "Handled as failure"
        ],
        [
          "성공으로 확정",
          "Certainly success"
        ],
        [
          "항상 undefined 성공",
          "Always undefined success"
        ],
        [
          "서버 자동 복구",
          "Server auto-recovery"
        ]
      ],
      "explanation": [
        "거절된 Promise가 오류 상태로 이어진다.",
        "A rejected promise signals query failure."
      ],
      "concept": "tanstack-query-l2-q10",
      "reference": "https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults"
    }
  ]
} satisfies AuthoredLesson;
