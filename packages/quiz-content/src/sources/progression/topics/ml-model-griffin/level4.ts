import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계 사례, 버전 호환성, 동시성, 표본 크기 한계를 주어진 가정에서 검증한다",
    "Verify edge cases, version compatibility, concurrency and sample-size limits under stated assumptions"
  ],
  "example": "bundle  model  transform  n_features\nb2      v2     t2         18\nb3      v3     t3         20   <- serving now",
  "questions": [
    {
      "prompt": [
        "서빙은 b3(모델 v3 + 변환 t3, 특징 20개)를 실행 중이고 v3에 회귀가 생겼습니다. b2는 v2 + t2(특징 18개)입니다. 호환되는 롤백은?",
        "Serving runs b3 (model v3 + transform t3, 20 features) and v3 regressed. b2 is v2 + t2 (18 features). Which rollback is compatible?"
      ],
      "choices": [
        [
          "b2 묶음(v2 + t2)으로 한 단위로 전환한다",
          "Switch to bundle b2 (v2 + t2) as one unit"
        ],
        [
          "t3를 유지한 채 v2를 올린다",
          "Load v2 while keeping t3"
        ],
        [
          "v3를 유지하고 변환만 t2로 바꾼다",
          "Keep v3 but switch the transform to t2"
        ],
        [
          "장애 중에 v2를 t3 특징으로 재학습한다",
          "Retrain v2 on t3 features during the incident"
        ]
      ],
      "explanation": [
        "v2+t3과 v3+t2는 모두 특징 수가 맞지 않습니다. 장애 중 재학습은 검증되지 않은 새 모델을 만듭니다. 검증된 이전 묶음으로 돌아가야 합니다.",
        "v2+t3 and v3+t2 both mismatch feature counts, and retraining mid-incident creates a new, unvalidated model. Return to the validated previous bundle."
      ],
      "concept": "bundle-rollback",
      "reference": "https://scikit-learn.org/stable/model_persistence.html"
    },
    {
      "prompt": [
        "배처는 요청 16개가 모이거나 20 ms가 지나면 배치를 보냅니다. 트래픽이 10 rps(100 ms마다 1건)로 줄었습니다. 요청당 추가 대기는 대략 얼마인가요?",
        "A batcher flushes at 16 requests or after 20 ms. Traffic drops to 10 rps (one request per 100 ms). Roughly how much wait is added per request?"
      ],
      "choices": [
        [
          "약 20 ms — 타이머로 크기 1 배치가 나간다",
          "About 20 ms; the timer flushes a batch of one"
        ],
        [
          "0 ms — 트래픽이 적으니 대기가 없다",
          "0 ms, since traffic is low"
        ],
        [
          "약 1.6 s — 16건이 모일 때까지 기다린다",
          "About 1.6 s, waiting for 16 requests"
        ],
        [
          "약 100 ms — 다음 요청까지 기다린다",
          "About 100 ms, until the next request"
        ]
      ],
      "explanation": [
        "최대 대기 시간이 상한이므로 16건을 기다리지 않습니다. 저트래픽에서는 매 요청이 타이머만큼 기다리게 되는 것이 이 설정의 경계 비용입니다.",
        "The maximum wait caps the delay, so it never waits for 16 requests. At low traffic every request pays the timer, which is the edge cost of this setting."
      ],
      "concept": "batch-timeout-boundary",
      "reference": "https://github.com/tensorflow/serving/blob/master/tensorflow_serving/batching/README.md"
    },
    {
      "prompt": [
        "순서대로 호출: 특징 저장소 p99 60 ms, 모델 p99 280 ms. 클라이언트 제한 300 ms. 둘 다 300 ms 미만이면 종단 p99도 300 ms 미만이라고 볼 수 있나요?",
        "Sequential calls: feature store p99 60 ms, then model p99 280 ms; client timeout 300 ms. Since each is under 300 ms, is end-to-end p99 under 300 ms?"
      ],
      "choices": [
        [
          "보장되지 않는다. 종단 지연을 직접 측정하고 시간 초과 시 대체 응답을 정의한다",
          "Not guaranteed; measure end-to-end latency and define a timeout fallback"
        ],
        [
          "그렇다. 각 단계가 300 ms 미만이다",
          "Yes, each step is under 300 ms"
        ],
        [
          "그렇다. 가장 큰 값인 280 ms가 상한이다",
          "Yes, the largest value, 280 ms, is the bound"
        ],
        [
          "아니다. 평균이 반드시 340 ms이다",
          "No, the average must be 340 ms"
        ]
      ],
      "explanation": [
        "백분위수는 단계별로 더하거나 최댓값을 취해 종단 값을 얻을 수 없고, 두 꼬리가 겹치면 340 ms에 이를 수 있습니다. 평균도 이 값들로 결정되지 않습니다.",
        "Percentiles cannot be summed or maxed per step to get the end-to-end value, and coinciding tails can reach 340 ms. The average is not determined by these numbers either."
      ],
      "concept": "end-to-end-percentile",
      "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
    },
    {
      "prompt": [
        "Pipeline = StandardScaler → LogisticRegression이고 결측값 처리는 없습니다. 학습에는 NaN이 없었습니다. 서빙 요청에 NaN이 있으면 어떻게 되나요?",
        "Pipeline = StandardScaler → LogisticRegression, with no imputer; training had no NaN. A serving request contains NaN. What happens?"
      ],
      "choices": [
        [
          "스케일러는 NaN을 통과시키고 LogisticRegression이 오류를 낸다. 결측 계약 시험이 필요하다",
          "The scaler passes NaN through and LogisticRegression raises an error; a missing-value contract test is needed"
        ],
        [
          "NaN을 조용히 0으로 바꿔 예측한다",
          "NaN is silently treated as 0 and a prediction returns"
        ],
        [
          "NaN 특징을 건너뛰고 나머지로 예측한다",
          "The NaN feature is skipped and the rest are used"
        ],
        [
          "StandardScaler가 오류를 낸다",
          "StandardScaler raises the error"
        ]
      ],
      "explanation": [
        "StandardScaler는 NaN을 결측으로 보존하지만, LogisticRegression은 NaN 입력을 거부합니다. 실패가 정확히 어디서 나는지 알아야 경계 시험을 제대로 둘 수 있습니다.",
        "StandardScaler preserves NaN as missing, but LogisticRegression rejects NaN input. Knowing exactly where it fails tells you where to place the boundary test."
      ],
      "concept": "nan-handling-boundary",
      "reference": "https://scikit-learn.org/stable/modules/impute.html"
    },
    {
      "prompt": [
        "타깃은 7일 뒤 결과입니다(t일 특징, t+7일 라벨 확정). TimeSeriesSplit에서 평가 구간과 라벨 기간이 겹치는 학습 행을 빼려면?",
        "The target is a 7-day-ahead outcome (features at day t, label known at t+7). In TimeSeriesSplit, how do you exclude training rows whose labels overlap the test window?"
      ],
      "choices": [
        [
          "gap=7을 설정한다",
          "Set gap=7"
        ],
        [
          "먼저 행을 섞는다",
          "Shuffle the rows first"
        ],
        [
          "max_train_size=7을 설정한다",
          "Set max_train_size=7"
        ],
        [
          "n_splits=7을 설정한다",
          "Set n_splits=7"
        ]
      ],
      "explanation": [
        "gap은 학습 끝과 평가 시작 사이의 행을 제외합니다. 섞으면 시간 순서가 깨지고, max_train_size와 n_splits는 경계 겹침을 다루지 않습니다.",
        "gap drops rows between the end of training and the start of test. Shuffling breaks time order, and max_train_size and n_splits do not address boundary overlap."
      ],
      "concept": "timeseries-gap",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html"
    },
    {
      "prompt": [
        "환불 라벨: 환불은 2일 안에 기록되지만, '환불 없음'은 30일 뒤에야 확정됩니다. 출시 5일째 확정 라벨의 환불 비율이 60%입니다. 타당한 판단은?",
        "Refund labels: refunds are recorded within 2 days, but 'no refund' is confirmed only after 30 days. On day 5, the refund rate among confirmed labels is 60%. Which reading is valid?"
      ],
      "choices": [
        [
          "확정 라벨이 환불 쪽으로 치우쳐 있다. 성숙한 코호트만 평가하거나 30일을 기다린다",
          "Confirmed labels skew toward refunds; evaluate only matured cohorts or wait 30 days"
        ],
        [
          "실제 환불률이 60%이므로 경보를 낸다",
          "The true refund rate is 60%, so raise an alarm"
        ],
        [
          "모델 재현율이 60%이다",
          "Model recall is 60%"
        ],
        [
          "라벨이 늦으니 평가를 영원히 생략한다",
          "Labels are late, so skip evaluation permanently"
        ]
      ],
      "explanation": [
        "양성 라벨이 먼저 도착하므로 초기 확정분은 편향된 표본입니다. 성숙 기간을 맞춰 평가해야 하며, 평가를 포기할 이유는 아닙니다.",
        "Positive labels arrive first, so early confirmed labels are a biased sample. Evaluate on matured cohorts; that is no reason to abandon evaluation."
      ],
      "concept": "label-maturity-bias",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "300행 중 양성이 3행입니다. `StratifiedKFold(n_splits=5)`를 실행하면 어떻게 되나요?",
        "Of 300 rows, 3 are positive. What happens when you run `StratifiedKFold(n_splits=5)`?"
      ],
      "choices": [
        [
          "경고가 나오고, 일부 평가 폴드에는 양성이 없어 그 폴드의 재현율을 정의할 수 없다",
          "It warns; some test folds have no positives, so recall is undefined for them"
        ],
        [
          "오류로 멈춘다",
          "It stops with an error"
        ],
        [
          "양성을 복제해 모든 폴드에 넣는다",
          "It duplicates positives into every fold"
        ],
        [
          "모든 폴드에 양성 1개 이상을 보장한다",
          "It guarantees at least one positive per fold"
        ]
      ],
      "explanation": [
        "가장 작은 범주 수가 n_splits보다 적으면 scikit-learn은 경고만 내고 계속합니다. 층화는 표본을 만들어 내지 않으므로 양성 3개를 5개 폴드에 다 줄 수 없습니다.",
        "When the smallest class has fewer members than n_splits, scikit-learn warns and continues. Stratification cannot create samples, so 3 positives cannot cover 5 folds."
      ],
      "concept": "stratified-small-class",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.StratifiedKFold.html"
    },
    {
      "prompt": [
        "서빙 이미지가 scikit-learn을 올리면서, 이전 버전으로 피클한 모델을 불러올 때 버전 불일치 경고가 납니다. 안전한 검증 방법은?",
        "A serving image upgrades scikit-learn and loading a model pickled under an older version shows a version-mismatch warning. What is the safe verification?"
      ],
      "choices": [
        [
          "호환성을 미검증으로 보고, 학습 버전을 고정하거나 새 버전으로 다시 내보낸 뒤 검증·일치 시험을 재실행한다",
          "Treat compatibility as unverified: pin the training version, or re-export under the new version and rerun validation and parity tests"
        ],
        [
          "경고일 뿐이니 그대로 출시한다",
          "It is only a warning, so ship as is"
        ],
        [
          "경고 필터로 메시지를 숨긴다",
          "Suppress the message with a warning filter"
        ],
        [
          "predict가 오류 없이 반환되는지만 확인한다",
          "Only check that predict returns without error"
        ]
      ],
      "explanation": [
        "버전 간 피클 호환성은 보장되지 않으며, 오류 없이 다른 결과를 낼 수 있습니다. 예외가 없다는 것은 같은 예측이라는 증거가 아닙니다.",
        "Pickle compatibility across versions is not guaranteed and can yield different results without errors. No exception is not evidence of identical predictions."
      ],
      "concept": "pickle-version-compat",
      "reference": "https://scikit-learn.org/stable/model_persistence.html"
    },
    {
      "prompt": [
        "모델 파일을 실행 중에 교체했더니, 교체 순간의 요청 로그에 model=v4 transform=t3이 섞였습니다(v4는 t4가 짝). 동시성 안전한 교체 방식은?",
        "A model file was hot-swapped, and logs from the swap moment show model=v4 transform=t3 (v4 pairs with t4). Which swap is concurrency-safe?"
      ],
      "choices": [
        [
          "v4+t4 묶음을 새 버전으로 불러 참조를 원자적으로 바꾸고, 요청마다 두 버전을 기록한다",
          "Load the v4+t4 bundle as a new version, switch the reference atomically, and log both versions per request"
        ],
        [
          "모든 파드를 동시에 재시작한다",
          "Restart all pods at the same time"
        ],
        [
          "교체 동안 모든 요청을 막고 재학습한다",
          "Block all requests and retrain during the swap"
        ],
        [
          "모델 버전만 기록한다",
          "Log only the model version"
        ]
      ],
      "explanation": [
        "요청 하나가 한 묶음만 보도록 고정해야 섞이지 않습니다. 동시 재시작은 가용성을 잃고, 모델 버전만 기록하면 이 혼합을 발견할 수 없습니다.",
        "Pinning each request to one bundle prevents mixing. Restarting everything at once loses availability, and logging only the model version would hide this mix."
      ],
      "concept": "atomic-bundle-swap",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "카나리가 50건 중 1건 오류(2%), 기존은 100,000건 중 0.5%입니다. 안전 경보는 없고, 사전 규칙은 카나리 최소 5,000건 뒤 판단입니다. 지금 할 일은?",
        "The canary has 1 error in 50 requests (2%); control is 0.5% over 100,000. No safety alarm fired, and the preset rule requires 5,000 canary requests before deciding. What now?"
      ],
      "choices": [
        [
          "표본이 부족하므로 규칙대로 카나리를 유지하며 더 모은다",
          "The sample is too small; keep the canary running per the rule and collect more"
        ],
        [
          "4배 나쁘니 영구 롤백한다",
          "It is 4× worse, so roll back permanently"
        ],
        [
          "오류 1건은 사소하니 전체 승격한다",
          "One error is trivial, so promote fully"
        ],
        [
          "평균 지연만 비교해 결정한다",
          "Decide by comparing mean latency only"
        ]
      ],
      "explanation": [
        "오류율이 0.5%라도 50건 중 1건 이상 오류가 날 확률은 약 22%이므로, 이 데이터로는 두 모델을 구분할 수 없습니다. 미리 정한 최소 표본 규칙이 성급한 롤백과 승격을 모두 막습니다.",
        "Even at a 0.5% error rate, the chance of at least 1 error in 50 is about 22%, so this data cannot distinguish the models. The preset minimum-sample rule blocks both a hasty rollback and a hasty promotion."
      ],
      "concept": "canary-sample-size",
      "reference": "https://sre.google/workbook/canarying-releases/"
    }
  ]
} satisfies AuthoredLesson;
