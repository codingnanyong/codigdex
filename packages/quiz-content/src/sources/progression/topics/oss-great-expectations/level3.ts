import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "검증 결과·로그·설정의 구체적 증거로 실패를 진단하고, 근거 없는 원인 단정을 피한다.",
    "Diagnose failures from concrete evidence in results, logs and configuration, without asserting unsupported causes."
  ],
  "example": "{\"expectation_type\": \"expect_column_values_to_match_regex\",\n \"success\": false,\n \"result\": {\"element_count\": 1000, \"unexpected_count\": 40,\n  \"unexpected_percent\": 4.0, \"partial_unexpected_list\": [\"kim@\", \"lee@mail\"]}}",
  "questions": [
    {
      "prompt": [
        "결과에 exception_info.raised_exception = true, 메시지 \"column 'customer_id' does not exist\"가 있다. 가장 타당한 해석은?",
        "A result has exception_info.raised_exception = true with the message \"column 'customer_id' does not exist\". What is the most sound reading?"
      ],
      "choices": [
        [
          "값이 나빠서가 아니라 열을 평가하지 못한 것이므로 배치의 스키마와 열 이름부터 확인한다",
          "The column could not be evaluated at all, so check the batch schema and column name rather than the values"
        ],
        [
          "customer_id 값이 100% null이다",
          "100% of customer_id values are null"
        ],
        [
          "더 자세한 result_format을 써야 값이 보인다",
          "A more detailed result_format is needed to see the values"
        ],
        [
          "Expectation Suite가 비어 있다",
          "The Expectation Suite is empty"
        ]
      ],
      "explanation": [
        "예외 정보는 평가 자체가 불가능했다는 뜻이다. 열이 없으면 null 비율도 계산되지 않으며, result_format을 바꿔도 없는 열은 생기지 않는다.",
        "Exception info means evaluation itself was impossible. A missing column has no null ratio, and changing result_format cannot create the column."
      ],
      "concept": "gx-exception-info-missing-column",
      "reference": "https://docs.greatexpectations.io/docs/core/run_validations/run_a_validation_definition"
    },
    {
      "prompt": [
        "price는 원 단위 정수여야 한다(Between 100~100000). 지난주까지 통과했는데 오늘 partial_unexpected_list가 [1.5, 20.0, 3.25]다. 다음 단계는?",
        "price is expected as integer won (Between 100 and 100000). It passed until last week; today partial_unexpected_list is [1.5, 20.0, 3.25]. What is the next step?"
      ],
      "choices": [
        [
          "범위를 고치기 전에 상류의 단위나 형식이 바뀌었는지 원천 계약과 비교해 확인한다",
          "Before editing the bounds, check against the source contract whether the upstream unit or format changed"
        ],
        [
          "실패가 사라지도록 min_value를 0으로 낮춘다",
          "Lower min_value to 0 so the failures disappear"
        ],
        [
          "GX 버전 오류이므로 재설치한다",
          "Reinstall GX, since this is a version bug"
        ],
        [
          "mostly=0.5로 바꿔 실패를 허용한다",
          "Set mostly=0.5 to tolerate the failures"
        ]
      ],
      "explanation": [
        "샘플 값은 단위 변경 가능성을 시사하지만 확정하지 않는다. 증거를 확인하지 않고 규칙을 완화하면 실제 품질 문제를 숨길 수 있다.",
        "The sample values suggest a unit change but do not prove it. Relaxing the rule without checking evidence can hide a real quality problem."
      ],
      "concept": "gx-investigate-unexpected-values",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/choose_a_result_format"
    },
    {
      "prompt": [
        "결과: success true, element_count 5000, unexpected_count 12, mostly 0.99. 분석가는 '나쁜 행이 없다'고 말한다. 올바른 판단은?",
        "Result: success true, element_count 5000, unexpected_count 12, mostly 0.99. An analyst says 'there are no bad rows'. What is the correct judgment?"
      ],
      "choices": [
        [
          "허용 기준 안이라 통과했을 뿐 12개 값은 여전히 규칙을 위반한다",
          "It passed because it is within tolerance, but 12 values still violate the rule"
        ],
        [
          "success가 true이면 unexpected_count는 의미가 없다",
          "When success is true, unexpected_count is meaningless"
        ],
        [
          "unexpected_count는 경고일 뿐 실제 값과 무관하다",
          "unexpected_count is only a warning unrelated to actual values"
        ],
        [
          "GX가 12개 값을 자동으로 제외해 데이터가 깨끗하다",
          "GX automatically excluded the 12 values, so the data is clean"
        ]
      ],
      "explanation": [
        "mostly는 일부 위반을 허용해 성공으로 판정할 뿐이다. 위반한 값은 남아 있고 GX가 제거하지도 않는다.",
        "mostly allows some violations and still reports success. The violating values remain, and GX does not remove them."
      ],
      "concept": "gx-success-within-tolerance",
      "reference": "https://docs.greatexpectations.io/docs/core/define_expectations/create_an_expectation"
    },
    {
      "prompt": [
        "노트북에서는 통과했지만 야간 Checkpoint에서는 실패한다. 노트북 결과의 배치 식별자는 month=10, Checkpoint 결과는 month=11이다. 결론은?",
        "A check passes in a notebook but fails in the nightly Checkpoint. The notebook result's batch identifier shows month=10; the Checkpoint shows month=11. What follows?"
      ],
      "choices": [
        [
          "서로 다른 배치를 검증했으므로 Suite를 의심하기 전에 11월 배치를 조사한다",
          "They validated different batches, so investigate the November batch before suspecting the Suite"
        ],
        [
          "Suite 파일이 손상되었다",
          "The Suite file is corrupted"
        ],
        [
          "GX 검증 결과는 실행마다 무작위로 달라진다",
          "GX validation results vary randomly between runs"
        ],
        [
          "노트북 실행은 mostly를 무시한다",
          "Notebook runs ignore mostly"
        ]
      ],
      "explanation": [
        "배치 식별자가 다르면 같은 규칙이라도 다른 데이터를 본 것이다. 증거가 가리키는 차이부터 확인해야 하며, 검증은 무작위가 아니다.",
        "Different batch identifiers mean the same rules looked at different data. Start from the difference the evidence shows; validation is not random."
      ],
      "concept": "gx-compare-batch-identifiers",
      "reference": "https://docs.greatexpectations.io/docs/core/run_validations/run_a_validation_definition"
    },
    {
      "prompt": [
        "행 수 검사의 observed_value가 0이다. 배치 식별자는 {year:2026, month:12, day:18}이고, 원천의 최신 날짜는 12-17이다(적재는 하루 한 번). 무엇을 먼저 확인할까?",
        "A row-count check's observed_value is 0. The batch identifier is {year:2026, month:12, day:18}; the source's latest date is 12-17 (loaded once daily). What should be checked first?"
      ],
      "choices": [
        [
          "요청한 날짜 파티션이 아직 적재됐는지, 즉 요청 배치와 실제 데이터 범위가 맞는지",
          "Whether the requested date partition has been loaded yet, i.e. whether the requested batch matches the available data"
        ],
        [
          "원천 테이블 전체가 비었다고 보고 복구를 시작한다",
          "Assume the whole source table is empty and start a restore"
        ],
        [
          "row count Expectation을 Suite에서 삭제한다",
          "Delete the row-count Expectation from the Suite"
        ],
        [
          "GX가 날짜 열을 읽지 못하므로 열 형식을 바꾼다",
          "Change the column type because GX cannot read date columns"
        ]
      ],
      "explanation": [
        "증거상 아직 없는 날짜를 요청했을 가능성이 있다. 원천 전체가 비었다고 단정하거나 검사를 지우는 것은 근거가 없다.",
        "The evidence suggests a date with no data yet was requested. Concluding that the whole source is empty, or deleting the check, is unsupported."
      ],
      "concept": "gx-empty-partition-diagnosis",
      "reference": "https://docs.greatexpectations.io/docs/core/connect_to_data/sql_data/"
    },
    {
      "prompt": [
        "Checkpoint 실행 로그에는 오늘 결과가 있는데 Data Docs는 어제 결과만 보인다. Checkpoint 설정의 actions는 [SlackNotificationAction]뿐이다. 진단은?",
        "The Checkpoint run log shows today's results, but Data Docs show only yesterday's. The Checkpoint's actions list contains only SlackNotificationAction. Diagnosis?"
      ],
      "choices": [
        [
          "검증은 실행됐지만 Data Docs를 갱신하는 Action이 없어 문서가 다시 빌드되지 않았다",
          "Validation ran, but no Action updates Data Docs, so they were not rebuilt"
        ],
        [
          "오늘 검증이 실행되지 않았다",
          "Today's validation did not run"
        ],
        [
          "Data Docs는 Suite만 보여 주고 결과는 보여 주지 않는다",
          "Data Docs show only Suites, never results"
        ],
        [
          "GX가 결과를 24시간 동안 캐시한다",
          "GX caches results for 24 hours"
        ]
      ],
      "explanation": [
        "로그가 오늘 실행을 증명하므로 '실행 안 됨'은 틀리다. 문서 갱신은 UpdateDataDocsAction 같은 Action이나 별도 빌드가 있어야 일어난다.",
        "The log proves today's run, so 'did not run' is wrong. Docs are refreshed only by an Action such as UpdateDataDocsAction or a separate build."
      ],
      "concept": "gx-data-docs-action",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/create_a_checkpoint_with_actions"
    },
    {
      "prompt": [
        "ExpectColumnValuesToNotBeNull(column='discount')가 1000행 중 300행에서 실패한다. 업무 명세서는 discount를 선택 항목으로 정의한다. 올바른 대응은?",
        "ExpectColumnValuesToNotBeNull(column='discount') fails on 300 of 1000 rows. The business spec defines discount as optional. What is the right response?"
      ],
      "choices": [
        [
          "규칙이 요구사항과 맞지 않을 수 있으니 요구사항을 확인한 뒤 Suite를 조정한다",
          "The rule may contradict the requirement; confirm the requirement, then adjust the Suite"
        ],
        [
          "null 300개를 0으로 채워 검사를 통과시킨다",
          "Fill the 300 nulls with 0 to make the check pass"
        ],
        [
          "상류 시스템 버그이므로 즉시 장애로 처리한다",
          "Treat it immediately as an upstream bug incident"
        ],
        [
          "result_format을 BOOLEAN_ONLY로 바꿔 숫자를 숨긴다",
          "Switch to BOOLEAN_ONLY to hide the numbers"
        ]
      ],
      "explanation": [
        "명세상 null이 허용된다면 실패는 데이터가 아니라 규칙 문제일 수 있다. 데이터를 임의로 바꾸거나 결과를 숨기면 의미가 왜곡된다.",
        "If the spec allows nulls, the failure may be a rule problem rather than a data problem. Altering data or hiding results distorts the meaning."
      ],
      "concept": "gx-rule-requirement-mismatch",
      "reference": "https://greatexpectations.io/expectations/expect_column_values_to_not_be_null"
    },
    {
      "prompt": [
        "일별 배치에서 ExpectColumnValuesToBeUnique(order_id)는 매일 통과한다. 그런데 주간 보고서에 같은 order_id가 월·화에 모두 있다. 설명은?",
        "ExpectColumnValuesToBeUnique(order_id) passes on every daily batch, yet a weekly report shows the same order_id on Monday and Tuesday. Explanation?"
      ],
      "choices": [
        [
          "유일성은 검증한 배치 안에서만 평가되므로 날짜를 넘는 중복은 잡히지 않는다",
          "Uniqueness is evaluated within the validated batch only, so duplicates across days are not caught"
        ],
        [
          "GX의 유일성 검사는 숫자 열에서 동작하지 않는다",
          "GX's uniqueness check does not work on numeric columns"
        ],
        [
          "mostly 기본값이 0.5라 중복이 허용됐다",
          "The default mostly is 0.5, so duplicates were tolerated"
        ],
        [
          "보고서 쪽이 틀렸고 중복은 존재할 수 없다",
          "The report must be wrong; the duplicates cannot exist"
        ]
      ],
      "explanation": [
        "Expectation은 주어진 배치 하나를 평가한다. 여러 날에 걸친 중복을 보려면 그 범위를 하나의 배치로 검증해야 한다. mostly를 지정하지 않으면 모든 값이 통과해야 한다.",
        "An Expectation evaluates one given batch. To see duplicates across days, validate that whole range as one batch. Without mostly, every value must pass."
      ],
      "concept": "gx-batch-scope-uniqueness",
      "reference": "https://docs.greatexpectations.io/docs/core/connect_to_data/sql_data/"
    },
    {
      "prompt": [
        "어제 gx.get_context(mode='ephemeral')로 Suite 'orders_suite'를 만들었다. 오늘 새 파이썬 세션에서 불러오자 Suite를 찾을 수 없다는 오류가 난다. 원인으로 타당한 것은?",
        "Yesterday you created Suite 'orders_suite' with gx.get_context(mode='ephemeral'). Today, in a new Python session, loading it raises a 'Suite not found' error. What is a sound explanation?"
      ],
      "choices": [
        [
          "ephemeral 컨텍스트는 세션 사이에 설정을 저장하지 않으므로 파일 기반 컨텍스트에 저장해야 한다",
          "An ephemeral context does not persist configuration between sessions; use a file-based context to keep it"
        ],
        [
          "Suite 이름에 밑줄을 쓸 수 없다",
          "Suite names cannot contain underscores"
        ],
        [
          "Suite는 24시간 후 자동 만료된다",
          "Suites expire automatically after 24 hours"
        ],
        [
          "Data Source를 먼저 삭제해야 Suite를 불러올 수 있다",
          "The Data Source must be deleted before the Suite can load"
        ]
      ],
      "explanation": [
        "ephemeral 컨텍스트는 메모리에만 존재한다. 이름 규칙이나 만료 정책 때문이 아니라 저장 위치가 없어서 사라진 것이다.",
        "An ephemeral context lives only in memory. The Suite is gone because it was never stored, not because of naming rules or expiry."
      ],
      "concept": "gx-ephemeral-context",
      "reference": "https://docs.greatexpectations.io/docs/core/set_up_a_gx_environment/create_a_data_context"
    },
    {
      "prompt": [
        "phone 열 검사가 100% 실패한다. regex='^\\d{3}-\\d{4}$', partial_unexpected_list = ['010-1234-5678', '02-555-0101']. 진단은?",
        "A phone check fails on 100% of rows. regex='^\\d{3}-\\d{4}$'; partial_unexpected_list = ['010-1234-5678', '02-555-0101']. Diagnosis?"
      ],
      "choices": [
        [
          "정규식이 실제 데이터와 다른 형식을 기술하므로 샘플과 형식 요구사항을 대조한다",
          "The pattern describes a different format than the data; compare it to the samples and the format requirement"
        ],
        [
          "phone 열이 모두 null이다",
          "The phone column is entirely null"
        ],
        [
          "SQL 원천에서는 정규식 검사를 쓸 수 없다",
          "Regex checks cannot be used on SQL sources"
        ],
        [
          "mostly가 너무 높아서 생긴 일이므로 0.1로 낮춘다",
          "mostly is too high; lower it to 0.1"
        ]
      ],
      "explanation": [
        "샘플 값이 존재하므로 null 문제가 아니다. 패턴은 3-4자리인데 데이터는 다른 구조이므로, mostly를 낮추면 규칙이 무의미해질 뿐이다.",
        "Sample values exist, so it is not a null problem. The pattern expects 3-4 digits while the data has another structure; lowering mostly would just make the rule meaningless."
      ],
      "concept": "gx-regex-pattern-mismatch",
      "reference": "https://greatexpectations.io/expectations/expect_column_values_to_match_regex"
    }
  ]
} satisfies AuthoredLesson;
