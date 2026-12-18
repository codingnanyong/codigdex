import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "지표의 경계·예외·버전 혼합·시간 경계에서도 결론이 성립하는지 검증한다",
    "Verify whether conclusions hold at metric boundaries, edge cases, mixed versions and time boundaries"
  ],
  "example": "from scipy.spatial.distance import jensenshannon\nd = jensenshannon(p, q, base=2)  # returns a DISTANCE\ndiv = d ** 2                     # JS divergence\n# windows cut at 00:00 UTC; business day in KST (UTC+9)",
  "questions": [
    {
      "prompt": [
        "명세는 'JS 발산 > 0.1이면 경보'다. 코드는 scipy jensenshannon의 결과 0.2를 그대로 비교한다. 명세대로라면 경보 대상인가?",
        "The spec says alert when JS divergence > 0.1. The code compares scipy's jensenshannon output, 0.2, directly. Under the spec, should it alert?"
      ],
      "choices": [
        [
          "아니다—발산은 0.2² = 0.04다",
          "No; the divergence is 0.2² = 0.04"
        ],
        [
          "그렇다—0.2 > 0.1이다",
          "Yes; 0.2 > 0.1"
        ],
        [
          "그렇다—발산은 0.4다",
          "Yes; the divergence is 0.4"
        ],
        [
          "판단할 수 없다—여기서는 JS가 정의되지 않는다",
          "Cannot tell; JS is undefined here"
        ]
      ],
      "explanation": [
        "scipy 함수는 발산의 제곱근인 거리를 돌려준다. 그대로 비교하면 실제로는 0.04인 발산을 0.2로 보고 오경보를 낸다.",
        "The scipy function returns the distance, the square root of the divergence. Comparing it directly treats a 0.04 divergence as 0.2 and raises a false alert."
      ],
      "concept": "js-distance-vs-divergence",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.jensenshannon.html"
    },
    {
      "prompt": [
        "기준에 없던 'kiosk' 범주가 현재 행의 5%를 차지한다. 현재 분포를 p, 기준을 q라 할 때 KL(p‖q)와 JS는 어떻게 되나?",
        "A 'kiosk' category absent from the baseline is now 5% of rows. With current p and baseline q, what happens to KL(p‖q) and JS?"
      ],
      "choices": [
        [
          "KL은 무한대, JS는 유한한 값",
          "KL is infinite; JS stays finite"
        ],
        [
          "둘 다 무한대",
          "Both are infinite"
        ],
        [
          "둘 다 0",
          "Both are zero"
        ],
        [
          "KL은 유한, JS는 무한대",
          "KL is finite; JS is infinite"
        ]
      ],
      "explanation": [
        "q = 0인 곳에서 p > 0이면 KL 항이 발산한다. JS는 두 분포의 평균과 비교하므로 분모가 0이 되지 않아 유한하다. 새 범주가 있으니 0도 아니다.",
        "Where q = 0 and p > 0, the KL term diverges. JS compares each distribution with their mixture, which has no zero there, so it stays finite; the new category also means it is not zero."
      ],
      "concept": "kl-zero-support",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.entropy.html"
    },
    {
      "prompt": [
        "특징 200개의 p값에 scipy false_discovery_control(Benjamini-Hochberg)을 적용한다. 이 보정이 목표로 하는 성질은?",
        "scipy's false_discovery_control (Benjamini–Hochberg) is applied to 200 feature p-values. What property does it target?"
      ],
      "choices": [
        [
          "경보 중 거짓 발견의 기대 비율을 제어한다",
          "Controls the expected proportion of false discoveries among alerts"
        ],
        [
          "거짓 경보가 0개임을 보장한다",
          "Guarantees zero false alerts"
        ],
        [
          "모든 특징의 경보를 늘린다",
          "Increases alerts on every feature"
        ],
        [
          "효과 크기 판단을 대신한다",
          "Replaces judging effect size"
        ]
      ],
      "explanation": [
        "BH는 발견 중 거짓의 기대 비율(FDR)을 제어할 뿐 0개를 보장하지 않는다. 보정된 p값은 원래보다 작아지지 않아 경보가 늘지 않으며, 차이의 크기는 따로 판단해야 한다.",
        "BH controls the expected false share among discoveries (FDR); it does not guarantee zero. Adjusted p-values are never smaller than the originals, so alerts do not increase, and effect size still needs its own check."
      ],
      "concept": "false-discovery-rate",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.false_discovery_control.html"
    },
    {
      "prompt": [
        "야간 창은 40행뿐이고 KS 검정의 p = 0.30이다. '변화 없음'이 검증된 것인가?",
        "The overnight window has only 40 rows and the KS test gives p = 0.30. Has 'no drift' been verified?"
      ],
      "choices": [
        [
          "아니다—검정력이 낮아, 유의하지 않다는 것이 같다는 뜻은 아니다",
          "No; with low power, non-significance does not show equality"
        ],
        [
          "그렇다—p > 0.05이니 분포가 같다",
          "Yes; p > 0.05 means the distributions are identical"
        ],
        [
          "그렇다—p가 클수록 변화가 작다",
          "Yes; a larger p means smaller drift"
        ],
        [
          "아니다—KS는 40행으로 계산할 수 없다",
          "No; KS cannot be computed on 40 rows"
        ]
      ],
      "explanation": [
        "유의하지 않다는 것은 차이를 탐지하지 못했다는 뜻일 뿐이다. 표본이 작으면 큰 차이도 놓치므로 최소 표본 수를 두거나 창을 넓혀야 한다. KS 자체는 40행으로도 계산된다.",
        "Non-significance only means no difference was detected. Small samples miss even large differences, so set a minimum sample size or widen the window. KS itself runs fine on 40 rows."
      ],
      "concept": "statistical-power",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ks_2samp.html"
    },
    {
      "prompt": [
        "차지백은 최대 60일 뒤 도착한다. 최근 7일 예측의 사기 정밀도를, 라벨이 없는 건을 정상으로 처리해 계산했다. 믿을 만한가?",
        "Chargebacks arrive up to 60 days later. Fraud precision for the last 7 days of predictions was computed treating unlabeled cases as legitimate. Is it trustworthy?"
      ],
      "choices": [
        [
          "아니다—성숙 기간이 지난 예측만 평가해야 한다",
          "No; evaluate only predictions older than the maturity window"
        ],
        [
          "그렇다—라벨이 없으면 정상이다",
          "Yes; no label means legitimate"
        ],
        [
          "그렇다—7일이면 충분하다",
          "Yes; seven days is enough"
        ],
        [
          "아니다—사기 문제에는 정밀도를 쓸 수 없다",
          "No; precision cannot be used for fraud"
        ]
      ],
      "explanation": [
        "아직 오지 않은 차지백을 정상으로 세면, 맞힌 사기 예측이 오답으로 처리돼 정밀도가 낮게 왜곡된다. 60일이 지난 예측으로 계산해야 하며, 정밀도 자체는 유효한 지표다.",
        "Counting not-yet-arrived chargebacks as legitimate turns correct fraud flags into errors and understates precision. Compute it on predictions older than 60 days; precision itself remains a valid metric."
      ],
      "concept": "label-maturity",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-merge.html"
    },
    {
      "prompt": [
        "전처리가 다른 v2를 10% 카나리로 배포했다. 드리프트 모니터는 전체 트래픽을 한 창에 합친다. 무엇을 검증해야 하나?",
        "v2, with different preprocessing, runs as a 10% canary. The drift monitor pools all traffic into one window. What must be verified?"
      ],
      "choices": [
        [
          "모델 버전(변형)별로 지표를 나눠 계산해 섞임을 배제한다",
          "Compute metrics per model version (variant) to rule out mixing"
        ],
        [
          "합산이 더 정확하니 그대로 둔다",
          "Keep pooling because it is more accurate"
        ],
        [
          "카나리를 50%로 올려 효과를 키운다",
          "Raise the canary to 50% to amplify the effect"
        ],
        [
          "v1 기준만 지우고 다시 계산한다",
          "Delete only the v1 baseline and recompute"
        ]
      ],
      "explanation": [
        "두 버전을 합치면 v2의 전처리 차이가 분포 변화처럼 보이거나 10% 비중에 희석된다. 수집 데이터는 변형별로 저장되므로 나눠서 비교할 수 있다.",
        "Pooling makes v2's preprocessing difference look like drift, or dilutes it at 10% weight. Captured data is stored per variant, so the versions can be compared separately."
      ],
      "concept": "version-segmentation",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-capture.html"
    },
    {
      "prompt": [
        "일별 창은 UTC 자정에 끊고, 업무 요일은 KST(UTC+9)를 따른다. 매주 월요일 경보가 난다. 먼저 검증할 것은?",
        "Daily windows cut at UTC midnight; business weekdays follow KST (UTC+9). An alert fires every Monday. What should be verified first?"
      ],
      "choices": [
        [
          "KST 월요일 0~9시가 UTC 일요일 창에 들어가 요일이 섞이는지",
          "Whether KST Monday 00:00–09:00 falls into the UTC Sunday window, mixing weekdays"
        ],
        [
          "월요일마다 사용자층이 바뀌는지",
          "Whether the user base changes every Monday"
        ],
        [
          "모델이 월요일에만 재학습되는지",
          "Whether the model retrains only on Mondays"
        ],
        [
          "KS 검정이 월요일에만 동작하지 않는지",
          "Whether the KS test fails only on Mondays"
        ]
      ],
      "explanation": [
        "KST 월요일의 첫 9시간은 UTC로 일요일이다. 창 경계가 요일과 어긋나면 주말과 평일이 섞여 주기적 오경보가 날 수 있다. 사용자 행동을 단정하기 전에 시간대부터 맞춰 본다.",
        "The first nine hours of KST Monday are Sunday in UTC. Misaligned window boundaries mix weekend and weekday data and cause periodic false alerts; align time zones before claiming any behavior change."
      ],
      "concept": "window-timezone",
      "reference": "https://pandas.pydata.org/docs/reference/api/pandas.Series.dt.tz_convert.html"
    },
    {
      "prompt": [
        "장애로 country 결측이 30%였던 주간 자료로 기준을 만들었다. 지금 결측 25%가 위반 없이 통과한다. 검증할 것은?",
        "The baseline was built from a week when an outage left 30% of country values null. A current 25% null rate passes without violation. What should be verified?"
      ],
      "choices": [
        [
          "기준 자료가 정상 기간을 대표하는지—오염된 기준은 다시 만든다",
          "Whether the baseline represents a healthy period; rebuild a contaminated one"
        ],
        [
          "결측 25%가 정상이라는 것",
          "That 25% nulls are normal"
        ],
        [
          "결측 검사를 꺼도 된다는 것",
          "That the null check can be turned off"
        ],
        [
          "현재 창을 더 짧게 하면 된다는 것",
          "That a shorter current window fixes it"
        ]
      ],
      "explanation": [
        "제약 조건은 기준 통계에서 나오므로, 장애 기간을 기준으로 쓰면 허용 범위가 느슨해진다. 정상 자료로 기준을 다시 만들거나 제약을 검토해야 하며, 창 길이로는 해결되지 않는다.",
        "Constraints derive from baseline statistics, so an outage week loosens them. Rebuild the baseline from healthy data or review the constraint; window length does not fix it."
      ],
      "concept": "baseline-contamination",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-create-baseline.html"
    },
    {
      "prompt": [
        "price(원)와 weight(kg)에 같은 바서슈타인 임계값 5를 쓴다. 이 설정의 문제는?",
        "The same Wasserstein threshold of 5 is used for price (KRW) and weight (kg). What is wrong with this setup?"
      ],
      "choices": [
        [
          "거리가 특징의 단위를 따르므로 하나의 임계값을 특징끼리 비교할 수 없다",
          "The distance is in each feature's units, so one threshold is not comparable across features"
        ],
        [
          "바서슈타인은 항상 0~1이라 5에 도달할 수 없다",
          "Wasserstein is always 0–1, so 5 is unreachable"
        ],
        [
          "범주형 특징에만 쓸 수 있다",
          "It only works for categorical features"
        ],
        [
          "문제없다—단위와 무관하다",
          "Nothing; it is unit-free"
        ]
      ],
      "explanation": [
        "1차원 바서슈타인 거리는 값이 이동한 거리라, 원 단위에서 5는 미미하고 kg에서는 크다. 상한이 없고 수치형 특징에 쓰인다. 특징별 임계값이나 정규화가 필요하다.",
        "The 1-D Wasserstein distance is how far values moved: 5 is negligible in KRW but large in kg. It has no upper bound and applies to numeric features. Use per-feature thresholds or normalization."
      ],
      "concept": "metric-scale",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.wasserstein_distance.html"
    },
    {
      "prompt": [
        "범주가 50개인 특징에서 25개 범주는 각각 0.01 오르고 25개는 0.01 내렸다. L∞ 임계값이 0.05라면 결과는?",
        "In a 50-category feature, 25 categories rise 0.01 each and 25 fall 0.01. With an L-infinity threshold of 0.05, what happens?"
      ],
      "choices": [
        [
          "L∞ 0.01로 통과—넓게 퍼진 큰 변화를 놓칠 수 있다",
          "L∞ = 0.01 passes; a large diffuse shift can be missed"
        ],
        [
          "L∞ 0.50으로 경보",
          "L∞ = 0.50 and alerts"
        ],
        [
          "L∞ 0.25로 경보",
          "L∞ = 0.25 and alerts"
        ],
        [
          "L∞ 0으로 변화 없음",
          "L∞ = 0; no change"
        ]
      ],
      "explanation": [
        "L∞는 가장 큰 단일 범주 차이만 본다. 총 이동량(차이 합의 절반)은 0.25나 되지만 최대 차이가 0.01이라 통과한다. 범주가 많은 특징에는 다른 지표를 함께 써야 한다.",
        "L-infinity sees only the largest single-category difference. Total movement (half the sum of differences) is 0.25, but the maximum is 0.01, so it passes. High-cardinality features need another metric alongside it."
      ],
      "concept": "l-infinity-blind-spot",
      "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
    }
  ]
} satisfies AuthoredLesson;
