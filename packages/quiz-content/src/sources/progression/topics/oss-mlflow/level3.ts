import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "MLflow 관측 증거로 원인을 진단한다.",
    "Diagnose MLflow from observed evidence."
  ],
  "example": "mlflow.set_tracking_uri('https://tracking.example')",
  "questions": [
    {
      "prompt": [
        "UI run은 보이나 모델 파일이 권한 오류다. 확인은?",
        "UI runs appear, but model files return permission denied. Check?"
      ],
      "choices": [
        [
          "Artifact 접근권한",
          "Artifact access"
        ],
        [
          "학습률",
          "Learning rate"
        ],
        [
          "Metric step",
          "Metric step"
        ],
        [
          "실험명",
          "Experiment name"
        ]
      ],
      "explanation": [
        "파일과 메타데이터 권한은 다를 수 있다.",
        "File and metadata access may differ."
      ],
      "concept": "mlflow-l3-q1",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "팀원 run이 없고 URI가 localhost다. 원인은?",
        "Teammates' runs are missing; URI is localhost. Cause?"
      ],
      "choices": [
        [
          "다른 추적 목적지",
          "Different tracking destination"
        ],
        [
          "서명 오류",
          "Signature error"
        ],
        [
          "낮은 점수",
          "Low score"
        ],
        [
          "Alias 충돌",
          "Alias conflict"
        ]
      ],
      "explanation": [
        "서버가 다르면 기록도 다르다.",
        "Different servers hold different records."
      ],
      "concept": "mlflow-l3-q2",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "에포크마다 새 run이라 그래프가 한 점이다. 수정은?",
        "Each epoch opens a run; graphs have one point. Fix?"
      ],
      "choices": [
        [
          "한 run에 단계 기록",
          "Log steps in one run"
        ],
        [
          "모두 parameter로",
          "Use parameters only"
        ],
        [
          "별칭 추가",
          "Add aliases"
        ],
        [
          "버전 삭제",
          "Delete versions"
        ]
      ],
      "explanation": [
        "학습 이력을 한 run에 모은다.",
        "Keep training history in one run."
      ],
      "concept": "mlflow-l3-q3",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "예측에 필수 입력 열이 없다는 오류다. 수정은?",
        "Prediction reports a missing required column. Fix?"
      ],
      "choices": [
        [
          "서명에 맞는 입력",
          "Supply compatible input"
        ],
        [
          "Alias 이름 변경",
          "Rename alias"
        ],
        [
          "메트릭 삭제",
          "Delete metrics"
        ],
        [
          "Run 종료",
          "End run"
        ]
      ],
      "explanation": [
        "별칭은 입력 열을 만들지 않는다.",
        "Aliases do not create input columns."
      ],
      "concept": "mlflow-l3-q4",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "서로 다른 검증 데이터의 점수만 비교했다. 누락은?",
        "Scores from different validation data were compared. Missing evidence?"
      ],
      "choices": [
        [
          "데이터 버전·평가 조건",
          "Data versions and evaluation conditions"
        ],
        [
          "UI 순서",
          "UI order"
        ],
        [
          "파일 개수",
          "File count"
        ],
        [
          "ID 길이",
          "ID length"
        ]
      ],
      "explanation": [
        "평가 조건이 비교를 좌우한다.",
        "Evaluation conditions determine comparability."
      ],
      "concept": "mlflow-l3-q5",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "Alias 변경 뒤 상주 프로세스 결과가 그대로다. 이유는?",
        "A resident process stays unchanged after alias movement. Why?"
      ],
      "choices": [
        [
          "로드 객체 유지",
          "Loaded object retained"
        ],
        [
          "가중치 자동 교체",
          "Weights auto-replaced"
        ],
        [
          "모든 캐시 초기화",
          "All caches reset"
        ],
        [
          "지표가 모델 고정",
          "Metric pins model"
        ]
      ],
      "explanation": [
        "Alias 이동은 메모리 객체를 바꾸지 않는다.",
        "Alias movement does not mutate loaded objects."
      ],
      "concept": "mlflow-l3-q6",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
    },
    {
      "prompt": [
        "같은 run의 param alpha=1을 2로 바꾸자 거절됐다. 이유는?",
        "Changing alpha from 1 to 2 in one run is rejected. Why?"
      ],
      "choices": [
        [
          "동일 키 값 불변",
          "Parameter value immutability"
        ],
        [
          "Artifact 만료",
          "Artifact expiration"
        ],
        [
          "Step 부족",
          "Insufficient steps"
        ],
        [
          "Flavor 누락",
          "Missing flavor"
        ]
      ],
      "explanation": [
        "다른 설정은 별도 run을 쓴다.",
        "Use separate runs for different configurations."
      ],
      "concept": "mlflow-l3-q7",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "학습만 있고 logging 코드가 없다. 기록 추가 방법은?",
        "Training has no logging code. How to add tracking?"
      ],
      "choices": [
        [
          "명시 로깅 또는 지원 autolog",
          "Explicit logging or supported autologging"
        ],
        [
          "Alias만 생성",
          "Create alias only"
        ],
        [
          "파일명 변경",
          "Rename file"
        ],
        [
          "학습률 감소",
          "Lower learning rate"
        ]
      ],
      "explanation": [
        "학습 자체가 자동 추적을 보장하지 않는다.",
        "Training alone does not guarantee tracking."
      ],
      "concept": "mlflow-l3-q8",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "모델은 있지만 의존성 버전을 몰라 재현 실패다. 누락은?",
        "Model exists but unknown dependency versions block reproduction. Missing?"
      ],
      "choices": [
        [
          "환경 명세",
          "Environment specification"
        ],
        [
          "Alias 개수",
          "Alias count"
        ],
        [
          "점수 자릿수",
          "Score decimals"
        ],
        [
          "UI 정렬",
          "UI sort"
        ]
      ],
      "explanation": [
        "환경도 재현성에 필요하다.",
        "Reproduction also needs the environment."
      ],
      "concept": "mlflow-l3-q9",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "검색에 테스트 run이 섞이고 split tag가 있다. 해결은?",
        "Search mixes test runs; split tags exist. Remedy?"
      ],
      "choices": [
        [
          "Tag 필터",
          "Tag filter"
        ],
        [
          "Artifact 삭제",
          "Delete artifacts"
        ],
        [
          "전체 평균",
          "Average all"
        ],
        [
          "최신 무조건",
          "Always newest"
        ]
      ],
      "explanation": [
        "메타데이터로 비교 집합을 제한한다.",
        "Metadata narrows the comparison set."
      ],
      "concept": "mlflow-l3-q10",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    }
  ]
} satisfies AuthoredLesson;
