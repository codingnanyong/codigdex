import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "MLflow의 구성 역할을 구분한다.",
    "Distinguish MLflow component roles."
  ],
  "example": "with mlflow.start_run(): mlflow.log_param('depth', 4)",
  "questions": [
    {
      "prompt": [
        "학습 한 번의 기록 단위는?",
        "What records one training execution?"
      ],
      "choices": [
        [
          "Run",
          "Run"
        ],
        [
          "Alias",
          "Alias"
        ],
        [
          "Signature",
          "Signature"
        ],
        [
          "Flavor",
          "Flavor"
        ]
      ],
      "explanation": [
        "Run은 실행을 묶는다.",
        "A run groups one execution."
      ],
      "concept": "mlflow-l1-q1",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "관련 run들을 묶는 것은?",
        "What groups related runs?"
      ],
      "choices": [
        [
          "Experiment",
          "Experiment"
        ],
        [
          "Metric",
          "Metric"
        ],
        [
          "Artifact",
          "Artifact"
        ],
        [
          "Model version",
          "Model version"
        ]
      ],
      "explanation": [
        "Experiment는 비교 공간이다.",
        "An experiment organizes comparisons."
      ],
      "concept": "mlflow-l1-q2",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "학습률의 기록 종류는?",
        "How is learning rate recorded?"
      ],
      "choices": [
        [
          "Parameter",
          "Parameter"
        ],
        [
          "Alias",
          "Alias"
        ],
        [
          "Artifact",
          "Artifact"
        ],
        [
          "Signature",
          "Signature"
        ]
      ],
      "explanation": [
        "학습률은 실행 설정이다.",
        "Learning rate is configuration."
      ],
      "concept": "mlflow-l1-q3",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "에포크별 손실 기록 종류는?",
        "What records loss per epoch?"
      ],
      "choices": [
        [
          "Metric",
          "Metric"
        ],
        [
          "Parameter",
          "Parameter"
        ],
        [
          "Alias",
          "Alias"
        ],
        [
          "Flavor",
          "Flavor"
        ]
      ],
      "explanation": [
        "Metric은 단계별 값을 담는다.",
        "Metrics hold values across steps."
      ],
      "concept": "mlflow-l1-q4",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "평가 PNG의 기록 종류는?",
        "What stores an evaluation PNG?"
      ],
      "choices": [
        [
          "Artifact",
          "Artifact"
        ],
        [
          "Metric",
          "Metric"
        ],
        [
          "Parameter",
          "Parameter"
        ],
        [
          "Alias",
          "Alias"
        ]
      ],
      "explanation": [
        "파일은 artifact다.",
        "Files are artifacts."
      ],
      "concept": "mlflow-l1-q5",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "등록 모델의 개별 이력은?",
        "What identifies a registered revision?"
      ],
      "choices": [
        [
          "Version",
          "Version"
        ],
        [
          "Experiment",
          "Experiment"
        ],
        [
          "Metric step",
          "Metric step"
        ],
        [
          "Tracking URI",
          "Tracking URI"
        ]
      ],
      "explanation": [
        "버전이 산출물을 구별한다.",
        "Versions distinguish revisions."
      ],
      "concept": "mlflow-l1-q6",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
    },
    {
      "prompt": [
        "이동 가능한 champion 참조는?",
        "What provides a movable champion reference?"
      ],
      "choices": [
        [
          "Alias",
          "Alias"
        ],
        [
          "Signature",
          "Signature"
        ],
        [
          "Metric",
          "Metric"
        ],
        [
          "Flavor",
          "Flavor"
        ]
      ],
      "explanation": [
        "Alias는 버전에 재지정한다.",
        "Aliases can be reassigned."
      ],
      "concept": "mlflow-l1-q7",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
    },
    {
      "prompt": [
        "입출력 스키마 계약은?",
        "What describes input/output schemas?"
      ],
      "choices": [
        [
          "Signature",
          "Signature"
        ],
        [
          "Run",
          "Run"
        ],
        [
          "Experiment",
          "Experiment"
        ],
        [
          "Alias",
          "Alias"
        ]
      ],
      "explanation": [
        "서명은 타입·형태를 기술한다.",
        "Signatures describe types and shapes."
      ],
      "concept": "mlflow-l1-q8",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "sklearn·pyfunc 표현은?",
        "What are sklearn and pyfunc representations?"
      ],
      "choices": [
        [
          "Flavors",
          "Flavors"
        ],
        [
          "Experiments",
          "Experiments"
        ],
        [
          "Aliases",
          "Aliases"
        ],
        [
          "Steps",
          "Steps"
        ]
      ],
      "explanation": [
        "Flavor는 사용 인터페이스다.",
        "Flavors define model interfaces."
      ],
      "concept": "mlflow-l1-q9",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "추적 서버 선택 설정은?",
        "What selects the tracking server?"
      ],
      "choices": [
        [
          "Tracking URI",
          "Tracking URI"
        ],
        [
          "Signature",
          "Signature"
        ],
        [
          "Metric name",
          "Metric name"
        ],
        [
          "Model alias",
          "Model alias"
        ]
      ],
      "explanation": [
        "URI는 기록 목적지다.",
        "The URI selects the destination."
      ],
      "concept": "mlflow-l1-q10",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    }
  ]
} satisfies AuthoredLesson;
