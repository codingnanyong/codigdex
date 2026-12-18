import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "통합 분석 검증과 복구: 구체적인 입력으로 결과를 예측한다.",
    "Integrated analytics verification and recovery: Predict results from concrete inputs."
  ],
  "example": "fixed window + frozen source → build + tests\nreconcile keys, totals and metric definitions\nbackfill safely → compare → publish with recovery path",
  "questions": [
    {
      "prompt": [
        "구 보고서는 어제, 신 보고서는 오늘 자료다. 합계 비교 전 할 일은?",
        "The old report uses yesterday's data and the new report today's. What comes before total comparison?"
      ],
      "choices": [
        [
          "같은 원천 스냅샷과 기간으로 비교 범위를 고정한다",
          "Fix comparison to the same source snapshot and period"
        ],
        [
          "서로 다른 날짜 합계로 코드 원인을 확정한다",
          "Establish a code cause from different-date totals"
        ],
        [
          "큰 숫자를 맞는 것으로 선택한다",
          "Choose the larger number as correct"
        ],
        [
          "입력 범위 차이를 무시한다",
          "Ignore input-scope differences"
        ]
      ],
      "explanation": [
        "같은 원천 스냅샷과 기간으로 비교 범위를 고정한다. 범위가 다르면 숫자 차이를 코드 결함으로 바로 볼 수 없다",
        "Fix comparison to the same source snapshot and period. Different scopes prevent immediately treating a numerical difference as a code defect"
      ],
      "concept": "analytics-insight-dragon/fixed-scope-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "증분 조건은 event_date>=어제다. 사흘 전 정정은 자동 포함되는가?",
        "The incremental filter is event_date>=yesterday. Is a correction from three days ago automatically included?"
      ],
      "choices": [
        [
          "아니다. 그 정정은 조건 밖이다",
          "No; the correction is outside that filter"
        ],
        [
          "사흘 전 정정도 반드시 포함된다",
          "The three-day-old correction is necessarily included"
        ],
        [
          "증분이면 모든 과거 변경을 안다",
          "Incremental processing knows every past change"
        ],
        [
          "필터가 자료를 모두 다시 계산한다",
          "The filter recomputes all data"
        ]
      ],
      "explanation": [
        "아니다. 그 정정은 조건 밖이다. 증분 조건은 성능뿐 아니라 어떤 변경을 반영하는지 결정한다",
        "No; the correction is outside that filter. Incremental filters determine which changes are reflected as well as performance"
      ],
      "concept": "analytics-insight-dragon/incremental-processing",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "동일 기간을 두 번 append 백필했다. 예상 위험은?",
        "The same period is append-backfilled twice. What is the risk?"
      ],
      "choices": [
        [
          "이미 적재한 행이 중복될 수 있다",
          "Previously loaded rows may be duplicated"
        ],
        [
          "이미 처리했으니 두 번째는 자동 무시된다",
          "The second run is automatically ignored"
        ],
        [
          "append는 기존 행을 자동 대체한다",
          "Append automatically replaces existing rows"
        ],
        [
          "백필은 키와 무관하다",
          "Backfill is independent of keys"
        ]
      ],
      "explanation": [
        "이미 적재한 행이 중복될 수 있다. 백필 완료는 재실행 때도 같은 업무 결과를 내는지 확인해야 한다",
        "Previously loaded rows may be duplicated. Backfill verification should check that reruns yield the same business outcome"
      ],
      "concept": "analytics-insight-dragon/safe-backfill",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "주문 100원에 항목 3개를 조인해 주문 금액을 합하면?",
        "An order amount of 100 is joined to its three items and then summed. What results?"
      ],
      "choices": [
        [
          "주문 금액이 반복되어 300이 된다",
          "The repeated order amount sums to 300"
        ],
        [
          "100이다",
          "100"
        ],
        [
          "200이다",
          "200"
        ],
        [
          "33.33이다",
          "33.33"
        ]
      ],
      "explanation": [
        "항목마다 주문 금액 100이 반복되므로 3 × 100=300이다. 주문 단위로 선집계하거나 합산 경로를 수정해야 한다.",
        "The order amount 100 repeats for each item, so 3 × 100=300. Preaggregate at order grain or correct the aggregation path."
      ],
      "concept": "analytics-insight-dragon/join-multiplication-verification",
      "reference": "https://www.postgresql.org/docs/current/tutorial-join.html"
    },
    {
      "prompt": [
        "새 전환율은 봇을 제외한다. 비교에서 고정할 것은?",
        "The new conversion rate excludes bots. What should comparison hold fixed?"
      ],
      "choices": [
        [
          "같은 기간·원천에서 제외 집합과 분자·분모를 대조한다",
          "Reconcile excluded sets and numerator-denominator on the same period and source"
        ],
        [
          "서로 다른 원천의 최종 비율만 비교한다",
          "Compare only final ratios from different sources"
        ],
        [
          "분모는 고정하지 않고 분자만 본다",
          "Inspect only the numerator without fixing eligibility"
        ],
        [
          "새 봇 정의는 비교에서 숨긴다",
          "Hide the new bot definition in comparisons"
        ]
      ],
      "explanation": [
        "같은 기간·원천에서 제외 집합과 분자·분모를 대조한다. 같은 숫자라도 서로 다른 대상과 계산에서 나올 수 있다",
        "Reconcile excluded sets and numerator-denominator on the same period and source. The same number can arise from different populations and calculations"
      ],
      "concept": "analytics-insight-dragon/metric-definition-regression",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "집계 테이블을 비운 뒤 다시 채우는 동안 대시보드가 읽는다. 위험은?",
        "A dashboard reads while an aggregate table is emptied and refilled. What is the risk?"
      ],
      "choices": [
        [
          "비어 있거나 일부만 채운 중간 결과가 노출된다",
          "An empty or partially populated intermediate result can be exposed"
        ],
        [
          "완성된 결과만 항상 보인다",
          "Only the complete result can be visible"
        ],
        [
          "비우기가 대시보드에 영향이 없다",
          "Emptying cannot affect the dashboard"
        ],
        [
          "읽기는 자동으로 과거 버전을 고른다",
          "Reads automatically choose the previous version"
        ]
      ],
      "explanation": [
        "비어 있거나 일부만 채운 중간 결과가 노출된다. 작성 성공과 안전한 소비자 공개는 다른 단계다",
        "An empty or partially populated intermediate result can be exposed. Successful construction and safe publication are separate stages"
      ],
      "concept": "analytics-insight-dragon/atomic-publication",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "세금 규칙 변경은 7월부터다. 1월까지 덮어쓰면?",
        "A tax rule takes effect in July. What if January is overwritten too?"
      ],
      "choices": [
        [
          "적용 범위를 넘는 이력 변경일 수 있다",
          "It may change history outside the effective scope"
        ],
        [
          "1월까지 바꿔도 적용일과 무관하다",
          "Changing January is unrelated to the effective date"
        ],
        [
          "이력 수정은 전체 기간에 항상 동일하다",
          "Historical corrections always apply to all periods"
        ],
        [
          "새 규칙은 과거 전체를 자동 정당화한다",
          "The new rule automatically validates changing all history"
        ]
      ],
      "explanation": [
        "적용 범위를 넘는 이력 변경일 수 있다. 이력 변경의 정확성은 바뀌어야 할 값과 유지돼야 할 값을 함께 본다",
        "It may change history outside the effective scope. Historical correctness includes both intended changes and values that must remain unchanged"
      ],
      "concept": "analytics-insight-dragon/historical-correction-verification",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "정제 열이 바뀌고 하위 지표 5개가 있다. 회귀 범위는?",
        "A staging column changes and five downstream metrics depend on it. What is the regression scope?"
      ],
      "choices": [
        [
          "영향받는 모델·지표·보고서까지 포함한다",
          "Include affected models, metrics and reports"
        ],
        [
          "정제 모델 하나만 시험한다",
          "Test only the staging model"
        ],
        [
          "직접 소비자 하나만 고른다",
          "Select only one direct consumer"
        ],
        [
          "대시보드는 회귀에서 제외한다",
          "Exclude dashboards from regression scope"
        ]
      ],
      "explanation": [
        "영향받는 모델·지표·보고서까지 포함한다. 자동 계보의 수집 범위를 모르면 회귀 범위가 누락될 수 있다",
        "Include affected models, metrics and reports. Unknown automated-lineage coverage can cause regression-scope omissions"
      ],
      "concept": "analytics-insight-dragon/lineage-based-regression-scope",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "새 변환 결과가 틀리고 원천은 이미 바뀌었다. 복구 전 필요한 것은?",
        "The new transform is wrong and the source has changed. What is needed before recovery?"
      ],
      "choices": [
        [
          "이전 코드와 호환되는 입력·출력 스냅샷을 확인한다",
          "Identify input or output snapshots compatible with the old code"
        ],
        [
          "이전 코드 파일만 다운로드한다",
          "Download only the old code"
        ],
        [
          "최신 원천이 구 코드와 맞는다고 가정한다",
          "Assume latest sources fit old code"
        ],
        [
          "발행 상태는 건드릴 필요 없다",
          "Published state needs no restoration"
        ]
      ],
      "explanation": [
        "이전 코드와 호환되는 입력·출력 스냅샷을 확인한다. 분석 복구는 코드뿐 아니라 공개된 자료 상태를 다뤄야 한다",
        "Identify input or output snapshots compatible with the old code. Analytics recovery must address published data state as well as code"
      ],
      "concept": "analytics-insight-dragon/analytics-recovery-path",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "빌드는 성공했지만 합계 대조는 없다. 출시 안전이 확인됐는가?",
        "The build passed but totals were not reconciled. Is release safety established?"
      ],
      "choices": [
        [
          "아니다. 실제 업무 결과의 검증이 남았다",
          "No; business-outcome verification remains"
        ],
        [
          "빌드 성공이 업무 정확성도 증명한다",
          "A successful build proves business correctness"
        ],
        [
          "쿼리 실행 가능이면 합계는 무관하다",
          "Queryable data make totals irrelevant"
        ],
        [
          "발행 후에만 정의를 정한다",
          "Define the metric only after publication"
        ]
      ],
      "explanation": [
        "아니다. 실제 업무 결과의 검증이 남았다. 일정 압박도 어떤 증거로 합격했는지 추적할 필요를 없애지 않는다",
        "No; business-outcome verification remains. Schedule pressure does not remove the need to trace acceptance evidence"
      ],
      "concept": "analytics-insight-dragon/analytics-release-evidence",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    }
  ]
} satisfies AuthoredLesson;
