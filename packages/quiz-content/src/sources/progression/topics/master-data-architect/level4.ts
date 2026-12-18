import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "실행 기록 기반 계보를 읽고, 변경 영향·근본 원인·폐기 후보를 증거로 판단한다",
    "Read run-based lineage and judge change impact, root causes and deprecation candidates from evidence"
  ],
  "example": "{\"eventType\":\"COMPLETE\",\n \"run\":{\"runId\":\"9f1c…\"},\n \"job\":{\"namespace\":\"airflow\",\"name\":\"build_fct_revenue\"},\n \"inputs\":[{\"namespace\":\"postgres://prod:5432\",\"name\":\"shop.public.order_lines\"}],\n \"outputs\":[{\"name\":\"finance.fct_revenue\",\n   \"facets\":{\"columnLineage\":{\"fields\":{\"amount_minor\":{\"inputFields\":[\"price\",\"qty\"]}}}}}]}",
  "questions": [
    {
      "prompt": [
        "OpenLineage에서 build_fct_revenue 실행은 START 이벤트만 있고 6시간째 COMPLETE나 FAIL이 없다. 출력 데이터는 어떻게 봐야 할까?",
        "In OpenLineage, a build_fct_revenue run has only a START event, with no COMPLETE or FAIL for six hours. How should its output be treated?"
      ],
      "choices": [
        [
          "끝나지 않은 실행으로 보고, 작업 상태를 확인하기 전에는 출력을 신뢰하지 않는다",
          "Treat the run as unfinished and do not trust the output until the job's status is checked"
        ],
        [
          "START가 있으니 출력이 생성됐다고 본다",
          "Assume output was produced because START exists"
        ],
        [
          "이벤트가 없으면 실패로 확정하고 재실행한다",
          "Declare it failed and rerun because no event arrived"
        ],
        [
          "계보 그래프에서 해당 작업을 삭제한다",
          "Delete the job from the lineage graph"
        ]
      ],
      "explanation": [
        "실행 주기는 START 다음 COMPLETE, FAIL, ABORT 같은 종료 이벤트로 끝납니다. 종료 이벤트가 없으면 아직 실행 중일 수도, 송신기가 죽었을 수도 있으므로 상태를 확인해야 합니다.",
        "A run's lifecycle ends with a terminal event such as COMPLETE, FAIL or ABORT. Without one, the job may still be running or the emitter may have died, so check its status."
      ],
      "concept": "openlineage-run-states",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "작업이 실행 시점에 테이블 이름을 문자열로 조합하는 동적 SQL을 써서, 정적 SQL 파서 기반 계보에 입력이 빠진다. 보완 방법은?",
        "A job builds table names as strings at runtime (dynamic SQL), so static SQL-parser lineage misses its inputs. How should this be covered?"
      ],
      "choices": [
        [
          "실행 시 실제로 읽고 쓴 데이터셋을 계보 이벤트로 보내도록 통합한다",
          "Integrate runtime lineage events that report the datasets actually read and written"
        ],
        [
          "파서가 못 찾는 입력은 계보에서 제외해도 된다",
          "Inputs the parser misses can be left out of lineage"
        ],
        [
          "작업 이름에 입력 테이블 이름을 붙인다",
          "Append input table names to the job name"
        ],
        [
          "작업 주석에 입력 목록을 적고 끝낸다",
          "Write the input list in a code comment and stop there"
        ]
      ],
      "explanation": [
        "정적 분석은 실행 시 결정되는 대상을 알 수 없습니다. 실행 이벤트는 실제 입출력을 기록하지만, 주석은 코드와 어긋나도 아무도 모릅니다.",
        "Static analysis cannot see targets decided at runtime. Run events record actual inputs and outputs, while comments can silently drift from the code."
      ],
      "concept": "runtime-lineage-dynamic-sql",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "dbt에서 stg_orders만 수정했다. 수정한 모델과 그 하위 모델만 빌드하고 테스트하려면 어떤 선택자를 쓸까? (이전 운영 manifest가 state로 주어짐)",
        "Only stg_orders changed in dbt. Which selector builds and tests just the changed model and its downstream? (The previous production manifest is provided as state.)"
      ],
      "choices": [
        [
          "dbt build --select state:modified+",
          "dbt build --select state:modified+"
        ],
        [
          "dbt build --select +state:modified",
          "dbt build --select +state:modified"
        ],
        [
          "dbt build --select state:modified",
          "dbt build --select state:modified"
        ],
        [
          "dbt build (전체 실행만 가능)",
          "dbt build (only a full run works)"
        ]
      ],
      "explanation": [
        "뒤에 붙인 +는 하위 노드를 포함합니다. 앞에 붙인 +는 상위만 포함하므로 영향받는 소비자를 놓치고, +가 없으면 수정한 모델 자체만 빌드됩니다.",
        "A trailing + includes descendants. A leading + includes only ancestors and misses affected consumers, and no + builds only the modified model itself."
      ],
      "concept": "dbt-state-modified-downstream",
      "reference": "https://docs.getdbt.com/reference/node-selection/graph-operators"
    },
    {
      "prompt": [
        "원천에 ssn 열이 추가되자 SELECT *를 쓰는 중간 모델을 거쳐 공개 마트까지 아무도 모르게 퍼졌다. 경계에서 막을 설계는?",
        "An ssn column added at the source silently flowed through a SELECT * intermediate model into a public mart. Which boundary design prevents this?"
      ],
      "choices": [
        [
          "공개 경계 모델은 열을 명시하고 계약을 강제해, 계약에 없는 열은 빌드에서 걸리게 한다",
          "Make public boundary models list columns explicitly with an enforced contract, so undeclared columns fail the build"
        ],
        [
          "ssn이라는 이름의 열만 금지 목록에 넣는다",
          "Add only columns named ssn to a blocklist"
        ],
        [
          "원천 팀에 열을 추가하지 말라고 요청한다",
          "Ask the source team not to add columns"
        ],
        [
          "마트를 매주 수동으로 훑어본다",
          "Manually skim the mart every week"
        ]
      ],
      "explanation": [
        "SELECT *는 상위 변경을 그대로 하위로 흘려보냅니다. 명시적 열과 강제 계약은 이름과 상관없이 선언되지 않은 열을 막습니다.",
        "SELECT * propagates every upstream change downstream. Explicit columns with an enforced contract block undeclared columns regardless of their names."
      ],
      "concept": "explicit-columns-boundary",
      "reference": "https://docs.getdbt.com/docs/mesh/govern/model-contracts"
    },
    {
      "prompt": [
        "fct_revenue를 바꿀 때마다 영향 분석에는 dbt 모델만 나오고, 지난번에 깨진 CFO 대시보드는 목록에 없었다. 보완할 것은?",
        "Impact analysis for fct_revenue changes lists only dbt models; the CFO dashboard that broke last time never appears. What should be added?"
      ],
      "choices": [
        [
          "대시보드를 소유자와 depends_on이 있는 exposure로 등록한다",
          "Register the dashboard as an exposure with an owner and depends_on"
        ],
        [
          "대시보드 이름을 모델 이름과 같게 바꾼다",
          "Rename the dashboard to match the model"
        ],
        [
          "변경 때마다 전사 메일을 보낸다",
          "Email the whole company on every change"
        ],
        [
          "대시보드가 원천 테이블을 직접 읽게 한다",
          "Point the dashboard directly at source tables"
        ]
      ],
      "explanation": [
        "exposure는 DAG 밖의 소비자를 계보 그래프에 넣어 영향 분석과 선택자에 포함시킵니다. 전사 메일은 누가 실제로 영향을 받는지 알려 주지 못합니다.",
        "Exposures add consumers outside the DAG to the lineage graph, so impact analysis and selectors include them. A company-wide email does not identify who is actually affected."
      ],
      "concept": "dbt-exposures-downstream",
      "reference": "https://docs.getdbt.com/docs/build/exposures"
    },
    {
      "prompt": [
        "두 대시보드의 매출이 다르다. 계보를 보니 A는 fct_revenue v1을, B는 v2를 읽는다. 다음 결정은?",
        "Two dashboards show different revenue. Lineage shows A reads fct_revenue v1 and B reads v2. What is the next decision?"
      ],
      "choices": [
        [
          "버전 간 정의 차이를 확인하고, A를 이관 일정에 넣어 같은 버전으로 맞춘다",
          "Identify the definition difference between versions and schedule A's migration onto the same version"
        ],
        [
          "숫자가 큰 쪽을 정답으로 공지한다",
          "Announce the larger number as correct"
        ],
        [
          "두 대시보드를 모두 내린다",
          "Take both dashboards down"
        ],
        [
          "v1과 v2의 값을 평균해 표시한다",
          "Display the average of v1 and v2"
        ]
      ],
      "explanation": [
        "계보는 어떤 입력 버전이 차이를 만드는지 알려 줍니다. 숫자 크기로 정답을 고르면 정의 차이를 확인하지 않은 채 판단하게 됩니다.",
        "Lineage shows which input version causes the difference. Picking the bigger number skips checking the definition difference."
      ],
      "concept": "version-aware-lineage-diagnosis",
      "reference": "https://docs.getdbt.com/docs/mesh/govern/model-versions"
    },
    {
      "prompt": [
        "order_lines의 2026-11 파티션을 보정 후 다시 적재했다. 그 위의 증분 모델들은 이미 처리한 기간을 다시 읽지 않는다. 계보로 할 일은?",
        "order_lines' 2026-11 partition was corrected and reloaded. Incremental models above it never re-read already-processed periods. What should lineage drive?"
      ],
      "choices": [
        [
          "하위 증분 모델과 지표를 찾아 같은 기간을 재처리하고 소비자에게 알린다",
          "Find downstream incremental models and metrics, reprocess the same window and notify consumers"
        ],
        [
          "원천만 고쳤으니 하위는 자동으로 맞춰진다",
          "Downstream fixes itself because the source is corrected"
        ],
        [
          "모든 하위 모델을 전체 기간으로 다시 만든다",
          "Rebuild every downstream model over all history"
        ],
        [
          "다음 달 실행까지 기다린다",
          "Wait for next month's run"
        ]
      ],
      "explanation": [
        "증분 모델은 새 데이터만 읽으므로 과거 보정은 반영되지 않습니다. 계보로 범위를 좁혀 해당 기간만 다시 처리하면 전체 재구축보다 비용이 적습니다.",
        "Incremental models read only new data, so historical corrections are not picked up. Lineage narrows the scope to the affected window, which is cheaper than a full rebuild."
      ],
      "concept": "backfill-downstream-propagation",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "같은 테이블이 계보 그래프에 'postgres://prod:5432 / shop.public.orders'와 'orders' 두 노드로 나뉘어 경로가 끊겼다. 원인과 조치는?",
        "The same table appears as two lineage nodes, 'postgres://prod:5432 / shop.public.orders' and 'orders', breaking the path. Cause and fix?"
      ],
      "choices": [
        [
          "통합마다 데이터셋 이름이 달라서이므로 표준 namespace·name 규칙으로 통일한다",
          "Integrations name the dataset differently; standardize on the documented namespace and name conventions"
        ],
        [
          "그래프 도구를 다시 시작한다",
          "Restart the graph tool"
        ],
        [
          "짧은 이름 노드만 남기고 긴 쪽을 지운다",
          "Keep the short-name node and delete the long one"
        ],
        [
          "두 노드를 수동 화살표로 매번 연결한다",
          "Manually draw an arrow between the nodes each time"
        ]
      ],
      "explanation": [
        "계보 노드는 namespace와 name으로 식별되므로 이름이 다르면 서로 다른 데이터셋이 됩니다. 짧은 이름은 출처 정보가 없어 다른 DB의 같은 이름과 충돌할 수 있습니다.",
        "Lineage nodes are identified by namespace and name, so different names mean different datasets. A short name lacks its source and can collide with a same-named table in another database."
      ],
      "concept": "lineage-dataset-naming",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "계보상 소비자가 없고 최근 90일 실행 이벤트에도 읽기가 없는 테이블이 있다. 폐기하기 전 확인할 것은?",
        "A table has no consumers in lineage and no reads in 90 days of run events. What must be checked before deprecating it?"
      ],
      "choices": [
        [
          "계보에 잡히지 않는 경로(외부 내보내기·직접 쿼리)를 접근 로그와 소유자에게 확인하고 폐기를 예고한다",
          "Check uncaptured paths (external exports, direct queries) via access logs and the owner, then announce deprecation"
        ],
        [
          "계보에 없으니 즉시 삭제한다",
          "Delete immediately since lineage shows nothing"
        ],
        [
          "이름을 _old로 바꾸고 잊는다",
          "Rename it to _old and forget it"
        ],
        [
          "읽기 권한만 모두 제거해 둔다",
          "Just revoke all read access"
        ]
      ],
      "explanation": [
        "계보는 계측된 경로만 보여 줍니다. 계측되지 않은 소비자를 확인하지 않고 지우면 숨은 의존이 예고 없이 깨집니다.",
        "Lineage shows only instrumented paths. Deleting without checking uninstrumented consumers breaks hidden dependencies without warning."
      ],
      "concept": "lineage-coverage-deprecation",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "오늘 09:10에 매출 지표가 급증했다. 계보에 실행 시각이 기록돼 있다. 근본 원인을 찾는 효율적인 순서는?",
        "A revenue metric spiked at 09:10 today. Lineage records run times. What is an efficient order for finding the root cause?"
      ],
      "choices": [
        [
          "지표에서 상위로 거슬러 올라가며, 급증 직전 실행에서 출력이 처음 달라진 작업을 찾는다",
          "Walk upstream from the metric, finding the first job whose output changed in runs just before the spike"
        ],
        [
          "전체 파이프라인을 처음부터 다시 실행한다",
          "Rerun the entire pipeline from scratch"
        ],
        [
          "대시보드의 최근 수정을 먼저 되돌린다",
          "Revert the latest dashboard edit first"
        ],
        [
          "하위 소비자부터 차례로 확인한다",
          "Inspect downstream consumers first"
        ]
      ],
      "explanation": [
        "원인은 지표의 상위 어딘가에 있으므로 상위 경로에서 처음 출력이 달라진 실행을 찾으면 됩니다. 전체 재실행은 원인을 지우고, 하위 소비자는 원인 쪽 방향이 아닙니다.",
        "The cause lies upstream of the metric, so look for the first upstream run whose output changed. A full rerun erases the evidence, and downstream consumers point away from the cause."
      ],
      "concept": "upstream-root-cause-walk",
      "reference": "https://openlineage.io/docs/"
    }
  ]
} satisfies AuthoredLesson;
