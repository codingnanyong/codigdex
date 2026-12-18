import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Feast 관측 증거로 원인을 진단한다.",
    "Diagnose Feast from observed evidence."
  ],
  "example": "feast apply\nfeast materialize <start> <end>",
  "questions": [
    {
      "prompt": [
        "학습 정확도만 비정상적으로 높고 미래값 조인했다. 진단은?",
        "Training score is implausibly high and future values were joined. Diagnosis?"
      ],
      "choices": [
        [
          "시점 누수",
          "Temporal leakage"
        ],
        [
          "Entity 부족 무조건",
          "Always too few entities"
        ],
        [
          "모델 포맷 오류",
          "Model format error"
        ],
        [
          "Registry 크기 문제",
          "Registry-size issue"
        ]
      ],
      "explanation": [
        "미래 정보가 평가를 부풀린다.",
        "Future information inflates evaluation."
      ],
      "concept": "feast-l3-q1",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "apply 성공인데 온라인 값이 없다. 적재 이력도 없다. 다음은?",
        "Apply succeeded but online values and ingestion history are absent. Next?"
      ],
      "choices": [
        [
          "Materialization 확인·실행",
          "Inspect and run materialization"
        ],
        [
          "모델 epoch 증가",
          "Increase epochs"
        ],
        [
          "라벨 삭제",
          "Delete labels"
        ],
        [
          "특징 이름만 변경",
          "Rename features only"
        ]
      ],
      "explanation": [
        "정의와 값 적재는 별개다.",
        "Definitions and value ingestion are separate."
      ],
      "concept": "feast-l3-q2",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "온라인은 오래됐고 offline은 최신이다. 우선 확인은?",
        "Online values are stale but offline values are current. Check first?"
      ],
      "choices": [
        [
          "적재 범위·완료 상태",
          "Materialization range and completion"
        ],
        [
          "모델 손실 함수",
          "Model loss function"
        ],
        [
          "Git author",
          "Git author"
        ],
        [
          "API 색상",
          "API color"
        ]
      ],
      "explanation": [
        "원본 최신성과 온라인 최신성은 다르다.",
        "Source freshness differs from online freshness."
      ],
      "concept": "feast-l3-q3",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "특정 고객만 값이 없다. 요청 키가 문자열, 저장 키는 정수다. 진단은?",
        "One customer is missing; request key is text, stored key integer. Diagnosis?"
      ],
      "choices": [
        [
          "키 스키마 불일치",
          "Key-schema mismatch"
        ],
        [
          "학습 데이터 부족",
          "Insufficient training data"
        ],
        [
          "전체 remote 장애 필수",
          "Required total remote failure"
        ],
        [
          "모델 underfit",
          "Model underfit"
        ]
      ],
      "explanation": [
        "같은 의미라도 키 타입이 일치해야 한다.",
        "Keys need compatible types, not just meaning."
      ],
      "concept": "feast-l3-q4",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "과거 조인이 모두 빈 값이고 TTL이 5분이다. 원본은 매일 갱신된다. 확인은?",
        "Historical joins are empty; TTL is five minutes but source updates daily. Check?"
      ],
      "choices": [
        [
          "TTL과 갱신 간격",
          "TTL versus update interval"
        ],
        [
          "모델 버전",
          "Model version"
        ],
        [
          "서비스 이름 길이",
          "Service-name length"
        ],
        [
          "학습 seed",
          "Training seed"
        ]
      ],
      "explanation": [
        "너무 짧은 TTL은 후보를 제외한다.",
        "Too-short TTL excludes candidates."
      ],
      "concept": "feast-l3-q5",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "FeatureView 이름 변경 뒤 구 참조 요청이 실패한다. 수정은?",
        "Old feature references fail after a view rename. Fix?"
      ],
      "choices": [
        [
          "소비자 참조·배포 정의 정합화",
          "Align consumer references and deployed definitions"
        ],
        [
          "점수 기준 감소",
          "Lower score threshold"
        ],
        [
          "모델만 재학습",
          "Retrain model only"
        ],
        [
          "로그 모두 삭제",
          "Delete all logs"
        ]
      ],
      "explanation": [
        "이름은 특징 계약의 일부다.",
        "Names are part of the feature contract."
      ],
      "concept": "feast-l3-q6",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "서버 로그는 다른 project registry를 읽는다. 원인은?",
        "Serving logs show a different project's registry. Cause?"
      ],
      "choices": [
        [
          "환경·project 설정 불일치",
          "Environment/project configuration mismatch"
        ],
        [
          "TTL이 너무 김",
          "TTL too long"
        ],
        [
          "모델 precision",
          "Model precision"
        ],
        [
          "특징 값 너무 작음",
          "Feature values too small"
        ]
      ],
      "explanation": [
        "조회 환경과 적용 환경을 맞춘다.",
        "Align serving and apply environments."
      ],
      "concept": "feast-l3-q7",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "같은 특성이 학습에서는 분 단위, 추론에서는 초 단위다. 진단은?",
        "A feature uses minutes in training and seconds in serving. Diagnosis?"
      ],
      "choices": [
        [
          "학습·서빙 의미 불일치",
          "Training-serving semantic skew"
        ],
        [
          "단순 Entity 수 문제",
          "Only entity-count issue"
        ],
        [
          "Registry 자동 변환",
          "Registry auto-conversion"
        ],
        [
          "Point-in-time 보장",
          "Point-in-time guarantee"
        ]
      ],
      "explanation": [
        "이름 일치만으로 단위가 같지 않다.",
        "Matching names do not ensure matching units."
      ],
      "concept": "feast-l3-q8",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "늦게 도착한 행의 event time이 과거다. 먼저 구분할 시간은?",
        "A late-arriving row has an old event time. Which times must be distinguished?"
      ],
      "choices": [
        [
          "사건 시간·수집 시간",
          "Event time and ingestion time"
        ],
        [
          "모델명·파일명",
          "Model name and filename"
        ],
        [
          "CPU·GPU 시간",
          "CPU and GPU time"
        ],
        [
          "Git·배포 색상",
          "Git and deployment color"
        ]
      ],
      "explanation": [
        "도착 지연과 사건 유효 시점은 다르다.",
        "Arrival delay differs from event validity."
      ],
      "concept": "feast-l3-q9",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "특징 값은 있어도 결측 대체 후 점수가 급락했다. 확인은?",
        "Features exist but scores drop after missing-value handling. Check?"
      ],
      "choices": [
        [
          "결측률·대체 정책의 학습 일치",
          "Missing rates and training-consistent defaults"
        ],
        [
          "Registry 이름만",
          "Registry name only"
        ],
        [
          "Entity 개수만",
          "Entity count only"
        ],
        [
          "모델 파일명만",
          "Model filename only"
        ]
      ],
      "explanation": [
        "저장소 성공은 모델 입력 품질을 보장하지 않는다.",
        "Storage success does not ensure input quality."
      ],
      "concept": "feast-l3-q10",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    }
  ]
} satisfies AuthoredLesson;
