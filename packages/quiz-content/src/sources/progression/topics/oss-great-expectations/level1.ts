import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "GX Core의 구성 요소(Expectation, Suite, Data Context, Data Source/Asset, Batch Definition, Validation Definition, Checkpoint, Data Docs)의 역할을 구분한다.",
    "Distinguish the roles of GX Core building blocks: Expectation, Suite, Data Context, Data Source/Asset, Batch Definition, Validation Definition, Checkpoint and Data Docs."
  ],
  "example": "context = gx.get_context()\nsuite = gx.ExpectationSuite(name='orders')\nsuite.add_expectation(gx.expectations.ExpectColumnValuesToNotBeNull(column='order_id'))",
  "questions": [
    {
      "prompt": [
        "코드: ExpectColumnValuesToNotBeNull(column='order_id'). 이것은 GX에서 어떤 객체인가?",
        "Code: ExpectColumnValuesToNotBeNull(column='order_id'). What kind of GX object is this?"
      ],
      "choices": [
        [
          "데이터에 대해 검증 가능한 주장을 선언하는 Expectation",
          "An Expectation: a verifiable assertion declared about data"
        ],
        [
          "검증할 행 범위를 고르는 Batch Definition",
          "A Batch Definition that selects which rows to validate"
        ],
        [
          "검증을 실행하고 후속 동작을 트리거하는 Checkpoint",
          "A Checkpoint that runs validations and triggers actions"
        ],
        [
          "데이터베이스 연결 정보를 담는 Data Source",
          "A Data Source that holds the database connection"
        ]
      ],
      "explanation": [
        "Expectation은 규칙만 선언한다. 어떤 행을 읽을지는 Batch Definition이, 언제 실행하고 무엇을 할지는 Checkpoint가 맡으므로 규칙 객체와 혼동하면 안 된다.",
        "An Expectation only declares the rule. Selecting rows is the Batch Definition's job, and running and acting on results is the Checkpoint's, so neither should be confused with the rule object."
      ],
      "concept": "gx-expectation-role",
      "reference": "https://docs.greatexpectations.io/docs/core/define_expectations/create_an_expectation"
    },
    {
      "prompt": [
        "orders 테이블용 검사 10개를 새 배치가 올 때마다 함께 재사용해야 한다. 이들을 묶는 GX 객체는?",
        "Ten checks for the orders table must be reused together against every new batch. Which GX object groups them?"
      ],
      "choices": [
        [
          "Expectation Suite",
          "An Expectation Suite"
        ],
        [
          "Validation Result",
          "A Validation Result"
        ],
        [
          "Batch",
          "A Batch"
        ],
        [
          "Data Docs 사이트",
          "A Data Docs site"
        ]
      ],
      "explanation": [
        "Suite는 재사용할 규칙의 묶음이다. Validation Result는 한 번 실행한 결과이고 Batch는 검증 대상 데이터일 뿐이어서 규칙을 보관하지 않는다.",
        "A Suite is the reusable collection of rules. A Validation Result is the output of one run and a Batch is the data being checked; neither stores rules for reuse."
      ],
      "concept": "gx-expectation-suite",
      "reference": "https://docs.greatexpectations.io/docs/core/define_expectations/organize_expectation_suites"
    },
    {
      "prompt": [
        "스크립트가 context = gx.get_context()로 시작한다. context가 제공하는 것은?",
        "A script starts with context = gx.get_context(). What does context provide?"
      ],
      "choices": [
        [
          "프로젝트 설정과 Data Source·Suite·Checkpoint 등 GX 객체에 접근하는 진입점",
          "The entry point to project configuration and GX objects such as Data Sources, Suites and Checkpoints"
        ],
        [
          "메모리에 적재된 테이블 데이터 사본",
          "An in-memory copy of the table data"
        ],
        [
          "가장 최근 검증의 결과",
          "The result of the most recent validation"
        ],
        [
          "Expectation 하나의 파라미터 집합",
          "The parameter set of a single Expectation"
        ]
      ],
      "explanation": [
        "Data Context는 GX 구성과 객체를 관리하는 진입점이다. 데이터 자체나 실행 결과를 담는 객체가 아니므로 '데이터 사본'으로 오해하기 쉽지만 틀리다.",
        "The Data Context is the entry point that manages GX configuration and objects. It is not the data itself or a run's output, despite the tempting 'data copy' reading."
      ],
      "concept": "gx-data-context",
      "reference": "https://docs.greatexpectations.io/docs/core/set_up_a_gx_environment/create_a_data_context"
    },
    {
      "prompt": [
        "PostgreSQL DB에 orders와 customers 테이블이 있다. GX 용어로 올바른 대응은?",
        "A PostgreSQL database contains tables orders and customers. Which GX mapping is correct?"
      ],
      "choices": [
        [
          "DB는 Data Source, 각 테이블은 Data Asset",
          "The database is a Data Source; each table is a Data Asset"
        ],
        [
          "각 테이블이 Data Source, DB는 Batch",
          "Each table is a Data Source; the database is a Batch"
        ],
        [
          "DB는 Expectation Suite, 각 테이블은 Expectation",
          "The database is an Expectation Suite; each table is an Expectation"
        ],
        [
          "DB는 Data Context, 각 테이블은 Checkpoint",
          "The database is a Data Context; each table is a Checkpoint"
        ]
      ],
      "explanation": [
        "Data Source는 데이터에 연결하는 방법을, Data Asset은 그 안의 테이블 같은 데이터 모음을 나타낸다. Batch는 Asset에서 고른 일부이지 DB 전체가 아니다.",
        "A Data Source describes how to connect to data; a Data Asset is a collection inside it, such as a table. A Batch is a selection from an Asset, not the whole database."
      ],
      "concept": "gx-source-asset-mapping",
      "reference": "https://docs.greatexpectations.io/docs/core/connect_to_data/"
    },
    {
      "prompt": [
        "orders Asset에 수년치 행이 있다. 한 번에 한 달치씩만 검증하려면 무엇을 설정할까?",
        "The orders Asset holds years of rows. You want each validation to cover one month only. What do you configure?"
      ],
      "choices": [
        [
          "날짜 열로 월 단위 분할하는 Batch Definition",
          "A Batch Definition that partitions the Asset by month on a date column"
        ],
        [
          "Expectation을 더 추가한 Suite",
          "A Suite with more Expectations added"
        ],
        [
          "월별 Data Docs 사이트",
          "A monthly Data Docs site"
        ],
        [
          "월 이름을 붙인 Checkpoint Action",
          "A Checkpoint Action named after the month"
        ]
      ],
      "explanation": [
        "검증 범위를 정하는 것은 Batch Definition이다. Suite에 규칙을 더해도 읽는 행의 범위는 바뀌지 않는다.",
        "The Batch Definition decides which rows are validated. Adding rules to a Suite does not change the scope of rows read."
      ],
      "concept": "gx-batch-definition",
      "reference": "https://docs.greatexpectations.io/docs/core/connect_to_data/sql_data/"
    },
    {
      "prompt": [
        "'이 배치 정의의 데이터를 저 Suite로 검증한다'는 짝을 표현하는 GX 객체는?",
        "Which GX object states the pairing 'validate data from this Batch Definition with that Suite'?"
      ],
      "choices": [
        [
          "Validation Definition",
          "A Validation Definition"
        ],
        [
          "Data Context",
          "A Data Context"
        ],
        [
          "Expectation",
          "An Expectation"
        ],
        [
          "result_format 설정",
          "A result_format setting"
        ]
      ],
      "explanation": [
        "Validation Definition은 Batch Definition과 Expectation Suite를 연결한다. result_format은 결과를 얼마나 자세히 돌려줄지만 정하고 대상을 연결하지 않는다.",
        "A Validation Definition links a Batch Definition to an Expectation Suite. result_format only controls how detailed the output is; it links nothing."
      ],
      "concept": "gx-validation-definition",
      "reference": "https://docs.greatexpectations.io/docs/core/run_validations/create_a_validation_definition"
    },
    {
      "prompt": [
        "검증 후 Data Docs를 갱신하고 팀에 알림을 보내는 일을 한 번에 실행되는 단위로 묶고 싶다. 쓸 객체는?",
        "After validation you want Data Docs updated and the team notified, all in one runnable unit. Which object fits?"
      ],
      "choices": [
        [
          "Action을 설정한 Checkpoint",
          "A Checkpoint configured with Actions"
        ],
        [
          "Expectation을 추가한 Suite",
          "A Suite with additional Expectations"
        ],
        [
          "새 Batch Definition",
          "A new Batch Definition"
        ],
        [
          "새 Data Asset",
          "A new Data Asset"
        ]
      ],
      "explanation": [
        "Checkpoint는 Validation Definition을 실행하고 결과에 따라 Action을 트리거한다. Suite는 규칙만 담을 뿐 알림 같은 후속 작업을 수행하지 않는다.",
        "A Checkpoint runs Validation Definitions and triggers Actions based on the results. A Suite holds rules only and performs no follow-up work such as notifications."
      ],
      "concept": "gx-checkpoint-actions",
      "reference": "https://docs.greatexpectations.io/docs/core/trigger_actions_based_on_results/create_a_checkpoint_with_actions"
    },
    {
      "prompt": [
        "파이썬을 모르는 기획자가 어젯밤 어떤 검사가 실행됐고 무엇이 실패했는지 브라우저로 보고 싶어 한다. 맞는 GX 기능은?",
        "A product manager who does not use Python wants to browse, in a web browser, which checks ran last night and which failed. Which GX feature fits?"
      ],
      "choices": [
        [
          "Suite와 검증 결과를 사람이 읽는 HTML로 보여 주는 Data Docs",
          "Data Docs, which render Suites and validation results as human-readable HTML"
        ],
        [
          "Data Context 설정 파일",
          "The Data Context configuration file"
        ],
        [
          "Batch Definition 목록",
          "The list of Batch Definitions"
        ],
        [
          "Expectation 클래스의 소스 코드",
          "The source code of the Expectation classes"
        ]
      ],
      "explanation": [
        "Data Docs는 규칙과 결과를 웹 문서로 보여 준다. 설정 파일이나 소스 코드는 무엇이 실패했는지 알려 주지 않는다.",
        "Data Docs present rules and results as web pages. Configuration files and source code do not show what failed."
      ],
      "concept": "gx-data-docs",
      "reference": "https://docs.greatexpectations.io/docs/core/introduction/"
    },
    {
      "prompt": [
        "검증 결과: \"success\": false, statistics는 evaluated 5, successful 4. 올바른 해석은?",
        "A validation result shows \"success\": false with statistics evaluated 5, successful 4. What does this mean?"
      ],
      "choices": [
        [
          "Suite의 Expectation 하나 이상이 실패해 전체 검증이 실패했다",
          "At least one Expectation in the Suite failed, so the validation as a whole failed"
        ],
        [
          "GX가 중단되어 어떤 Expectation도 실행되지 않았다",
          "GX crashed and no Expectations ran"
        ],
        [
          "데이터의 행 4개가 실패했다",
          "Four rows of data failed"
        ],
        [
          "GX가 실패한 값을 자동으로 고쳤다",
          "GX automatically fixed the failing values"
        ]
      ],
      "explanation": [
        "statistics의 수는 행이 아니라 Expectation 개수다. 5개 중 4개가 성공했으므로 1개가 실패해 전체 success가 false다.",
        "The statistics count Expectations, not rows. Four of five succeeded, so one failed and the overall success is false."
      ],
      "concept": "gx-validation-statistics",
      "reference": "https://docs.greatexpectations.io/docs/core/run_validations/run_a_validation_definition"
    },
    {
      "prompt": [
        "ExpectColumnValuesToBeBetween(column='age', min_value=0)이 한 행에서 age = -3을 찾았다. GX는 데이터 자체에 무엇을 하는가?",
        "ExpectColumnValuesToBeBetween(column='age', min_value=0) finds age = -3 in one row. What does GX do to the data itself?"
      ],
      "choices": [
        [
          "아무것도 바꾸지 않고 결과에 실패를 보고한다",
          "Nothing; it reports the failure in the result and leaves the data unchanged"
        ],
        [
          "-3을 0으로 바꾼다",
          "It replaces -3 with 0"
        ],
        [
          "해당 행을 삭제한다",
          "It deletes that row"
        ],
        [
          "해당 행을 격리 테이블로 자동 이동한다",
          "It automatically moves the row to a quarantine table"
        ]
      ],
      "explanation": [
        "GX는 데이터를 검증하고 보고할 뿐 수정하지 않는다. 격리나 수정이 필요하면 파이프라인 코드가 결과를 보고 직접 처리해야 한다.",
        "GX validates and reports; it does not modify data. Quarantine or correction must be done by pipeline code that reads the result."
      ],
      "concept": "gx-validation-is-read-only",
      "reference": "https://docs.greatexpectations.io/docs/core/introduction/"
    }
  ]
} satisfies AuthoredLesson;
