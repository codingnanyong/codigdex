import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "대표 표본과 데이터 품질: 구체적인 입력으로 결과를 예측한다.",
    "Representative samples and data quality: Predict results from concrete inputs."
  ],
  "example": "define target population → audit labels + coverage\ngroup/time split → reserve independent evaluation",
  "questions": [
    {
      "prompt": [
        "낮·밤 모두 예측할 모델에 낮 자료만 있다. 우선 공백은?",
        "A model will predict by day and night but only daytime data exist. What is the first coverage gap?"
      ],
      "choices": [
        [
          "야간 조건의 대표성이 부족하다",
          "Nighttime conditions lack representation"
        ],
        [
          "낮 자료 수만 더 늘린다",
          "Only increase daytime sample size"
        ],
        [
          "야간 성능이 자동 보장된다고 본다",
          "Assume nighttime performance is guaranteed"
        ],
        [
          "야간 자료를 평가에서 제외한다",
          "Exclude nighttime data from evaluation"
        ]
      ],
      "explanation": [
        "야간 조건의 대표성이 부족하다. 많은 행이 있어도 목표 조건이 빠지면 대표성이 보장되지 않는다",
        "Nighttime conditions lack representation. Many rows do not guarantee representation of missing target conditions"
      ],
      "concept": "ml-sample-mouse/target-population",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "응답한 고객만 설문 표본이다. 일반화 전 점검은?",
        "A survey includes only responding customers. What needs checking before generalization?"
      ],
      "choices": [
        [
          "응답자와 비응답자의 관측 가능한 차이를 확인한다",
          "Check observable differences between respondents and nonrespondents"
        ],
        [
          "응답자 수만 전체 사용자 수로 본다",
          "Treat respondent count as the total population"
        ],
        [
          "비응답자는 응답자와 같다고 가정한다",
          "Assume nonrespondents match respondents"
        ],
        [
          "응답률과 무관하게 일반화한다",
          "Generalize regardless of response selection"
        ]
      ],
      "explanation": [
        "응답자와 비응답자의 관측 가능한 차이를 확인한다. 선택 편향은 단순히 표본 수를 늘린다고 사라지지 않는다",
        "Check observable differences between respondents and nonrespondents. Selection bias does not disappear merely by increasing sample size"
      ],
      "concept": "ml-sample-mouse/sample-inclusion-criteria",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "두 평가자가 같은 사례를 서로 다르게 분류한다. 첫 작업은?",
        "Two annotators classify one case differently. What comes first?"
      ],
      "choices": [
        [
          "판정 규칙과 애매한 사례 처리 기준을 맞춘다",
          "Align decision rules and handling of ambiguous cases"
        ],
        [
          "불일치 사례를 모두 삭제한다",
          "Delete all disagreements"
        ],
        [
          "한 사람의 기존 라벨을 근거 없이 선택한다",
          "Choose one old label without justification"
        ],
        [
          "라벨 기준 없이 다수 행만 늘린다",
          "Add more rows without a labeling policy"
        ]
      ],
      "explanation": [
        "판정 규칙과 애매한 사례 처리 기준을 맞춘다. 라벨 불일치는 모델 오류와 구분해 조사해야 한다",
        "Align decision rules and handling of ambiguous cases. Label disagreement must be investigated separately from model error"
      ],
      "concept": "ml-sample-mouse/labeling-policy",
      "reference": "https://developers.google.com/machine-learning/data-prep/construct/labeling"
    },
    {
      "prompt": [
        "같은 사진 사본이 학습과 시험에 있다. 위험은?",
        "Copies of one photograph appear in training and testing. What is the risk?"
      ],
      "choices": [
        [
          "독립 평가가 훼손돼 성능이 부풀 수 있다",
          "Evaluation independence can break and inflate performance"
        ],
        [
          "사본을 더 늘려 시험 표본을 키운다",
          "Add more copies to enlarge testing"
        ],
        [
          "사본은 독립 사례로 간주한다",
          "Treat copies as independent examples"
        ],
        [
          "같은 사진의 시험은 새 사진을 보장한다",
          "Testing copies guarantees new-photo performance"
        ]
      ],
      "explanation": [
        "독립 평가가 훼손돼 성능이 부풀 수 있다. 바이트 해시만으로 변형된 같은 사례를 모두 찾을 수는 없다",
        "Evaluation independence can break and inflate performance. Byte hashes alone cannot identify every transformed copy of one example"
      ],
      "concept": "ml-sample-mouse/duplicate-samples",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "한 환자의 방문 10건을 무작위 행 분할했다. 문제는?",
        "Ten visits from one patient are split randomly by row. What is the concern?"
      ],
      "choices": [
        [
          "같은 환자 정보가 학습과 시험에 겹칠 수 있다",
          "The same patient's information can overlap training and testing"
        ],
        [
          "방문 행이 다르니 독립이다",
          "Different visit rows mean independence"
        ],
        [
          "환자 ID만 지우면 겹침이 해결된다",
          "Deleting patient IDs resolves overlap"
        ],
        [
          "더 많이 섞으면 개체 정보가 사라진다",
          "More shuffling removes entity information"
        ]
      ],
      "explanation": [
        "같은 환자 정보가 학습과 시험에 겹칠 수 있다. 행의 무작위성은 개체의 독립성을 보장하지 않는다",
        "The same patient's information can overlap training and testing. Random rows do not guarantee independent entities"
      ],
      "concept": "ml-sample-mouse/group-based-splitting",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "6월 예측 모델을 만들며 7월 라벨을 특징에 썼다. 문제는?",
        "A June predictor uses July labels as features. What is wrong?"
      ],
      "choices": [
        [
          "예측 시점 이후 정보가 포함됐다",
          "Information after prediction time was included"
        ],
        [
          "미래 정보가 있으면 평가가 더 공정하다",
          "Future information makes evaluation fairer"
        ],
        [
          "라벨 자료형만 맞으면 허용된다",
          "Matching label types make it acceptable"
        ],
        [
          "무작위 분할이 미래 정보를 제거한다",
          "Random splitting removes future information"
        ]
      ],
      "explanation": [
        "예측 시점 이후 정보가 포함됐다. 사건 시각과 데이터가 사용 가능해진 시각은 다를 수 있다",
        "Information after prediction time was included. Event time and data-availability time may differ"
      ],
      "concept": "ml-sample-mouse/time-ordered-splitting",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "기기 A만 온도 값이 자주 비었다. 평균 하나로 채우기 전 할 일은?",
        "Only device A often lacks temperature. What should precede filling with one mean?"
      ],
      "choices": [
        [
          "기기별 누락 원인과 비율을 조사한다",
          "Investigate missingness causes and rates by device"
        ],
        [
          "전체 평균으로 먼저 덮어쓴다",
          "Overwrite first with the global mean"
        ],
        [
          "기기 A를 이유 없이 모두 제외한다",
          "Exclude all device-A data without investigation"
        ],
        [
          "누락은 모델 품질과 무관하다고 본다",
          "Assume missingness is irrelevant to quality"
        ]
      ],
      "explanation": [
        "기기별 누락 원인과 비율을 조사한다. 결측 값의 의미는 수집 과정과 집단에 따라 달라질 수 있다",
        "Investigate missingness causes and rates by device. The meaning of missingness can vary by collection process and cohort"
      ],
      "concept": "ml-sample-mouse/missingness-audit",
      "reference": "https://scikit-learn.org/stable/modules/impute.html"
    },
    {
      "prompt": [
        "1000개 중 중요한 양성은 5개다. 무작정 정확도만 볼 때 위험은?",
        "Only five of 1000 cases are important positives. What is risky about accuracy alone?"
      ],
      "choices": [
        [
          "양성을 전부 놓쳐도 99.5% 정확도가 나올 수 있다",
          "Missing every positive can still yield 99.5% accuracy"
        ],
        [
          "양성을 전부 놓치면 정확도 0%다",
          "Missing every positive gives 0% accuracy"
        ],
        [
          "양성 5개면 성능이 확실하다",
          "Five positives establish performance certainty"
        ],
        [
          "전체 정확도가 희귀 탐지를 보장한다",
          "Overall accuracy guarantees rare-case detection"
        ]
      ],
      "explanation": [
        "양성을 전부 놓쳐도 99.5% 정확도가 나올 수 있다. 전체 규모와 중요 집단의 근거량은 다르다",
        "Missing every positive can still yield 99.5% accuracy. Overall size differs from the amount of evidence for a critical cohort"
      ],
      "concept": "ml-sample-mouse/rare-case-coverage",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "이름만 같은 두 데이터 파일의 출처가 다르다. 무엇을 보존할까?",
        "Two identically named data files have different origins. What should be retained?"
      ],
      "choices": [
        [
          "데이터 버전과 수집 출처·기간을 함께 기록한다",
          "Record data version together with collection source and period"
        ],
        [
          "파일 이름만 고정한다",
          "Pin only the filename"
        ],
        [
          "최신 경로만 보존한다",
          "Retain only the latest path"
        ],
        [
          "행 수만 자료 ID로 쓴다",
          "Use only row count as data identity"
        ]
      ],
      "explanation": [
        "데이터 버전과 수집 출처·기간을 함께 기록한다. 재현 가능성과 자료 사용 가능성은 함께 추적해야 한다",
        "Record data version together with collection source and period. Reproducibility and permission to use data must both be tracked"
      ],
      "concept": "ml-sample-mouse/sample-provenance",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "최종 시험 결과를 보고 표본을 지웠다. 다음 점수의 의미는?",
        "Samples were removed after viewing final-test results. What about the next score?"
      ],
      "choices": [
        [
          "원래 독립 시험과 같은 근거로 볼 수 없다",
          "It cannot be treated as the same independent-test evidence"
        ],
        [
          "점수에 맞춘 제거도 독립성을 유지한다",
          "Score-based deletion preserves independence"
        ],
        [
          "불리한 표본 제거는 항상 품질 개선이다",
          "Removing unfavorable cases always improves quality"
        ],
        [
          "같은 이름이면 이전 시험과 같다",
          "The same name means the same test"
        ]
      ],
      "explanation": [
        "원래 독립 시험과 같은 근거로 볼 수 없다. 평가 자료를 보고 내린 결정도 선택 과정의 일부다",
        "It cannot be treated as the same independent-test evidence. Decisions made after viewing evaluation data are part of selection"
      ],
      "concept": "ml-sample-mouse/evaluation-sample-independence",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
