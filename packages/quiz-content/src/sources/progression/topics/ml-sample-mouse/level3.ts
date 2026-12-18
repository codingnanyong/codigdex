import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "대표 표본과 데이터 품질: 관측 증거로 가능한 원인을 좁힌다.",
    "Representative samples and data quality: Narrow explanations using observed evidence."
  ],
  "example": "define target population → audit labels + coverage\ngroup/time split → reserve independent evaluation",
  "questions": [
    {
      "prompt": [
        "운영은 40% 야간인데 학습은 야간 0%다. 확인된 사실은?",
        "Production is 40% nighttime while training has 0% nighttime data. What is established?"
      ],
      "choices": [
        [
          "학습과 운영의 조건 구성에 차이가 있다",
          "Training and production differ in condition coverage"
        ],
        [
          "조건별 대표성이 이미 입증됐다",
          "Condition coverage is already established"
        ],
        [
          "운영 야간 비중은 표본과 무관하다",
          "Nighttime usage share is irrelevant"
        ],
        [
          "야간 자료 부족이 성능 하락을 확정한다",
          "Missing night data proves quality decline"
        ]
      ],
      "explanation": [
        "학습과 운영의 조건 구성에 차이가 있다. 많은 행이 있어도 목표 조건이 빠지면 대표성이 보장되지 않는다",
        "Training and production differ in condition coverage. Many rows do not guarantee representation of missing target conditions"
      ],
      "concept": "ml-sample-mouse/target-population",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "실패 사용자 로그가 수집에서 빠진다. 높은 성공 비율의 한계는?",
        "Failed-user logs are excluded. What limits the high observed success ratio?"
      ],
      "choices": [
        [
          "수집 규칙이 실패 사례를 누락시킬 수 있다",
          "Collection rules may omit failures"
        ],
        [
          "수집 규칙은 성공 비율에 영향이 없다",
          "Collection rules cannot affect success ratio"
        ],
        [
          "실패 사용자가 실제로 없었다",
          "There were no failed users"
        ],
        [
          "성공 표본만으로 전체 성공률이 확정된다",
          "Successful samples prove overall success rate"
        ]
      ],
      "explanation": [
        "수집 규칙이 실패 사례를 누락시킬 수 있다. 선택 편향은 단순히 표본 수를 늘린다고 사라지지 않는다",
        "Collection rules may omit failures. Selection bias does not disappear merely by increasing sample size"
      ],
      "concept": "ml-sample-mouse/sample-inclusion-criteria",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "같은 텍스트의 라벨이 버전별로 반대다. 무엇을 조사할까?",
        "The same text has opposite labels across versions. What should be investigated?"
      ],
      "choices": [
        [
          "라벨 정책 변경과 적용 이력을 확인한다",
          "Check label-policy changes and their application history"
        ],
        [
          "모델이 반드시 잘못 학습했다",
          "The model necessarily learned incorrectly"
        ],
        [
          "라벨 정책 차이는 점수에 영향이 없다",
          "Policy differences cannot affect scores"
        ],
        [
          "동일 텍스트는 다른 라벨이 될 수 없다",
          "One text cannot receive different labels"
        ]
      ],
      "explanation": [
        "라벨 정책 변경과 적용 이력을 확인한다. 라벨 불일치는 모델 오류와 구분해 조사해야 한다",
        "Check label-policy changes and their application history. Label disagreement must be investigated separately from model error"
      ],
      "concept": "ml-sample-mouse/labeling-policy",
      "reference": "https://developers.google.com/machine-learning/data-prep/construct/labeling"
    },
    {
      "prompt": [
        "중복 제거 후 시험 점수가 내려갔다. 뒷받침되는 해석은?",
        "The test score falls after deduplication. Which interpretation is supported?"
      ],
      "choices": [
        [
          "이전 점수에 중복의 영향이 있었을 가능성이 있다",
          "Duplicates may have influenced the previous score"
        ],
        [
          "중복이 원인이었다고 완전히 증명됐다",
          "Duplicates are fully proven as the cause"
        ],
        [
          "점수 하락은 중복과 무관하다고 확정됐다",
          "The decline is proven unrelated to duplicates"
        ],
        [
          "낮은 점수는 평가 오류를 증명한다",
          "A lower score proves evaluation error"
        ]
      ],
      "explanation": [
        "이전 점수에 중복의 영향이 있었을 가능성이 있다. 바이트 해시만으로 변형된 같은 사례를 모두 찾을 수는 없다",
        "Duplicates may have influenced the previous score. Byte hashes alone cannot identify every transformed copy of one example"
      ],
      "concept": "ml-sample-mouse/duplicate-samples",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "시험 환자의 80%가 학습에도 있다. 새로운 환자 성능 해석은?",
        "Eighty percent of test patients also occur in training. What about performance on new patients?"
      ],
      "choices": [
        [
          "현재 평가가 새 환자 일반화를 직접 입증하지 못한다",
          "The evaluation does not directly establish generalization to new patients"
        ],
        [
          "새 환자 성능이 직접 증명됐다",
          "New-patient performance is directly proven"
        ],
        [
          "행이 다르면 환자 겹침은 무관하다",
          "Patient overlap is irrelevant when rows differ"
        ],
        [
          "80% 겹침은 완전 독립을 뜻한다",
          "80% overlap means full independence"
        ]
      ],
      "explanation": [
        "현재 평가가 새 환자 일반화를 직접 입증하지 못한다. 행의 무작위성은 개체의 독립성을 보장하지 않는다",
        "The evaluation does not directly establish generalization to new patients. Random rows do not guarantee independent entities"
      ],
      "concept": "ml-sample-mouse/group-based-splitting",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "무작위 분할은 높고 이후 월 평가는 낮다. 가능한 설명은?",
        "Random-split performance is high but next-month performance is low. What is a possible explanation?"
      ],
      "choices": [
        [
          "시간 구조나 변화가 무작위 분할에 가려졌을 수 있다",
          "Temporal structure or change may have been hidden by random splitting"
        ],
        [
          "9시 사건이니 10시에는 반드시 사용 가능했다",
          "The 09:00 event was necessarily available at 10:00"
        ],
        [
          "12시 수집은 사건 시각을 바꾸지 않으니 무관하다",
          "12:00 arrival is irrelevant because event time is unchanged"
        ],
        [
          "평가에서 미래 도착 값을 써도 된다",
          "Future arrivals may be used in evaluation"
        ]
      ],
      "explanation": [
        "시간 구조나 변화가 무작위 분할에 가려졌을 수 있다. 사건 시각과 데이터가 사용 가능해진 시각은 다를 수 있다",
        "Temporal structure or change may have been hidden by random splitting. Event time and data-availability time may differ"
      ],
      "concept": "ml-sample-mouse/time-ordered-splitting",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "전체 결측은 1%이나 특정 지역은 40%다. 무엇이 드러나는가?",
        "Overall missingness is 1% but one region has 40%. What is evident?"
      ],
      "choices": [
        [
          "전체 비율이 지역별 품질 격차를 가린다",
          "The aggregate rate hides a regional quality gap"
        ],
        [
          "전체 1%가 모든 지역을 대표한다",
          "The overall 1% represents every region"
        ],
        [
          "지역 40%는 전체 비율과 양립 불가다",
          "Regional 40% cannot coexist with overall 1%"
        ],
        [
          "집단별 결측은 수집 과정과 무관하다",
          "Cohort missingness is unrelated to collection"
        ]
      ],
      "explanation": [
        "전체 비율이 지역별 품질 격차를 가린다. 결측 값의 의미는 수집 과정과 집단에 따라 달라질 수 있다",
        "The aggregate rate hides a regional quality gap. The meaning of missingness can vary by collection process and cohort"
      ],
      "concept": "ml-sample-mouse/missingness-audit",
      "reference": "https://scikit-learn.org/stable/modules/impute.html"
    },
    {
      "prompt": [
        "전체 표본은 많지만 중요 양성 평가가 2건이다. 무엇이 한계인가?",
        "The sample is large but evaluation has two critical positives. What is the limitation?"
      ],
      "choices": [
        [
          "희귀 집단 성능의 불확실성이 크다",
          "Performance uncertainty for the rare group is large"
        ],
        [
          "전체 크기가 희귀 집단 확실성을 보장한다",
          "Total size guarantees rare-cohort certainty"
        ],
        [
          "희귀 평가 2건이면 오차가 없다",
          "Two rare evaluation cases eliminate error"
        ],
        [
          "드문 집단은 평가에서 빼도 된다",
          "Rare cohorts can be omitted from evaluation"
        ]
      ],
      "explanation": [
        "희귀 집단 성능의 불확실성이 크다. 전체 규모와 중요 집단의 근거량은 다르다",
        "Performance uncertainty for the rare group is large. Overall size differs from the amount of evidence for a critical cohort"
      ],
      "concept": "ml-sample-mouse/rare-case-coverage",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "같은 경로의 행 수가 매일 바뀐다. 이전 평가 재현의 한계는?",
        "The row count at one path changes daily. What limits reproduction of an earlier evaluation?"
      ],
      "choices": [
        [
          "경로만으로 당시 행 집합을 식별할 수 없다",
          "The path alone cannot identify the earlier row set"
        ],
        [
          "경로가 같으니 동일 자료다",
          "The same path means identical data"
        ],
        [
          "행 수 변화는 입력 변경을 배제한다",
          "Changing row counts rules out input change"
        ],
        [
          "최신 파일이 과거 입력을 보장한다",
          "The latest file guarantees past inputs"
        ]
      ],
      "explanation": [
        "경로만으로 당시 행 집합을 식별할 수 없다. 재현 가능성과 자료 사용 가능성은 함께 추적해야 한다",
        "The path alone cannot identify the earlier row set. Reproducibility and permission to use data must both be tracked"
      ],
      "concept": "ml-sample-mouse/sample-provenance",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "낮은 점수 사례만 반복 제거된다. 무엇이 확인되는가?",
        "Only low-scoring cases are repeatedly removed. What is established?"
      ],
      "choices": [
        [
          "평가 집합이 결과에 맞춰 선택되고 있다",
          "The evaluation set is being selected based on outcomes"
        ],
        [
          "시험이 선택 과정과 독립이다",
          "The test is independent of selection"
        ],
        [
          "어려운 사례 제거는 모집단을 보존한다",
          "Removing hard cases preserves the population"
        ],
        [
          "같은 시험 이름이 독립성을 보장한다",
          "The same test name guarantees independence"
        ]
      ],
      "explanation": [
        "평가 집합이 결과에 맞춰 선택되고 있다. 평가 자료를 보고 내린 결정도 선택 과정의 일부다",
        "The evaluation set is being selected based on outcomes. Decisions made after viewing evaluation data are part of selection"
      ],
      "concept": "ml-sample-mouse/evaluation-sample-independence",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
