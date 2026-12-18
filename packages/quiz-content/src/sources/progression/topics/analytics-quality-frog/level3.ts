import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "데이터 검사와 신선도: 관측 증거로 가능한 원인을 좁힌다.",
    "Data tests and freshness: Narrow explanations using observed evidence."
  ],
  "example": "unique + not_null + relationships + accepted_values\nfreshness: now - loaded_at <= agreed threshold\ninspect failing rows and affected partitions",
  "questions": [
    {
      "prompt": [
        "행 수는 1000, 고유 주문 키는 990이다. 무엇이 확인되는가?",
        "There are 1000 rows and 990 distinct order keys. What is established?"
      ],
      "choices": [
        [
          "행당 주문 키 유일성은 충족되지 않는다",
          "Order-key uniqueness per row is not satisfied"
        ],
        [
          "1000행이면 키는 유일하다",
          "1000 rows imply unique keys"
        ],
        [
          "고유 수 990은 중복 0을 뜻한다",
          "990 distinct keys means zero duplication"
        ],
        [
          "모든 중복이 같은 payload임이 확정됐다",
          "All duplicates are proven identical in payload"
        ]
      ],
      "explanation": [
        "행당 주문 키 유일성은 충족되지 않는다. 유일성은 열 자료형이나 전체 행 수와 다른 조건이다",
        "Order-key uniqueness per row is not satisfied. Uniqueness differs from column type or total row count"
      ],
      "concept": "analytics-quality-frog/uniqueness-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "유일성은 통과했지만 키 null이 있다. 무엇이 드러나는가?",
        "Uniqueness passes but null keys exist. What is evident?"
      ],
      "choices": [
        [
          "유일성 통과가 필수값 존재를 보장하지 않는다",
          "Passing uniqueness does not guarantee required values exist"
        ],
        [
          "필수값 조건도 자동 충족됐다",
          "The required-value condition was automatically satisfied"
        ],
        [
          "유일성 실패가 곧 null을 의미한다",
          "Uniqueness failure means null"
        ],
        [
          "null은 키 계약과 무관하다",
          "Null is unrelated to the key contract"
        ]
      ],
      "explanation": [
        "유일성 통과가 필수값 존재를 보장하지 않는다. not-null은 빈 문자열까지 자동 금지하는 규칙은 아니다",
        "Passing uniqueness does not guarantee required values exist. Not-null does not automatically prohibit empty strings"
      ],
      "concept": "analytics-quality-frog/not-null-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "주문은 먼저 적재되고 고객은 10분 늦는다. 일시적 고아 키의 해석은?",
        "Orders load first and customers ten minutes later. How should temporary orphan keys be interpreted?"
      ],
      "choices": [
        [
          "적재 시차인지 실제 누락인지 구분해야 한다",
          "Distinguish load-order delay from actual missing references"
        ],
        [
          "고객이 영구 삭제됐음이 확정됐다",
          "Permanent customer deletion is established"
        ],
        [
          "일시 고아도 항상 허용된다",
          "Temporary orphans are always acceptable"
        ],
        [
          "적재 순서는 관계 검사와 무관하다",
          "Load order is irrelevant to relationship checks"
        ]
      ],
      "explanation": [
        "적재 시차인지 실제 누락인지 구분해야 한다. 관계 실패는 대상 누락을 보여 주지만 원인이 삭제인지 지연인지는 따로 조사한다",
        "Distinguish load-order delay from actual missing references. Relationship failure shows a missing target; deletion versus delay needs separate investigation"
      ],
      "concept": "analytics-quality-frog/relationship-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "새 상태만 검사 실패하고 원천 계약은 어제 변경됐다. 무엇을 조사할까?",
        "Only the new status fails and the source contract changed yesterday. What needs investigation?"
      ],
      "choices": [
        [
          "새 범주 도입과 하위 모델 계약의 불일치를 확인한다",
          "Check mismatch between the new category and downstream contracts"
        ],
        [
          "새 범주는 원천 결함으로 확정됐다",
          "The new category is proven a source defect"
        ],
        [
          "하위 모델은 자동으로 새 의미를 안다",
          "Downstream models automatically know its meaning"
        ],
        [
          "실패는 계약 변경과 무관하다",
          "Failure is unrelated to the contract change"
        ]
      ],
      "explanation": [
        "새 범주 도입과 하위 모델 계약의 불일치를 확인한다. 검사 목록을 늘리는 것만으로 새 범주의 업무 의미가 정의되지는 않는다",
        "Check mismatch between the new category and downstream contracts. Extending an accepted-values list does not define the new category's business meaning"
      ],
      "concept": "analytics-quality-frog/accepted-values-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "모든 값이 숫자지만 수량 -5가 있다. 무엇이 부족한가?",
        "All values are numeric but quantity includes -5. What is missing?"
      ],
      "choices": [
        [
          "자료형 외의 업무 범위 검사가 부족하다",
          "Business-range validation beyond type checking is missing"
        ],
        [
          "숫자 형식 검사가 업무 범위도 보장한다",
          "Numeric-type validation guarantees business range"
        ],
        [
          "음수는 어떤 거래에서도 불가능하다",
          "Negative values are impossible for all transactions"
        ],
        [
          "수량 -5는 null과 같다",
          "Quantity -5 is equivalent to null"
        ]
      ],
      "explanation": [
        "자료형 외의 업무 범위 검사가 부족하다. 범위 규칙은 업무 조건을 반영해야 정상 반품을 오류로 보지 않는다",
        "Business-range validation beyond type checking is missing. Ranges must reflect business conditions to avoid treating valid returns as errors"
      ],
      "concept": "analytics-quality-frog/range-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "쿼리는 성공하지만 loaded_at 최대값은 이틀 전이다. 무엇이 확인되는가?",
        "The query succeeds but maximum loaded_at is two days old. What is established?"
      ],
      "choices": [
        [
          "쿼리 성공이 최신 자료 제공을 증명하지 못한다",
          "Query success does not prove fresh data delivery"
        ],
        [
          "쿼리 성공이 최근 갱신을 증명한다",
          "Query success proves a recent update"
        ],
        [
          "자료형 통과가 신선도를 증명한다",
          "Type checks prove freshness"
        ],
        [
          "최대 loaded_at은 적재와 무관하다",
          "Maximum loaded_at is unrelated to loading"
        ]
      ],
      "explanation": [
        "쿼리 성공이 최신 자료 제공을 증명하지 못한다. 신선도 임계값은 합의된 적재 일정에 맞춰야 한다",
        "Query success does not prove fresh data delivery. Freshness thresholds should match the agreed loading schedule"
      ],
      "concept": "analytics-quality-frog/source-freshness",
      "reference": "https://docs.getdbt.com/docs/deploy/source-freshness"
    },
    {
      "prompt": [
        "최신 시각은 정상인데 중간 한 시간 파티션이 없다. 무엇이 드러나는가?",
        "The latest timestamp is current but a middle-hour partition is missing. What is evident?"
      ],
      "choices": [
        [
          "최대 시각 신선도만으로 완전성을 보장하지 못한다",
          "Maximum-timestamp freshness alone does not guarantee completeness"
        ],
        [
          "최대 시각이 최신이면 누락은 없다",
          "A current maximum timestamp means no omissions"
        ],
        [
          "중간 파티션은 집계와 무관하다",
          "Middle partitions are irrelevant to aggregates"
        ],
        [
          "신선도 통과가 모든 기간 도착을 증명한다",
          "Passing freshness proves all windows arrived"
        ]
      ],
      "explanation": [
        "최대 시각 신선도만으로 완전성을 보장하지 못한다. 건수 차이는 필터·중복·누락을 나눠 조사해야 한다",
        "Maximum-timestamp freshness alone does not guarantee completeness. Count differences need investigation of filters, duplicates and omissions separately"
      ],
      "concept": "analytics-quality-frog/completeness-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "100만 행 중 3행이 실패했다. 모든 자료가 틀렸다고 단정 가능한가?",
        "Three rows fail out of one million. Can all data be declared invalid?"
      ],
      "choices": [
        [
          "아니다. 실패 범위와 의존 영향을 따로 확인해야 한다",
          "No; failure scope and dependency impact need separate checking"
        ],
        [
          "전체 자료가 잘못됐음이 확정됐다",
          "All data are proven invalid"
        ],
        [
          "3행이므로 업무 영향도 반드시 작다",
          "Three rows necessarily mean small impact"
        ],
        [
          "실패 범위 조사는 불필요하다",
          "Failure-scope investigation is unnecessary"
        ]
      ],
      "explanation": [
        "아니다. 실패 범위와 의존 영향을 따로 확인해야 한다. 작은 실패 건수도 업무 영향이 작다는 뜻은 아니다",
        "No; failure scope and dependency impact need separate checking. Few failing rows do not imply little business impact"
      ],
      "concept": "analytics-quality-frog/investigating-failing-rows",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "CI에는 실패가 보이나 스케줄러는 모델을 발행했다. 진단은?",
        "CI shows failure but the scheduler published the model. What is supported?"
      ],
      "choices": [
        [
          "검사 결과와 발행 의존 관계가 분리돼 있다",
          "Test results are disconnected from publication dependencies"
        ],
        [
          "검사 존재가 발행 차단을 증명한다",
          "A test's existence proves publication blocking"
        ],
        [
          "CI 실패와 스케줄러는 자동 동기화됐다",
          "CI failure and scheduler were automatically synchronized"
        ],
        [
          "발행은 품질 통과를 증명한다",
          "Publication proves quality passed"
        ]
      ],
      "explanation": [
        "검사 결과와 발행 의존 관계가 분리돼 있다. 검사 존재 자체가 관문의 집행을 뜻하지 않는다",
        "Test results are disconnected from publication dependencies. Having a test does not mean its gate is enforced"
      ],
      "concept": "analytics-quality-frog/data-quality-gate",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "범위 확장 뒤 실패는 0이나 잘못된 값이 남았다. 무엇이 확인되는가?",
        "Failures drop to zero after widening but invalid values remain. What is established?"
      ],
      "choices": [
        [
          "검사 통과가 실제 품질 개선을 뜻하지 않았다",
          "Passing the relaxed test did not establish improved data quality"
        ],
        [
          "실패 0이 실제 품질 개선을 증명한다",
          "Zero failures prove improved quality"
        ],
        [
          "잘못된 값은 검사 완화로 정상화된다",
          "Relaxing checks makes invalid values correct"
        ],
        [
          "규칙 변경은 업무 의미와 무관하다",
          "Rule changes are unrelated to business meaning"
        ]
      ],
      "explanation": [
        "검사 통과가 실제 품질 개선을 뜻하지 않았다. 검사 완화는 검증할 요구 변경이지 품질 해결 그 자체가 아니다",
        "Passing the relaxed test did not establish improved data quality. Relaxing a check is a requirement change to verify, not inherently a quality fix"
      ],
      "concept": "analytics-quality-frog/changing-a-quality-rule",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    }
  ]
} satisfies AuthoredLesson;
