import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "적재의 중복·부분 성공·키·순서 문제를 진단합니다.",
    "Diagnose duplicate loads, partial success, keys and ordering."
  ],
  "example": "load daily partition; commit durable data before advancing checkpoint",
  "questions": [
    {
      "prompt": [
        "일별 적재를 재실행하자 합계가 두 배다. 같은 행을 append했다. 원인은?",
        "Rerunning a daily load doubles totals; the same rows were appended. Why?"
      ],
      "choices": [
        [
          "재실행이 중복 행을 추가했다",
          "The rerun added duplicate rows"
        ],
        [
          "환율이 반드시 두 배 됐다",
          "The exchange rate necessarily doubled"
        ],
        [
          "원천 삭제 이벤트 때문이다",
          "Source deletions caused it"
        ],
        [
          "집계가 평균으로 바뀌었다",
          "Aggregation changed to an average"
        ]
      ],
      "explanation": [
        "append만으로는 동일 구간 재처리의 멱등성이 없습니다.",
        "Append alone is not idempotent for replaying the same interval."
      ],
      "concept": "load-append-duplicate",
      "reference": "https://beam.apache.org/documentation/programming-guide/#requirements-for-writing-user-code-for-beam-transforms"
    },
    {
      "prompt": [
        "체크포인트를 먼저 저장하고 쓰기 전에 죽어 일부 행이 없다. 원인은?",
        "A checkpoint is saved before writes; a crash leaves missing rows. Why?"
      ],
      "choices": [
        [
          "미적재 구간을 완료로 기록했다",
          "Unloaded data was recorded as completed"
        ],
        [
          "쓰기 후 체크포인트라서다",
          "The checkpoint was after writes"
        ],
        [
          "중복 제거가 너무 느리다",
          "Deduplication was too slow"
        ],
        [
          "압축이 행을 없앴다",
          "Compression removed the rows"
        ]
      ],
      "explanation": [
        "내구성 있는 적재 전에 진행 상태가 앞섰습니다.",
        "Progress advanced before durable loading."
      ],
      "concept": "load-checkpoint-ahead",
      "reference": "https://beam.apache.org/documentation/programming-guide/#requirements-for-writing-user-code-for-beam-transforms"
    },
    {
      "prompt": [
        "upsert 키가 주문 ID가 아닌 고객 ID라 고객의 여러 주문이 사라진다. 원인은?",
        "Upsert uses customer ID instead of order ID, losing a customer's multiple orders. Why?"
      ],
      "choices": [
        [
          "키가 목표 행의 세분성과 다르다",
          "The key does not match the intended row grain"
        ],
        [
          "적재가 반드시 append다",
          "The load must be append-only"
        ],
        [
          "원천 시계가 늦다",
          "The source clock is slow"
        ],
        [
          "배치가 너무 작다",
          "The batch is too small"
        ]
      ],
      "explanation": [
        "여러 주문이 같은 키로 덮어써졌습니다.",
        "Multiple orders overwrote each other under one key."
      ],
      "concept": "load-wrong-key",
      "reference": "https://beam.apache.org/documentation/programming-guide/#requirements-for-writing-user-code-for-beam-transforms"
    },
    {
      "prompt": [
        "최신 v3 다음 늦게 온 v2가 덮어썼다. 누락한 검사는?",
        "Late v2 overwrites already-loaded v3. Which check is missing?"
      ],
      "choices": [
        [
          "버전·변경 순서 조건",
          "A version or ordering condition"
        ],
        [
          "파일 확장자 확인",
          "File-extension validation"
        ],
        [
          "서버 이름 확인",
          "Server-name validation"
        ],
        [
          "배치 길이만 확인",
          "Only batch-length validation"
        ]
      ],
      "explanation": [
        "늦게 도착한 과거 상태를 최신 상태로 적용하면 안 됩니다.",
        "A late older state must not replace a newer one."
      ],
      "concept": "load-out-of-order",
      "reference": "https://beam.apache.org/documentation/programming-guide/#requirements-for-writing-user-code-for-beam-transforms"
    },
    {
      "prompt": [
        "전체 테이블 삭제 후 새 적재가 실패해 보고서가 빈다. 취약점은?",
        "A full-table delete precedes a load that fails, leaving empty reports. What is weak?"
      ],
      "choices": [
        [
          "원자적 공개·교체 경계가 없다",
          "There is no atomic publish or swap boundary"
        ],
        [
          "행이 너무 정확하다",
          "Rows are too accurate"
        ],
        [
          "조회가 항상 과거 버전이다",
          "Queries always use an old version"
        ],
        [
          "삭제가 전혀 실행 안 됐다",
          "Deletion never executed"
        ]
      ],
      "explanation": [
        "새 데이터 검증 전 기존 공개 상태를 파괴했습니다.",
        "The old published state was destroyed before validating the new data."
      ],
      "concept": "load-empty-window",
      "reference": "https://beam.apache.org/documentation/programming-guide/#requirements-for-writing-user-code-for-beam-transforms"
    },
    {
      "prompt": [
        "원천 삭제는 수집됐는데 목적지 행은 남는다. 원인은?",
        "Source deletions were captured, but destination rows remain. What is likely wrong?"
      ],
      "choices": [
        [
          "삭제 이벤트 적용이 빠졌다",
          "Delete-event handling is missing"
        ],
        [
          "모든 insert가 실패했다",
          "Every insert failed"
        ],
        [
          "행 수가 항상 일치한다",
          "Row counts always match"
        ],
        [
          "목적지 읽기 권한만 없다",
          "Only destination read access is missing"
        ]
      ],
      "explanation": [
        "변경 적재는 삭제 의미도 반영해야 합니다.",
        "Change loading must also preserve deletion semantics."
      ],
      "concept": "load-tombstone",
      "reference": "https://beam.apache.org/documentation/programming-guide/#requirements-for-writing-user-code-for-beam-transforms"
    },
    {
      "prompt": [
        "부분 배치 100건 중 60건 저장 후 재시도해 160건이 됐다. 원인은?",
        "A 100-row batch saves 60 before failure, then retry yields 160 rows. Why?"
      ],
      "choices": [
        [
          "부분 커밋과 비멱등 재시도 조합",
          "Partial commit combined with non-idempotent retry"
        ],
        [
          "원천이 정확히 60건 증가했다",
          "The source necessarily gained 60 rows"
        ],
        [
          "모든 행이 롤백됐다",
          "All rows rolled back"
        ],
        [
          "목적지가 자동 합산했다",
          "The destination automatically aggregated"
        ]
      ],
      "explanation": [
        "이미 반영된 일부 행이 다시 추가됐습니다.",
        "Previously committed rows were appended again."
      ],
      "concept": "load-partial-retry",
      "reference": "https://beam.apache.org/documentation/programming-guide/#requirements-for-writing-user-code-for-beam-transforms"
    },
    {
      "prompt": [
        "숫자 금액 열에 문자 'unknown'이 와 적재가 실패한다. 경계 문제는?",
        "A numeric amount column receives 'unknown' and loading fails. What boundary is mismatched?"
      ],
      "choices": [
        [
          "변환 출력과 목적지 스키마",
          "Transformation output and destination schema"
        ],
        [
          "동일 키의 버전 순서만",
          "Only version order for one key"
        ],
        [
          "메시지 전달 순서만",
          "Only message delivery order"
        ],
        [
          "원천 조회 권한만",
          "Only source read access"
        ]
      ],
      "explanation": [
        "적재할 값의 타입이 저장 계약과 맞지 않습니다.",
        "The value type violates the storage contract."
      ],
      "concept": "load-schema-type",
      "reference": "https://beam.apache.org/documentation/programming-guide/#requirements-for-writing-user-code-for-beam-transforms"
    },
    {
      "prompt": [
        "재실행이 어제 대신 오늘 파티션을 덮어썼다. 유력 원인은?",
        "A rerun overwrites today's partition instead of yesterday's. What is likely wrong?"
      ],
      "choices": [
        [
          "논리 구간 대신 현재 날짜를 사용했다",
          "It used the current date instead of the logical interval"
        ],
        [
          "키 충돌이 반드시 없다",
          "There are necessarily no key collisions"
        ],
        [
          "모든 데이터가 UTC다",
          "All data is UTC"
        ],
        [
          "원천 페이지 수가 적다",
          "The source has few pages"
        ]
      ],
      "explanation": [
        "재실행 대상은 실행 시각이 아닌 처리 구간에 고정돼야 합니다.",
        "Replay must target the processing interval, not wall-clock execution date."
      ],
      "concept": "load-wrong-partition",
      "reference": "https://beam.apache.org/documentation/programming-guide/#requirements-for-writing-user-code-for-beam-transforms"
    },
    {
      "prompt": [
        "원천 100행과 목적지 100행인데 금액이 다르다. 무엇이 부족한가?",
        "Source and destination both contain 100 rows, but totals differ. What check is insufficient?"
      ],
      "choices": [
        [
          "행 수만으로 내용 일치를 판단",
          "Using row counts alone to establish content equality"
        ],
        [
          "금액 합계 비교",
          "Comparing monetary totals"
        ],
        [
          "키별 값 대조",
          "Reconciling values by key"
        ],
        [
          "변환 버전 확인",
          "Checking transformation versions"
        ]
      ],
      "explanation": [
        "같은 수의 행이 같은 내용을 뜻하지 않습니다.",
        "Equal row counts do not imply equal content."
      ],
      "concept": "load-count-only",
      "reference": "https://beam.apache.org/documentation/programming-guide/#requirements-for-writing-user-code-for-beam-transforms"
    }
  ]
} satisfies AuthoredLesson;
