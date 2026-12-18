import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Feast 코드와 설정의 결과를 예측한다.",
    "Predict Feast code and configuration results."
  ],
  "example": "store.get_online_features(features=['stats:count'], entity_rows=[{'customer_id': 7}])",
  "questions": [
    {
      "prompt": [
        "Entity key customer_id=7로 온라인 조회한다. 필요한 입력은?",
        "Online lookup uses customer_id=7. Required input?"
      ],
      "choices": [
        [
          "해당 Entity 키 값",
          "The entity key value"
        ],
        [
          "라벨 전체",
          "All labels"
        ],
        [
          "학습 점수",
          "Training score"
        ],
        [
          "모델 바이너리",
          "Model binary"
        ]
      ],
      "explanation": [
        "온라인 조회는 키에 연결된다.",
        "Online retrieval is keyed."
      ],
      "concept": "feast-l2-q1",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "10:00 라벨, 특징 09:00=2·11:00=9다. TTL 안이라면 값은?",
        "Label time 10:00; features 09:00=2 and 11:00=9, within TTL. Value?"
      ],
      "choices": [
        [
          "2",
          "2"
        ],
        [
          "9",
          "9"
        ],
        [
          "11",
          "11"
        ],
        [
          "평균 5.5",
          "Mean 5.5"
        ]
      ],
      "explanation": [
        "미래 11:00 값은 제외된다.",
        "The future 11:00 value is excluded."
      ],
      "concept": "feast-l2-q2",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "라벨 12:00, TTL 1시간, 유일 특징 09:00이다. 결과는?",
        "Label 12:00, TTL one hour, only feature 09:00. Result?"
      ],
      "choices": [
        [
          "유효 후보 없음",
          "No eligible feature"
        ],
        [
          "09:00 값 사용",
          "Use 09:00 value"
        ],
        [
          "미래값 생성",
          "Generate future value"
        ],
        [
          "라벨 복사",
          "Copy label"
        ]
      ],
      "explanation": [
        "TTL 밖의 이력은 조인 대상이 아니다.",
        "History outside TTL is ineligible."
      ],
      "concept": "feast-l2-q3",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "feast apply만 실행했다. 보장되는 것은?",
        "Only feast apply ran. What is established?"
      ],
      "choices": [
        [
          "정의 등록·인프라 조정",
          "Definition registration and infrastructure reconciliation"
        ],
        [
          "온라인 값 모두 최신",
          "All online values current"
        ],
        [
          "모델 재학습 완료",
          "Model retraining finished"
        ],
        [
          "라벨 검증 완료",
          "Label validation finished"
        ]
      ],
      "explanation": [
        "Apply만으로 데이터 적재 완료를 뜻하지 않는다.",
        "Apply alone does not mean data was loaded."
      ],
      "concept": "feast-l2-q4",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "features=[\"stats:count\"]는 무엇을 고르는가?",
        "What does features=[\"stats:count\"] select?"
      ],
      "choices": [
        [
          "stats 뷰의 count 특징",
          "count from view stats"
        ],
        [
          "stats라는 모델",
          "A model named stats"
        ],
        [
          "count개 Entity",
          "count entities"
        ],
        [
          "실험 stats의 점수",
          "Experiment stats score"
        ]
      ],
      "explanation": [
        "참조는 뷰와 특징을 지정한다.",
        "The reference selects a view and feature."
      ],
      "concept": "feast-l2-q5",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "온라인 적재 후 원본에 새 행만 추가했다. 다음 조회는?",
        "Source gets a new row after materialization. Online result without further ingestion?"
      ],
      "choices": [
        [
          "기존 적재값일 수 있음",
          "May remain the previously loaded value"
        ],
        [
          "반드시 새 값",
          "Must be new value"
        ],
        [
          "자동 모델 학습",
          "Automatic model training"
        ],
        [
          "Registry 삭제",
          "Registry deletion"
        ]
      ],
      "explanation": [
        "원본 변경은 자동 적재 보장이 아니다.",
        "Source change does not guarantee ingestion."
      ],
      "concept": "feast-l2-q6",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "이력 조회용 Entity dataframe에 필요한 시간은?",
        "Which time belongs in the historical entity dataframe?"
      ],
      "choices": [
        [
          "각 예제의 관측 기준 시점",
          "Each example's observation timestamp"
        ],
        [
          "항상 현재 시각",
          "Always current time"
        ],
        [
          "모델명 생성 시각",
          "Model-name creation time"
        ],
        [
          "배포 종료 시각",
          "Deployment end time"
        ]
      ],
      "explanation": [
        "예제별 시점으로 과거 특징을 찾는다.",
        "Each example's time bounds historical retrieval."
      ],
      "concept": "feast-l2-q7",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "두 고객 1·2의 키를 요청했다. 조회 단위는?",
        "Customer keys 1 and 2 are requested. Retrieval unit?"
      ],
      "choices": [
        [
          "각 Entity 키",
          "Each entity key"
        ],
        [
          "모든 고객 평균",
          "All-customer average"
        ],
        [
          "모델 버전",
          "Model version"
        ],
        [
          "실험 step",
          "Experiment step"
        ]
      ],
      "explanation": [
        "키별 특징을 반환한다.",
        "Features are retrieved per key."
      ],
      "concept": "feast-l2-q8",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "FeatureService가 a,b만 포함한다. 요청 특징은?",
        "A FeatureService includes only a and b. Requested set?"
      ],
      "choices": [
        [
          "a와 b",
          "a and b"
        ],
        [
          "원본 모든 열",
          "Every source column"
        ],
        [
          "모든 라벨",
          "All labels"
        ],
        [
          "a만 무조건",
          "Always a only"
        ]
      ],
      "explanation": [
        "서비스 정의가 소비 특징을 제한한다.",
        "The service specifies consumed features."
      ],
      "concept": "feast-l2-q9",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "offline 08:00=4,09:00=6을 순서대로 적재했다. 일반적 최신값은?",
        "Offline values 08:00=4 and 09:00=6 are materialized. Typical latest online value?"
      ],
      "choices": [
        [
          "6",
          "6"
        ],
        [
          "4",
          "4"
        ],
        [
          "10",
          "10"
        ],
        [
          "모든 이력 목록",
          "Full historical list"
        ]
      ],
      "explanation": [
        "온라인 저장소는 키별 최신값을 제공한다.",
        "Online storage serves the latest per key."
      ],
      "concept": "feast-l2-q10",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    }
  ]
} satisfies AuthoredLesson;
