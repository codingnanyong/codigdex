import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일관된 지표 정의: 구체적인 입력으로 결과를 예측한다.",
    "Consistent metric definitions: Predict results from concrete inputs."
  ],
  "example": "conversion = distinct converted eligible users / distinct eligible users\nwindow=[start,end); timezone=Asia/Seoul\nalign grain, filters, attribution and late-data policy",
  "questions": [
    {
      "prompt": [
        "적격 사용자 200명 중 20명이 구매했다. 사용자 전환율은?",
        "Twenty of 200 eligible users purchase. What is user conversion rate?"
      ],
      "choices": [
        [
          "10%",
          "10%"
        ],
        [
          "1%",
          "1%"
        ],
        [
          "20%",
          "20%"
        ],
        [
          "0.1%",
          "0.1%"
        ]
      ],
      "explanation": [
        "20/200=0.1=10%다. 분자 구매자는 적격 사용자 분모에 속해야 한다.",
        "20/200=0.1=10%. Buyers in the numerator must belong to the eligible-user denominator."
      ],
      "concept": "analytics-metric-lanternfish/metric-denominator",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "한 사용자가 구매 세 번을 했다. 구매자 수는?",
        "One user makes three purchases. What is the buyer count?"
      ],
      "choices": [
        [
          "1명",
          "One buyer"
        ],
        [
          "3명",
          "Three buyers"
        ],
        [
          "0명",
          "Zero buyers"
        ],
        [
          "2명",
          "Two buyers"
        ]
      ],
      "explanation": [
        "한 사람이 여러 번 구매해도 고유 구매자는 1명이다. 구매 이벤트는 3건이다.",
        "One person remains one distinct buyer despite repeated purchases. There are three purchase events."
      ],
      "concept": "analytics-metric-lanternfish/metric-grain",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "내부 계정 10명을 분모에서만 뺐다. 무엇이 필요할까?",
        "Ten internal accounts were removed only from the denominator. What is needed?"
      ],
      "choices": [
        [
          "분자에도 같은 적격 기준을 적용한다",
          "Apply the same eligibility criteria to the numerator"
        ],
        [
          "분모만 줄인 채 유지한다",
          "Keep only the reduced denominator"
        ],
        [
          "분자에 내부 계정을 추가한다",
          "Add internal accounts to the numerator"
        ],
        [
          "적격 범위를 분자와 분모에서 다르게 둔다",
          "Use different eligibility scopes"
        ]
      ],
      "explanation": [
        "분자에도 같은 적격 기준을 적용한다. 분모만 줄이면 같은 의미의 전환율을 유지하지 못할 수 있다",
        "Apply the same eligibility criteria to the numerator. Reducing only the denominator may change the meaning of conversion"
      ],
      "concept": "analytics-metric-lanternfish/consistent-metric-filters",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "구간은 [10:00,11:00)이다. 11:00 이벤트는?",
        "The window is [10:00,11:00). Where does an event at 11:00 belong?"
      ],
      "choices": [
        [
          "이 구간에 포함되지 않는다",
          "It is excluded from this window"
        ],
        [
          "이 구간과 다음 구간 모두 포함한다",
          "Include it in this and the next window"
        ],
        [
          "이 구간에만 포함한다",
          "Include it only in this window"
        ],
        [
          "이전 구간에 포함한다",
          "Include it in the preceding window"
        ]
      ],
      "explanation": [
        "이 구간에 포함되지 않는다. 연속 기간은 겹침과 빈틈 없이 같은 사건 범위를 분할해야 한다",
        "It is excluded from this window. Adjacent periods should partition the same event scope without overlaps or gaps"
      ],
      "concept": "analytics-metric-lanternfish/metric-time-window-boundary",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "UTC 15:30은 KST 다음 날 00:30이다. KST 일 집계 날짜는?",
        "15:30 UTC is 00:30 KST the next day. Which date applies to KST daily aggregation?"
      ],
      "choices": [
        [
          "KST의 다음 날 날짜다",
          "The next day's KST date"
        ],
        [
          "UTC의 이전 날 날짜다",
          "The preceding UTC date"
        ],
        [
          "각 서버 현지 날짜다",
          "Each server's local date"
        ],
        [
          "기록한 파일 수정일이다",
          "The file's modification date"
        ]
      ],
      "explanation": [
        "KST의 다음 날 날짜다. 표시 시간대 변경은 집계 날짜를 바꿀 수도 있다",
        "The next day's KST date. Changing the timezone can also change aggregate dates"
      ],
      "concept": "analytics-metric-lanternfish/metric-timezone",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "A는 1/10, B는 90/100이다. 합친 비율은?",
        "A is 1/10 and B is 90/100. What is the combined ratio?"
      ],
      "choices": [
        [
          "91/110, 약 82.73%",
          "91/110, about 82.73%"
        ],
        [
          "50%",
          "50%"
        ],
        [
          "91%",
          "91%"
        ],
        [
          "90%",
          "90%"
        ]
      ],
      "explanation": [
        "전체 분자는 1+90=91, 분모는 10+100=110이므로 약 82.73%다. 10%와 90%의 단순 평균 50%는 전체 비율이 아니다.",
        "The combined numerator is 1+90=91 and denominator 10+100=110, giving about 82.73%. The unweighted mean of 10% and 90% is not the overall rate."
      ],
      "concept": "analytics-metric-lanternfish/weighted-ratio",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "어제 주문이 오늘 도착했고 사건일 기준 지표다. 어느 기간에 반영할까?",
        "Yesterday's order arrives today and the metric uses event date. Which period receives it?"
      ],
      "choices": [
        [
          "정책에 따라 어제 기간을 재계산한다",
          "Recompute yesterday's period under the policy"
        ],
        [
          "도착일인 오늘 매출에 무조건 넣는다",
          "Always put it in today's arrival-date revenue"
        ],
        [
          "늦었다는 이유로 삭제한다",
          "Delete it because it arrived late"
        ],
        [
          "어제와 오늘에 모두 더한다",
          "Add it to both yesterday and today"
        ]
      ],
      "explanation": [
        "정책에 따라 어제 기간을 재계산한다. 언제 관측한 지표인지도 과거 값의 의미에 영향을 준다",
        "Recompute yesterday's period under the policy. When a metric was observed can affect the meaning of its historical value"
      ],
      "concept": "analytics-metric-lanternfish/late-event-policy",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "구매 전 광고 A 다음 B를 봤고 마지막 유효 접점 규칙이다. 귀속은?",
        "Ad A, then eligible ad B, precede a purchase under last-touch attribution. Who receives credit?"
      ],
      "choices": [
        [
          "마지막 유효 접점 B다",
          "The last eligible touchpoint B"
        ],
        [
          "첫 접점 A다",
          "The first touchpoint A"
        ],
        [
          "두 접점에 전액씩 중복 귀속한다",
          "Assign full credit to both touchpoints"
        ],
        [
          "접점 수만큼 매출을 나눈 규칙이다",
          "A rule dividing revenue by touchpoint count"
        ]
      ],
      "explanation": [
        "마지막 유효 접점 B다. 귀속은 인과 효과 증명과 다른 계산 규칙이다",
        "The last eligible touchpoint B. Attribution is a calculation rule distinct from proof of causal effect"
      ],
      "concept": "analytics-metric-lanternfish/attribution-rule",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "판매 100, 같은 범위 환불 20이며 순매출은 판매-환불이다. 결과는?",
        "Sales are 100 and refunds 20 in the same scope; net revenue is sales minus refunds. What is it?"
      ],
      "choices": [
        [
          "80",
          "80"
        ],
        [
          "120",
          "120"
        ],
        [
          "100",
          "100"
        ],
        [
          "20",
          "20"
        ]
      ],
      "explanation": [
        "주어진 순매출 정의는 판매-환불이므로 100-20=80이다. 실제 지표에서도 항목과 귀속 기간을 일치시켜야 한다.",
        "Under the stated net-revenue definition, 100-20=80. Real metrics also need aligned components and attribution periods."
      ],
      "concept": "analytics-metric-lanternfish/revenue-definition",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "활성 사용자의 기준이 로그인에서 유효 활동으로 바뀐다. 무엇을 남길까?",
        "Active-user criteria change from login to qualifying activity. What should be retained?"
      ],
      "choices": [
        [
          "정의 버전·적용일·변경 이유를 기록한다",
          "Record definition version, effective date and rationale"
        ],
        [
          "이름만 유지하고 정의 변경은 숨긴다",
          "Keep the name and hide the definition change"
        ],
        [
          "기존·신규 값을 설명 없이 이어 붙인다",
          "Join old and new series without explanation"
        ],
        [
          "적용일 없이 새 숫자만 발행한다",
          "Publish new numbers without an effective date"
        ]
      ],
      "explanation": [
        "정의 버전·적용일·변경 이유를 기록한다. 정의가 바뀐 수열을 설명 없이 이어 붙이면 추세를 오해할 수 있다",
        "Record definition version, effective date and rationale. Joining series across definition changes without explanation can mislead trend interpretation"
      ],
      "concept": "analytics-metric-lanternfish/metric-versioning",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    }
  ]
} satisfies AuthoredLesson;
