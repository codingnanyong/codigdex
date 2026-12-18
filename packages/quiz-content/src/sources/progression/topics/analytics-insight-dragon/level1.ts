import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "통합 분석 검증과 복구: 기본 역할을 구분한다.",
    "Integrated analytics verification and recovery: Distinguish basic roles."
  ],
  "example": "fixed window + frozen source → build + tests\nreconcile keys, totals and metric definitions\nbackfill safely → compare → publish with recovery path",
  "questions": [
    {
      "prompt": [
        "고정 범위 대조의 역할은?",
        "What is the role of fixed-scope reconciliation?"
      ],
      "choices": [
        [
          "동일 자료·기간·정의로 결과를 비교한다",
          "Compare results on the same data, period and definitions"
        ],
        [
          "전체 대신 정한 신규·변경 범위를 처리한다",
          "Process defined new or changed data rather than everything"
        ],
        [
          "조인으로 중복 집계되는 값을 찾는다",
          "Detect values double-counted through joins"
        ],
        [
          "과거 재계산의 범위와 결과를 대조한다",
          "Reconcile scope and outcomes of historical recomputation"
        ]
      ],
      "explanation": [
        "동일 자료·기간·정의로 결과를 비교한다. 범위가 다르면 숫자 차이를 코드 결함으로 바로 볼 수 없다",
        "Compare results on the same data, period and definitions. Different scopes prevent immediately treating a numerical difference as a code defect"
      ],
      "concept": "analytics-insight-dragon/fixed-scope-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "증분 처리의 역할은?",
        "What is the role of incremental processing?"
      ],
      "choices": [
        [
          "전체 대신 정한 신규·변경 범위를 처리한다",
          "Process defined new or changed data rather than everything"
        ],
        [
          "고정한 과거 범위를 중복 없이 재처리한다",
          "Reprocess a fixed historical range without duplicate effects"
        ],
        [
          "구·신 계산의 의미 차이가 의도와 맞는지 본다",
          "Check whether old-new semantic differences match intent"
        ],
        [
          "변경의 최종 소비자까지 검증 범위를 정한다",
          "Set verification scope through final consumers of a change"
        ]
      ],
      "explanation": [
        "전체 대신 정한 신규·변경 범위를 처리한다. 증분 조건은 성능뿐 아니라 어떤 변경을 반영하는지 결정한다",
        "Process defined new or changed data rather than everything. Incremental filters determine which changes are reflected as well as performance"
      ],
      "concept": "analytics-insight-dragon/incremental-processing",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "안전한 백필의 역할은?",
        "What is the role of a safe backfill?"
      ],
      "choices": [
        [
          "고정한 과거 범위를 중복 없이 재처리한다",
          "Reprocess a fixed historical range without duplicate effects"
        ],
        [
          "조인으로 중복 집계되는 값을 찾는다",
          "Detect values double-counted through joins"
        ],
        [
          "소비자가 불완전한 중간 결과를 읽지 않게 한다",
          "Prevent consumers from reading incomplete intermediate results"
        ],
        [
          "이전의 검증된 데이터·코드 조합으로 돌아간다",
          "Restore a previously verified data-code combination"
        ]
      ],
      "explanation": [
        "고정한 과거 범위를 중복 없이 재처리한다. 백필 완료는 재실행 때도 같은 업무 결과를 내는지 확인해야 한다",
        "Reprocess a fixed historical range without duplicate effects. Backfill verification should check that reruns yield the same business outcome"
      ],
      "concept": "analytics-insight-dragon/safe-backfill",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "조인 배수 검증의 역할은?",
        "What is the role of join-multiplication verification?"
      ],
      "choices": [
        [
          "조인으로 중복 집계되는 값을 찾는다",
          "Detect values double-counted through joins"
        ],
        [
          "구·신 계산의 의미 차이가 의도와 맞는지 본다",
          "Check whether old-new semantic differences match intent"
        ],
        [
          "과거 재계산의 범위와 결과를 대조한다",
          "Reconcile scope and outcomes of historical recomputation"
        ],
        [
          "품질·정의·업무 결과·복구 검증을 연결한다",
          "Connect quality, definitions, business outcomes and recovery verification"
        ]
      ],
      "explanation": [
        "조인으로 중복 집계되는 값을 찾는다. 맞는 키로 조인해도 집계 단위가 다르면 금액이 반복될 수 있다",
        "Detect values double-counted through joins. Even correct join keys can duplicate amounts when grains differ"
      ],
      "concept": "analytics-insight-dragon/join-multiplication-verification",
      "reference": "https://www.postgresql.org/docs/current/tutorial-join.html"
    },
    {
      "prompt": [
        "지표 정의 회귀의 역할은?",
        "What is the role of metric-definition regression?"
      ],
      "choices": [
        [
          "구·신 계산의 의미 차이가 의도와 맞는지 본다",
          "Check whether old-new semantic differences match intent"
        ],
        [
          "소비자가 불완전한 중간 결과를 읽지 않게 한다",
          "Prevent consumers from reading incomplete intermediate results"
        ],
        [
          "변경의 최종 소비자까지 검증 범위를 정한다",
          "Set verification scope through final consumers of a change"
        ],
        [
          "동일 자료·기간·정의로 결과를 비교한다",
          "Compare results on the same data, period and definitions"
        ]
      ],
      "explanation": [
        "구·신 계산의 의미 차이가 의도와 맞는지 본다. 같은 숫자라도 서로 다른 대상과 계산에서 나올 수 있다",
        "Check whether old-new semantic differences match intent. The same number can arise from different populations and calculations"
      ],
      "concept": "analytics-insight-dragon/metric-definition-regression",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "발행 원자성의 역할은?",
        "What is the role of atomic publication?"
      ],
      "choices": [
        [
          "소비자가 불완전한 중간 결과를 읽지 않게 한다",
          "Prevent consumers from reading incomplete intermediate results"
        ],
        [
          "과거 재계산의 범위와 결과를 대조한다",
          "Reconcile scope and outcomes of historical recomputation"
        ],
        [
          "이전의 검증된 데이터·코드 조합으로 돌아간다",
          "Restore a previously verified data-code combination"
        ],
        [
          "전체 대신 정한 신규·변경 범위를 처리한다",
          "Process defined new or changed data rather than everything"
        ]
      ],
      "explanation": [
        "소비자가 불완전한 중간 결과를 읽지 않게 한다. 작성 성공과 안전한 소비자 공개는 다른 단계다",
        "Prevent consumers from reading incomplete intermediate results. Successful construction and safe publication are separate stages"
      ],
      "concept": "analytics-insight-dragon/atomic-publication",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "이력 수정 검증의 역할은?",
        "What is the role of historical-correction verification?"
      ],
      "choices": [
        [
          "과거 재계산의 범위와 결과를 대조한다",
          "Reconcile scope and outcomes of historical recomputation"
        ],
        [
          "변경의 최종 소비자까지 검증 범위를 정한다",
          "Set verification scope through final consumers of a change"
        ],
        [
          "품질·정의·업무 결과·복구 검증을 연결한다",
          "Connect quality, definitions, business outcomes and recovery verification"
        ],
        [
          "고정한 과거 범위를 중복 없이 재처리한다",
          "Reprocess a fixed historical range without duplicate effects"
        ]
      ],
      "explanation": [
        "과거 재계산의 범위와 결과를 대조한다. 이력 변경의 정확성은 바뀌어야 할 값과 유지돼야 할 값을 함께 본다",
        "Reconcile scope and outcomes of historical recomputation. Historical correctness includes both intended changes and values that must remain unchanged"
      ],
      "concept": "analytics-insight-dragon/historical-correction-verification",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "계보 기반 회귀 범위의 역할은?",
        "What is the role of lineage-based regression scope?"
      ],
      "choices": [
        [
          "변경의 최종 소비자까지 검증 범위를 정한다",
          "Set verification scope through final consumers of a change"
        ],
        [
          "이전의 검증된 데이터·코드 조합으로 돌아간다",
          "Restore a previously verified data-code combination"
        ],
        [
          "동일 자료·기간·정의로 결과를 비교한다",
          "Compare results on the same data, period and definitions"
        ],
        [
          "조인으로 중복 집계되는 값을 찾는다",
          "Detect values double-counted through joins"
        ]
      ],
      "explanation": [
        "변경의 최종 소비자까지 검증 범위를 정한다. 자동 계보의 수집 범위를 모르면 회귀 범위가 누락될 수 있다",
        "Set verification scope through final consumers of a change. Unknown automated-lineage coverage can cause regression-scope omissions"
      ],
      "concept": "analytics-insight-dragon/lineage-based-regression-scope",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "분석 복구 경로의 역할은?",
        "What is the role of an analytics recovery path?"
      ],
      "choices": [
        [
          "이전의 검증된 데이터·코드 조합으로 돌아간다",
          "Restore a previously verified data-code combination"
        ],
        [
          "품질·정의·업무 결과·복구 검증을 연결한다",
          "Connect quality, definitions, business outcomes and recovery verification"
        ],
        [
          "전체 대신 정한 신규·변경 범위를 처리한다",
          "Process defined new or changed data rather than everything"
        ],
        [
          "구·신 계산의 의미 차이가 의도와 맞는지 본다",
          "Check whether old-new semantic differences match intent"
        ]
      ],
      "explanation": [
        "이전의 검증된 데이터·코드 조합으로 돌아간다. 분석 복구는 코드뿐 아니라 공개된 자료 상태를 다뤄야 한다",
        "Restore a previously verified data-code combination. Analytics recovery must address published data state as well as code"
      ],
      "concept": "analytics-insight-dragon/analytics-recovery-path",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "출시 합격 증거의 역할은?",
        "What is the role of analytics release evidence?"
      ],
      "choices": [
        [
          "품질·정의·업무 결과·복구 검증을 연결한다",
          "Connect quality, definitions, business outcomes and recovery verification"
        ],
        [
          "동일 자료·기간·정의로 결과를 비교한다",
          "Compare results on the same data, period and definitions"
        ],
        [
          "고정한 과거 범위를 중복 없이 재처리한다",
          "Reprocess a fixed historical range without duplicate effects"
        ],
        [
          "소비자가 불완전한 중간 결과를 읽지 않게 한다",
          "Prevent consumers from reading incomplete intermediate results"
        ]
      ],
      "explanation": [
        "품질·정의·업무 결과·복구 검증을 연결한다. 일정 압박도 어떤 증거로 합격했는지 추적할 필요를 없애지 않는다",
        "Connect quality, definitions, business outcomes and recovery verification. Schedule pressure does not remove the need to trace acceptance evidence"
      ],
      "concept": "analytics-insight-dragon/analytics-release-evidence",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    }
  ]
} satisfies AuthoredLesson;
