import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "데이터 검사와 신선도: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Data tests and freshness: Combine constraints into an action and verification plan."
  ],
  "example": "unique + not_null + relationships + accepted_values\nfreshness: now - loaded_at <= agreed threshold\ninspect failing rows and affected partitions",
  "questions": [
    {
      "prompt": [
        "중복 이벤트를 재수신할 수 있고 집계는 주문당 한 번이어야 한다. 계획은?",
        "Events can be redelivered but aggregation must count each order once. Which plan fits?"
      ],
      "choices": [
        [
          "업무 키 중복 정책을 정하고 중복 제거 전후 합계·실패 행을 대조한다",
          "Define business-key duplicate handling and reconcile totals and failing rows before and after deduplication"
        ],
        [
          "결측 정규화 규칙을 정하고 각 표현이 필수값 검사에서 잡히는지 검증한다",
          "Define missingness normalization and verify that required-value checks catch each representation"
        ],
        [
          "범주 매핑·지표 영향을 합의하고 계약 이행 전후 허용값과 집계를 검증한다",
          "Agree on category mapping and metric impact and verify accepted values and aggregation through migration"
        ],
        [
          "동일 필터·기간의 원천 대상을 고정하고 키 집합·합계·제외 사유를 대조한다",
          "Fix identical source-target filters and windows and reconcile key sets, totals and exclusion reasons"
        ]
      ],
      "explanation": [
        "업무 키 중복 정책을 정하고 중복 제거 전후 합계·실패 행을 대조한다. 유일성은 열 자료형이나 전체 행 수와 다른 조건이다",
        "Define business-key duplicate handling and reconcile totals and failing rows before and after deduplication. Uniqueness differs from column type or total row count"
      ],
      "concept": "analytics-quality-frog/uniqueness-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "원천이 빈 문자열을 결측으로 쓰고 DB는 null도 받는다. 계획은?",
        "The source uses empty strings for missingness and the database also receives nulls. Which plan fits?"
      ],
      "choices": [
        [
          "결측 정규화 규칙을 정하고 각 표현이 필수값 검사에서 잡히는지 검증한다",
          "Define missingness normalization and verify that required-value checks catch each representation"
        ],
        [
          "허용 지연과 재검사 정책을 정하고 성숙 기간의 고아 키와 정산 영향을 확인한다",
          "Define allowed delay and rechecks and verify mature-window orphan keys and settlement impact"
        ],
        [
          "거래 종류별 범위를 정의하고 판매·반품 경계 사례와 합계를 검증한다",
          "Define ranges by transaction type and verify sales and returns boundary cases and totals"
        ],
        [
          "건수뿐 아니라 금액·의존 범위로 우선순위를 정하고 수정 후 행·지표를 대조한다",
          "Prioritize by monetary and dependency impact as well as counts and reconcile rows and metrics after correction"
        ]
      ],
      "explanation": [
        "결측 정규화 규칙을 정하고 각 표현이 필수값 검사에서 잡히는지 검증한다. not-null은 빈 문자열까지 자동 금지하는 규칙은 아니다",
        "Define missingness normalization and verify that required-value checks catch each representation. Not-null does not automatically prohibit empty strings"
      ],
      "concept": "analytics-quality-frog/not-null-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "늦은 고객 차원이 흔하고 정산 정확성이 중요하다. 계획은?",
        "Late customer dimensions are common and settlement accuracy matters. Which plan fits?"
      ],
      "choices": [
        [
          "허용 지연과 재검사 정책을 정하고 성숙 기간의 고아 키와 정산 영향을 확인한다",
          "Define allowed delay and rechecks and verify mature-window orphan keys and settlement impact"
        ],
        [
          "범주 매핑·지표 영향을 합의하고 계약 이행 전후 허용값과 집계를 검증한다",
          "Agree on category mapping and metric impact and verify accepted values and aggregation through migration"
        ],
        [
          "업무 달력별 신선도 기준을 정하고 정상 휴지·평일 중단에서 경보를 시험한다",
          "Set calendar-specific freshness rules and test alerts for normal inactivity and weekday outages"
        ],
        [
          "심각도별 정책과 담당자를 정하고 경고·오류·미실행의 발행 동작을 시험한다",
          "Define severity policy and ownership and test publication behavior for warnings, errors and skipped checks"
        ]
      ],
      "explanation": [
        "허용 지연과 재검사 정책을 정하고 성숙 기간의 고아 키와 정산 영향을 확인한다. 관계 실패는 대상 누락을 보여 주지만 원인이 삭제인지 지연인지는 따로 조사한다",
        "Define allowed delay and rechecks and verify mature-window orphan keys and settlement impact. Relationship failure shows a missing target; deletion versus delay needs separate investigation"
      ],
      "concept": "analytics-quality-frog/relationship-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "새 범주가 필요하지만 하위 지표는 구 범주만 안다. 계획은?",
        "A new category is needed but downstream metrics understand only old categories. Which plan fits?"
      ],
      "choices": [
        [
          "범주 매핑·지표 영향을 합의하고 계약 이행 전후 허용값과 집계를 검증한다",
          "Agree on category mapping and metric impact and verify accepted values and aggregation through migration"
        ],
        [
          "거래 종류별 범위를 정의하고 판매·반품 경계 사례와 합계를 검증한다",
          "Define ranges by transaction type and verify sales and returns boundary cases and totals"
        ],
        [
          "동일 필터·기간의 원천 대상을 고정하고 키 집합·합계·제외 사유를 대조한다",
          "Fix identical source-target filters and windows and reconcile key sets, totals and exclusion reasons"
        ],
        [
          "규칙 버전과 이유를 남기고 구 결함·신규 정상 사례로 회귀 검증한다",
          "Version the rule with rationale and regression-test old defects and newly valid cases"
        ]
      ],
      "explanation": [
        "범주 매핑·지표 영향을 합의하고 계약 이행 전후 허용값과 집계를 검증한다. 검사 목록을 늘리는 것만으로 새 범주의 업무 의미가 정의되지는 않는다",
        "Agree on category mapping and metric impact and verify accepted values and aggregation through migration. Extending an accepted-values list does not define the new category's business meaning"
      ],
      "concept": "analytics-quality-frog/accepted-values-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "반품에는 음수 금액이 합법이고 일반 판매에는 아니다. 계획은?",
        "Negative amounts are valid for returns but not ordinary sales. Which plan fits?"
      ],
      "choices": [
        [
          "거래 종류별 범위를 정의하고 판매·반품 경계 사례와 합계를 검증한다",
          "Define ranges by transaction type and verify sales and returns boundary cases and totals"
        ],
        [
          "업무 달력별 신선도 기준을 정하고 정상 휴지·평일 중단에서 경보를 시험한다",
          "Set calendar-specific freshness rules and test alerts for normal inactivity and weekday outages"
        ],
        [
          "건수뿐 아니라 금액·의존 범위로 우선순위를 정하고 수정 후 행·지표를 대조한다",
          "Prioritize by monetary and dependency impact as well as counts and reconcile rows and metrics after correction"
        ],
        [
          "업무 키 중복 정책을 정하고 중복 제거 전후 합계·실패 행을 대조한다",
          "Define business-key duplicate handling and reconcile totals and failing rows before and after deduplication"
        ]
      ],
      "explanation": [
        "거래 종류별 범위를 정의하고 판매·반품 경계 사례와 합계를 검증한다. 범위 규칙은 업무 조건을 반영해야 정상 반품을 오류로 보지 않는다",
        "Define ranges by transaction type and verify sales and returns boundary cases and totals. Ranges must reflect business conditions to avoid treating valid returns as errors"
      ],
      "concept": "analytics-quality-frog/range-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "주말 무적재는 정상이고 평일은 시간별 갱신이다. 계획은?",
        "No weekend loads are normal while weekdays load hourly. Which plan fits?"
      ],
      "choices": [
        [
          "업무 달력별 신선도 기준을 정하고 정상 휴지·평일 중단에서 경보를 시험한다",
          "Set calendar-specific freshness rules and test alerts for normal inactivity and weekday outages"
        ],
        [
          "동일 필터·기간의 원천 대상을 고정하고 키 집합·합계·제외 사유를 대조한다",
          "Fix identical source-target filters and windows and reconcile key sets, totals and exclusion reasons"
        ],
        [
          "심각도별 정책과 담당자를 정하고 경고·오류·미실행의 발행 동작을 시험한다",
          "Define severity policy and ownership and test publication behavior for warnings, errors and skipped checks"
        ],
        [
          "결측 정규화 규칙을 정하고 각 표현이 필수값 검사에서 잡히는지 검증한다",
          "Define missingness normalization and verify that required-value checks catch each representation"
        ]
      ],
      "explanation": [
        "업무 달력별 신선도 기준을 정하고 정상 휴지·평일 중단에서 경보를 시험한다. 신선도 임계값은 합의된 적재 일정에 맞춰야 한다",
        "Set calendar-specific freshness rules and test alerts for normal inactivity and weekday outages. Freshness thresholds should match the agreed loading schedule"
      ],
      "concept": "analytics-quality-frog/source-freshness",
      "reference": "https://docs.getdbt.com/docs/deploy/source-freshness"
    },
    {
      "prompt": [
        "필터가 있는 적재에서 누락 여부를 확인해야 한다. 계획은?",
        "Completeness must be checked for a filtered load. Which plan fits?"
      ],
      "choices": [
        [
          "동일 필터·기간의 원천 대상을 고정하고 키 집합·합계·제외 사유를 대조한다",
          "Fix identical source-target filters and windows and reconcile key sets, totals and exclusion reasons"
        ],
        [
          "건수뿐 아니라 금액·의존 범위로 우선순위를 정하고 수정 후 행·지표를 대조한다",
          "Prioritize by monetary and dependency impact as well as counts and reconcile rows and metrics after correction"
        ],
        [
          "규칙 버전과 이유를 남기고 구 결함·신규 정상 사례로 회귀 검증한다",
          "Version the rule with rationale and regression-test old defects and newly valid cases"
        ],
        [
          "허용 지연과 재검사 정책을 정하고 성숙 기간의 고아 키와 정산 영향을 확인한다",
          "Define allowed delay and rechecks and verify mature-window orphan keys and settlement impact"
        ]
      ],
      "explanation": [
        "동일 필터·기간의 원천 대상을 고정하고 키 집합·합계·제외 사유를 대조한다. 건수 차이는 필터·중복·누락을 나눠 조사해야 한다",
        "Fix identical source-target filters and windows and reconcile key sets, totals and exclusion reasons. Count differences need investigation of filters, duplicates and omissions separately"
      ],
      "concept": "analytics-quality-frog/completeness-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "소수 오류가 정산 지표에 큰 영향을 준다. 계획은?",
        "A few erroneous rows greatly affect settlement metrics. Which plan fits?"
      ],
      "choices": [
        [
          "건수뿐 아니라 금액·의존 범위로 우선순위를 정하고 수정 후 행·지표를 대조한다",
          "Prioritize by monetary and dependency impact as well as counts and reconcile rows and metrics after correction"
        ],
        [
          "심각도별 정책과 담당자를 정하고 경고·오류·미실행의 발행 동작을 시험한다",
          "Define severity policy and ownership and test publication behavior for warnings, errors and skipped checks"
        ],
        [
          "업무 키 중복 정책을 정하고 중복 제거 전후 합계·실패 행을 대조한다",
          "Define business-key duplicate handling and reconcile totals and failing rows before and after deduplication"
        ],
        [
          "범주 매핑·지표 영향을 합의하고 계약 이행 전후 허용값과 집계를 검증한다",
          "Agree on category mapping and metric impact and verify accepted values and aggregation through migration"
        ]
      ],
      "explanation": [
        "건수뿐 아니라 금액·의존 범위로 우선순위를 정하고 수정 후 행·지표를 대조한다. 작은 실패 건수도 업무 영향이 작다는 뜻은 아니다",
        "Prioritize by monetary and dependency impact as well as counts and reconcile rows and metrics after correction. Few failing rows do not imply little business impact"
      ],
      "concept": "analytics-quality-frog/investigating-failing-rows",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "일부 경고는 허용하지만 필수 오류는 막아야 한다. 계획은?",
        "Some warnings are allowed but required errors must block release. Which plan fits?"
      ],
      "choices": [
        [
          "심각도별 정책과 담당자를 정하고 경고·오류·미실행의 발행 동작을 시험한다",
          "Define severity policy and ownership and test publication behavior for warnings, errors and skipped checks"
        ],
        [
          "규칙 버전과 이유를 남기고 구 결함·신규 정상 사례로 회귀 검증한다",
          "Version the rule with rationale and regression-test old defects and newly valid cases"
        ],
        [
          "결측 정규화 규칙을 정하고 각 표현이 필수값 검사에서 잡히는지 검증한다",
          "Define missingness normalization and verify that required-value checks catch each representation"
        ],
        [
          "거래 종류별 범위를 정의하고 판매·반품 경계 사례와 합계를 검증한다",
          "Define ranges by transaction type and verify sales and returns boundary cases and totals"
        ]
      ],
      "explanation": [
        "심각도별 정책과 담당자를 정하고 경고·오류·미실행의 발행 동작을 시험한다. 검사 존재 자체가 관문의 집행을 뜻하지 않는다",
        "Define severity policy and ownership and test publication behavior for warnings, errors and skipped checks. Having a test does not mean its gate is enforced"
      ],
      "concept": "analytics-quality-frog/data-quality-gate",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "업무 변경은 필요하고 과거 결함은 계속 잡아야 한다. 계획은?",
        "Business change is needed while historical defects must remain detectable. Which plan fits?"
      ],
      "choices": [
        [
          "규칙 버전과 이유를 남기고 구 결함·신규 정상 사례로 회귀 검증한다",
          "Version the rule with rationale and regression-test old defects and newly valid cases"
        ],
        [
          "업무 키 중복 정책을 정하고 중복 제거 전후 합계·실패 행을 대조한다",
          "Define business-key duplicate handling and reconcile totals and failing rows before and after deduplication"
        ],
        [
          "허용 지연과 재검사 정책을 정하고 성숙 기간의 고아 키와 정산 영향을 확인한다",
          "Define allowed delay and rechecks and verify mature-window orphan keys and settlement impact"
        ],
        [
          "업무 달력별 신선도 기준을 정하고 정상 휴지·평일 중단에서 경보를 시험한다",
          "Set calendar-specific freshness rules and test alerts for normal inactivity and weekday outages"
        ]
      ],
      "explanation": [
        "규칙 버전과 이유를 남기고 구 결함·신규 정상 사례로 회귀 검증한다. 검사 완화는 검증할 요구 변경이지 품질 해결 그 자체가 아니다",
        "Version the rule with rationale and regression-test old defects and newly valid cases. Relaxing a check is a requirement change to verify, not inherently a quality fix"
      ],
      "concept": "analytics-quality-frog/changing-a-quality-rule",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    }
  ]
} satisfies AuthoredLesson;
