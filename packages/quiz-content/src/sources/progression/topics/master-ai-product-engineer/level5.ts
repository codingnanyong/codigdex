import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "편향된 피드백과 학습·서빙 차이를 걸러 내고 개선 모델을 단계적으로 검증한다",
    "Filter biased feedback and training-serving skew, and verify improved models in stages"
  ],
  "example": "canary vs control\ncorrection_time   -8%\nerror_reports ko  +40%\nerror_reports en  -5%\ntop chip clicks = 3x second chip",
  "questions": [
    {
      "prompt": [
        "모델이 보여 준 추천에 대해서만 수락·거절 피드백이 쌓인다. 이 데이터만으로 재학습할 때 생기는 문제는?",
        "Accept/reject feedback exists only for suggestions the model chose to show. What goes wrong if retraining uses only this data?"
      ],
      "choices": [
        [
          "노출 편향으로 추천되지 않은 사례를 배우지 못하므로 모델과 무관한 무작위 표본도 라벨링한다",
          "Exposure bias hides unsuggested cases; also label a random sample independent of the model"
        ],
        [
          "피드백이 많을수록 편향은 저절로 사라진다",
          "More feedback removes bias automatically"
        ],
        [
          "거절 데이터만 버리면 해결된다",
          "Dropping rejections fixes it"
        ],
        [
          "학습률을 낮추면 해결된다",
          "Lowering the learning rate fixes it"
        ]
      ],
      "explanation": [
        "모델이 선택한 데이터로만 학습하면 자기 강화 루프가 생깁니다. 양을 늘리거나 학습률을 바꿔도 보지 못한 영역은 채워지지 않습니다.",
        "Training only on model-selected data creates a self-reinforcing loop. More volume or learning-rate tweaks do not fill unseen regions."
      ],
      "concept": "ai-product.exposure-bias",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "예제에서 첫 번째 칩은 품질과 무관하게 두 번째보다 3배 클릭된다. 클릭을 학습 신호로 쓰려면?",
        "In the example, the first chip gets 3× the clicks of the second regardless of quality. How can clicks be used as training signal?"
      ],
      "choices": [
        [
          "노출 위치를 기록해 위치 효과를 분리하고 서빙 시에는 위치를 고정값으로 다룬다",
          "Log display position to separate its effect, and treat position as fixed at serving"
        ],
        [
          "1순위 클릭을 3배 가중한다",
          "Weight first-position clicks 3×"
        ],
        [
          "위치 정보는 버리고 클릭만 쓴다",
          "Drop position and use clicks only"
        ],
        [
          "두 번째 칩부터만 학습한다",
          "Train only from the second chip onward"
        ]
      ],
      "explanation": [
        "위치 효과를 분리하지 않으면 모델이 '1순위였기 때문에 클릭됨'을 품질로 배웁니다. 일부 위치만 쓰면 데이터가 왜곡됩니다.",
        "Without separating position, the model learns 'clicked because it was first' as quality. Using only some positions distorts the data."
      ],
      "concept": "ai-product.position-bias",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "includeExample": true
    },
    {
      "prompt": [
        "재학습 모델의 오프라인 향상이 운영에서 사라졌다. 배치 학습과 온라인 서빙이 특징을 다른 코드로 계산하고 있었다. 대책은?",
        "A retrained model's offline gain vanished in production. Batch training and online serving computed features with different code. What is the remedy?"
      ],
      "choices": [
        [
          "서빙 시 실제 사용한 특징을 기록해 학습에 재사용하고 두 경로의 특징을 대조한다",
          "Log features used at serving, reuse them for training, and compare both paths"
        ],
        [
          "오프라인 평가 집합을 더 크게 만든다",
          "Enlarge the offline test set"
        ],
        [
          "더 복잡한 모델로 차이를 흡수한다",
          "Absorb the gap with a more complex model"
        ],
        [
          "서빙 지표를 끄고 오프라인 지표만 본다",
          "Turn off serving metrics and watch offline only"
        ]
      ],
      "explanation": [
        "학습·서빙 차이는 데이터 크기나 모델 용량 문제가 아니라 입력 불일치입니다. 같은 특징을 쓰는지 확인해야 합니다.",
        "Training-serving skew is an input mismatch, not a data-size or capacity issue. Verify the same features are used."
      ],
      "concept": "ai-product.training-serving-skew",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "피드백 라벨을 두 검토자가 독립적으로 붙였더니 30%가 불일치했다. 학습에 쓰기 전 할 일은?",
        "Two reviewers independently labeled feedback and disagreed on 30%. What comes before training on it?"
      ],
      "choices": [
        [
          "라벨 지침을 명확히 하고 검토자 간 일치도를 측정해 개선한다",
          "Clarify labeling guidelines and measure and improve inter-reviewer agreement"
        ],
        [
          "다수결이 안 되면 무작위로 하나를 고른다",
          "Pick one at random when there is no majority"
        ],
        [
          "불일치 사례만 학습에 쓴다",
          "Train only on disagreements"
        ],
        [
          "더 경험 많은 검토자 한 명의 라벨을 그대로 쓴다",
          "Use one senior reviewer's labels as-is"
        ]
      ],
      "explanation": [
        "높은 불일치는 과업 정의가 모호하다는 신호입니다. 무작위 선택이나 한 사람 의존은 그 모호함을 정답처럼 굳힙니다.",
        "High disagreement signals an ambiguous task definition. Random picks or one person's view harden that ambiguity into 'truth'."
      ],
      "concept": "ai-product.label-agreement",
      "reference": "https://pair.withgoogle.com/chapter/data-collection/"
    },
    {
      "prompt": [
        "예제 카나리 결과에서 전체 수정 시간은 8% 줄었지만 한국어 오류 신고가 40% 늘었다. 다음 단계는?",
        "In the example canary, overall correction time fell 8%, but Korean-locale error reports rose 40%. What is next?"
      ],
      "choices": [
        [
          "승격을 멈추고 필요시 되돌린 뒤 한국어 구간을 조사한다",
          "Halt promotion, roll back if needed, and investigate the Korean segment"
        ],
        [
          "전체 지표가 좋으므로 전체 배포한다",
          "Promote fully because aggregate metrics improved"
        ],
        [
          "한국어 사용자만 카나리에서 빼고 승격한다",
          "Exclude Korean users from the canary and promote"
        ],
        [
          "신고 양식을 바꿔 신고 수를 줄인다",
          "Change the report form to reduce reports"
        ]
      ],
      "explanation": [
        "집계 개선이 특정 집단의 회귀를 가릴 수 있습니다. 대상을 빼거나 신고를 줄이면 문제가 사라지지 않고 보이지 않을 뿐입니다.",
        "Aggregate gains can hide a segment regression. Excluding users or suppressing reports hides the problem rather than fixing it."
      ],
      "concept": "ai-product.canary-segment-regression",
      "reference": "https://sre.google/workbook/canarying-releases/",
      "includeExample": true
    },
    {
      "prompt": [
        "몇 개 계정이 같은 문구로 수천 건의 '수정' 피드백을 보내고 있다. 학습 파이프라인에서 할 일은?",
        "A few accounts submit thousands of identical 'corrections'. What should the training pipeline do?"
      ],
      "choices": [
        [
          "계정별 기여 상한과 이상 탐지를 두고 의심 데이터는 검토 후 사용한다",
          "Cap per-account contribution, detect anomalies, and review suspicious data before use"
        ],
        [
          "피드백 양이 많으니 가중치를 높인다",
          "Weight it higher because volume is high"
        ],
        [
          "모든 사용자 피드백을 중단한다",
          "Stop all user feedback"
        ],
        [
          "다음 재학습까지 그대로 두고 결과를 본다",
          "Leave it until the next retrain and see"
        ]
      ],
      "explanation": [
        "소수 계정의 대량 피드백은 데이터 오염 경로가 될 수 있습니다. 전체 중단은 정상 신호까지 버리고, 관망은 오염된 모델을 배포합니다.",
        "Mass feedback from few accounts can poison data. Stopping everything discards good signal, and waiting ships a poisoned model."
      ],
      "concept": "ai-product.feedback-poisoning",
      "reference": "https://genai.owasp.org/llm-top-10/"
    },
    {
      "prompt": [
        "새 피드백 풀에 고정 평가 집합의 문서와 같은 문서가 섞여 들어왔다. 재학습 전에 할 일은?",
        "The new feedback pool contains documents that also appear in the fixed evaluation set. What should happen before retraining?"
      ],
      "choices": [
        [
          "평가 집합과 겹치는 문서를 학습 풀에서 제외해 평가의 독립성을 지킨다",
          "Exclude overlapping documents from the training pool to keep evaluation independent"
        ],
        [
          "평가 집합에서 해당 문서를 지워 학습에 쓴다",
          "Delete them from the evaluation set and train on them"
        ],
        [
          "겹쳐도 라벨이 새로우니 괜찮다",
          "Overlap is fine because labels are new"
        ],
        [
          "평가 집합을 새 피드백으로 매번 교체한다",
          "Replace the evaluation set with new feedback each time"
        ]
      ],
      "explanation": [
        "평가 문서로 학습하면 고정 평가가 부풀어 모델 간 비교가 무의미해집니다. 평가 집합을 매번 바꾸면 기준이 흔들립니다.",
        "Training on evaluation documents inflates the fixed evaluation and voids model comparisons. Replacing it each time removes a stable reference."
      ],
      "concept": "ai-product.eval-contamination",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "한 사용자가 피드백 사용 동의를 철회했다. 그의 수정 기록은 이미 학습 풀에 있다. 적절한 처리는?",
        "A user withdrew consent for feedback use. Their corrections are already in the training pool. What is appropriate?"
      ],
      "choices": [
        [
          "학습 풀에서 제거하고 그 데이터를 포함한 데이터셋 버전을 기록해 이후 학습에서 제외한다",
          "Remove them from the pool and record which dataset versions included them so later training excludes them"
        ],
        [
          "이미 수집했으므로 계속 사용한다",
          "Keep using them because they were already collected"
        ],
        [
          "사용자 ID만 지우고 내용은 유지한다",
          "Delete only the user ID and keep the content"
        ],
        [
          "다음 해에 일괄 정리한다",
          "Clean up in a yearly batch"
        ]
      ],
      "explanation": [
        "동의 철회 후 계속 쓰면 수집 목적과 권한을 벗어납니다. ID만 지운 내용도 그 사람의 데이터일 수 있고, 계보 기록이 있어야 제외가 확인됩니다.",
        "Continued use after withdrawal exceeds consent. Content without the ID can still be their data, and lineage records make exclusion verifiable."
      ],
      "concept": "ai-product.consent-withdrawal-lineage",
      "reference": "https://pair.withgoogle.com/chapter/data-collection/"
    },
    {
      "prompt": [
        "실제 정답은 2주 뒤 감사로 확인된다. 출시 첫 주 대시보드는 수락률만 보여 준다. 성공 판단은 어떻게 할까?",
        "True outcomes arrive via an audit two weeks later. The first-week dashboard shows only acceptance rate. How is success judged?"
      ],
      "choices": [
        [
          "수락률은 선행 신호로 보되 지연된 실제 결과로 확인한 뒤 성공을 선언한다",
          "Treat acceptance as a leading signal, then confirm with delayed ground truth before declaring success"
        ],
        [
          "첫 주 수락률로 바로 성공을 선언한다",
          "Declare success from first-week acceptance"
        ],
        [
          "감사 결과는 늦으니 무시한다",
          "Ignore the audit because it is late"
        ],
        [
          "수락률과 감사 결과 중 좋은 쪽을 보고한다",
          "Report whichever of the two looks better"
        ]
      ],
      "explanation": [
        "빠른 대리 지표는 조기 경보에 유용하지만 실제 결과와 어긋날 수 있습니다. 좋은 쪽만 고르는 것은 선택 보고입니다.",
        "Fast proxies help early warning but can diverge from outcomes. Reporting the better one is selective reporting."
      ],
      "concept": "ai-product.delayed-ground-truth",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "새 모델의 전체 정확도는 1%p 높지만 기존 모델이 맞히던 문서의 6%를 새로 틀린다. 출시 전에 무엇을 확인할까?",
        "The new model is 1 point more accurate overall but newly gets wrong 6% of documents the old one got right. What should be checked before release?"
      ],
      "choices": [
        [
          "두 모델의 결과 차이와 회귀 사례를 측정하고 사용자 영향을 검토한다",
          "Measure the delta between models and review regressed cases for user impact"
        ],
        [
          "전체 정확도가 높으니 차이는 볼 필요 없다",
          "Overall accuracy is higher, so differences need no review"
        ],
        [
          "회귀 사례를 평가 집합에서 뺀다",
          "Remove regressed cases from the evaluation set"
        ],
        [
          "새 모델과 옛 모델 결과를 무작위로 섞어 보여 준다",
          "Randomly mix old and new results"
        ]
      ],
      "explanation": [
        "순증가 뒤에 큰 이동이 숨어 있으면 익숙한 결과가 갑자기 틀려 신뢰를 잃을 수 있습니다. 회귀 사례 제거는 문제를 감춥니다.",
        "A net gain can hide large churn, breaking results users relied on and eroding trust. Removing regressions hides the issue."
      ],
      "concept": "ai-product.model-delta-regressions",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    }
  ]
} satisfies AuthoredLesson;
