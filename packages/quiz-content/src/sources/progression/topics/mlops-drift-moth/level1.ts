import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "변화 감시의 각 역할(편향·드리프트·데이터 품질·모델 품질·서비스 상태)을 구체 사례로 구분한다",
    "Distinguish monitoring roles (skew, drift, data quality, model quality, service health) through concrete cases"
  ],
  "example": "check             compares                          needs labels\nskew              serving data vs training data     no\nprediction drift  serving now vs serving earlier    no\ndata quality      types / nulls / ranges vs rules   no\nmodel quality     predictions vs ground truth       yes",
  "questions": [
    {
      "prompt": [
        "운영 입력 분포를 모델 학습에 쓴 데이터 분포와 비교한다. Vertex AI 모델 모니터링에서 이 검사는 무엇인가?",
        "Production feature distributions are compared with the data used to train the model. In Vertex AI Model Monitoring, what is this check?"
      ],
      "choices": [
        [
          "학습-서빙 편향(skew) 감지",
          "Training-serving skew detection"
        ],
        [
          "예측 드리프트 감지",
          "Prediction drift detection"
        ],
        [
          "정답 기반 모델 품질 측정",
          "Label-based model quality measurement"
        ],
        [
          "엔드포인트 지연 시간 측정",
          "Endpoint latency measurement"
        ]
      ],
      "explanation": [
        "드리프트는 운영 데이터를 이전 운영 기간과 비교한다. 학습 데이터가 기준이면 편향 감지이고, 둘 다 정답 라벨이나 지연 시간은 쓰지 않는다.",
        "Drift compares production data with earlier production data; when the training data is the baseline, the check is skew. Neither uses labels or latency."
      ],
      "concept": "training-serving-skew",
      "reference": "https://cloud.google.com/vertex-ai/docs/model-monitoring/overview"
    },
    {
      "prompt": [
        "학습 데이터로 데이터 품질 기준(baseline) 작업을 실행했다. 그 결과물의 역할은?",
        "A data-quality baseline job runs on the training dataset. What does its output do?"
      ],
      "choices": [
        [
          "이후 수집된 입력을 평가할 통계와 제약 조건을 제공한다",
          "Provides statistics and constraints used to evaluate later captured inputs"
        ],
        [
          "드리프트 때 자동으로 교체할 새 모델을 만든다",
          "Produces a new model to swap in automatically on drift"
        ],
        [
          "운영 예측에 붙일 정답 라벨을 생성한다",
          "Generates ground-truth labels for production predictions"
        ],
        [
          "학습 데이터의 결측을 채워 재학습 자료로 저장한다",
          "Imputes training gaps and saves them as retraining data"
        ]
      ],
      "explanation": [
        "기준 작업은 통계와 제약 조건만 만든다. 이후 모니터링 작업이 그 기준과 비교해 위반을 보고하며, 모델·라벨·보정 데이터는 만들지 않는다.",
        "The baseline job only produces statistics and constraints. Later monitoring jobs compare captured data against them and report violations; it creates no model, labels or imputed data."
      ],
      "concept": "monitoring-baseline",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-create-baseline.html"
    },
    {
      "prompt": [
        "정답 라벨이 도착하기 전에는 결과를 낼 수 없는 모니터는?",
        "Which monitor cannot produce results until ground-truth labels arrive?"
      ],
      "choices": [
        [
          "예측과 정답을 비교하는 모델 품질 모니터",
          "A model-quality monitor comparing predictions with ground truth"
        ],
        [
          "입력 특징의 분포 비교",
          "Input feature distribution comparison"
        ],
        [
          "결측률·자료형 같은 데이터 품질 검사",
          "Data-quality checks such as missingness and types"
        ],
        [
          "예측 점수의 분포 비교",
          "Prediction-score distribution comparison"
        ]
      ],
      "explanation": [
        "나머지 세 검사는 입력이나 출력만 보므로 라벨 없이도 실행된다. 정확도·정밀도 같은 품질 지표는 정답이 병합된 뒤에야 계산된다.",
        "The other three checks look only at inputs or outputs, so they run without labels. Quality metrics such as accuracy or precision need merged ground truth."
      ],
      "concept": "label-dependent-monitoring",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html"
    },
    {
      "prompt": [
        "신청자 소득 분포는 기준과 같지만, 정책 변경 뒤 같은 소득에서 연체가 더 자주 생긴다. 무엇이 바뀐 것인가?",
        "Applicant income distribution matches the baseline, but after a policy change the same incomes now default more often. What changed?"
      ],
      "choices": [
        [
          "입력과 결과 사이의 관계(개념 변화)",
          "The relationship between inputs and outcomes (concept drift)"
        ],
        [
          "입력 분포만 이동한 공변량 변화",
          "Only the input distribution (covariate shift)"
        ],
        [
          "자료형·결측 같은 입력 데이터 품질",
          "Input data quality such as types or nulls"
        ],
        [
          "서빙 지연과 오류율",
          "Serving latency and error rate"
        ]
      ],
      "explanation": [
        "입력 분포가 그대로이므로 공변량 변화가 아니다. 같은 입력의 결과가 달라진 것이어서 입력 분포 검사로는 보이지 않고, 라벨 기반 성능으로만 드러난다.",
        "The input distribution is unchanged, so this is not covariate shift. Outcomes changed for the same inputs, which input-distribution checks cannot see; only label-based performance reveals it."
      ],
      "concept": "concept-drift",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html"
    },
    {
      "prompt": [
        "숫자였던 age 열이 '34' 같은 문자열로 들어온다. 먼저 어떤 문제로 분류해야 하나?",
        "The numeric age column now arrives as strings such as '34'. How should this be classified first?"
      ],
      "choices": [
        [
          "스키마·자료형 위반인 데이터 품질 문제",
          "A data-quality problem: a schema/type violation"
        ],
        [
          "사용자 나이대가 바뀐 분포 변화",
          "A distribution shift in user ages"
        ],
        [
          "나이와 결과의 관계가 바뀐 개념 변화",
          "Concept drift in the age–outcome relationship"
        ],
        [
          "계절에 따른 정상 변동",
          "Normal seasonal variation"
        ]
      ],
      "explanation": [
        "값의 의미가 아니라 형식이 깨졌다. 분포를 비교하기 전에 스키마 검사가 이상으로 잡아야 하며, 나이대 변화로 해석하면 실제 원인을 놓친다.",
        "The format broke, not the meaning of the values. Schema validation should flag it before any distribution comparison; reading it as an age shift misses the real cause."
      ],
      "concept": "schema-anomaly",
      "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
    },
    {
      "prompt": [
        "특징 분포는 기준과 같은데 p99 지연이 두 배가 되고 5xx 응답이 늘었다. 무엇을 가리키는가?",
        "Feature distributions match the baseline, but p99 latency doubled and 5xx responses rose. What does this indicate?"
      ],
      "choices": [
        [
          "서빙 시스템 상태 문제",
          "A serving-system health problem"
        ],
        [
          "입력 데이터 드리프트",
          "Input data drift"
        ],
        [
          "학습-서빙 편향",
          "Training-serving skew"
        ],
        [
          "정답 라벨 지연",
          "Delayed ground-truth labels"
        ]
      ],
      "explanation": [
        "지연과 오류는 서비스 신호다. 입력 분포가 같으니 드리프트나 편향의 근거가 없고, 라벨 지연은 응답 시간이나 5xx와 무관하다.",
        "Latency and errors are service signals. Matching input distributions give no evidence of drift or skew, and label delay has nothing to do with response time or 5xx."
      ],
      "concept": "service-health-signals",
      "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
    },
    {
      "prompt": [
        "매년 12월 겨울 상품 특징이 예년과 같은 방향으로 이동하고, 라벨로 잰 정확도는 유지된다. 이 변화는?",
        "Every December, winter-product features shift the same way as in prior years, and label-based accuracy holds. How should this change be classified?"
      ],
      "choices": [
        [
          "성능 저하 없는 예상된 계절적 분포 변화",
          "An expected seasonal shift without performance loss"
        ],
        [
          "즉시 되돌려야 할 모델 고장",
          "A model failure requiring immediate rollback"
        ],
        [
          "수집 오류로 인한 데이터 손상",
          "Data corruption from a collection error"
        ],
        [
          "학습-서빙 전처리 불일치",
          "A training–serving preprocessing mismatch"
        ]
      ],
      "explanation": [
        "분포가 바뀌었다는 사실만으로 고장은 아니다. 매년 반복되는 패턴이고 정답 기반 성능이 유지되므로 손상이나 불일치의 근거도 없다.",
        "A changed distribution alone is not a failure. The pattern repeats yearly and label-based performance holds, so there is no evidence of corruption or mismatch."
      ],
      "concept": "benign-drift",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html"
    },
    {
      "prompt": [
        "라벨이 아직 없어 '승인' 예측 비율만 본다. 이 비율이 바뀌었다면 확정되는 사실은?",
        "Labels are not yet available, so the team tracks the share of 'approve' predictions. If that share changes, what is established?"
      ],
      "choices": [
        [
          "모델 출력이 바뀌었다는 것—성능은 라벨로 확인해야 한다",
          "That model outputs changed; performance still needs label confirmation"
        ],
        [
          "정확도가 떨어졌다는 것",
          "That accuracy has dropped"
        ],
        [
          "입력 분포는 그대로라는 것",
          "That input distributions are unchanged"
        ],
        [
          "정답 라벨의 정의가 바뀌었다는 것",
          "That the label definition changed"
        ]
      ],
      "explanation": [
        "출력 비율은 대리 지표다. 실제 승인 대상이 늘었을 수도 있어 정확도 하락을 증명하지 못하고, 입력이나 라벨 정의에 대해서도 아무것도 확정하지 않는다.",
        "The output share is a proxy. More applicants may truly qualify, so it does not prove an accuracy drop, and it establishes nothing about inputs or the label definition."
      ],
      "concept": "prediction-drift-proxy",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html"
    },
    {
      "prompt": [
        "모니터가 '가장 중요한 특징의 기여도 순위가 바뀌었다'고 경보했다. 무엇을 측정한 것인가?",
        "A monitor alerts that the top feature's attribution ranking changed. What did it measure?"
      ],
      "choices": [
        [
          "기준 대비 특징이 예측에 기여하는 정도의 변화",
          "A change in how much features contribute to predictions versus baseline"
        ],
        [
          "특징 값의 결측률 변화",
          "A change in a feature's missing-value rate"
        ],
        [
          "예측이 정답과 일치하는 비율의 변화",
          "A change in agreement with ground truth"
        ],
        [
          "엔드포인트 처리량 변화",
          "A change in endpoint throughput"
        ]
      ],
      "explanation": [
        "기여도 드리프트는 예측에 대한 설명값의 변화를 본다. 결측률, 정답 일치율, 처리량은 각각 다른 모니터가 맡는다.",
        "Attribution drift tracks changes in the explanations behind predictions. Missingness, ground-truth agreement and throughput each belong to other monitors."
      ],
      "concept": "feature-attribution-drift",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-monitor-feature-attribution-drift.html"
    },
    {
      "prompt": [
        "데이터 품질 보고서에서 completeness가 0.97→0.80으로 떨어졌다. 이 값은 무엇을 재는가?",
        "A data-quality report shows completeness fell from 0.97 to 0.80. What does this value measure?"
      ],
      "choices": [
        [
          "해당 특징에서 결측이 아닌 값의 비율",
          "The fraction of non-missing values for that feature"
        ],
        [
          "기준과 현재 분포 사이의 거리",
          "The distance between baseline and current distributions"
        ],
        [
          "예측이 정답과 일치한 비율",
          "The fraction of predictions matching ground truth"
        ],
        [
          "요청 중 성공 응답의 비율",
          "The fraction of requests answered successfully"
        ]
      ],
      "explanation": [
        "완전성은 결측이 아닌 값의 비율이므로 0.80은 값의 20%가 비었다는 뜻이다. 분포 거리, 정확도, 요청 성공률과는 다른 지표다.",
        "Completeness is the fraction of non-missing values, so 0.80 means 20% are empty. It is not a distribution distance, an accuracy or a request success rate."
      ],
      "concept": "completeness",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-interpreting-violations.html"
    }
  ]
} satisfies AuthoredLesson;
