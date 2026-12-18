import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "품질 계약·재처리·신선도·공개 결정을 결합합니다.",
    "Combine quality contracts, replay, freshness and publication decisions."
  ],
  "example": "validate schema + uniqueness + completeness + freshness -> publish or quarantine",
  "questions": [
    {
      "prompt": [
        "매출 30%가 빠졌지만 job은 성공이다. 공개 전략은?",
        "A job succeeds but 30% of sales are missing. What publication strategy fits?"
      ],
      "choices": [
        [
          "완결성 대사 후 차단·격리하고 원인 복구",
          "Reconcile completeness, block or quarantine output and repair the cause"
        ],
        [
          "job 성공만으로 즉시 공개",
          "Publish immediately based only on job success"
        ],
        [
          "누락을 0 매출로 확정",
          "Declare missing records zero sales"
        ],
        [
          "행을 임의 복제해 수 맞추기",
          "Duplicate arbitrary rows to match counts"
        ]
      ],
      "explanation": [
        "실행 성공과 데이터 품질 성공은 별개입니다.",
        "Execution success and data-quality success are different."
      ],
      "concept": "quality-completeness-gate",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "원천에 필수 열이 사라졌다. 운영 분석의 신뢰를 지키려면?",
        "A required source column disappears. How should analytics remain trustworthy?"
      ],
      "choices": [
        [
          "스키마 계약으로 차단·알림하고 검증된 이전 결과 표시",
          "Block and alert on contract failure; show verified prior results clearly"
        ],
        [
          "null을 무조건 0으로 채워 공개",
          "Always fill null with zero and publish"
        ],
        [
          "모든 테스트를 새 스키마로 자동 갱신",
          "Automatically rewrite all tests to match"
        ],
        [
          "누락 열의 의미를 임의 변경",
          "Arbitrarily redefine the column"
        ]
      ],
      "explanation": [
        "잘못된 새 자료를 정상 최신 결과처럼 공개하면 안 됩니다.",
        "Do not present invalid new data as normal fresh output."
      ],
      "concept": "quality-schema-drift",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "매일 09시까지 08시 데이터를 제공해야 한다. 측정 조합은?",
        "Data through 08:00 must be available by 09:00 daily. Which measurements fit?"
      ],
      "choices": [
        [
          "최신 사건 시각·공개 시각·구간 완결성",
          "Latest event time, publication time and interval completeness"
        ],
        [
          "job 시작 시각만",
          "Only job start time"
        ],
        [
          "파일 크기만",
          "Only file size"
        ],
        [
          "서버 CPU만",
          "Only server CPU"
        ]
      ],
      "explanation": [
        "신선도 약속에는 데이터 범위와 사용 가능 시각이 함께 필요합니다.",
        "Freshness promises need both data coverage and availability time."
      ],
      "concept": "quality-freshness-contract",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "평균 매출 급등이 실제 행사인지 중복 버그인지 모른다. 대응은?",
        "A revenue spike may be a promotion or a duplicate-data bug. What should happen?"
      ],
      "choices": [
        [
          "키 중복·원천 대사·업무 문맥을 함께 확인",
          "Check key duplicates, source reconciliation and business context"
        ],
        [
          "이상치는 모두 삭제",
          "Delete every outlier"
        ],
        [
          "항상 정상 행사로 승인",
          "Always approve it as a promotion"
        ],
        [
          "평균만 전날 값으로 덮기",
          "Overwrite only the mean with yesterday's"
        ]
      ],
      "explanation": [
        "통계적 이상만으로 데이터 오류를 확정할 수 없습니다.",
        "A statistical anomaly alone does not prove data error."
      ],
      "concept": "quality-anomaly-triage",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "새 변환이 세금을 잘못 계산했다. 과거 결과 복구 설계는?",
        "A new transformation miscalculates tax. How should historical results be repaired?"
      ],
      "choices": [
        [
          "원본·로직 버전으로 재처리하고 구간별 대사 후 교체",
          "Replay raw data with versioned logic, reconcile by interval and replace output"
        ],
        [
          "현 결과를 중복 append",
          "Append duplicates of current output"
        ],
        [
          "대시보드 숫자만 수동 수정",
          "Manually edit only dashboard numbers"
        ],
        [
          "원본을 삭제하고 합계 추정",
          "Delete raw data and estimate totals"
        ]
      ],
      "explanation": [
        "재현 가능한 입력과 로직, 통제된 공개가 필요합니다.",
        "Reproducible inputs and logic plus controlled publication are needed."
      ],
      "concept": "quality-versioned-repair",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "잘못된 행 1%를 격리해 나머지를 공개한다. 필수 통제는?",
        "Invalid 1% of rows are quarantined while the rest publish. Which controls are essential?"
      ],
      "choices": [
        [
          "격리 건수·이유·업무 영향 공개와 재처리 추적",
          "Expose quarantine count, reasons and impact; track replay"
        ],
        [
          "격리 행을 영구 삭제",
          "Permanently delete quarantined rows"
        ],
        [
          "항상 100% 완결이라고 표시",
          "Always display 100% completeness"
        ],
        [
          "품질 실패를 로그에서 제거",
          "Remove quality failures from logs"
        ]
      ],
      "explanation": [
        "부분 공개는 누락과 복구 상태를 투명하게 관리해야 합니다.",
        "Partial publication needs transparent tracking of omissions and recovery."
      ],
      "concept": "quality-quarantine",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "고객 삭제 요청 후 파생 테이블에도 정보가 남는다. 설계는?",
        "Customer data remains in derived tables after a deletion request. What is needed?"
      ],
      "choices": [
        [
          "계보 기반 삭제 전파·재생 시 재유입 방지 검증",
          "Propagate deletion using lineage and verify replay cannot reintroduce it"
        ],
        [
          "원천만 지우고 완료 처리",
          "Delete only the source and declare completion"
        ],
        [
          "키 이름만 바꾸기",
          "Only rename keys"
        ],
        [
          "백필에서 삭제 행 재복원",
          "Restore deleted rows during backfill"
        ]
      ],
      "explanation": [
        "파생 자료와 재처리 경로까지 삭제 의미가 이어져야 합니다.",
        "Deletion semantics must cover derived data and replay paths."
      ],
      "concept": "quality-delete-lineage",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "목표 통화가 KRW인데 일부 USD 행이 합산된다. 품질 계약은?",
        "A KRW total includes some USD rows. Which contract is needed?"
      ],
      "choices": [
        [
          "통화·환율 시점·변환 단위 확인 후 대사",
          "Validate currency, rate timestamp and conversion units, then reconcile"
        ],
        [
          "금액이 양수인지 확인만",
          "Check only that amounts are positive"
        ],
        [
          "행 수가 같은지 확인만",
          "Check only row-count equality"
        ],
        [
          "컬럼 타입 숫자인지만",
          "Check only numeric column type"
        ]
      ],
      "explanation": [
        "타입이 맞아도 단위 의미가 틀리면 합계가 잘못됩니다.",
        "Correct types do not prevent incorrect unit semantics."
      ],
      "concept": "quality-currency",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "중복 제거를 강화하자 정상 반복 구매도 사라진다. 개선은?",
        "Stronger deduplication removes legitimate repeat purchases. What should improve?"
      ],
      "choices": [
        [
          "업무 사건 키 정의와 중복·정상 반복 대조 테스트",
          "Define event identity and test duplicates against legitimate repeats"
        ],
        [
          "고객별 한 행만 무조건 유지",
          "Always keep one row per customer"
        ],
        [
          "모든 중복 제거 비활성",
          "Disable all deduplication"
        ],
        [
          "가장 큰 금액만 유지",
          "Keep only the largest amount"
        ]
      ],
      "explanation": [
        "같은 고객과 같은 사건은 다른 개념입니다.",
        "The same customer does not imply the same event."
      ],
      "concept": "quality-event-identity",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    },
    {
      "prompt": [
        "품질 실패가 여러 보고서로 전파됐다. 복구 순서는?",
        "Bad data propagated into several reports. What recovery sequence fits?"
      ],
      "choices": [
        [
          "계보로 영향 파악·공개 통제·정정 재처리·소비자 대사",
          "Trace impact, control publication, replay corrections and reconcile consumers"
        ],
        [
          "원천 하나만 고치고 완료",
          "Fix only one source and declare completion"
        ],
        [
          "모든 보고서를 임의 재작성",
          "Arbitrarily rewrite every report"
        ],
        [
          "실패 이력을 삭제",
          "Delete failure history"
        ]
      ],
      "explanation": [
        "하위 결과까지 바로잡혀야 데이터 사고가 회복됩니다.",
        "A data incident is repaired only when downstream results are corrected too."
      ],
      "concept": "quality-downstream-recovery",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl"
    }
  ]
} satisfies AuthoredLesson;
