import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "MLflow 코드와 설정의 결과를 예측한다.",
    "Predict MLflow code and configuration results."
  ],
  "example": "mlflow.log_metric('loss', 0.3, step=1)",
  "questions": [
    {
      "prompt": [
        "log_param(\"depth\",4)의 결과는?",
        "What does log_param(\"depth\",4) record?"
      ],
      "choices": [
        [
          "설정 depth=4",
          "Configuration depth=4"
        ],
        [
          "메트릭 depth=4",
          "Metric depth=4"
        ],
        [
          "버전 4",
          "Version 4"
        ],
        [
          "실행 4개",
          "Four runs"
        ]
      ],
      "explanation": [
        "param은 설정을 기록한다.",
        "Parameters record configuration."
      ],
      "concept": "mlflow-l2-q1",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "loss 0.8,0.3을 step 0,1에 기록했다. 이력은?",
        "Loss 0.8 and 0.3 are logged at steps 0 and 1. History?"
      ],
      "choices": [
        [
          "두 값",
          "Both values"
        ],
        [
          "0.3만",
          "Only 0.3"
        ],
        [
          "두 버전",
          "Two versions"
        ],
        [
          "두 실험",
          "Two experiments"
        ]
      ],
      "explanation": [
        "최신 표시와 이력은 다르다.",
        "History differs from latest-value display."
      ],
      "concept": "mlflow-l2-q2",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "log_artifact(\"report.csv\")의 저장 대상은?",
        "What does log_artifact(\"report.csv\") store?"
      ],
      "choices": [
        [
          "파일 내용",
          "File contents"
        ],
        [
          "평균만",
          "Only its mean"
        ],
        [
          "파일명 param만",
          "Filename parameter only"
        ],
        [
          "모델 별칭",
          "Model alias"
        ]
      ],
      "explanation": [
        "Artifact API는 파일을 보관한다.",
        "The artifact API stores files."
      ],
      "concept": "mlflow-l2-q3",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "models:/fraud/7이 선택하는 것은?",
        "What does models:/fraud/7 select?"
      ],
      "choices": [
        [
          "fraud 버전 7",
          "fraud version 7"
        ],
        [
          "실험 7",
          "Experiment 7"
        ],
        [
          "항상 최신",
          "Always latest"
        ],
        [
          "Run 7 전체",
          "Entire run 7"
        ]
      ],
      "explanation": [
        "숫자는 명시적 버전이다.",
        "The number pins a version."
      ],
      "concept": "mlflow-l2-q4",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
    },
    {
      "prompt": [
        "champion을 8로 옮겼다. 새 alias 로드는?",
        "champion moves to version 8. A new alias load resolves to?"
      ],
      "choices": [
        [
          "버전 8",
          "Version 8"
        ],
        [
          "버전 7 고정",
          "Fixed version 7"
        ],
        [
          "버전 평균",
          "Version average"
        ],
        [
          "실험 8",
          "Experiment 8"
        ]
      ],
      "explanation": [
        "새 로드는 현재 대상을 찾는다.",
        "New loads resolve the current target."
      ],
      "concept": "mlflow-l2-q5",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
    },
    {
      "prompt": [
        "tag owner=ml의 효과는?",
        "What does tag owner=ml provide?"
      ],
      "choices": [
        [
          "검색 메타데이터",
          "Search metadata"
        ],
        [
          "가중치 변경",
          "Weight changes"
        ],
        [
          "권한 자동 설정",
          "Automatic permissions"
        ],
        [
          "학습률 조정",
          "Learning-rate tuning"
        ]
      ],
      "explanation": [
        "Tag는 설명이며 권한이 아니다.",
        "Tags describe runs, not permissions."
      ],
      "concept": "mlflow-l2-q6",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "부모 안에서 nested=True로 실행을 열면?",
        "Opening a run with nested=True inside a parent creates?"
      ],
      "choices": [
        [
          "연결된 자식 run",
          "A linked child run"
        ],
        [
          "동일 ID",
          "The same ID"
        ],
        [
          "부모 삭제",
          "Parent deletion"
        ],
        [
          "별칭 생성",
          "An alias"
        ]
      ],
      "explanation": [
        "자식은 별도 run이다.",
        "The child is a separate run."
      ],
      "concept": "mlflow-l2-q7",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "infer_signature(X,pred)의 근거는?",
        "What informs infer_signature(X,pred)?"
      ],
      "choices": [
        [
          "입출력 예시",
          "Input/output examples"
        ],
        [
          "교차검증 점수",
          "Cross-validation score"
        ],
        [
          "서버 주소",
          "Server address"
        ],
        [
          "Alias",
          "Alias"
        ]
      ],
      "explanation": [
        "예시에서 스키마를 추론한다.",
        "Schemas are inferred from examples."
      ],
      "concept": "mlflow-l2-q8",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "set_experiment(\"base\") 뒤 새 run 위치는?",
        "After set_experiment(\"base\"), where does a new run belong?"
      ],
      "choices": [
        [
          "base 실험",
          "Experiment base"
        ],
        [
          "base 모델",
          "Model base"
        ],
        [
          "Git branch",
          "Git branch"
        ],
        [
          "base artifact",
          "Artifact base"
        ]
      ],
      "explanation": [
        "실험 선택은 모델 등록이 아니다.",
        "Selecting an experiment is not registration."
      ],
      "concept": "mlflow-l2-q9",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "동일 검증셋 accuracy 0.9와 0.8 중 기준상 우수한 것은?",
        "Same validation set: accuracy 0.9 versus 0.8. Which wins this criterion?"
      ],
      "choices": [
        [
          "0.9",
          "0.9"
        ],
        [
          "0.8",
          "0.8"
        ],
        [
          "항상 최신",
          "Always newest"
        ],
        [
          "파일 많은 쪽",
          "More files"
        ]
      ],
      "explanation": [
        "동일 조건에서는 높은 accuracy다.",
        "Higher accuracy wins under matched conditions."
      ],
      "concept": "mlflow-l2-q10",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    }
  ]
} satisfies AuthoredLesson;
