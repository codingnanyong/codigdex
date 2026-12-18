import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Feast의 구성 역할을 구분한다.",
    "Distinguish Feast component roles."
  ],
  "example": "entity = customer_id\nfeature = stats:count",
  "questions": [
    {
      "prompt": [
        "Feast의 주요 책임은?",
        "What is Feast primarily responsible for?"
      ],
      "choices": [
        [
          "특징 정의·조회 일관성",
          "Feature definitions and consistent retrieval"
        ],
        [
          "모델 학습 최적화",
          "Model training optimization"
        ],
        [
          "실시간 주문 결제",
          "Real-time order charging"
        ],
        [
          "모든 원시 데이터 정제",
          "Cleaning all raw data"
        ]
      ],
      "explanation": [
        "Feature store는 모델 학습 엔진이 아니다.",
        "A feature store is not a model trainer."
      ],
      "concept": "feast-l1-q1",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "Entity가 표현하는 것은?",
        "What does an entity represent?"
      ],
      "choices": [
        [
          "고객 같은 조회 식별 대상",
          "An identifiable subject such as a customer"
        ],
        [
          "학습 epoch",
          "Training epoch"
        ],
        [
          "배포 replica",
          "Deployment replica"
        ],
        [
          "손실 함수",
          "Loss function"
        ]
      ],
      "explanation": [
        "Entity 키로 특징을 연결한다.",
        "Entity keys connect feature values."
      ],
      "concept": "feast-l1-q2",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "FeatureView의 역할은?",
        "What does a FeatureView describe?"
      ],
      "choices": [
        [
          "관련 특징과 원본·시간 설정",
          "Related features, source and time settings"
        ],
        [
          "모델 가중치",
          "Model weights"
        ],
        [
          "학습률 스케줄",
          "Learning-rate schedule"
        ],
        [
          "API 사용자 비밀번호",
          "API user password"
        ]
      ],
      "explanation": [
        "특징 데이터의 논리 정의다.",
        "It is a logical feature-data definition."
      ],
      "concept": "feast-l1-q3",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "Offline store의 주 용도는?",
        "What mainly uses the offline store?"
      ],
      "choices": [
        [
          "이력 기반 학습 특징 조회",
          "Historical training-feature retrieval"
        ],
        [
          "저지연 최신값만 조회",
          "Only low-latency latest-value lookup"
        ],
        [
          "모델 역전파",
          "Model backpropagation"
        ],
        [
          "인증서 발급",
          "Certificate issuance"
        ]
      ],
      "explanation": [
        "이력 조회는 학습 데이터 생성에 쓰인다.",
        "Historical retrieval builds training data."
      ],
      "concept": "feast-l1-q4",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "Online store의 주 용도는?",
        "What mainly uses the online store?"
      ],
      "choices": [
        [
          "추론용 키 기반 최신 특징",
          "Latest features by key for inference"
        ],
        [
          "모든 과거 시점 조인",
          "All historical point-in-time joins"
        ],
        [
          "모델 학습",
          "Model training"
        ],
        [
          "Git 이력 조회",
          "Git history retrieval"
        ]
      ],
      "explanation": [
        "온라인 저장소는 빠른 키 조회를 지원한다.",
        "Online stores support fast key lookups."
      ],
      "concept": "feast-l1-q5",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "Materialization이 하는 일은?",
        "What does materialization do?"
      ],
      "choices": [
        [
          "원본 특징을 온라인 저장소에 적재",
          "Load source features into online store"
        ],
        [
          "모델 재학습",
          "Retrain model"
        ],
        [
          "Entity 이름 암호화",
          "Encrypt entity names"
        ],
        [
          "과거 라벨 생성",
          "Generate historical labels"
        ]
      ],
      "explanation": [
        "정의 적용과 값 적재는 다르다.",
        "Applying definitions differs from loading values."
      ],
      "concept": "feast-l1-q6",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "Point-in-time join의 목적은?",
        "Why use a point-in-time join?"
      ],
      "choices": [
        [
          "라벨 시점의 미래 특징 누수 방지",
          "Prevent future-feature leakage at label time"
        ],
        [
          "모든 행 최신값 사용",
          "Use latest values for every row"
        ],
        [
          "특징 수 무조건 감소",
          "Always reduce feature count"
        ],
        [
          "모델 자동 등록",
          "Automatically register models"
        ]
      ],
      "explanation": [
        "라벨 시점에 사용 가능했던 값을 찾는다.",
        "Retrieve values valid at label time."
      ],
      "concept": "feast-l1-q7",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "FeatureService의 역할은?",
        "What does a FeatureService group?"
      ],
      "choices": [
        [
          "모델에 필요한 특징 집합",
          "A model's feature set"
        ],
        [
          "서버 OS 패치",
          "Server OS patches"
        ],
        [
          "학습 GPU",
          "Training GPUs"
        ],
        [
          "모든 원시 로그",
          "All raw logs"
        ]
      ],
      "explanation": [
        "소비자용 특징 묶음을 정의한다.",
        "It defines a consumer-facing feature bundle."
      ],
      "concept": "feast-l1-q8",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "Registry의 주 내용은?",
        "What does the registry mainly hold?"
      ],
      "choices": [
        [
          "특징·Entity 등 정의 메타데이터",
          "Feature/entity definition metadata"
        ],
        [
          "전체 예측 결과",
          "All predictions"
        ],
        [
          "모든 과거 특징 행",
          "All historical feature rows"
        ],
        [
          "모델 가중치",
          "Model weights"
        ]
      ],
      "explanation": [
        "정의 저장소와 값 저장소를 구별한다.",
        "Definition storage differs from value storage."
      ],
      "concept": "feast-l1-q9",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "Event timestamp가 뜻하는 것은?",
        "What does an event timestamp represent?"
      ],
      "choices": [
        [
          "특징이 유효한 사건 시간",
          "Event time when a feature is valid"
        ],
        [
          "모델 배포 시간만",
          "Only model deployment time"
        ],
        [
          "코드 commit 시간",
          "Code commit time"
        ],
        [
          "사용자 로그인 만료",
          "User login expiration"
        ]
      ],
      "explanation": [
        "사건 시간이 시점 조인의 기준이다.",
        "Event time guides historical joins."
      ],
      "concept": "feast-l1-q10",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    }
  ]
} satisfies AuthoredLesson;
