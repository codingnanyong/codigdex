import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 수치·설정·일정에 변화 지표를 적용해 결과를 예측한다",
    "Apply drift metrics and predict outcomes from small numbers, settings and schedules"
  ],
  "example": "from scipy.stats import ks_2samp, wasserstein_distance\nks_2samp([1, 2, 3, 4], [5, 6, 7, 8]).statistic\nwasserstein_distance([1, 2, 3], [3, 4, 5])\n# categorical L-infinity: max |p_i - q_i|",
  "questions": [
    {
      "prompt": [
        "범주 비율이 기준 A .50, B .30, C .20에서 현재 A .40, B .30, C .30이 됐다. L∞ 거리 임계값이 0.05라면 결과는?",
        "Category shares move from baseline A .50, B .30, C .20 to current A .40, B .30, C .30. With an L-infinity threshold of 0.05, what happens?"
      ],
      "choices": [
        [
          "거리 0.10, 임계값을 넘어 이상으로 보고",
          "Distance 0.10; exceeds the threshold and is flagged"
        ],
        [
          "거리 0.20, 임계값을 넘어 이상으로 보고",
          "Distance 0.20; exceeds the threshold and is flagged"
        ],
        [
          "거리 0.10이지만 이상 없음",
          "Distance 0.10, but not flagged"
        ],
        [
          "거리 0.00, 변화 없음",
          "Distance 0.00; no change"
        ]
      ],
      "explanation": [
        "L∞는 범주별 차이 중 최댓값이다(|0.4−0.5| = |0.3−0.2| = 0.1). 0.20은 차이의 합이라 다른 지표이며, 0.10 > 0.05이므로 보고된다.",
        "L-infinity is the largest per-category difference (|0.4−0.5| = |0.3−0.2| = 0.1). 0.20 is the sum of differences, a different metric; 0.10 > 0.05, so it is flagged."
      ],
      "concept": "l-infinity-distance",
      "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
    },
    {
      "prompt": [
        "scipy.stats.wasserstein_distance([1,2,3], [3,4,5])의 값은?",
        "What does scipy.stats.wasserstein_distance([1, 2, 3], [3, 4, 5]) return?"
      ],
      "choices": [
        [
          "2.0",
          "2.0"
        ],
        [
          "0.0",
          "0.0"
        ],
        [
          "1.0",
          "1.0"
        ],
        [
          "6.0",
          "6.0"
        ]
      ],
      "explanation": [
        "두 분포는 모양이 같고 2만큼 평행 이동했다. 1차원 바서슈타인 거리는 질량을 옮기는 평균 거리라 2.0이다. 6.0은 이동량을 평균하지 않고 더한 값이다.",
        "The two samples have the same shape, shifted by 2. The 1-D Wasserstein distance is the average distance mass must move, so 2.0; 6.0 sums the moves instead of averaging them."
      ],
      "concept": "wasserstein-distance",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.wasserstein_distance.html"
    },
    {
      "prompt": [
        "ks_2samp([1,2,3,4], [5,6,7,8])의 statistic 값은?",
        "What is the statistic returned by ks_2samp([1, 2, 3, 4], [5, 6, 7, 8])?"
      ],
      "choices": [
        [
          "1.0",
          "1.0"
        ],
        [
          "0.0",
          "0.0"
        ],
        [
          "0.5",
          "0.5"
        ],
        [
          "4.0",
          "4.0"
        ]
      ],
      "explanation": [
        "KS 통계량은 두 경험적 누적분포 차이의 최댓값이라 0~1 사이다. 표본이 완전히 분리돼 x=4에서 차이가 1이 되며, 4.0은 가능한 범위를 벗어난다.",
        "The KS statistic is the maximum gap between the two empirical CDFs, so it lies in 0–1. The samples are fully separated, giving a gap of 1 at x = 4; 4.0 is outside the possible range."
      ],
      "concept": "ks-statistic",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ks_2samp.html"
    },
    {
      "prompt": [
        "1,000행 중 120행에서 country가 비었다. 제약이 completeness ≥ 0.95일 때 결과는?",
        "120 of 1,000 rows have a null country. If the constraint is completeness ≥ 0.95, what is the result?"
      ],
      "choices": [
        [
          "완전성 0.88, 위반 보고",
          "Completeness 0.88; a violation is reported"
        ],
        [
          "완전성 0.12, 통과",
          "Completeness 0.12; passes"
        ],
        [
          "완전성 0.88, 통과",
          "Completeness 0.88; passes"
        ],
        [
          "완전성 0.95, 경계값이라 통과",
          "Completeness 0.95; passes at the boundary"
        ]
      ],
      "explanation": [
        "완전성은 결측이 아닌 값의 비율로 880/1000 = 0.88이다. 0.12는 결측률이며, 0.88 < 0.95이므로 위반이다.",
        "Completeness is the non-null fraction: 880/1000 = 0.88. 0.12 is the null rate, and 0.88 < 0.95 is a violation."
      ],
      "concept": "completeness-constraint",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-interpreting-violations.html"
    },
    {
      "prompt": [
        "요일마다 트래픽 구성이 크게 다르다. 현재 창이 토요일 하루라면, 요일 차이만으로 생기는 오경보를 피할 기준 창은?",
        "Traffic mix differs strongly by weekday. The current window is one Saturday. Which baseline avoids false alarms caused only by the weekday?"
      ],
      "choices": [
        [
          "최근 몇 주의 토요일",
          "Saturdays from recent weeks"
        ],
        [
          "직전 월~금요일",
          "The preceding Monday–Friday"
        ],
        [
          "바로 전날인 금요일 하루",
          "The previous day, Friday, alone"
        ],
        [
          "같은 토요일의 오전과 오후 비교",
          "This Saturday's morning versus afternoon"
        ]
      ],
      "explanation": [
        "같은 요일끼리 비교해야 요일 효과가 상쇄된다. 평일이나 금요일을 기준으로 하면 요일 차이 자체를 변화로 잡고, 같은 날 안의 비교는 기준 구간 역할을 하지 못한다.",
        "Comparing like weekdays cancels the weekday effect. A weekday or Friday baseline flags the weekday difference itself, and comparing within one day provides no reference period."
      ],
      "concept": "baseline-window",
      "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
    },
    {
      "prompt": [
        "실제 변화가 없는 독립 특징 200개를 각각 유의수준 0.05로 검정한다. 기대되는 오경보 수는?",
        "200 independent features with no real drift are each tested at α = 0.05. How many false alerts are expected?"
      ],
      "choices": [
        [
          "약 10개",
          "About 10"
        ],
        [
          "0개",
          "0"
        ],
        [
          "약 1개",
          "About 1"
        ],
        [
          "약 50개",
          "About 50"
        ]
      ],
      "explanation": [
        "변화가 없을 때 각 검정은 5% 확률로 오경보를 낸다. 200 × 0.05 = 10이므로, 0개나 1개를 기대하면 우연한 경보를 실제 변화로 오해하게 된다.",
        "With no drift, each test alerts falsely with 5% probability. 200 × 0.05 = 10; expecting 0 or 1 leads to treating chance alerts as real drift."
      ],
      "concept": "multiple-testing",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.false_discovery_control.html"
    },
    {
      "prompt": [
        "라벨은 예측 후 정확히 30일 뒤 도착한다. 1월 31일에 정확도를 계산할 수 있는 예측은?",
        "Labels arrive exactly 30 days after each prediction. On January 31, accuracy can be computed for which predictions?"
      ],
      "choices": [
        [
          "1월 1일 이전(1일 포함)에 만든 예측",
          "Predictions made on or before January 1"
        ],
        [
          "1월 31일에 만든 예측",
          "Predictions made on January 31"
        ],
        [
          "1월에 만든 모든 예측",
          "All predictions made in January"
        ],
        [
          "어떤 예측도 계산할 수 없다",
          "No predictions at all"
        ]
      ],
      "explanation": [
        "31일에서 30일을 빼면 1일이므로 1월 1일까지의 예측만 정답이 도착했다. 그 뒤의 예측은 라벨이 없어 정확도 계산에 넣을 수 없다.",
        "Thirty days before the 31st is the 1st, so only predictions up to January 1 have labels. Later predictions have no labels and cannot enter the accuracy calculation."
      ],
      "concept": "label-delay",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-merge.html"
    },
    {
      "prompt": [
        "스키마에서 platform의 도메인은 {web, ios, android}이고 허용 비율은 따로 설정하지 않았다. 현재 행의 8%가 'kiosk'라면 검증 결과는?",
        "The schema domain for platform is {web, ios, android}, with no tolerance configured. 8% of current rows contain 'kiosk'. What does validation report?"
      ],
      "choices": [
        [
          "도메인에 없는 값이라는 이상",
          "An anomaly for values outside the domain"
        ],
        [
          "10% 미만이라 이상 없음",
          "No anomaly because it is under 10%"
        ],
        [
          "kiosk를 web으로 자동 변환",
          "Automatic conversion of kiosk to web"
        ],
        [
          "열이 사라졌다는 이상",
          "An anomaly that the column is missing"
        ]
      ],
      "explanation": [
        "도메인 검사는 허용 목록에 없는 값을 이상으로 보고한다. 허용 비율을 설정하지 않았으니 8%도 보고 대상이다. 값을 자동 변환하지 않으며, 열 자체는 존재한다.",
        "The domain check reports values outside the allowed list. With no tolerance configured, 8% is still reported. Validation never rewrites values, and the column itself is present."
      ],
      "concept": "categorical-domain",
      "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
    },
    {
      "prompt": [
        "scipy.spatial.distance.jensenshannon([1,0], [0,1], base=2)의 값은?",
        "What does scipy.spatial.distance.jensenshannon([1, 0], [0, 1], base=2) return?"
      ],
      "choices": [
        [
          "1.0",
          "1.0"
        ],
        [
          "0.0",
          "0.0"
        ],
        [
          "0.5",
          "0.5"
        ],
        [
          "inf",
          "inf"
        ]
      ],
      "explanation": [
        "겹치지 않는 두 분포의 JS 발산은 밑 2에서 최댓값 1이다. 함수는 그 제곱근인 거리를 돌려주므로 1.0이며, KL과 달리 무한대가 되지 않는다.",
        "Two non-overlapping distributions have the maximum JS divergence, 1 in base 2. The function returns its square root, the distance, so 1.0; unlike KL, it does not become infinite."
      ],
      "concept": "jensen-shannon-distance",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.jensenshannon.html"
    },
    {
      "prompt": [
        "지표를 그날로 끝나는 7일 이동 창으로 계산한다. 8일차부터 값이 바뀌었다면, 창의 절반을 넘게 새 데이터가 차지하는 첫날은?",
        "A metric uses a 7-day rolling window ending on the current day. If values change starting on day 8, on which day is more than half the window post-change?"
      ],
      "choices": [
        [
          "11일차",
          "Day 11"
        ],
        [
          "8일차",
          "Day 8"
        ],
        [
          "14일차",
          "Day 14"
        ],
        [
          "10일차",
          "Day 10"
        ]
      ],
      "explanation": [
        "11일차 창은 5~11일이고 그중 8~11일, 즉 4/7이 새 데이터다. 10일차는 3/7이며, 14일차는 창 전체가 새 데이터로 바뀌는 날이다.",
        "Day 11's window is days 5–11, of which days 8–11 (4/7) are new. Day 10 is 3/7, and day 14 is when the whole window becomes new data."
      ],
      "concept": "window-detection-lag",
      "reference": "https://pandas.pydata.org/docs/reference/api/pandas.Series.rolling.html"
    }
  ]
} satisfies AuthoredLesson;
