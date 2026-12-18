import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "설정·숫자·작은 예시를 바탕으로 Superset 차트와 대시보드가 실제로 보여 줄 결과를 예측한다.",
    "Predict what Superset charts and dashboards actually show from small configurations, numbers and examples."
  ],
  "example": "time range: 2024-01-01 <= order_ts < 2024-02-01 | time grain: P1M | metric: SUM(amount) | cache timeout: chart=None, dataset=600, database=3600",
  "questions": [
    {
      "prompt": [
        "시간 범위가 2024-01-01 ≤ col < 2024-02-01이다. 주문 시각이 01-31 23:00인 행과 02-01 00:00인 행 중 포함되는 것은?",
        "Time range is 2024-01-01 ≤ col < 2024-02-01. Which rows are included: one at 01-31 23:00, one at 02-01 00:00?"
      ],
      "choices": [
        [
          "01-31 23:00 행만",
          "Only the 01-31 23:00 row"
        ],
        [
          "두 행 모두",
          "Both rows"
        ],
        [
          "02-01 00:00 행만",
          "Only the 02-01 00:00 row"
        ],
        [
          "둘 다 제외",
          "Neither row"
        ]
      ],
      "explanation": [
        "Superset 시간 범위는 시작 포함, 끝 미포함입니다. 끝 경계와 같은 02-01 00:00은 빠집니다.",
        "Superset time ranges include the start and exclude the end, so 02-01 00:00, equal to the end bound, is left out."
      ],
      "concept": "time-range-bounds",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "캐시 만료가 차트=미설정, 데이터셋=600초, 데이터베이스=3600초, 전역 기본=86400초다. 이 차트 결과는 얼마 동안 캐시될까?",
        "Cache timeouts: chart unset, dataset 600s, database 3600s, global default 86400s. How long is this chart's result cached?"
      ],
      "choices": [
        [
          "600초",
          "600 seconds"
        ],
        [
          "3600초",
          "3600 seconds"
        ],
        [
          "86400초",
          "86400 seconds"
        ],
        [
          "캐시하지 않는다",
          "It is not cached"
        ]
      ],
      "explanation": [
        "만료 시간은 차트 → 데이터셋 → 데이터베이스 → 전역 기본 순으로 먼저 설정된 값을 씁니다. 차트가 비어 있으니 데이터셋 값 600초가 적용됩니다.",
        "The timeout falls back chart → dataset → database → global default; with the chart unset, the dataset's 600s applies."
      ],
      "concept": "cache-timeout-precedence",
      "reference": "https://superset.apache.org/docs/configuration/cache"
    },
    {
      "prompt": [
        "일별 행이 1/1=10, 1/15=20, 2/2=5이다. 시간 그레인을 월(P1M), 지표를 SUM(amount)로 두면 라인 차트의 점은?",
        "Daily rows: Jan 1=10, Jan 15=20, Feb 2=5. With time grain month (P1M) and SUM(amount), what points appear?"
      ],
      "choices": [
        [
          "1월 30, 2월 5",
          "Jan 30, Feb 5"
        ],
        [
          "1월 15, 2월 5",
          "Jan 15, Feb 5"
        ],
        [
          "1/1 10, 1/15 20, 2/2 5",
          "Jan 1 10, Jan 15 20, Feb 2 5"
        ],
        [
          "1월 35",
          "Jan 35"
        ]
      ],
      "explanation": [
        "시간 그레인은 시간 열을 월 단위로 묶은 뒤 지표를 집계합니다. 1월은 10+20=30, 2월은 5입니다.",
        "Time grain buckets the temporal column by month and then aggregates: January 10+20=30, February 5."
      ],
      "concept": "time-grain-bucketing",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "이번 주 값 120, 시간 비교 '1 week ago' 값 100이다. 계산 방식을 'Percentage change'로 두면 표시되는 값은?",
        "This week = 120 and the '1 week ago' comparison = 100. With calculation type 'Percentage change', what is shown?"
      ],
      "choices": [
        [
          "20%",
          "20%"
        ],
        [
          "120%",
          "120%"
        ],
        [
          "-16.7%",
          "-16.7%"
        ],
        [
          "20",
          "20"
        ]
      ],
      "explanation": [
        "백분율 변화는 현재/이전 - 1 = 120/100 - 1 = 20%입니다. 20은 'Difference', 120%는 비율(Ratio) 방식의 결과에 가깝습니다.",
        "Percentage change is current/previous - 1 = 120/100 - 1 = 20%. 20 is the Difference result and 1.2 is the Ratio."
      ],
      "concept": "time-comparison",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "고객별 SUM(amount) 표에서 고객은 25,000명이고 행 제한은 10,000이다. 결과는?",
        "A table of SUM(amount) by customer covers 25,000 customers; the row limit is 10,000. What is returned?"
      ],
      "choices": [
        [
          "최대 10,000개 그룹만 반환되어 표가 불완전하다",
          "At most 10,000 groups are returned, so the table is incomplete"
        ],
        [
          "Superset이 자동으로 25,000행을 모두 페이지로 가져온다",
          "Superset auto-pages all 25,000 rows"
        ],
        [
          "원본 행 10,000개를 무작위로 뽑은 뒤 그룹화한다",
          "It samples 10,000 raw rows randomly, then groups"
        ],
        [
          "행 제한을 넘으므로 쿼리가 오류로 실패한다",
          "The query fails because it exceeds the limit"
        ]
      ],
      "explanation": [
        "행 제한은 집계 결과 행 수에 LIMIT를 거는 것이라 초과분은 잘립니다. 원본 행 샘플링이나 자동 페이징이 아닙니다.",
        "The row limit applies a LIMIT to the aggregated result, so excess groups are cut off; it is neither raw-row sampling nor auto-paging."
      ],
      "concept": "row-limit",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "템플릿 처리가 켜진 상태에서 SQL Lab URL이 ...?region=EU이고 쿼리가 WHERE region = '{{ url_param(\"region\") }}'이다. 실행되는 조건은?",
        "Template processing is enabled. SQL Lab URL has ?region=EU and the query has WHERE region = '{{ url_param(\"region\") }}'. What runs?"
      ],
      "choices": [
        [
          "WHERE region = 'EU'",
          "WHERE region = 'EU'"
        ],
        [
          "중괄호 식이 그대로 남은 WHERE 절",
          "The WHERE clause with the braces left unchanged"
        ],
        [
          "WHERE region = NULL",
          "WHERE region = NULL"
        ],
        [
          "URL 매개변수를 지원하지 않아 오류",
          "An error because URL params are unsupported"
        ]
      ],
      "explanation": [
        "url_param은 URL 쿼리 문자열 값을 읽어 Jinja 렌더링 시 치환합니다. 템플릿 처리가 꺼져 있을 때만 식이 그대로 남습니다.",
        "url_param reads the query-string value and substitutes it during Jinja rendering; the braces only survive when template processing is disabled."
      ],
      "concept": "jinja-url-param",
      "reference": "https://superset.apache.org/docs/configuration/sql-templating"
    },
    {
      "prompt": [
        "sales 데이터셋에 'EU Analyst' 역할용 일반(Regular) RLS 필터 region = 'EU'가 있다. 전체 EU=300, US=500일 때 이 역할 사용자의 SUM(revenue) 큰 숫자는?",
        "sales has a Regular RLS filter region = 'EU' for role 'EU Analyst'. Totals: EU=300, US=500. What Big Number SUM(revenue) does that user see?"
      ],
      "choices": [
        [
          "300",
          "300"
        ],
        [
          "800",
          "800"
        ],
        [
          "500",
          "500"
        ],
        [
          "필터 때문에 차트가 비어 있다",
          "An empty chart due to the filter"
        ]
      ],
      "explanation": [
        "일반 RLS 필터는 지정한 역할의 쿼리에 WHERE 절을 추가합니다. 따라서 EU 행만 합산됩니다.",
        "A Regular RLS filter adds its clause to the WHERE of queries for the listed roles, so only EU rows are summed."
      ],
      "concept": "row-level-security",
      "reference": "https://superset.apache.org/docs/security/"
    },
    {
      "prompt": [
        "월요일 방문자 100명, 화요일 120명이며 40명은 이틀 모두 방문했다. 두 날을 한 주 그레인에서 COUNT_DISTINCT(user_id)로 집계하면?",
        "Mon had 100 visitors, Tue 120, and 40 visited both days. Over those two days at weekly grain, COUNT_DISTINCT(user_id) is?"
      ],
      "choices": [
        [
          "180",
          "180"
        ],
        [
          "220",
          "220"
        ],
        [
          "120",
          "120"
        ],
        [
          "110",
          "110"
        ]
      ],
      "explanation": [
        "고유 수는 더할 수 없는 지표입니다. 100+120에서 중복 40을 빼면 180입니다. 일별 결과를 합친 220은 중복을 두 번 셉니다.",
        "Distinct counts are not additive: 100+120-40=180. Summing daily results (220) counts overlapping users twice."
      ],
      "concept": "non-additive-metric",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "City 필터가 Country 필터에 종속(값이 다른 필터에 의존)되도록 설정되었다. 사용자가 Country=Japan을 고르면 City 선택지는?",
        "A City native filter has its values depend on the Country filter. A viewer picks Country=Japan. What City options appear?"
      ],
      "choices": [
        [
          "Japan 행에 있는 도시만",
          "Only cities in rows where country is Japan"
        ],
        [
          "데이터셋의 모든 도시",
          "Every city in the dataset"
        ],
        [
          "선택지가 비어 사용자가 직접 입력한다",
          "No options; the viewer types a value"
        ],
        [
          "이전에 선택했던 도시만",
          "Only previously selected cities"
        ]
      ],
      "explanation": [
        "종속 필터는 상위 필터 값으로 자신의 선택지 목록을 좁힙니다. 모든 도시가 보이는 것은 종속을 설정하지 않았을 때입니다.",
        "A dependent filter narrows its option list by the parent filter's value; all cities would appear only without the dependency."
      ],
      "concept": "filter-dependency",
      "reference": "https://superset.apache.org/docs/using-superset/creating-your-first-dashboard"
    },
    {
      "prompt": [
        "Region 네이티브 필터의 범위(scope)가 'Sales' 탭의 차트로만 지정되었다. 같은 데이터셋을 쓰는 'Ops' 탭 차트는 EU 선택 후 무엇을 보일까?",
        "A Region native filter is scoped only to charts on the 'Sales' tab. An 'Ops' tab chart uses the same dataset. After selecting EU it shows?"
      ],
      "choices": [
        [
          "필터 영향 없이 모든 지역 데이터",
          "All regions; it is unaffected by the filter"
        ],
        [
          "EU 데이터만",
          "Only EU data"
        ],
        [
          "범위 충돌로 빈 차트",
          "An empty chart due to a scope conflict"
        ],
        [
          "EU를 제외한 지역",
          "All regions except EU"
        ]
      ],
      "explanation": [
        "필터 범위에서 제외된 차트에는 필터가 적용되지 않습니다. 같은 데이터셋을 쓰는지는 범위를 바꾸지 않습니다.",
        "Charts outside a filter's scope are not filtered; sharing the same dataset does not change the scope."
      ],
      "concept": "filter-scope",
      "reference": "https://superset.apache.org/docs/using-superset/creating-your-first-dashboard"
    }
  ]
} satisfies AuthoredLesson;
