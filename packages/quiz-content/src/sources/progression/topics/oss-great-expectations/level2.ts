import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 예시와 설정, 숫자로 Expectation과 Checkpoint 실행 결과를 예측한다.",
    "Predict Expectation and Checkpoint outcomes from small examples, configurations and numbers."
  ],
  "example": "ages = [5, 17, 30, None, 120]\nExpectColumnValuesToBeBetween(column='age', min_value=0, max_value=100, mostly=0.75)\n# non-null: 4, unexpected: 1 (120) -> 3/4 = 0.75 -> success",
  "questions": [
    {
      "prompt": [
        "값 [0, 50, 100], ExpectColumnValuesToBeBetween(min_value=0, max_value=100, strict_max=True). 예상 외(unexpected) 값은?",
        "Values [0, 50, 100] with ExpectColumnValuesToBeBetween(min_value=0, max_value=100, strict_max=True). Which values are unexpected?"
      ],
      "choices": [
        [
          "100만",
          "Only 100"
        ],
        [
          "없음",
          "None of them"
        ],
        [
          "0과 100",
          "Both 0 and 100"
        ],
        [
          "0만",
          "Only 0"
        ]
      ],
      "explanation": [
        "경계는 기본적으로 포함이다. strict_max=True로 상한만 배타적이 되어 100이 실패하고, strict_min이 없으므로 0은 통과한다.",
        "Bounds are inclusive by default. strict_max=True makes only the upper bound exclusive, so 100 fails while 0 still passes because strict_min is not set."
      ],
      "concept": "gx-between-strict-bounds",
      "reference": "https://greatexpectations.io/expectations/expect_column_values_to_be_between"
    },
    {
      "prompt": [
        "email 열의 null 아닌 값 10개 중 9개가 정규식에 맞는다. mostly=0.9로 설정했다면 결과는?",
        "Ten non-null email values; 9 match the regex. With mostly=0.9, what is the outcome?"
      ],
      "choices": [
        [
          "성공: 9/10 = 0.9가 mostly 기준을 충족한다",
          "Success: 9/10 = 0.9 meets the mostly threshold"
        ],
        [
          "실패: 값 하나라도 틀리면 실패한다",
          "Failure: any single mismatch fails the Expectation"
        ],
        [
          "실패: 비율이 0.9를 초과해야 한다",
          "Failure: the ratio must exceed 0.9"
        ],
        [
          "설정 오류: mostly는 90처럼 백분율로 써야 한다",
          "Configuration error: mostly must be a percentage such as 90"
        ]
      ],
      "explanation": [
        "mostly는 0~1 사이 비율이며 성공 비율이 그 값 이상이면 통과한다. mostly를 쓰면 '하나라도 틀리면 실패' 규칙이 완화된다.",
        "mostly is a fraction from 0 to 1, and the Expectation passes when the success ratio is at least that value. Setting mostly relaxes the 'any mismatch fails' rule."
      ],
      "concept": "gx-mostly-threshold",
      "reference": "https://docs.greatexpectations.io/docs/core/define_expectations/create_an_expectation"
    },
    {
      "prompt": [
        "age = [5, 17, None, None, 40], ExpectColumnValuesToBeBetween(min_value=0, max_value=100), mostly 없음. 결과는?",
        "age = [5, 17, None, None, 40] with ExpectColumnValuesToBeBetween(min_value=0, max_value=100) and no mostly. What is the outcome?"
      ],
      "choices": [
        [
          "성공: 이 검사는 null을 평가하지 않는다",
          "Success: this check does not evaluate nulls"
        ],
        [
          "실패: null 2개가 unexpected로 집계된다",
          "Failure: the two nulls count as unexpected"
        ],
        [
          "실패: 전체 5행 중 3행만 평가되어 부족하다",
          "Failure: only 3 of 5 rows were evaluated"
        ],
        [
          "오류: 숫자 범위 검사에 null이 있으면 예외가 난다",
          "Error: nulls in a numeric range check raise an exception"
        ]
      ],
      "explanation": [
        "열 값 단위 Expectation은 null을 건너뛰고 나머지만 평가한다. null을 잡으려면 ExpectColumnValuesToNotBeNull을 따로 둬야 한다.",
        "Column-map Expectations skip nulls and evaluate the remaining values. To catch nulls, add ExpectColumnValuesToNotBeNull separately."
      ],
      "concept": "gx-null-handling-map-expectations",
      "reference": "https://greatexpectations.io/expectations/expect_column_values_to_be_between"
    },
    {
      "prompt": [
        "status = ['paid', 'PAID', 'refunded'], ExpectColumnValuesToBeInSet(value_set=['paid', 'refunded']). 결과는?",
        "status = ['paid', 'PAID', 'refunded'] with ExpectColumnValuesToBeInSet(value_set=['paid', 'refunded']). What is the outcome?"
      ],
      "choices": [
        [
          "실패: 'PAID'가 집합에 정확히 일치하지 않는다",
          "Failure: 'PAID' is not an exact member of the set"
        ],
        [
          "성공: 집합 비교는 대소문자를 무시한다",
          "Success: set membership ignores letter case"
        ],
        [
          "실패: 세 값이 모두 unexpected다",
          "Failure: all three values are unexpected"
        ],
        [
          "성공: value_set은 중복 값만 검사한다",
          "Success: value_set only checks for duplicates"
        ]
      ],
      "explanation": [
        "value_set 멤버십은 값의 정확한 일치로 판정한다. 대소문자 정규화가 필요하면 데이터나 규칙을 명시적으로 맞춰야 한다.",
        "value_set membership is judged by exact value equality. If case normalization is needed, align the data or the rule explicitly."
      ],
      "concept": "gx-value-set-exact-match",
      "reference": "https://greatexpectations.io/expectations/expect_column_values_to_be_in_set"
    },
    {
      "prompt": [
        "상류 장애로 배치가 0행이다. ExpectTableRowCountToBeBetween(min_value=1000, max_value=None)의 결과는?",
        "An upstream outage leaves the batch with 0 rows. What does ExpectTableRowCountToBeBetween(min_value=1000, max_value=None) return?"
      ],
      "choices": [
        [
          "실패: 관측값 0이 최솟값 1000보다 작다",
          "Failure: the observed 0 is below the minimum of 1000"
        ],
        [
          "성공: 빈 배치에는 위반할 행이 없다",
          "Success: an empty batch has no rows to violate"
        ],
        [
          "오류: max_value가 None이면 실행할 수 없다",
          "Error: it cannot run with max_value=None"
        ],
        [
          "성공: 행 수 검사는 빈 테이블을 건너뛴다",
          "Success: row-count checks skip empty tables"
        ]
      ],
      "explanation": [
        "테이블 수준 Expectation은 행 수 자체를 관측값으로 비교한다. max_value=None은 상한이 없다는 뜻일 뿐 오류가 아니다.",
        "A table-level Expectation compares the row count itself as the observed value. max_value=None just means no upper bound; it is not an error."
      ],
      "concept": "gx-table-row-count",
      "reference": "https://greatexpectations.io/expectations/expect_table_row_count_to_be_between"
    },
    {
      "prompt": [
        "order_date 기준 월 단위 Batch Definition을 batch_parameters={'year': 2026, 'month': 11}로 실행했다. 검증되는 행은?",
        "A monthly Batch Definition on order_date runs with batch_parameters={'year': 2026, 'month': 11}. Which rows are validated?"
      ],
      "choices": [
        [
          "2026년 11월에 해당하는 행만",
          "Only rows in November 2026"
        ],
        [
          "2026년 11월까지의 모든 행",
          "All rows up to and including November 2026"
        ],
        [
          "2026년의 모든 행",
          "All rows in 2026"
        ],
        [
          "파라미터와 무관하게 가장 최근 달의 행",
          "The latest month's rows, regardless of the parameters"
        ]
      ],
      "explanation": [
        "월 단위 분할에서 batch_parameters는 특정 연·월 하나의 배치를 고른다. 누적 범위가 아니므로 이전 달은 포함되지 않는다.",
        "With monthly partitioning, batch_parameters select one batch for a specific year and month. It is not cumulative, so earlier months are excluded."
      ],
      "concept": "gx-batch-parameters",
      "reference": "https://docs.greatexpectations.io/docs/core/connect_to_data/sql_data/"
    },
    {
      "prompt": [
        "Checkpoint에 Validation Definition이 두 개다. 첫째는 성공, 둘째는 실패했다. Checkpoint 결과는?",
        "A Checkpoint runs two Validation Definitions: the first passes, the second fails. What is the Checkpoint result?"
      ],
      "choices": [
        [
          "전체 success는 false이며, 각 검증 결과에서 어느 쪽이 실패했는지 볼 수 있다",
          "Overall success is false, and the per-validation results show which one failed"
        ],
        [
          "다수가 아니므로 전체 success는 true다",
          "Overall success is true because failure is not the majority"
        ],
        [
          "첫 번째 검증 결과만 반영되어 true다",
          "Only the first validation counts, so it is true"
        ],
        [
          "첫 검증 뒤 실행이 멈춰 두 번째는 결과가 없다",
          "Execution stops after the first validation, so the second has no result"
        ]
      ],
      "explanation": [
        "Checkpoint의 전체 성공은 포함된 모든 검증이 성공해야 true다. 각 검증 결과는 따로 남으므로 실패한 쪽을 특정할 수 있다.",
        "A Checkpoint succeeds overall only if every included validation succeeds. Each validation's result is kept separately, so the failing one can be identified."
      ],
      "concept": "gx-checkpoint-overall-success",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/run_a_checkpoint"
    },
    {
      "prompt": [
        "실패한 값만이 아니라 어떤 order_id 행이 실패했는지 알아야 한다. 어떤 결과 형식 설정이 맞을까?",
        "You need to know which order_id rows failed, not just the failing values. Which result format setting fits?"
      ],
      "choices": [
        [
          "COMPLETE에 unexpected_index_column_names=['order_id']를 지정",
          "COMPLETE with unexpected_index_column_names=['order_id']"
        ],
        [
          "BOOLEAN_ONLY",
          "BOOLEAN_ONLY"
        ],
        [
          "BASIC의 partial_unexpected_list만 사용",
          "BASIC, relying on partial_unexpected_list"
        ],
        [
          "result_format 없이 Data Docs 색상으로 판단",
          "No result_format; judge from Data Docs colors"
        ]
      ],
      "explanation": [
        "행을 식별하려면 실패 행의 식별 열을 돌려받아야 한다. BOOLEAN_ONLY는 성공 여부만, BASIC은 값 일부 샘플만 주므로 행을 특정할 수 없다.",
        "Identifying rows requires returning an identifier column for failing rows. BOOLEAN_ONLY gives only success and BASIC gives only a sample of values, so neither pinpoints rows."
      ],
      "concept": "gx-result-format-unexpected-index",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/choose_a_result_format"
    },
    {
      "prompt": [
        "order_id = [101, 102, 102, 103], ExpectColumnValuesToBeUnique(column='order_id'). 결과는?",
        "order_id = [101, 102, 102, 103] with ExpectColumnValuesToBeUnique(column='order_id'). What is the outcome?"
      ],
      "choices": [
        [
          "실패: 중복된 102 값이 unexpected로 보고된다",
          "Failure: the duplicated 102 values are reported as unexpected"
        ],
        [
          "성공: 반복되는 값이 하나뿐이다",
          "Success: only one value repeats"
        ],
        [
          "실패하지만 첫 번째 102는 자동으로 유지·정리된다",
          "Failure, but GX keeps the first 102 and cleans the other"
        ],
        [
          "실패: 마지막 값 103이 unexpected다",
          "Failure: the last value, 103, is unexpected"
        ]
      ],
      "explanation": [
        "유일성 검사는 한 번이라도 반복된 값을 위반으로 본다. GX는 어느 행을 남길지 정하거나 데이터를 정리하지 않는다.",
        "The uniqueness check treats any repeated value as a violation. GX does not choose a row to keep or clean the data."
      ],
      "concept": "gx-column-unique",
      "reference": "https://greatexpectations.io/expectations/expect_column_values_to_be_unique"
    },
    {
      "prompt": [
        "currency = ['KRW', 'usd', 'EURO'], ExpectColumnValuesToMatchRegex(regex='^[A-Z]{3}$'). unexpected 값은?",
        "currency = ['KRW', 'usd', 'EURO'] with ExpectColumnValuesToMatchRegex(regex='^[A-Z]{3}$'). Which values are unexpected?"
      ],
      "choices": [
        [
          "'usd'와 'EURO'",
          "'usd' and 'EURO'"
        ],
        [
          "'usd'만",
          "Only 'usd'"
        ],
        [
          "'EURO'만",
          "Only 'EURO'"
        ],
        [
          "없음",
          "None"
        ]
      ],
      "explanation": [
        "^와 $ 앵커 때문에 정확히 대문자 3글자여야 한다. 'usd'는 소문자라서, 'EURO'는 4글자라서 실패한다. 앵커가 없을 때의 부분 일치를 떠올리면 'EURO'를 놓치기 쉽다.",
        "The ^ and $ anchors require exactly three uppercase letters. 'usd' fails on case and 'EURO' fails on length; thinking of unanchored partial matches makes 'EURO' easy to miss."
      ],
      "concept": "gx-regex-match",
      "reference": "https://greatexpectations.io/expectations/expect_column_values_to_match_regex"
    }
  ]
} satisfies AuthoredLesson;
