import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "재시도의 오류 분류·중복 효과·부하·예산을 결합합니다.",
    "Combine retry classification, duplicate effects, load and budgets."
  ],
  "example": "classify -> bounded exponential backoff + jitter -> same logical operation key -> verify result",
  "questions": [
    {
      "prompt": [
        "결제 태스크가 타임아웃됐고 첫 결제 결과는 모른다. 재시도 설계는?",
        "A payment task times out and its first outcome is unknown. What retry design fits?"
      ],
      "choices": [
        [
          "같은 멱등 키·상태 확인·최종 대사",
          "The same idempotency key, status checks and final reconciliation"
        ],
        [
          "매 시도 새 결제 키",
          "A new payment key on every attempt"
        ],
        [
          "백오프만 있으면 중복 안전",
          "Backoff alone guarantees no duplicates"
        ],
        [
          "응답 없으면 실패 확정",
          "No response proves failure"
        ]
      ],
      "explanation": [
        "시간초과는 결과 모름일 수 있어 업무 효과를 중복시키면 안 됩니다.",
        "A timeout may mean an unknown outcome; retries must not duplicate effects."
      ],
      "concept": "retry-unknown-payment",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    },
    {
      "prompt": [
        "잘못된 CSV 형식 오류는 재시도해도 같다. 처리 전략은?",
        "A malformed CSV fails identically on retries. What strategy fits?"
      ],
      "choices": [
        [
          "영구 오류로 분류·격리·입력 수정 후 재실행",
          "Classify as permanent, quarantine and rerun after repair"
        ],
        [
          "무한 재시도",
          "Retry forever"
        ],
        [
          "간격만 조금 줄이기",
          "Only shorten the delay"
        ],
        [
          "성공으로 강제 표시",
          "Force success"
        ]
      ],
      "explanation": [
        "결정적 입력 오류는 기다려도 저절로 고쳐지지 않습니다.",
        "Deterministic input errors do not fix themselves by waiting."
      ],
      "concept": "retry-permanent",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    },
    {
      "prompt": [
        "많은 태스크가 같은 순간 503 뒤 1초마다 재시도한다. 개선은?",
        "Many tasks retry every second at the same instant after 503s. What helps?"
      ],
      "choices": [
        [
          "상한 있는 지수 백오프·jitter·동시성 제한",
          "Bounded exponential backoff, jitter and concurrency limits"
        ],
        [
          "모두 즉시 재시도",
          "Retry all immediately"
        ],
        [
          "동일한 더 짧은 간격",
          "Use the same shorter delay"
        ],
        [
          "재시도 실패 로그 삭제",
          "Delete retry-failure logs"
        ]
      ],
      "explanation": [
        "대기 분산과 호출량 통제가 회복 중인 서비스를 보호합니다.",
        "Staggered waits and bounded call volume protect a recovering service."
      ],
      "concept": "retry-herd",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    },
    {
      "prompt": [
        "최대 5분 내 끝나야 하고 각 호출 timeout 2분, 재시도 4회다. 검증할 것은?",
        "A task must finish in five minutes; each call times out after two minutes with four retries. What needs checking?"
      ],
      "choices": [
        [
          "호출·대기 합계가 전체 마감 예산에 맞는지",
          "Whether calls plus waits fit the overall deadline budget"
        ],
        [
          "시도 수만 많으면 안전",
          "More attempts always means safety"
        ],
        [
          "각 timeout만 따로 확인",
          "Check only individual timeouts"
        ],
        [
          "마감 시간이 재시도마다 초기화된다고 가정",
          "Assume the deadline resets on every retry"
        ]
      ],
      "explanation": [
        "개별 timeout과 전체 업무 마감은 함께 계산해야 합니다.",
        "Per-call timeouts and overall deadlines must be considered together."
      ],
      "concept": "retry-deadline",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    },
    {
      "prompt": [
        "3계층이 각각 3번 시도하면 최하위 최대 호출은?",
        "Three layers each allow three total attempts. What is the maximum bottom-layer call count?"
      ],
      "choices": [
        [
          "27회, 계층별 재시도 정책 조정 필요",
          "27 calls; coordinate retry ownership across layers"
        ],
        [
          "9회, 단순 합산",
          "9 calls by addition"
        ],
        [
          "3회, 계층과 무관",
          "3 calls regardless of layers"
        ],
        [
          "6회, 첫 시도 제외",
          "6 calls excluding first attempts"
        ]
      ],
      "explanation": [
        "중첩 재시도는 횟수가 곱해질 수 있습니다.",
        "Nested retries can multiply attempts."
      ],
      "concept": "retry-amplification",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    },
    {
      "prompt": [
        "100건 중 80건 반영 후 실패한 적재 태스크를 재시도한다. 설계는?",
        "A load task fails after committing 80 of 100 rows. How should retry work?"
      ],
      "choices": [
        [
          "키 기반 upsert·처리 범위 기록과 재실행 대사",
          "Keyed upsert, scope tracking and reconciliation after replay"
        ],
        [
          "100건 무조건 append",
          "Unconditionally append all 100"
        ],
        [
          "처음 80건은 성공이라 무시",
          "Ignore the first 80 as success"
        ],
        [
          "같은 파일 이름만 사용",
          "Only reuse the same filename"
        ]
      ],
      "explanation": [
        "부분 효과가 남아도 최종 결과가 중복되면 안 됩니다.",
        "Partial effects must not produce duplicate final results."
      ],
      "concept": "retry-partial-effects",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    },
    {
      "prompt": [
        "429 응답에 Retry-After가 있다. 전략은?",
        "A 429 response includes Retry-After. What strategy fits?"
      ],
      "choices": [
        [
          "안내된 대기와 전체 마감·재시도 상한 적용",
          "Honor the wait while enforcing overall deadlines and retry bounds"
        ],
        [
          "안내 무시하고 즉시 반복",
          "Ignore it and loop immediately"
        ],
        [
          "항상 영구 실패로만 처리",
          "Always treat it only as permanent failure"
        ],
        [
          "성공 응답으로 바꿔 기록",
          "Record it as success"
        ]
      ],
      "explanation": [
        "상대 서비스의 제한과 자체 실행 예산을 함께 존중합니다.",
        "Respect both remote rate limits and local execution budgets."
      ],
      "concept": "retry-retry-after",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    },
    {
      "prompt": [
        "인증 토큰 만료가 원인이다. 유효한 갱신 경로가 있다면?",
        "An expired token causes failure, and a valid refresh flow exists. What should retry do?"
      ],
      "choices": [
        [
          "갱신을 제한적으로 수행 후 같은 업무 요청 재시도·검증",
          "Refresh within bounds, then retry and verify the same logical operation"
        ],
        [
          "같은 만료 토큰으로 무한 반복",
          "Loop forever with the expired token"
        ],
        [
          "관리자 권한 자동 부여",
          "Automatically grant admin access"
        ],
        [
          "업무 키를 매번 삭제",
          "Delete the operation key each time"
        ]
      ],
      "explanation": [
        "원인을 고칠 수 있는 제한된 회복 단계가 필요합니다.",
        "Use a bounded recovery step that addresses the cause."
      ],
      "concept": "retry-auth-refresh",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    },
    {
      "prompt": [
        "오류 태스크를 재시도 한도 끝에 자동 성공 처리한다. 대안은?",
        "A task is automatically marked successful after exhausting retries. What is a better outcome?"
      ],
      "choices": [
        [
          "실패·격리 큐·담당 알림과 수동 복구 추적",
          "Failure, quarantine queue, owner notification and tracked manual recovery"
        ],
        [
          "실패 산출물을 정상 공개",
          "Publish failed outputs as normal"
        ],
        [
          "모든 오류 이력 삭제",
          "Delete all error history"
        ],
        [
          "다음 작업을 무조건 성공",
          "Always mark downstream work successful"
        ]
      ],
      "explanation": [
        "재시도 소진은 실패를 숨기는 대신 명시적 복구 경로로 이어져야 합니다.",
        "Retry exhaustion should lead to explicit recovery, not hidden failure."
      ],
      "concept": "retry-exhaustion",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    },
    {
      "prompt": [
        "복구 테스트가 첫 실패 후 성공만 검사한다. 추가할 조합은?",
        "Recovery tests cover only one failure followed by success. What extra cases are needed?"
      ],
      "choices": [
        [
          "계속 실패·부분 성공·중복 응답·취소와 마감",
          "Persistent failure, partial effects, duplicate responses, cancellation and deadline"
        ],
        [
          "성공 시나리오 이름만 바꾸기",
          "Only rename success scenarios"
        ],
        [
          "재시도 간격만 출력",
          "Only print retry delays"
        ],
        [
          "실제 장애가 올 때까지 대기",
          "Wait for a real incident"
        ]
      ],
      "explanation": [
        "제한과 부수 효과가 다양한 실패 경계에서도 지켜지는지 검증합니다.",
        "Verify bounds and side-effect safety across varied failure boundaries."
      ],
      "concept": "retry-failure-matrix",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    }
  ]
} satisfies AuthoredLesson;
