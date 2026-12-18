import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "사용자 과제·오류 비용·공정한 기준선 비교로 AI 기능의 출시 여부를 판단한다",
    "Decide whether an AI feature should launch using the user task, error costs and a fair baseline comparison"
  ],
  "example": "| variant  | F1   | p95 ms | median fix time |\n| keyword  | 0.71 | 5      | 41s             |\n| model    | 0.73 | 900    | 40s             |\ngo/no-go criteria fixed before test",
  "questions": [
    {
      "prompt": [
        "태그 추천에서 '법무 보류' 태그를 잘못 붙이면 수동 검토 비용이 크고, 놓치면 비용이 작다. 임계값은 어떻게 정할까?",
        "In tag suggestion, wrongly adding a 'legal hold' tag is costly to review, while missing it is cheap. How should the threshold be set?"
      ],
      "choices": [
        [
          "검증 데이터에서 두 오류의 비용 비율을 반영해 임계값을 고른다",
          "Choose the threshold on validation data using the cost ratio of the two error types"
        ],
        [
          "모든 태그에 기본값 0.5를 그대로 쓴다",
          "Keep the default 0.5 for every tag"
        ],
        [
          "전체 정확도가 가장 높은 임계값을 고른다",
          "Pick the threshold with the highest overall accuracy"
        ],
        [
          "재현율이 가장 높은 임계값을 고른다",
          "Pick the threshold with the highest recall"
        ]
      ],
      "explanation": [
        "오류 비용이 비대칭이면 정확도나 재현율 하나만 최대화해도 비용이 큰 오탐이 늘 수 있습니다. 0.5는 비용과 무관한 관례일 뿐입니다.",
        "With asymmetric costs, maximizing accuracy or recall alone can increase expensive false positives. 0.5 is a convention unrelated to cost."
      ],
      "concept": "ai-product.cost-based-threshold",
      "reference": "https://scikit-learn.org/stable/modules/classification_threshold.html"
    },
    {
      "prompt": [
        "예제 표에서 모델의 F1은 0.02 높지만 지연은 180배이고 수정 시간은 1초 차이다. 성공 기준이 수정 시간이라면 판단은?",
        "In the example table, the model's F1 is 0.02 higher but its latency is 180× and fix time differs by 1s. If fix time is the success criterion, what is the decision?"
      ],
      "choices": [
        [
          "모델의 추가 가치가 입증되지 않았으니 기준선을 유지하고 개선을 계속한다",
          "Added value is not demonstrated; keep the baseline and keep iterating"
        ],
        [
          "F1이 높으므로 모델을 출시한다",
          "Ship the model because its F1 is higher"
        ],
        [
          "지연은 사용자 성과와 무관하므로 무시하고 출시한다",
          "Ignore latency as unrelated to outcomes and ship"
        ],
        [
          "F1 차이를 키우기 위해 평가 집합을 줄인다",
          "Shrink the evaluation set to widen the F1 gap"
        ]
      ],
      "explanation": [
        "오프라인 지표의 작은 향상은 사전에 정한 사용자 성과 개선을 대신하지 못합니다. 수정 시간이 거의 같다면 지연과 비용만 늘어납니다.",
        "A small offline gain does not replace the pre-agreed user outcome. With nearly equal fix time, the model only adds latency and cost."
      ],
      "concept": "ai-product.baseline-value-decision",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "includeExample": true
    },
    {
      "prompt": [
        "문서의 95%가 '태그 없음'이다. 모델 정확도가 95%라고 보고됐다. 먼저 의심할 것은?",
        "95% of documents are 'no tag'. A model reports 95% accuracy. What should be suspected first?"
      ],
      "choices": [
        [
          "항상 다수 클래스를 예측하는 기준선과 같은 성능일 수 있다",
          "It may perform no better than a baseline that always predicts the majority class"
        ],
        [
          "모델이 과소적합했으니 층을 더 쌓아야 한다",
          "The model underfits and needs more layers"
        ],
        [
          "정확도 95%면 충분하므로 확인할 필요가 없다",
          "95% accuracy is sufficient and needs no check"
        ],
        [
          "평가 집합이 너무 커서 점수가 낮아졌다",
          "The evaluation set is too large and lowered the score"
        ]
      ],
      "explanation": [
        "불균형 데이터에서는 다수 클래스만 내는 더미 기준선도 95%를 얻습니다. 기준선과 비교하고 클래스별 정밀도·재현율을 봐야 합니다.",
        "On imbalanced data a dummy majority-class predictor also scores 95%. Compare against it and inspect per-class precision and recall."
      ],
      "concept": "ai-product.dummy-baseline",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html#dummy-estimators"
    },
    {
      "prompt": [
        "'이미지' 태그는 파일 MIME 형식만으로 항상 결정된다. 팀은 이 태그도 모델로 예측하려 한다. 적절한 판단은?",
        "The 'image' tag is always determined by the file's MIME type. The team wants a model to predict it too. What is the sound decision?"
      ],
      "choices": [
        [
          "결정적 규칙으로 처리하고 모델은 규칙이 안 되는 태그에 쓴다",
          "Handle it with a deterministic rule and use the model only where rules fail"
        ],
        [
          "일관성을 위해 모든 태그를 모델로 예측한다",
          "Predict every tag with the model for consistency"
        ],
        [
          "규칙과 모델 결과를 평균 낸다",
          "Average the rule and model outputs"
        ],
        [
          "MIME 형식을 숨겨 모델이 스스로 배우게 한다",
          "Hide the MIME type so the model learns on its own"
        ]
      ],
      "explanation": [
        "정답이 결정적 규칙으로 정해지면 ML은 오류 가능성과 비용만 더합니다. ML은 규칙으로 풀기 어려운 부분에 씁니다.",
        "When the answer is fully determined by a rule, ML only adds error risk and cost. Use ML where rules are insufficient."
      ],
      "concept": "ai-product.ml-necessity",
      "reference": "https://developers.google.com/machine-learning/problem-framing/ml-framing"
    },
    {
      "prompt": [
        "추천 수락 버튼을 기본 선택으로 바꾸자 수락률은 30% 올랐지만 사후 수정 요청도 늘었다. 어떻게 해석할까?",
        "Making 'accept' the default selection raised acceptance by 30%, but later correction requests also rose. How should this be read?"
      ],
      "choices": [
        [
          "수락률은 대리 지표이므로 최종 태그 품질과 수정 비용으로 판단한다",
          "Acceptance is a proxy; judge by final tag quality and correction cost"
        ],
        [
          "수락률이 올랐으므로 기능이 개선됐다",
          "Acceptance rose, so the feature improved"
        ],
        [
          "수정 요청은 사용자 실수이므로 제외한다",
          "Exclude correction requests as user mistakes"
        ],
        [
          "수락률을 더 높이도록 추천 수를 늘린다",
          "Show more suggestions to raise acceptance further"
        ]
      ],
      "explanation": [
        "기본 선택은 검토 없이 수락하게 만들어 대리 지표를 부풀릴 수 있습니다. 사용자 과제의 결과 지표가 함께 나빠졌다면 개선이 아닙니다.",
        "A default selection can inflate a proxy by encouraging unreviewed acceptance. If outcome metrics worsen, it is not an improvement."
      ],
      "concept": "ai-product.proxy-metric",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "UI는 추천 칩 3개를 보여 주고 사용자가 하나를 고른다. 모델 평가 지표로 가장 맞는 것은?",
        "The UI shows three suggestion chips and the user picks one. Which offline metric best matches the product?"
      ],
      "choices": [
        [
          "정답 태그가 상위 3개 안에 있는 비율(recall@3)",
          "Fraction of items whose correct tag appears in the top three (recall@3)"
        ],
        [
          "1순위 예측의 정확도만",
          "Top-1 accuracy only"
        ],
        [
          "모든 태그에 대한 평균 손실값",
          "Mean loss over all tags"
        ],
        [
          "학습 데이터에서의 정확도",
          "Accuracy on the training data"
        ]
      ],
      "explanation": [
        "사용자는 세 개 중에서 고르므로 1순위만 보면 실제 쓸모를 과소평가하고, 학습 정확도는 일반화를 보여 주지 못합니다.",
        "Users choose among three, so top-1 understates usefulness, and training accuracy says nothing about generalization."
      ],
      "concept": "ai-product.metric-matches-ui",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html#top-k-accuracy-score"
    },
    {
      "prompt": [
        "실험 결과를 본 뒤 '수정 시간 3% 감소면 성공'으로 기준을 정하려 한다. 무엇이 문제인가?",
        "After seeing results, the team proposes 'a 3% fix-time reduction counts as success'. What is the problem?"
      ],
      "choices": [
        [
          "결과를 본 뒤 기준을 정하면 편향되므로 지표·임계·가드레일을 사전에 고정해야 한다",
          "Setting criteria after results is biased; fix metrics, thresholds and guardrails beforehand"
        ],
        [
          "3%는 너무 작으니 30%로 바꾸면 된다",
          "3% is too small; change it to 30%"
        ],
        [
          "기준은 출시 후에 정해도 된다",
          "Criteria can be set after launch"
        ],
        [
          "수정 시간 대신 모델 손실을 쓰면 된다",
          "Use model loss instead of fix time"
        ]
      ],
      "explanation": [
        "관측값에 맞춰 기준을 고르면 어떤 결과든 성공처럼 보일 수 있습니다. 숫자 크기가 아니라 결정 시점이 문제입니다.",
        "Picking criteria to fit observed values can make any result look like success. The issue is when the criterion is set, not its size."
      ],
      "concept": "ai-product.preregistered-criteria",
      "reference": "https://developers.google.com/machine-learning/problem-framing/ml-framing"
    },
    {
      "prompt": [
        "모델로 태깅 시간이 15% 줄었지만 잘못된 팀으로 라우팅된 문서가 2배가 됐다. 출시 판단은?",
        "The model cut tagging time 15% but doubled documents routed to the wrong team. What is the launch decision?"
      ],
      "choices": [
        [
          "가드레일 지표 위반이므로 시간 절감이 있어도 보류한다",
          "Hold the launch; the guardrail is breached despite the time saving"
        ],
        [
          "주 지표가 개선됐으므로 출시한다",
          "Ship because the primary metric improved"
        ],
        [
          "라우팅 오류는 다른 팀 책임이므로 무시한다",
          "Ignore routing errors as another team's problem"
        ],
        [
          "두 지표를 합산 점수로 만들어 상쇄한다",
          "Combine both into one score so they offset"
        ]
      ],
      "explanation": [
        "가드레일은 주 지표 개선과 맞바꿀 수 없는 피해를 막기 위해 둡니다. 합산 점수는 그 피해를 숨깁니다.",
        "Guardrails protect against harms that cannot be traded for primary-metric gains. A combined score hides that harm."
      ],
      "concept": "ai-product.guardrail-metric",
      "reference": "https://pair.withgoogle.com/chapter/user-needs/"
    },
    {
      "prompt": [
        "키워드 기준선은 작년 원본 데이터로, 모델은 정제된 최신 샘플로 평가했다. 모델이 더 좋다고 결론낼 수 있나?",
        "The keyword baseline was evaluated on last year's raw data and the model on a cleaned recent sample. Can we conclude the model is better?"
      ],
      "choices": [
        [
          "아니다. 같은 보류 평가 집합에서 같은 지표로 둘을 비교해야 한다",
          "No. Compare both on the same held-out set with the same metric"
        ],
        [
          "그렇다. 최신 데이터가 더 중요하다",
          "Yes. Recent data matters more"
        ],
        [
          "그렇다. 정제된 데이터가 더 정확하다",
          "Yes. Cleaned data is more accurate"
        ],
        [
          "기준선 점수에 일정 보정값을 더하면 된다",
          "Add a fixed correction to the baseline score"
        ]
      ],
      "explanation": [
        "데이터가 다르면 점수 차이가 모델 때문인지 데이터 난이도 때문인지 구분할 수 없습니다. 임의 보정값은 근거가 없습니다.",
        "With different data, a score gap cannot be attributed to the model rather than data difficulty. An arbitrary correction has no basis."
      ],
      "concept": "ai-product.fair-baseline-comparison",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "'사용자가 원할 태그'를 예측하려 하지만 과거에는 확인된 태그 없이 초안만 저장됐다. 먼저 할 일은?",
        "The goal is to predict 'tags users want', but history stores only unconfirmed drafts. What comes first?"
      ],
      "choices": [
        [
          "사람이 확인한 라벨을 어떻게 얻을지 정하고 수집한다",
          "Decide how to obtain human-confirmed labels and collect them"
        ],
        [
          "초안을 정답으로 보고 바로 학습한다",
          "Treat drafts as ground truth and train now"
        ],
        [
          "라벨 없이 큰 모델을 쓰면 해결된다",
          "A larger model solves it without labels"
        ],
        [
          "평가 없이 출시해 반응을 본다",
          "Ship without evaluation and watch reactions"
        ]
      ],
      "explanation": [
        "정답 라벨이 없으면 학습도 평가도 사용자 목표를 대표하지 못합니다. 초안은 확인되지 않은 대리값일 뿐입니다.",
        "Without trustworthy labels, neither training nor evaluation represents the user goal. Drafts are unconfirmed proxies."
      ],
      "concept": "ai-product.label-availability",
      "reference": "https://developers.google.com/machine-learning/problem-framing/ml-framing"
    }
  ]
} satisfies AuthoredLesson;
