import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Superset의 구성 요소(메타데이터 DB, 데이터셋, SQL Lab, 지표, 필터, 역할, 알림)가 각각 무엇을 맡는지 구체적으로 구분한다.",
    "Distinguish what each Superset building block (metadata DB, datasets, SQL Lab, metrics, filters, roles, alerts) is responsible for."
  ],
  "example": "Database (SQLAlchemy URI) -> Dataset (physical table | virtual SQL) -> Chart (metrics + group by + filters) -> Dashboard (charts + native filters)",
  "questions": [
    {
      "prompt": [
        "Superset을 운영 중이다. Superset 자체의 메타데이터 DB에 주로 저장되는 것은?",
        "You run Superset. What does Superset's own metadata database mainly store?"
      ],
      "choices": [
        [
          "대시보드·차트·데이터셋 정의와 사용자·권한 정보",
          "Dashboard, chart and dataset definitions plus users and permissions"
        ],
        [
          "분석 대상 웨어하우스 테이블 행의 전체 복사본",
          "A full copy of the analytical warehouse table rows"
        ],
        [
          "매일 밤 적재되는 원본 거래 데이터",
          "The raw transaction data loaded each night"
        ],
        [
          "차트가 조회한 모든 쿼리 결과의 영구 보관본",
          "A permanent archive of every chart query result"
        ]
      ],
      "explanation": [
        "Superset은 연결된 DB에 쿼리를 보내 결과를 표시할 뿐 분석 데이터를 메타데이터 DB로 복사하지 않습니다. 결과 재사용은 별도 캐시가 맡습니다.",
        "Superset sends queries to the connected database and renders results; it does not copy analytical rows into its metadata DB. Result reuse is handled by a separate cache."
      ],
      "concept": "metadata-database",
      "reference": "https://superset.apache.org/docs/installation/architecture"
    },
    {
      "prompt": [
        "PostgreSQL 웨어하우스를 Superset에서 탐색하려 한다. 연결에 필요한 것은?",
        "You want to explore a PostgreSQL warehouse in Superset. What does the connection require?"
      ],
      "choices": [
        [
          "SQLAlchemy URI와, Superset이 실행되는 환경에 설치된 해당 DB 드라이버",
          "A SQLAlchemy URI plus the matching DB driver installed where Superset runs"
        ],
        [
          "웨어하우스 덤프를 Superset 메타데이터 DB로 가져오기",
          "Importing a warehouse dump into Superset's metadata DB"
        ],
        [
          "차트마다 테이블을 CSV로 내보내 업로드하기",
          "Exporting each table to CSV and uploading it per chart"
        ],
        [
          "웨어하우스 데이터를 Superset 캐시에 미리 복제하기",
          "Pre-copying warehouse data into Superset's cache"
        ]
      ],
      "explanation": [
        "Superset은 SQLAlchemy URI로 DB에 직접 연결하며 드라이버 패키지가 Superset 환경에 있어야 합니다. 데이터를 옮기는 방식이 아닙니다.",
        "Superset connects directly with a SQLAlchemy URI and needs the driver package in its own environment; it does not move the data."
      ],
      "concept": "database-connection",
      "reference": "https://superset.apache.org/docs/configuration/databases"
    },
    {
      "prompt": [
        "DB 뷰를 만들 권한 없이 orders와 customers를 조인한 결과로 차트를 만들고 싶다. Superset에서 할 일은?",
        "Without permission to create a DB view, you need charts on orders joined to customers. What does Superset offer?"
      ],
      "choices": [
        [
          "조인 SQL을 가상(virtual) 데이터셋으로 저장한다",
          "Save the join SQL as a virtual dataset"
        ],
        [
          "orders를 물리 데이터셋으로 등록하고 차트 안에서 두 번째 데이터셋을 추가한다",
          "Register orders physically and add a second dataset inside the chart"
        ],
        [
          "customers를 대시보드 네이티브 필터로 추가한다",
          "Add customers as a dashboard native filter"
        ],
        [
          "customers 테이블의 행 제한을 늘린다",
          "Raise the row limit on the customers table"
        ]
      ],
      "explanation": [
        "가상 데이터셋은 SQL 쿼리를 데이터셋으로 정의합니다. 하나의 차트는 하나의 데이터셋을 쓰므로 차트 안에서 두 데이터셋을 조인할 수 없습니다.",
        "A virtual dataset is defined by a SQL query. A chart uses a single dataset, so you cannot join two datasets inside one chart."
      ],
      "concept": "virtual-dataset",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "차트를 만들기 전에 임의의 SELECT를 작성해 원본 행을 직접 확인하고 싶다. Superset의 어느 기능을 쓸까?",
        "Before building a chart, you want to write an arbitrary SELECT and inspect raw rows. Which Superset area fits?"
      ],
      "choices": [
        [
          "SQL Lab",
          "SQL Lab"
        ],
        [
          "Explore 차트 빌더의 지표 선택",
          "Metric picker in the Explore chart builder"
        ],
        [
          "대시보드의 네이티브 필터 패널",
          "The dashboard native filter panel"
        ],
        [
          "Alerts & Reports 목록",
          "The Alerts & Reports list"
        ]
      ],
      "explanation": [
        "SQL Lab은 SQL을 직접 작성·실행하는 편집기입니다. Explore는 데이터셋 위에서 지표와 그룹을 선택해 차트를 구성하며 임의 SQL 편집기가 아닙니다.",
        "SQL Lab is the editor for writing and running SQL. Explore configures charts by picking metrics and groupings over a dataset; it is not a free-form SQL editor."
      ],
      "concept": "sql-lab",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "'순매출 = SUM(amount) - SUM(refund)'를 여러 팀의 차트에서 똑같이 쓰게 하려면?",
        "How do you make 'net revenue = SUM(amount) - SUM(refund)' identical across many teams' charts?"
      ],
      "choices": [
        [
          "데이터셋에 저장 지표(saved metric)로 정의한다",
          "Define it as a saved metric on the dataset"
        ],
        [
          "각 차트에서 Custom SQL 임시 지표로 매번 입력한다",
          "Type it as a custom SQL ad-hoc metric in each chart"
        ],
        [
          "네이티브 필터의 기본값에 식을 넣는다",
          "Put the expression in a native filter's default value"
        ],
        [
          "SQL Lab에서 필요할 때마다 계산해 결과를 옮긴다",
          "Compute it in SQL Lab each time and copy the result"
        ]
      ],
      "explanation": [
        "저장 지표는 데이터셋에 한 번 정의되어 모든 차트가 같은 정의를 참조합니다. 차트별 임시 지표는 복사본이라 쉽게 어긋납니다.",
        "A saved metric is defined once on the dataset and referenced by every chart. Per-chart ad-hoc metrics are copies that drift apart."
      ],
      "concept": "saved-metric",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "주문 행마다 amount > 100이면 'large', 아니면 'small'인 값을 만들어 그룹 기준으로 쓰려 한다. 알맞은 것은?",
        "You need a per-row value, 'large' if amount > 100 else 'small', to group by. What fits?"
      ],
      "choices": [
        [
          "데이터셋의 계산 열(calculated column)로 CASE 식을 정의한다",
          "Define the CASE expression as a calculated column on the dataset"
        ],
        [
          "저장 지표로 CASE 식을 정의한다",
          "Define the CASE expression as a saved metric"
        ],
        [
          "차트의 시간 단위(time grain)를 바꾼다",
          "Change the chart's time grain"
        ],
        [
          "차트 행 제한을 100으로 둔다",
          "Set the chart row limit to 100"
        ]
      ],
      "explanation": [
        "계산 열은 행 단위 SQL 식이라 그룹 기준으로 쓸 수 있습니다. 지표는 집계 결과라 차원으로 그룹화할 수 없습니다.",
        "A calculated column is a row-level SQL expression usable as a dimension. A metric is an aggregate and cannot serve as a group-by dimension."
      ],
      "concept": "calculated-column",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "대시보드에서 한 막대 차트의 'Seoul' 막대를 클릭하자 다른 차트들이 Seoul로 좁혀졌다. 이 동작은?",
        "On a dashboard, clicking the 'Seoul' bar in one chart narrows the other charts to Seoul. What is this?"
      ],
      "choices": [
        [
          "교차 필터링(cross-filtering)",
          "Cross-filtering"
        ],
        [
          "필터 바에서 값을 고른 네이티브 필터",
          "A native filter value chosen in the filter bar"
        ],
        [
          "Drill to detail로 원본 행 보기",
          "Drill to detail showing underlying rows"
        ],
        [
          "시간 비교(time comparison)",
          "Time comparison"
        ]
      ],
      "explanation": [
        "교차 필터는 차트 요소 클릭이 다른 차트의 필터가 되는 기능입니다. 네이티브 필터는 필터 바에서 설정하고, Drill to detail은 다른 차트를 좁히지 않습니다.",
        "Cross-filtering turns a click on a chart element into a filter for other charts. Native filters are set in the filter bar, and drill to detail does not narrow other charts."
      ],
      "concept": "cross-filter",
      "reference": "https://superset.apache.org/docs/using-superset/creating-your-first-dashboard"
    },
    {
      "prompt": [
        "새 사용자에게 Gamma 역할만 주었더니 데이터셋이 하나도 보이지 않는다. 기본 역할 설명에 맞는 이유는?",
        "A new user with only the Gamma role sees no datasets. Which built-in role behavior explains it?"
      ],
      "choices": [
        [
          "Gamma는 명시적으로 부여된 데이터 원천에만 접근할 수 있다",
          "Gamma can access only data sources explicitly granted to it"
        ],
        [
          "Gamma는 모든 데이터를 보지만 편집만 못 한다",
          "Gamma sees all data but cannot edit"
        ],
        [
          "Gamma는 SQL Lab 전용 역할이라 차트를 볼 수 없다",
          "Gamma is SQL Lab-only and cannot view charts"
        ],
        [
          "Gamma는 관리자 역할의 읽기 전용 버전이다",
          "Gamma is a read-only version of Admin"
        ]
      ],
      "explanation": [
        "Alpha는 모든 데이터 원천에 접근하지만 Gamma는 접근 권한을 별도로 받은 원천만 봅니다. SQL Lab 접근은 sql_lab 역할이 따로 담당합니다.",
        "Alpha accesses all data sources, while Gamma sees only sources it has been granted. SQL Lab access comes from the separate sql_lab role."
      ],
      "concept": "builtin-roles",
      "reference": "https://superset.apache.org/docs/security/"
    },
    {
      "prompt": [
        "결제 실패 수를 세는 SQL이 100을 넘을 때만 팀에 알리고 싶다. Superset에서 맞는 기능은?",
        "You want to notify the team only when a SQL count of failed payments exceeds 100. Which Superset feature fits?"
      ],
      "choices": [
        [
          "조건(> 100)을 가진 Alert",
          "An Alert with a '> 100' condition"
        ],
        [
          "매시간 대시보드를 보내는 Report",
          "A Report sending the dashboard every hour"
        ],
        [
          "대시보드 자동 새로 고침 간격",
          "The dashboard auto-refresh interval"
        ],
        [
          "차트 캐시 만료 시간",
          "The chart cache timeout"
        ]
      ],
      "explanation": [
        "Alert는 SQL 결과가 조건을 만족할 때만 알립니다. Report는 조건과 무관하게 일정에 따라 보냅니다.",
        "An Alert notifies only when its SQL result meets the condition; a Report is sent on schedule regardless of values."
      ],
      "concept": "alert-vs-report",
      "reference": "https://superset.apache.org/docs/configuration/alerts-reports"
    },
    {
      "prompt": [
        "운영팀이 그룹화되지 않은 개별 주문 행(주문번호·금액·상태)을 그대로 보고 싶다. 알맞은 차트 설정은?",
        "Ops wants individual, ungrouped order rows (id, amount, status). Which chart setup fits?"
      ],
      "choices": [
        [
          "Table 차트의 원본 레코드(raw records) 모드",
          "Table chart in raw records mode"
        ],
        [
          "SUM(amount)를 보여 주는 Big Number 차트",
          "A Big Number chart showing SUM(amount)"
        ],
        [
          "status로 그룹화한 파이 차트",
          "A pie chart grouped by status"
        ],
        [
          "일 단위 시간 그레인의 라인 차트",
          "A line chart with a daily time grain"
        ]
      ],
      "explanation": [
        "Table 차트는 집계 모드와 원본 레코드 모드가 있으며, 원본 모드는 행을 집계하지 않고 보여 줍니다. 나머지는 모두 집계 결과를 그립니다.",
        "The Table chart has aggregate and raw records modes; raw mode shows rows without aggregation. The other options all render aggregates."
      ],
      "concept": "table-query-mode",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    }
  ]
} satisfies AuthoredLesson;
