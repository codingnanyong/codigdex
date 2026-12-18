import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "보안·성능·신선도·운영 제약을 함께 따져 Superset 실행 계획을 고르고 검증 방법까지 정한다.",
    "Weigh security, performance, freshness and operational constraints together to choose an actionable Superset plan and its verification."
  ],
  "example": "| need | constraint | verify |\n| tenant dashboards | no cross-tenant rows | compare guest-token queries for two tenants |\n| hourly data | dashboard load | cached age <= agreed freshness |",
  "questions": [
    {
      "prompt": [
        "고객사별 대시보드를 자사 웹앱에 임베드해야 한다. 고객사는 자기 tenant_id 행만 봐야 하고 Superset 계정은 만들지 않는다. 계획은?",
        "Embed a dashboard in your web app for each customer. Customers must see only their tenant_id rows and get no Superset accounts. Plan?"
      ],
      "choices": [
        [
          "Embedded SDK와 백엔드 발급 guest token에 tenant별 RLS 절을 넣고, 두 tenant 토큰의 생성 SQL을 비교해 검증",
          "Use the Embedded SDK with backend-issued guest tokens carrying per-tenant RLS clauses; verify by comparing generated SQL for two tenants"
        ],
        [
          "Public 역할로 공개하고 URL 매개변수로 tenant를 고르게 한다",
          "Expose it via the Public role and select tenant by URL parameter"
        ],
        [
          "tenant 네이티브 필터의 기본값을 고객사마다 다르게 둔다",
          "Give each customer a different default on a tenant native filter"
        ],
        [
          "모든 고객사에 Admin 계정 하나를 공유한다",
          "Share one Admin account with all customers"
        ]
      ],
      "explanation": [
        "guest token에 담긴 RLS는 서버 측에서 쿼리에 강제됩니다. URL 매개변수나 필터 기본값은 사용자가 바꿀 수 있어 격리를 보장하지 못합니다.",
        "RLS inside the guest token is enforced server-side on queries; URL params and filter defaults are user-changeable and cannot guarantee isolation."
      ],
      "concept": "embedded-guest-token-rls",
      "reference": "https://github.com/apache/superset/tree/master/superset-embedded-sdk"
    },
    {
      "prompt": [
        "차트 12개가 각각 수십억 행 이벤트 테이블을 원본으로 스캔해 대시보드가 느리다. 일 단위 지표면 충분하다. 계획은?",
        "A dashboard is slow: 12 charts each scan a multi-billion-row event table. Daily-level metrics are enough. Plan?"
      ],
      "choices": [
        [
          "웨어하우스에 일 단위 집계 테이블을 만들어 데이터셋으로 쓰고 캐시 만료를 정한 뒤 쿼리 시간을 전후 비교",
          "Build a daily aggregate table in the warehouse as the dataset, set cache timeouts, and compare query times before/after"
        ],
        [
          "모든 차트의 행 제한을 100으로 낮춘다",
          "Lower every chart's row limit to 100"
        ],
        [
          "가상 데이터셋에 LIMIT 10000을 넣어 스캔을 줄인다",
          "Add LIMIT 10000 to a virtual dataset to cut scanning"
        ],
        [
          "대시보드 자동 새로 고침을 10초로 줄인다",
          "Set dashboard auto-refresh to 10 seconds"
        ]
      ],
      "explanation": [
        "행 제한과 데이터셋 내부 LIMIT는 결과를 잘라 지표를 틀리게 만들 뿐 정확한 집계를 빠르게 하지 않습니다. 사전 집계는 정확도를 유지하며 스캔량을 줄입니다.",
        "Row limits and an inner LIMIT truncate results and make metrics wrong; pre-aggregation keeps accuracy while cutting scan volume."
      ],
      "concept": "pre-aggregation-performance",
      "reference": "https://superset.apache.org/docs/configuration/cache"
    },
    {
      "prompt": [
        "팀마다 '매출' 숫자가 다르다. 각자 차트에서 임시 지표를 만들어 왔다. 일관성을 회복할 실행 계획은?",
        "Teams report different 'revenue' numbers; each built ad-hoc metrics in their charts. Which plan restores consistency?"
      ],
      "choices": [
        [
          "공용 데이터셋에 합의된 저장 지표를 정의해 차트를 전환하고, 웨어하우스 검증 SQL과 합계를 대조",
          "Define an agreed saved metric on a shared dataset, migrate charts to it, and reconcile totals against a warehouse check query"
        ],
        [
          "모든 매출 차트의 색상과 숫자 형식을 통일한다",
          "Unify colors and number formats on all revenue charts"
        ],
        [
          "캐시를 끄고 다시 비교한다",
          "Disable caching and compare again"
        ],
        [
          "팀별 대시보드에 각자 정의를 설명하는 마크다운을 추가한다",
          "Add markdown explaining each team's definition to their dashboards"
        ]
      ],
      "explanation": [
        "차이의 근원은 여러 정의입니다. 정의를 한 곳(저장 지표)에 모으고 독립 SQL로 대조해야 해결됩니다. 캐시나 표시 형식은 정의 차이를 고치지 않습니다.",
        "The root issue is multiple definitions; centralize one saved metric and reconcile with an independent query. Caching or formatting does not fix definitions."
      ],
      "concept": "metric-governance",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "매주 월요일 08:00(KST)에 경영 대시보드 스크린샷을 메일로 보내야 한다. 준비와 검증을 포함한 계획은?",
        "Email an executive dashboard screenshot every Monday 08:00 KST. Which plan includes setup and verification?"
      ],
      "choices": [
        [
          "ALERT_REPORTS 활성화, Celery 워커·beat와 헤드리스 브라우저 준비, 보고서 시간대를 KST로 설정 후 실행 기록 확인",
          "Enable ALERT_REPORTS, run Celery workers and beat with a headless browser, set the report timezone to KST, then check the execution log"
        ],
        [
          "대시보드 자동 새로 고침을 1주로 설정한다",
          "Set dashboard auto-refresh to one week"
        ],
        [
          "Alert를 만들고 조건을 항상 참인 1 > 0으로 둔다",
          "Create an Alert with an always-true condition 1 > 0"
        ],
        [
          "매주 담당자가 수동으로 PNG를 내려받아 보낸다",
          "Have someone download a PNG manually each week"
        ]
      ],
      "explanation": [
        "정기 발송은 Report의 역할이며 beat가 일정을 트리거하고 워커의 브라우저가 스크린샷을 만듭니다. 시간대를 지정하지 않으면 발송 시각이 어긋날 수 있습니다.",
        "Scheduled delivery is a Report; beat triggers it and the worker's browser captures it. Without an explicit timezone the send time may be off."
      ],
      "concept": "scheduled-report-setup",
      "reference": "https://superset.apache.org/docs/configuration/alerts-reports"
    },
    {
      "prompt": [
        "데이터는 매시간 적재되고, 대시보드는 무겁다. 이해관계자는 '최대 1시간 이내' 신선도를 원한다. 캐시 전략은?",
        "Data loads hourly, the dashboard is heavy, and stakeholders accept data up to 1 hour old. Which cache strategy fits?"
      ],
      "choices": [
        [
          "데이터셋 캐시 만료를 합의한 신선도에 맞게 두고, 차트의 캐시 시각이 허용 범위를 넘지 않는지 점검",
          "Set the dataset cache timeout to fit the agreed freshness and check cached ages stay within it"
        ],
        [
          "캐시를 완전히 꺼서 항상 최신 값을 본다",
          "Disable caching entirely so values are always fresh"
        ],
        [
          "캐시 만료를 1주로 늘려 부하를 최소화한다",
          "Extend cache timeout to a week to minimize load"
        ],
        [
          "사용자에게 필요하면 강제 새로 고침하라고 안내한다",
          "Tell viewers to force refresh when needed"
        ]
      ],
      "explanation": [
        "캐시를 끄면 모든 조회가 무거운 쿼리가 되고, 1주는 신선도 요건을 어깁니다. 수동 새로 고침은 보장이 아닙니다. 만료를 요건에 맞추고 실제 캐시 나이로 검증합니다.",
        "No cache means every view runs heavy queries; a week breaks freshness; manual refresh guarantees nothing. Tie the timeout to the requirement and verify actual cache age."
      ],
      "concept": "cache-freshness-tradeoff",
      "reference": "https://superset.apache.org/docs/configuration/cache"
    },
    {
      "prompt": [
        "분석가에게 SQL Lab 자유 조회를 열어 주되 운영 DB 변경과 과부하는 막아야 한다. 계획은?",
        "Give analysts free SQL Lab querying while preventing production changes and overload. Plan?"
      ],
      "choices": [
        [
          "읽기 전용 계정으로 읽기 복제본에 연결하고 Allow DML을 끄고 sql_lab 역할만 부여한 뒤 DELETE 거부를 시험",
          "Connect a read replica with a read-only account, turn off Allow DML, grant only sql_lab, then test that DELETE is refused"
        ],
        [
          "운영 DB에 Admin 역할로 연결해 모두 공유한다",
          "Connect production with an Admin role shared by all"
        ],
        [
          "Allow DML만 끄고 운영 DB 쓰기 계정을 그대로 쓴다",
          "Only turn off Allow DML and keep the production write account"
        ],
        [
          "SQL Lab을 막고 CSV 내보내기만 허용한다",
          "Block SQL Lab and allow only CSV exports"
        ]
      ],
      "explanation": [
        "Superset 설정과 DB 계정 권한을 겹쳐야 한 겹이 실수로 풀려도 안전합니다. 복제본은 운영 부하를 분리합니다. SQL Lab을 막으면 요구 자체를 충족하지 못합니다.",
        "Layer Superset settings with DB account grants so one misconfiguration isn't fatal; a replica isolates load. Blocking SQL Lab fails the requirement."
      ],
      "concept": "sql-lab-safe-access",
      "reference": "https://superset.apache.org/docs/configuration/databases"
    },
    {
      "prompt": [
        "운영 Superset을 큰 버전으로 업그레이드해야 하며 대시보드 손실은 허용되지 않는다. 계획은?",
        "You must upgrade production Superset across a major version with no dashboard loss. Plan?"
      ],
      "choices": [
        [
          "메타데이터 DB 백업 → 스테이징 복제본에서 db upgrade·init·주요 대시보드 점검 → 운영 반영",
          "Back up the metadata DB, rehearse db upgrade and init on a staging copy and check key dashboards, then apply to production"
        ],
        [
          "운영에서 바로 패키지만 올리고 문제가 생기면 대응한다",
          "Upgrade the package in production and react to problems"
        ],
        [
          "새 인스턴스를 만들고 대시보드를 손으로 다시 만든다",
          "Build a new instance and recreate dashboards by hand"
        ],
        [
          "업그레이드 전에 모든 캐시만 비운다",
          "Only flush all caches before upgrading"
        ]
      ],
      "explanation": [
        "스키마 이전은 되돌리기 어려우므로 백업과 리허설이 필요합니다. 수동 재작성은 오류와 누락 위험이 크고, 캐시 비우기는 스키마와 무관합니다.",
        "Schema migrations are hard to reverse, so back up and rehearse. Manual rebuilds risk omissions, and cache flushing is unrelated to schema."
      ],
      "concept": "upgrade-plan",
      "reference": "https://superset.apache.org/docs/installation/upgrading-superset"
    },
    {
      "prompt": [
        "경영진이 '이번 주 매출이 줄었나, 어느 지역 때문인가'를 한 화면에서 답하길 원한다. 대시보드 구성은?",
        "Executives want one screen answering 'Is revenue down this week, and which region drives it?'. Dashboard design?"
      ],
      "choices": [
        [
          "주간 시간 비교를 켠 Big Number와 지역별 막대 차트를 두고 교차 필터로 연결, 이해관계자 질문으로 확인",
          "A Big Number with weekly time comparison plus a region bar chart linked by cross-filtering, validated against stakeholder questions"
        ],
        [
          "모든 원본 주문 행을 담은 Table 차트 하나",
          "One Table chart of all raw order rows"
        ],
        [
          "지역별 파이 차트 여러 개를 주마다 하나씩",
          "Several region pie charts, one per week"
        ],
        [
          "매출을 보여 주는 마크다운 텍스트",
          "Markdown text stating revenue"
        ]
      ],
      "explanation": [
        "변화 여부(시간 비교)와 원인 위치(지역 분해)라는 두 질문에 각각 맞는 차트가 필요합니다. 원본 행 표나 여러 파이는 비교를 사람이 직접 해야 합니다.",
        "Two questions need two fitting views: change (time comparison) and location (regional breakdown). Raw tables or many pies push the comparison onto readers."
      ],
      "concept": "dashboard-question-design",
      "reference": "https://superset.apache.org/docs/using-superset/creating-your-first-dashboard"
    },
    {
      "prompt": [
        "결제 실패 Alert가 5분마다 울려 채널이 소음으로 덮였다. 실제 장애만 알려야 한다. 계획은?",
        "A failed-payment alert fires every 5 minutes and floods the channel. Only real incidents should notify. Plan?"
      ],
      "choices": [
        [
          "SQL을 단일 실패율 값으로 바꾸고 임계값과 유예 기간을 조정한 뒤 과거 장애 구간 실행 기록으로 검증",
          "Rewrite SQL to return one failure-rate value, tune threshold and grace period, and verify with execution logs over a known incident window"
        ],
        [
          "Alert를 끄고 매일 Report로 바꾼다",
          "Turn the alert off and send a daily Report"
        ],
        [
          "점검 주기를 1주로 늘린다",
          "Change the check interval to one week"
        ],
        [
          "수신 채널을 아무도 보지 않는 곳으로 옮긴다",
          "Move notifications to an unwatched channel"
        ]
      ],
      "explanation": [
        "건수 대신 비율과 유예 기간을 쓰면 트래픽 변동에 덜 흔들리고 반복 알림이 줄어듭니다. 일일 보고나 1주 주기는 장애를 늦게 알립니다.",
        "A rate plus a grace period resists traffic swings and repeat alerts; a daily report or weekly cadence detects incidents too late."
      ],
      "concept": "alert-noise-tuning",
      "reference": "https://superset.apache.org/docs/configuration/alerts-reports"
    },
    {
      "prompt": [
        "스테이징에서 만든 대시보드를 운영으로 반복 배포해야 한다. 이력 관리와 비밀 보호가 필요하다. 계획은?",
        "Dashboards built in staging must be promoted to production repeatedly, with change history and protected secrets. Plan?"
      ],
      "choices": [
        [
          "내보낸 ZIP(YAML)을 버전 관리하고 가져오기 때 비밀번호를 안전한 경로로 주입, 스테이징 재가져오기로 먼저 검증",
          "Version the exported ZIP (YAML), inject passwords at import through a secure path, and verify by re-importing to staging first"
        ],
        [
          "운영에서 대시보드를 매번 손으로 다시 만든다",
          "Rebuild dashboards by hand in production each time"
        ],
        [
          "스테이징 메타데이터 DB를 운영에 통째로 덮어쓴다",
          "Overwrite production's metadata DB with staging's"
        ],
        [
          "ZIP에 비밀번호를 평문으로 추가해 저장소에 커밋한다",
          "Add plaintext passwords to the ZIP and commit it"
        ]
      ],
      "explanation": [
        "내보내기 파일은 비밀번호 없이 정의를 담아 버전 관리에 적합합니다. 메타데이터 DB를 덮어쓰면 운영 사용자·권한이 사라지고, 평문 비밀번호 커밋은 유출입니다.",
        "Exports hold definitions without passwords, ideal for version control. Overwriting the metadata DB wipes production users and permissions; committing plaintext passwords leaks them."
      ],
      "concept": "asset-promotion",
      "reference": "https://superset.apache.org/docs/configuration/configuring-superset"
    }
  ]
} satisfies AuthoredLesson;
