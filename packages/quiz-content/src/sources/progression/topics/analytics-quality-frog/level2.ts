import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "데이터 검사와 신선도: 구체적인 입력으로 결과를 예측한다.",
    "Data tests and freshness: Predict results from concrete inputs."
  ],
  "example": "unique + not_null + relationships + accepted_values\nfreshness: now - loaded_at <= agreed threshold\ninspect failing rows and affected partitions",
  "questions": [
    {
      "prompt": [
        "키가 [A,A,B]다. 유일성 조건은?",
        "Keys are [A,A,B]. What is the uniqueness result?"
      ],
      "choices": [
        [
          "A가 중복되어 실패한다",
          "It fails because A is duplicated"
        ],
        [
          "세 행이니 자동 통과한다",
          "It passes automatically because there are three rows"
        ],
        [
          "A와 B 두 종류니 중복이 없다",
          "Two categories mean no duplicates"
        ],
        [
          "문자열 키는 유일성 대상이 아니다",
          "String keys do not need uniqueness"
        ]
      ],
      "explanation": [
        "A가 중복되어 실패한다. 유일성은 열 자료형이나 전체 행 수와 다른 조건이다",
        "It fails because A is duplicated. Uniqueness differs from column type or total row count"
      ],
      "concept": "analytics-quality-frog/uniqueness-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "필수 order_id가 null인 행이 있다. 필요한 검사는?",
        "A required order_id is null. Which check is needed?"
      ],
      "choices": [
        [
          "order_id의 not-null 검사다",
          "A not-null check on order_id"
        ],
        [
          "고유값 수만 검사한다",
          "Check only distinct count"
        ],
        [
          "최댓값만 검사한다",
          "Check only the maximum value"
        ],
        [
          "행 수만 검사한다",
          "Check only row count"
        ]
      ],
      "explanation": [
        "order_id의 not-null 검사다. not-null은 빈 문자열까지 자동 금지하는 규칙은 아니다",
        "A not-null check on order_id. Not-null does not automatically prohibit empty strings"
      ],
      "concept": "analytics-quality-frog/not-null-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "주문 customer_id=C9인데 고객 테이블에 C9가 없다. 결과는?",
        "An order has customer_id=C9 but customers contain no C9. What follows?"
      ],
      "choices": [
        [
          "참조 관계 검사 실패 대상이다",
          "It is a relationship-test failure"
        ],
        [
          "키 자료형이 같으니 통과한다",
          "Matching key types make it pass"
        ],
        [
          "주문이 존재하니 관계도 유효하다",
          "An existing order makes the relationship valid"
        ],
        [
          "대상 고객 존재 여부는 검사하지 않는다",
          "Do not check target-customer existence"
        ]
      ],
      "explanation": [
        "참조 관계 검사 실패 대상이다. 관계 실패는 대상 누락을 보여 주지만 원인이 삭제인지 지연인지는 따로 조사한다",
        "It is a relationship-test failure. Relationship failure shows a missing target; deletion versus delay needs separate investigation"
      ],
      "concept": "analytics-quality-frog/relationship-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "상태는 paid 또는 cancelled만 허용한다. pending 행은?",
        "Only paid or cancelled is allowed. What about a pending row?"
      ],
      "choices": [
        [
          "현재 허용값 검사에서 실패한다",
          "It fails the current accepted-values check"
        ],
        [
          "문자열이니 허용된다",
          "It is allowed because it is a string"
        ],
        [
          "새 범주면 규칙도 자동 확장된다",
          "New categories automatically extend the rule"
        ],
        [
          "상태가 null이 아니니 통과한다",
          "It passes because status is not null"
        ]
      ],
      "explanation": [
        "현재 허용값 검사에서 실패한다. 검사 목록을 늘리는 것만으로 새 범주의 업무 의미가 정의되지는 않는다",
        "It fails the current accepted-values check. Extending an accepted-values list does not define the new category's business meaning"
      ],
      "concept": "analytics-quality-frog/accepted-values-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "할인율 허용 구간은 0–1이다. 1.3은?",
        "Discount rate must be from zero to one. What about 1.3?"
      ],
      "choices": [
        [
          "허용 범위를 벗어난다",
          "It is outside the allowed range"
        ],
        [
          "형식이 숫자니 통과한다",
          "It passes because it is numeric"
        ],
        [
          "1로 조용히 바꾸고 원본을 버린다",
          "Silently clamp to one and discard the source"
        ],
        [
          "행 수가 맞으니 허용한다",
          "Accept it because row count matches"
        ]
      ],
      "explanation": [
        "허용 범위를 벗어난다. 범위 규칙은 업무 조건을 반영해야 정상 반품을 오류로 보지 않는다",
        "It is outside the allowed range. Ranges must reflect business conditions to avoid treating valid returns as errors"
      ],
      "concept": "analytics-quality-frog/range-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "현재 12시, 마지막 적재 10시, 허용 지연 1시간이다. 판단은?",
        "It is 12:00, latest load is 10:00 and allowed delay is one hour. What follows?"
      ],
      "choices": [
        [
          "신선도 조건을 위반했다",
          "The freshness condition is violated"
        ],
        [
          "2시간은 1시간 한도 안이다",
          "Two hours is within the one-hour limit"
        ],
        [
          "쿼리 가능하면 신선하다",
          "It is fresh if queryable"
        ],
        [
          "날짜가 같으니 무조건 통과한다",
          "It passes merely because the date matches"
        ]
      ],
      "explanation": [
        "신선도 조건을 위반했다. 신선도 임계값은 합의된 적재 일정에 맞춰야 한다",
        "The freshness condition is violated. Freshness thresholds should match the agreed loading schedule"
      ],
      "concept": "analytics-quality-frog/source-freshness",
      "reference": "https://docs.getdbt.com/docs/deploy/source-freshness"
    },
    {
      "prompt": [
        "원천 100건, 대상 95건이며 같은 필터다. 무엇을 조사할까?",
        "Source has 100 rows and target 95 under identical filters. What needs investigation?"
      ],
      "choices": [
        [
          "누락된 5건의 식별자와 적재 경로를 대조한다",
          "Reconcile the five missing identities and loading path"
        ],
        [
          "부족한 수만큼 임의 행을 만든다",
          "Create arbitrary rows to match the count"
        ],
        [
          "필터를 바꿔 숫자만 맞춘다",
          "Change filters solely to match counts"
        ],
        [
          "행 수 차이만 보고 원인을 확정한다",
          "Declare the cause from counts alone"
        ]
      ],
      "explanation": [
        "누락된 5건의 식별자와 적재 경로를 대조한다. 건수 차이는 필터·중복·누락을 나눠 조사해야 한다",
        "Reconcile the five missing identities and loading path. Count differences need investigation of filters, duplicates and omissions separately"
      ],
      "concept": "analytics-quality-frog/completeness-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "검사 실패 10행이 모두 같은 날짜다. 다음 조사는?",
        "Ten failing rows all share one date. What should be investigated next?"
      ],
      "choices": [
        [
          "해당 날짜의 입력·변환과 영향받은 지표를 추적한다",
          "Trace that date's inputs, transformations and affected metrics"
        ],
        [
          "실패 건수만 전체에 곱한다",
          "Multiply failures across the entire dataset"
        ],
        [
          "검사 이름만 보고 전량 삭제한다",
          "Delete all data based only on the test name"
        ],
        [
          "집중된 날짜를 이유 없이 제외한다",
          "Exclude the clustered date without investigation"
        ]
      ],
      "explanation": [
        "해당 날짜의 입력·변환과 영향받은 지표를 추적한다. 작은 실패 건수도 업무 영향이 작다는 뜻은 아니다",
        "Trace that date's inputs, transformations and affected metrics. Few failing rows do not imply little business impact"
      ],
      "concept": "analytics-quality-frog/investigating-failing-rows",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "필수 검사 실패 뒤 대시보드를 갱신했다. 필요한 변경은?",
        "A dashboard refreshed after a required test failed. What should change?"
      ],
      "choices": [
        [
          "실패를 발행 차단 조건으로 연결한다",
          "Wire the failure to block publication"
        ],
        [
          "필수 실패를 표시만 하고 발행한다",
          "Show the required failure but publish"
        ],
        [
          "발행 후 검사 결과를 지운다",
          "Erase test results after publishing"
        ],
        [
          "대시보드 새로고침을 성공 기준으로 삼는다",
          "Use dashboard refresh as acceptance"
        ]
      ],
      "explanation": [
        "실패를 발행 차단 조건으로 연결한다. 검사 존재 자체가 관문의 집행을 뜻하지 않는다",
        "Wire the failure to block publication. Having a test does not mean its gate is enforced"
      ],
      "concept": "analytics-quality-frog/data-quality-gate",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "품질 실패를 없애려고 허용 범위를 무조건 넓힌다. 먼저 할 일은?",
        "A range is widened merely to remove failures. What should come first?"
      ],
      "choices": [
        [
          "실패가 오류인지 합법적 업무 변화인지 확인한다",
          "Determine whether failures are defects or legitimate business changes"
        ],
        [
          "실패값을 전부 정상으로 재분류한다",
          "Reclassify all failing values as valid"
        ],
        [
          "검사 자체를 삭제한다",
          "Delete the test"
        ],
        [
          "허용 범위를 검증 없이 최대화한다",
          "Maximize the allowed range without verification"
        ]
      ],
      "explanation": [
        "실패가 오류인지 합법적 업무 변화인지 확인한다. 검사 완화는 검증할 요구 변경이지 품질 해결 그 자체가 아니다",
        "Determine whether failures are defects or legitimate business changes. Relaxing a check is a requirement change to verify, not inherently a quality fix"
      ],
      "concept": "analytics-quality-frog/changing-a-quality-rule",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    }
  ]
} satisfies AuthoredLesson;
