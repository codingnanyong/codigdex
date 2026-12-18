import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "null, 경계값, 배치 범위, 백엔드 호환성, 적재 동시성 같은 경계 조건을 검증한 뒤에만 '통과'를 신뢰한다.",
    "Trust a 'pass' only after verifying edge cases: nulls, boundaries, batch scope, backend compatibility and load concurrency."
  ],
  "example": "| row | amount | currency |\n| 1   | 10     | KRW      |\n| 2   | NULL   | KRW      |\n| 3   | 0      | NULL     |",
  "questions": [
    {
      "prompt": [
        "새로 추가된 refund_amount 열이 모든 행에서 NULL이다. ExpectColumnValuesToBeBetween(min_value=0)만 있다면 결과와 조치는?",
        "A newly added refund_amount column is NULL in every row. Only ExpectColumnValuesToBeBetween(min_value=0) exists. What happens, and what should be done?"
      ],
      "choices": [
        [
          "평가할 null 아닌 값이 없어 통과할 수 있으므로, 필요하면 NotBeNull 계열 검사를 함께 둔다",
          "It can pass because there are no non-null values to evaluate; add a not-null check if values are required"
        ],
        [
          "모든 행이 unexpected로 실패한다",
          "It fails with every row unexpected"
        ],
        [
          "예외가 발생해 결과가 생성되지 않는다",
          "It raises an exception and produces no result"
        ],
        [
          "GX가 열을 0으로 채운 뒤 평가한다",
          "GX fills the column with 0 and then evaluates it"
        ]
      ],
      "explanation": [
        "범위 검사는 null을 건너뛰므로 전부 null이면 위반이 0개다. 이런 '빈 통과'를 막으려면 null 여부를 별도로 검사해야 한다.",
        "The range check skips nulls, so an all-null column has zero violations. A separate null check is needed to prevent this vacuous pass."
      ],
      "concept": "gx-all-null-column-pass",
      "reference": "https://greatexpectations.io/expectations/expect_column_values_to_not_be_null"
    },
    {
      "prompt": [
        "amount 10행: NULL 4개, 값 6개 중 1개가 범위를 벗어난다. ExpectColumnValuesToBeBetween에 mostly=0.85. 결과는?",
        "amount has 10 rows: 4 NULL, and 1 of the 6 non-null values is out of range. ExpectColumnValuesToBeBetween uses mostly=0.85. Outcome?"
      ],
      "choices": [
        [
          "실패: 평가된 6개 중 5개 성공(0.83)으로 0.85 미만",
          "Failure: 5 of 6 evaluated values pass (0.83), below 0.85"
        ],
        [
          "성공: 10행 중 unexpected는 1행(10%)뿐",
          "Success: only 1 of 10 rows (10%) is unexpected"
        ],
        [
          "실패: null을 실패로 세어 5/10",
          "Failure: nulls count as failures, giving 5/10"
        ],
        [
          "오류: null이 있으면 mostly를 쓸 수 없다",
          "Error: mostly cannot be used when nulls exist"
        ]
      ],
      "explanation": [
        "mostly 비율의 분모는 전체 행이 아니라 null이 아닌 값이다. 10행 기준으로 계산하면 통과로 착각하기 쉽다.",
        "The denominator for mostly is the non-null values, not all rows. Computing over 10 rows makes it look like a pass."
      ],
      "concept": "gx-mostly-nonnull-denominator",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/choose_a_result_format"
    },
    {
      "prompt": [
        "주문 상세 행 (order_id, line_no) = (1,1), (1,2), (2,1). 주문 하나에 여러 줄이 정상이다. 어떤 검사가 맞고 결과는?",
        "Order lines (order_id, line_no) = (1,1), (1,2), (2,1). Several lines per order are valid. Which check fits, and what does it return?"
      ],
      "choices": [
        [
          "ExpectCompoundColumnsToBeUnique(['order_id','line_no']) — 조합이 모두 달라 통과",
          "ExpectCompoundColumnsToBeUnique(['order_id','line_no']) — passes, every pair is distinct"
        ],
        [
          "ExpectColumnValuesToBeUnique('order_id') — 통과",
          "ExpectColumnValuesToBeUnique('order_id') — passes"
        ],
        [
          "ExpectColumnValuesToBeUnique('line_no') — 통과",
          "ExpectColumnValuesToBeUnique('line_no') — passes"
        ],
        [
          "ExpectCompoundColumnsToBeUnique(['order_id','line_no']) — order_id 1이 반복돼 실패",
          "ExpectCompoundColumnsToBeUnique(['order_id','line_no']) — fails because order_id 1 repeats"
        ]
      ],
      "explanation": [
        "키는 두 열의 조합이다. 단일 열 유일성은 order_id 1과 line_no 1이 반복되어 실패하며, 복합 검사는 열 하나가 반복돼도 조합이 다르면 통과한다.",
        "The key is the column pair. Single-column uniqueness fails because order_id 1 and line_no 1 repeat; the compound check passes because each combination differs even when one column repeats."
      ],
      "concept": "gx-compound-uniqueness",
      "reference": "https://greatexpectations.io/expectations/expect_compound_columns_to_be_unique"
    },
    {
      "prompt": [
        "열 [id, name, email]이 상류에서 [id, email, name]으로 순서만 바뀌었다. 어떤 검사가 실패하는가?",
        "Upstream reorders columns [id, name, email] to [id, email, name]; nothing else changes. Which check fails?"
      ],
      "choices": [
        [
          "ExpectTableColumnsToMatchOrderedList(['id','name','email'])",
          "ExpectTableColumnsToMatchOrderedList(['id','name','email'])"
        ],
        [
          "ExpectTableColumnsToMatchSet(['id','name','email'], exact_match=True)",
          "ExpectTableColumnsToMatchSet(['id','name','email'], exact_match=True)"
        ],
        [
          "ExpectColumnToExist('email')",
          "ExpectColumnToExist('email')"
        ],
        [
          "ExpectTableColumnCountToEqual(3)",
          "ExpectTableColumnCountToEqual(3)"
        ]
      ],
      "explanation": [
        "순서 목록 검사만 위치를 비교한다. 집합 검사는 같은 열이 모두 있으면 순서와 무관하게 통과하고, 존재·개수 검사도 변하지 않는다.",
        "Only the ordered-list check compares positions. The set check passes when the same columns exist in any order, and the existence and count checks are unaffected."
      ],
      "concept": "gx-column-order-vs-set",
      "reference": "https://greatexpectations.io/expectations/expect_table_columns_to_match_ordered_list"
    },
    {
      "prompt": [
        "postal_code 정규식은 country가 'KR'인 행에만 적용되도록 row condition을 걸었다. country='US', postal_code='94105'인 행은?",
        "A postal_code regex has a row condition so it applies only where country is 'KR'. What happens to a row with country='US', postal_code='94105'?"
      ],
      "choices": [
        [
          "조건 밖이라 이 Expectation에서 평가되지 않는다",
          "It is outside the condition, so this Expectation does not evaluate it"
        ],
        [
          "KR 형식이 아니므로 unexpected로 집계된다",
          "It is counted as unexpected because it is not in KR format"
        ],
        [
          "조건과 맞지 않아 Expectation 전체가 오류를 낸다",
          "The whole Expectation errors because the row does not match"
        ],
        [
          "자동으로 US 형식 정규식이 적용된다",
          "A US-format regex is applied automatically"
        ]
      ],
      "explanation": [
        "row condition은 평가 대상 행을 좁힌다. 조건 밖 행은 통과도 실패도 아니므로, US 행을 검사하려면 별도 Expectation이 필요하다.",
        "A row condition narrows the rows evaluated. Rows outside it neither pass nor fail, so US rows need their own Expectation."
      ],
      "concept": "gx-row-condition-scope",
      "reference": "https://docs.greatexpectations.io/docs/core/customize_expectations/expectation_row_conditions"
    },
    {
      "prompt": [
        "Checkpoint는 02:00에 시작하고 적재 작업은 02:20까지 행을 추가한다. 02:01 행 수 검사는 평소의 40%로 통과했다(min이 낮음). 안전한 수정은?",
        "A Checkpoint starts at 02:00 while the loader appends rows until 02:20. The 02:01 row-count check passed at 40% of usual volume (low min). What is the safe fix?"
      ],
      "choices": [
        [
          "적재 완료 후 검증을 트리거하거나 닫힌 파티션만 검증하고, 행 수 범위를 기대량에 맞춘다",
          "Trigger validation after the load completes, or validate only closed partitions, and align row-count bounds with expected volume"
        ],
        [
          "Checkpoint를 01:00으로 당긴다",
          "Move the Checkpoint earlier to 01:00"
        ],
        [
          "mostly=0.4를 모든 Expectation에 추가한다",
          "Add mostly=0.4 to every Expectation"
        ],
        [
          "행 수 검사를 제거한다",
          "Remove the row-count check"
        ]
      ],
      "explanation": [
        "쓰기 중인 데이터를 검증하면 결과가 부분 데이터에 대한 것이 된다. 실행 순서를 보장하는 것이 핵심이며, 더 이르게 돌리면 문제가 커진다.",
        "Validating data that is still being written yields results about partial data. The key is guaranteeing ordering; running earlier makes it worse."
      ],
      "concept": "gx-validate-after-load",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/run_a_checkpoint"
    },
    {
      "prompt": [
        "pandas DataFrame용으로 ExpectColumnValuesToBeOfType(column='qty', type_='int64')를 작성했다. 같은 Suite를 PostgreSQL 테이블에 재사용하려 한다. 확인할 점은?",
        "ExpectColumnValuesToBeOfType(column='qty', type_='int64') was written for a pandas DataFrame. You want to reuse the Suite on a PostgreSQL table. What must be checked?"
      ],
      "choices": [
        [
          "type_ 이름은 백엔드별이므로 SQL 백엔드의 타입 이름에 맞는지 확인한다",
          "type_ names are backend-specific, so confirm the name matches the SQL backend's type names"
        ],
        [
          "타입 이름은 모든 백엔드에서 같으므로 확인할 것이 없다",
          "Type names are identical on every backend, so nothing needs checking"
        ],
        [
          "SQL에서는 타입 검사가 항상 통과한다",
          "Type checks always pass on SQL"
        ],
        [
          "PostgreSQL에는 GX를 연결할 수 없다",
          "GX cannot connect to PostgreSQL"
        ]
      ],
      "explanation": [
        "pandas는 dtype 이름을, SQL 백엔드는 데이터베이스 타입 이름을 쓴다. 이름이 맞지 않으면 실제 데이터가 정상이어도 실패할 수 있다.",
        "pandas uses dtype names while SQL backends use database type names. A mismatched name can fail even when the data is fine."
      ],
      "concept": "gx-type-backend-compat",
      "reference": "https://greatexpectations.io/expectations/expect_column_values_to_be_of_type"
    },
    {
      "prompt": [
        "score = [0, 0, 100, 100], ExpectColumnMeanToBeBetween(min_value=40, max_value=60)만 있다. 정책은 '각 점수는 20~80'이다. 판단은?",
        "score = [0, 0, 100, 100] with only ExpectColumnMeanToBeBetween(min_value=40, max_value=60). The policy says each score must be 20-80. Judgment?"
      ],
      "choices": [
        [
          "평균 50으로 통과하지만 모든 값이 정책을 위반하므로 행 단위 Between이 필요하다",
          "It passes with a mean of 50, yet every value violates the policy, so a row-level Between check is needed"
        ],
        [
          "평균 검사가 개별 값 위반 4개를 보고한다",
          "The mean check reports four row-level violations"
        ],
        [
          "평균 50은 범위 밖이라 실패한다",
          "A mean of 50 is outside the range, so it fails"
        ],
        [
          "집계 Expectation은 0을 무시해 평균 100으로 실패한다",
          "Aggregate Expectations ignore 0, so the mean is 100 and it fails"
        ]
      ],
      "explanation": [
        "집계 Expectation은 통계량 하나를 비교할 뿐 개별 행을 보고하지 않는다. 극단값이 서로 상쇄되면 집계만으로는 행 위반을 놓친다.",
        "Aggregate Expectations compare one statistic and do not report individual rows. When extremes cancel out, aggregates alone miss row violations."
      ],
      "concept": "gx-aggregate-vs-row-level",
      "reference": "https://greatexpectations.io/expectations/expect_column_mean_to_be_between"
    },
    {
      "prompt": [
        "pandas에서 grade 열이 CSV에서 문자열 '1', '2'로 읽혔다. ExpectColumnValuesToBeInSet(value_set=[1, 2])의 결과는?",
        "In pandas, a grade column was read from CSV as strings '1' and '2'. What does ExpectColumnValuesToBeInSet(value_set=[1, 2]) return?"
      ],
      "choices": [
        [
          "실패: 문자열 '1'은 정수 1과 같은 값이 아니다",
          "Failure: the string '1' is not equal to the integer 1"
        ],
        [
          "성공: GX가 자동으로 형 변환한다",
          "Success: GX converts types automatically"
        ],
        [
          "성공: 값의 표시 모양만 비교한다",
          "Success: only the displayed text is compared"
        ],
        [
          "오류: value_set에는 문자열만 쓸 수 있다",
          "Error: value_set accepts only strings"
        ]
      ],
      "explanation": [
        "멤버십은 값의 동등성으로 판단하며 '1'과 1은 다른 타입이다. 읽기 단계에서 타입을 맞추거나 value_set을 실제 타입에 맞게 써야 한다.",
        "Membership uses value equality, and '1' and 1 are different types. Align the type when reading, or write value_set in the actual type."
      ],
      "concept": "gx-value-type-mismatch",
      "reference": "https://greatexpectations.io/expectations/expect_column_values_to_be_in_set"
    },
    {
      "prompt": [
        "email 열 검사 결과가 전사 공개 Data Docs에 게시된다. 결과에 실제 이메일 샘플이 남지 않게 하려면 어떤 result_format이 맞는가?",
        "Results of an email-column check are published to company-wide Data Docs. Which result_format keeps actual email samples out of the results?"
      ],
      "choices": [
        [
          "BOOLEAN_ONLY",
          "BOOLEAN_ONLY"
        ],
        [
          "BASIC",
          "BASIC"
        ],
        [
          "SUMMARY",
          "SUMMARY"
        ],
        [
          "COMPLETE",
          "COMPLETE"
        ]
      ],
      "explanation": [
        "BOOLEAN_ONLY는 성공 여부만 돌려준다. BASIC도 일부 unexpected 값 샘플을 포함하므로 '기본이라 안전하다'고 생각하면 틀린다.",
        "BOOLEAN_ONLY returns only success. BASIC still includes a sample of unexpected values, so assuming 'basic means safe' is wrong."
      ],
      "concept": "gx-result-format-privacy",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/choose_a_result_format"
    }
  ]
} satisfies AuthoredLesson;
