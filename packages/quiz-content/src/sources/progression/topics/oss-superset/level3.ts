import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·생성된 SQL·숫자 차이 같은 구체적 증거에서 Superset 문제의 원인을 근거 있게 좁힌다.",
    "Narrow down Superset problems from concrete evidence such as logs, generated SQL and number mismatches."
  ],
  "example": "View query -> SELECT SUM(shipping_fee) FROM (SELECT o.*, i.sku FROM orders o JOIN order_items i ON i.order_id = o.id) AS virtual_table",
  "questions": [
    {
      "prompt": [
        "데이터베이스 연결 테스트에서 'Could not load database driver: ClickHouseEngineSpec' 오류가 났다. 가장 근거 있는 판단은?",
        "Testing a connection returns 'Could not load database driver: ClickHouseEngineSpec'. What is the best-supported reading?"
      ],
      "choices": [
        [
          "Superset 실행 환경에 해당 DB 드라이버 패키지가 설치되지 않았다",
          "The DB driver package is not installed in Superset's environment"
        ],
        [
          "DB 비밀번호가 틀렸다",
          "The DB password is wrong"
        ],
        [
          "메타데이터 DB의 용량이 가득 찼다",
          "The metadata DB is out of space"
        ],
        [
          "차트 캐시가 만료되었다",
          "The chart cache expired"
        ]
      ],
      "explanation": [
        "이 메시지는 드라이버 모듈을 불러오지 못했다는 뜻이며 인증 단계 이전에 발생합니다. 비밀번호 오류라면 인증 실패 메시지가 나옵니다.",
        "The message means the driver module could not be imported, which happens before authentication; a bad password produces an authentication failure instead."
      ],
      "concept": "driver-missing",
      "reference": "https://superset.apache.org/docs/configuration/databases"
    },
    {
      "prompt": [
        "사용자가 차트를 열자 'This endpoint requires the datasource sales, database or all_datasource_access permission'이 표시됐다. 판단은?",
        "Opening a chart shows 'This endpoint requires the datasource sales, database or all_datasource_access permission'. Diagnosis?"
      ],
      "choices": [
        [
          "사용자 역할에 sales 데이터셋(또는 그 DB) 접근 권한이 없다",
          "The user's role lacks access to the sales dataset or its database"
        ],
        [
          "sales 테이블이 웨어하우스에서 삭제되었다",
          "The sales table was dropped from the warehouse"
        ],
        [
          "차트가 SQL Lab에서 저장되지 않았다",
          "The chart was not saved from SQL Lab"
        ],
        [
          "행 제한이 너무 낮다",
          "The row limit is too low"
        ]
      ],
      "explanation": [
        "메시지는 권한 부족을 직접 말합니다. 테이블이 없다면 권한 검사를 통과한 뒤 DB 쿼리 오류로 나타납니다.",
        "The message names a missing permission. A dropped table would surface as a database query error after the permission check passes."
      ],
      "concept": "datasource-permission",
      "reference": "https://superset.apache.org/docs/security/"
    },
    {
      "prompt": [
        "ETL 후 웨어하우스 직접 조회는 1,050인데 차트는 1,000이고 '40분 전 캐시됨'이 보인다. 강제 새로 고침 후 1,050이 된다. 원인은?",
        "After ETL, a direct warehouse query gives 1,050 but the chart shows 1,000 with 'cached 40 minutes ago'. Force refresh shows 1,050. Cause?"
      ],
      "choices": [
        [
          "캐시 만료 전이라 이전 쿼리 결과가 재사용되었다",
          "A prior result was reused because the cache had not expired"
        ],
        [
          "지표 정의가 웨어하우스 SQL과 다르다",
          "The metric definition differs from the warehouse SQL"
        ],
        [
          "RLS 필터가 일부 행을 숨겼다",
          "An RLS filter hid some rows"
        ],
        [
          "시간 범위의 끝 경계가 잘못되었다",
          "The time range end bound is wrong"
        ]
      ],
      "explanation": [
        "강제 새로 고침만으로 값이 맞았으므로 정의·권한·범위 문제가 아니라 캐시된 결과였습니다. 다른 원인이라면 새로 고침 후에도 차이가 남습니다.",
        "Because force refresh alone fixed it, the gap came from a cached result; definition, RLS or range problems would persist after refresh."
      ],
      "concept": "stale-cache",
      "reference": "https://superset.apache.org/docs/configuration/cache"
    },
    {
      "prompt": [
        "예시의 가상 데이터셋에서 SUM(shipping_fee)가 실제의 약 3배다. 주문당 품목이 평균 3개다. 판단은?",
        "In the example virtual dataset, SUM(shipping_fee) is about 3x the true value. Orders average 3 items. Diagnosis?"
      ],
      "choices": [
        [
          "품목 조인으로 주문 행이 품목 수만큼 중복되어 배송비가 여러 번 합산된다",
          "The item join repeats each order row per item, summing the fee multiple times"
        ],
        [
          "시간 그레인이 일 단위라 중복 집계된다",
          "Daily time grain double-counts values"
        ],
        [
          "캐시가 결과를 세 번 저장했다",
          "The cache stored the result three times"
        ],
        [
          "행 제한 때문에 일부 주문만 합산된다",
          "The row limit sums only some orders"
        ]
      ],
      "explanation": [
        "주문 단위 값을 품목 단위로 조인하면 행이 늘어납니다. 주문 단위에서 먼저 집계하거나 조인을 분리해야 합니다. 행 제한은 값을 줄이지 늘리지 않습니다.",
        "Joining an order-grain value to item grain multiplies rows; aggregate at order grain first. A row limit would lower, not inflate, the total."
      ],
      "concept": "join-fanout",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data",
      "includeExample": true
    },
    {
      "prompt": [
        "daily_summary(day, revenue, orders, avg_order_value)로 월별 AVG(avg_order_value)=50인데 월 SUM(revenue)/SUM(orders)=45다. 판단은?",
        "On daily_summary(day, revenue, orders, avg_order_value), monthly AVG(avg_order_value)=50 but SUM(revenue)/SUM(orders)=45. Diagnosis?"
      ],
      "choices": [
        [
          "일별 평균을 다시 평균내 주문 수 가중을 무시했다",
          "Averaging daily averages ignores order-count weighting"
        ],
        [
          "시간 범위의 끝이 포함되어 하루가 더 들어갔다",
          "The end bound was included, adding a day"
        ],
        [
          "원본 데이터에 중복 행이 있다",
          "The source has duplicate rows"
        ],
        [
          "캐시가 오래되었다",
          "The cache is stale"
        ]
      ],
      "explanation": [
        "주문이 적은 날의 평균도 같은 무게로 계산되어 값이 왜곡됩니다. 저장 지표를 SUM(revenue)/SUM(orders)로 정의하면 가중이 반영됩니다.",
        "Low-volume days get equal weight in an average of averages. A saved metric SUM(revenue)/SUM(orders) applies the right weighting."
      ],
      "concept": "average-of-averages",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "Region 필터로 EU를 골랐는데 한 차트만 변하지 않는다. 그 차트의 View query에 region 조건이 없고, 필터 범위 설정에서 그 차트가 체크 해제되어 있다. 판단은?",
        "Selecting EU in the Region filter changes all but one chart. Its View query has no region condition, and that chart is unchecked in the filter's scope. Diagnosis?"
      ],
      "choices": [
        [
          "차트가 필터 범위에서 제외되어 조건이 붙지 않았다",
          "The chart is excluded from the filter scope, so no condition is added"
        ],
        [
          "캐시 때문에 이전 결과가 보인다",
          "Cache shows an older result"
        ],
        [
          "RLS가 필터를 무시하게 했다",
          "RLS made the chart ignore the filter"
        ],
        [
          "차트 행 제한이 필터를 덮어썼다",
          "The row limit overrode the filter"
        ]
      ],
      "explanation": [
        "생성 SQL에 조건 자체가 없고 범위에서 제외된 것이 확인됩니다. 캐시 문제라면 생성 SQL에는 조건이 들어 있어야 합니다.",
        "The generated SQL lacks the condition and the scope shows exclusion. A cache issue would still show the condition in the generated SQL."
      ],
      "concept": "filter-scope-diagnosis",
      "reference": "https://superset.apache.org/docs/using-superset/creating-your-first-dashboard"
    },
    {
      "prompt": [
        "'Last week' 라인 차트가 비었다. View query는 order_ts >= '2024-06-10' AND < '2024-06-17'이고, SQL Lab에서 MAX(order_ts)='2024-03-31'이다. 근거 있는 결론은?",
        "A 'Last week' line chart is empty. View query: order_ts >= '2024-06-10' AND < '2024-06-17'. SQL Lab shows MAX(order_ts)='2024-03-31'. Supported conclusion?"
      ],
      "choices": [
        [
          "선택한 기간에 적재된 행이 없으므로 데이터 적재 상태를 확인해야 한다",
          "No loaded rows fall in the range, so data loading needs checking"
        ],
        [
          "차트 유형이 시간 데이터를 지원하지 않는다",
          "The chart type cannot plot time data"
        ],
        [
          "시간 범위 끝 미포함 규칙 때문에 모든 행이 빠졌다",
          "The exclusive end bound dropped every row"
        ],
        [
          "Superset 메타데이터 DB가 손상되었다",
          "The Superset metadata DB is corrupted"
        ]
      ],
      "explanation": [
        "최신 행이 3월 말이므로 6월 범위에는 행이 없습니다. 끝 미포함은 경계 한 시점만 빼므로 일주일 전체를 비우지 않습니다. 적재가 왜 멈췄는지는 이 증거만으로 단정할 수 없습니다.",
        "The newest row is from March, so the June range has no rows. The exclusive end drops only the boundary instant. Why loading stopped is not proven by this evidence."
      ],
      "concept": "empty-time-range",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "보고서 실행 로그(워커 컨테이너): 'WebDriverException: ... connection refused http://localhost:8088/...'. 웹 서버는 다른 컨테이너에 있다. 판단은?",
        "Report log from the worker container: 'WebDriverException: ... connection refused http://localhost:8088/...'. The web server runs in another container. Diagnosis?"
      ],
      "choices": [
        [
          "워커의 헤드리스 브라우저가 설정된 기본 URL(localhost)로 웹 서버에 닿지 못한다",
          "The worker's headless browser cannot reach the web server at the configured localhost base URL"
        ],
        [
          "보고서 수신자 이메일 주소가 잘못되었다",
          "The recipient email address is wrong"
        ],
        [
          "대시보드에 차트가 너무 많다",
          "The dashboard has too many charts"
        ],
        [
          "Alert 조건이 충족되지 않았다",
          "The alert condition was not met"
        ]
      ],
      "explanation": [
        "스크린샷은 워커의 브라우저가 Superset URL을 열어 만듭니다. 별도 컨테이너에서 localhost는 워커 자신을 가리키므로 연결이 거부됩니다. 이메일 문제는 스크린샷 이후 단계입니다.",
        "Screenshots are taken by the worker's browser opening the Superset URL; in a separate container localhost points to the worker itself. Email issues occur after screenshot capture."
      ],
      "concept": "report-webdriver-url",
      "reference": "https://superset.apache.org/docs/configuration/alerts-reports"
    },
    {
      "prompt": [
        "가상 데이터셋 SQL: WHERE region IN {{ filter_values('region')|where_in }}. 필터를 비우면 렌더링 결과가 WHERE region IN ()가 되어 구문 오류가 난다. 판단은?",
        "Virtual dataset: WHERE region IN {{ filter_values('region')|where_in }}. With the filter empty it renders WHERE region IN () and fails. Diagnosis?"
      ],
      "choices": [
        [
          "빈 목록일 때를 처리하는 조건(예: {% if filter_values('region') %})이 템플릿에 없다",
          "The template lacks a guard for the empty list, e.g. {% if filter_values('region') %}"
        ],
        [
          "filter_values는 대시보드에서 동작하지 않는다",
          "filter_values does not work on dashboards"
        ],
        [
          "region 열에 인덱스가 없다",
          "The region column has no index"
        ],
        [
          "캐시가 오래된 SQL을 재사용했다",
          "The cache reused old SQL"
        ]
      ],
      "explanation": [
        "filter_values는 선택이 없으면 빈 목록을 반환하므로 IN ()이 생성됩니다. 템플릿이 빈 경우 조건을 생략하도록 분기해야 합니다.",
        "filter_values returns an empty list when nothing is selected, producing IN (). The template must branch to omit the condition in that case."
      ],
      "concept": "jinja-empty-filter",
      "reference": "https://superset.apache.org/docs/configuration/sql-templating"
    },
    {
      "prompt": [
        "Alert 실행 기록에 'Alert query returned more than one row'가 남았다. SQL은 SELECT region, COUNT(*) ... GROUP BY region이다. 판단은?",
        "An alert log says 'Alert query returned more than one row'. Its SQL is SELECT region, COUNT(*) ... GROUP BY region. Diagnosis?"
      ],
      "choices": [
        [
          "Alert SQL은 비교할 값 하나만 반환해야 하는데 지역별 여러 행을 반환한다",
          "Alert SQL must return a single value, but it returns one row per region"
        ],
        [
          "Celery beat가 실행되지 않았다",
          "Celery beat is not running"
        ],
        [
          "조건 임계값이 너무 높다",
          "The condition threshold is too high"
        ],
        [
          "수신자 채널이 없다",
          "The recipient channel is missing"
        ]
      ],
      "explanation": [
        "실행 기록이 남았으니 스케줄러는 동작했습니다. 오류는 결과 형태 문제이며, 집계 한 값이 되도록 SQL을 바꿔야 합니다.",
        "The run was logged, so scheduling worked; the error concerns result shape, and the SQL must aggregate to a single value."
      ],
      "concept": "alert-single-value",
      "reference": "https://superset.apache.org/docs/configuration/alerts-reports"
    }
  ]
} satisfies AuthoredLesson;
