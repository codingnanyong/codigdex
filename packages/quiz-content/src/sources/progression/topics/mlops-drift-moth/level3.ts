import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·표·지표 증거로 원인을 진단하되, 근거 없는 인과 단정은 피한다",
    "Diagnose causes from logs, tables and metrics without unsupported causal claims"
  ],
  "example": "feature  segment          baseline_null  current_null\ncountry  app_version=5.1  0.2%           31%\ncountry  app_version=5.0  0.2%           0.3%\n# collector v2 deployed 10:00; change starts 10:05",
  "questions": [
    {
      "prompt": [
        "수집기 v2 배포 뒤 country 결측률이 app_version=5.1에서만 0.2%→31%가 됐고, 5.0은 0.3%다. 가장 타당한 진단은?",
        "After collector v2 shipped, country nulls rose 0.2%→31% only for app_version=5.1; 5.0 stays at 0.3%. What is the best-supported diagnosis?"
      ],
      "choices": [
        [
          "5.1 경로의 수집 결함 가능성—그 버전의 수집·전송부터 확인한다",
          "A likely capture defect on the 5.1 path; inspect that version's collection first"
        ],
        [
          "5.1 사용자들이 국가 정보를 숨기기 시작했다",
          "5.1 users started hiding their country"
        ],
        [
          "모델의 개념 변화가 시작됐다",
          "The model has begun concept drift"
        ],
        [
          "전체 사용자 구성이 바뀐 분포 변화",
          "A population-wide shift in user composition"
        ]
      ],
      "explanation": [
        "변화가 한 버전에서만, 배포 시점에 맞춰 나타났다. 사용자 행동 변화라고 단정할 근거가 없고, 전체 구성 변화라면 5.0에도 보였어야 한다. 결측 증가는 개념 변화의 증거도 아니다.",
        "The change appears in one version only, timed with a deployment. Nothing supports a user-behavior claim; a population shift would also show in 5.0, and rising nulls are not evidence of concept drift."
      ],
      "concept": "segmented-missingness",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-interpreting-violations.html"
    },
    {
      "prompt": [
        "센서 공급처 한 곳에서만 temp 평균이 22→71.6이 되고 표준편차가 1.8배가 됐다. 다른 공급처는 그대로다. 가장 타당한 진단은?",
        "For one sensor vendor, temp mean went 22→71.6 and its std grew 1.8×; other vendors are unchanged. What is the best-supported diagnosis?"
      ],
      "choices": [
        [
          "°C에서 °F로 단위가 바뀌었을 가능성—공급처에 확인한다",
          "Likely a °C→°F unit change; confirm with the vendor"
        ],
        [
          "그 지역 기온이 실제로 크게 올랐다",
          "Actual temperatures rose sharply in that region"
        ],
        [
          "모델의 예측 품질이 떨어졌다",
          "The model's prediction quality dropped"
        ],
        [
          "무작위 잡음이라 무시해도 된다",
          "Random noise that can be ignored"
        ]
      ],
      "explanation": [
        "22 × 1.8 + 32 = 71.6이고 표준편차도 1.8배라 선형 단위 변환과 정확히 들어맞는다. 한 공급처에만 생겨 실제 기후로 보기 어렵고, 체계적인 변화라 잡음도 아니다. 확정하려면 공급처 확인이 필요하다.",
        "22 × 1.8 + 32 = 71.6 and the std scaled by 1.8, matching a linear unit conversion exactly. It affects one vendor only, so real weather is unlikely, and it is systematic, not noise. Confirmation still needs the vendor."
      ],
      "concept": "unit-change",
      "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
    },
    {
      "prompt": [
        "각 200만 행을 비교한 KS 결과가 통계량 0.004, p < 1e-10이고, 라벨 정확도는 그대로다. 올바른 해석은?",
        "KS on 2,000,000 rows each gives statistic 0.004 and p < 1e-10; labeled accuracy is unchanged. What is the right interpretation?"
      ],
      "choices": [
        [
          "통계적으로 유의하지만 효과가 매우 작아, 그 자체로 피해의 근거는 아니다",
          "Statistically significant but a tiny effect; not by itself evidence of harm"
        ],
        [
          "심각한 변화이므로 즉시 재학습한다",
          "Severe drift; retrain immediately"
        ],
        [
          "p값이 너무 작아 검정이 고장 났다",
          "The p-value is so small the test is broken"
        ],
        [
          "개념 변화가 증명됐다",
          "Concept drift is proven"
        ]
      ],
      "explanation": [
        "표본이 크면 아주 작은 차이도 유의해진다. 통계량 0.004는 누적분포 차이가 최대 0.4%p라는 뜻이고 정확도도 유지된다. 입력 검정으로는 입력-결과 관계 변화를 증명할 수 없다.",
        "Huge samples make tiny differences significant. A statistic of 0.004 means the CDFs differ by at most 0.4 points, and accuracy holds. An input test cannot prove a change in the input–outcome relationship."
      ],
      "concept": "effect-size-vs-significance",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ks_2samp.html"
    },
    {
      "prompt": [
        "출시 첫 시간부터 txn_amount 편향 경보가 났고 차이 크기는 일정하다. 학습에는 log(x+1)을 썼고 서빙은 원값을 보낸다. 진단은?",
        "A skew alert on txn_amount fired from the first launch hour with constant magnitude. Training used log(x+1); serving sends raw x. Diagnosis?"
      ],
      "choices": [
        [
          "학습과 서빙의 전처리 불일치",
          "A preprocessing mismatch between training and serving"
        ],
        [
          "시간이 지나며 쌓인 점진적 드리프트",
          "Gradual drift accumulating over time"
        ],
        [
          "라벨 도착 지연",
          "Delayed label arrival"
        ],
        [
          "출시일의 계절 효과",
          "A seasonal effect on launch day"
        ]
      ],
      "explanation": [
        "출시 직후부터 일정한 차이는 시간에 따른 변화가 아니라 변환 경로의 차이와 맞는다. 라벨 지연은 입력 편향을 만들지 않는다. 학습과 서빙이 같은 변환 코드를 써야 한다.",
        "A constant gap from the first hour fits differing transform paths, not change over time. Label delay cannot create input skew. Training and serving should share the same transform code."
      ],
      "concept": "preprocessing-skew",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "모델 품질 작업이 매칭 0건을 보고한다. 수집 데이터는 inferenceId UUID로 레코드를 식별하고, 정답 파일은 orderId를 쓴다. 원인은?",
        "A model-quality job reports 0 matched records. Captured data identifies records by inferenceId UUIDs; the ground-truth file uses orderId. Cause?"
      ],
      "choices": [
        [
          "예측과 정답을 잇는 식별자가 서로 맞지 않는다",
          "The identifiers joining predictions to ground truth do not match"
        ],
        [
          "모델 정확도가 0이 됐다",
          "Model accuracy fell to zero"
        ],
        [
          "입력 분포가 너무 많이 바뀌었다",
          "The input distribution shifted too much"
        ],
        [
          "정답 라벨이 아직 생성되지 않았다",
          "Ground-truth labels have not been created yet"
        ]
      ],
      "explanation": [
        "정답 레코드는 예측의 추론 ID로 병합된다. 정답 파일이 이미 있으니 미생성은 아니며, 매칭 0건은 성능 수치가 아니라 결합 실패를 뜻한다.",
        "Ground-truth records are merged by the prediction's inference ID. The label file exists, so labels were created; zero matches is a join failure, not a performance result."
      ],
      "concept": "ground-truth-join",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality-merge.html"
    },
    {
      "prompt": [
        "전체 AUC는 0.86→0.85인데, 트래픽의 12%인 new_users의 재현율은 0.80→0.55로 떨어졌다. 근거가 있는 결론은?",
        "Overall AUC moved 0.86→0.85, but recall for new_users (12% of traffic) fell 0.80→0.55. Which conclusion is supported?"
      ],
      "choices": [
        [
          "전체 지표가 특정 집단의 저하를 가렸으니 그 집단을 조사한다",
          "The aggregate masks a segment degradation; investigate that segment"
        ],
        [
          "전체가 거의 그대로이니 문제없다",
          "Overall is nearly unchanged, so there is no problem"
        ],
        [
          "모델 전체가 붕괴했다",
          "The whole model has collapsed"
        ],
        [
          "신규 사용자가 모든 오류의 원인이다",
          "New users cause all of the errors"
        ]
      ],
      "explanation": [
        "작은 집단의 큰 저하는 전체 평균에 희석된다. 나머지 집단은 안정적이므로 전체 붕괴가 아니고, 모든 오류가 신규 사용자 때문이라는 근거도 없다.",
        "A large drop in a small segment is diluted in the aggregate. Other segments are stable, so the model has not collapsed, and nothing shows new users cause all errors."
      ],
      "concept": "segment-analysis",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "예측 점수 평균이 0.31→0.42로 올랐다. 같은 기간의 성숙한 라벨로 본 정밀도·재현율은 변하지 않았다. 해석은?",
        "Mean prediction score rose 0.31→0.42. Matured labels for the same period show unchanged precision and recall. Interpretation?"
      ],
      "choices": [
        [
          "출력 분포는 바뀌었지만 성능 저하 증거는 없다—원인은 계속 조사한다",
          "Outputs shifted but there is no evidence of performance loss; keep investigating the cause"
        ],
        [
          "모델 성능이 떨어지고 있다",
          "Model performance is degrading"
        ],
        [
          "라벨이 잘못됐다고 결론 내린다",
          "Conclude that the labels are wrong"
        ],
        [
          "드리프트 탐지기가 고장 났다",
          "The drift detector is broken"
        ]
      ],
      "explanation": [
        "점수 이동은 실제 양성 비율이 바뀌어도 생길 수 있다. 라벨 기반 지표가 유지되니 저하라고 말할 수 없고, 라벨 오류나 탐지기 고장을 뒷받침하는 증거도 없다.",
        "A score shift can also come from a real change in the positive rate. Label-based metrics held, so degradation is unsupported, and nothing points to bad labels or a broken detector."
      ],
      "concept": "proxy-vs-labels",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html"
    },
    {
      "prompt": [
        "수집 행이 40% 줄었다. 서빙 로그에서 1MB 초과 요청의 504 비율이 0.1%→38%로 올랐다. 수집 데이터의 드리프트 지표는 안정적이다. 진단은?",
        "Captured rows fell 40%. Serving logs show 504s for >1MB requests rose 0.1%→38%. Drift metrics on captured data look stable. Diagnosis?"
      ],
      "choices": [
        [
          "실패 요청이 빠져 모니터링 표본이 편향됐을 수 있다—서빙 장애부터 다룬다",
          "Failed requests may bias the monitoring sample; address the serving failure first"
        ],
        [
          "트래픽 자체가 40% 줄었다",
          "Traffic itself fell by 40%"
        ],
        [
          "드리프트가 없으니 모두 정상이다",
          "No drift, so everything is healthy"
        ],
        [
          "모델 정확도가 떨어졌다",
          "Model accuracy dropped"
        ]
      ],
      "explanation": [
        "큰 요청이 실패하면 그 예측은 수집되지 않아, 안정적인 지표가 해당 집단을 놓친다. 로그상 요청은 계속 들어오니 트래픽 감소가 아니며, 정확도 하락은 근거가 없다.",
        "When large requests fail, their predictions are never captured, so stable metrics miss that group. Logs show requests still arriving, so traffic did not fall, and an accuracy drop is unsupported."
      ],
      "concept": "sampling-bias-from-failures",
      "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
    },
    {
      "prompt": [
        "0.5 임계값의 정확도는 같다. 신뢰도 표에서 예측 0.9 구간의 실제 양성 비율은 0.90→0.70이 됐다. 진단은?",
        "Accuracy at a 0.5 threshold is unchanged. In the reliability table, the observed positive rate in the 0.9 bin went 0.90→0.70. Diagnosis?"
      ],
      "choices": [
        [
          "확률이 과신된 보정 저하—확률을 쓰는 결정에 영향을 준다",
          "Calibration degraded (overconfident); it affects decisions that use probabilities"
        ],
        [
          "정확도가 떨어졌다",
          "Accuracy dropped"
        ],
        [
          "클래스 비율 변화가 증명됐다",
          "A class-ratio change is proven"
        ],
        [
          "이상 없다",
          "Nothing is wrong"
        ]
      ],
      "explanation": [
        "임계값 기준 정확도는 순서만 맞으면 유지될 수 있다. 0.9라고 예측한 경우 70%만 양성이므로 확률이 과신됐다. 원인이 클래스 비율이라고 단정할 근거는 없다.",
        "Thresholded accuracy can hold while rankings stay right. Only 70% of cases predicted at 0.9 are positive, so probabilities are overconfident; nothing proves the cause is the class ratio."
      ],
      "concept": "calibration-drift",
      "reference": "https://scikit-learn.org/stable/modules/calibration.html"
    },
    {
      "prompt": [
        "위반 보고서에 user_age의 누락 열과 새 age_years의 추가 열이 함께 나왔다. 진단은?",
        "A violations report shows a missing column for user_age and an extra column age_years at the same time. Diagnosis?"
      ],
      "choices": [
        [
          "상류에서 열 이름이 바뀌어 특징이 빠진 계약 문제일 가능성",
          "Likely an upstream rename that dropped the feature: a contract problem"
        ],
        [
          "사용자 나이 분포 변화",
          "A shift in the user age distribution"
        ],
        [
          "모델의 개념 변화",
          "Concept drift in the model"
        ],
        [
          "결측률 증가에 따른 자연 변동",
          "Natural variation from rising missingness"
        ]
      ],
      "explanation": [
        "한 열이 사라지면서 비슷한 이름의 열이 동시에 나타났다. 분포 변화가 아니라 입력 계약 위반이며, 확정하려면 상류의 변경 이력을 확인한다.",
        "One column vanished while a similarly named one appeared. That is an input-contract break, not a distribution shift; confirm it from the upstream change history."
      ],
      "concept": "column-contract",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-interpreting-violations.html"
    }
  ]
} satisfies AuthoredLesson;
