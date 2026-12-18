import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Grafana의 구성 역할을 구분한다.",
    "Distinguish Grafana component roles."
  ],
  "example": "data source -> query -> panel",
  "questions": [
    {
      "prompt": [
        "Grafana의 주 역할은?",
        "Primary role of Grafana?"
      ],
      "choices": [
        [
          "관측 데이터 질의·시각화",
          "Query and visualize observability data"
        ],
        [
          "모든 원본 영구 저장",
          "Permanently store all raw data"
        ],
        [
          "앱 업무 실행",
          "Execute business logic"
        ],
        [
          "네트워크 패킷 전달",
          "Forward network packets"
        ]
      ],
      "explanation": [
        "시각화와 원본 저장소를 구별한다.",
        "Visualization differs from source storage."
      ],
      "concept": "grafana-l1-q1",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Grafana가 Prometheus에 질의를 보내려 한다. 연결 주소와 설정을 두는 곳은?",
        "Grafana needs to query Prometheus. Where is its connection configured?"
      ],
      "choices": [
        [
          "Data source",
          "Data source"
        ],
        [
          "Panel 제목",
          "Panel title"
        ],
        [
          "Dashboard 태그",
          "Dashboard tag"
        ],
        [
          "범례 색상",
          "Legend color"
        ]
      ],
      "explanation": [
        "Data source는 Grafana가 질의할 외부 시스템을 연결합니다.",
        "A data source configures the external system Grafana queries."
      ],
      "concept": "grafana-l1-q2",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Dashboard는?",
        "What is a dashboard?"
      ],
      "choices": [
        [
          "관련 panel 모음",
          "Collection of related panels"
        ],
        [
          "데이터베이스 백업",
          "Database backup"
        ],
        [
          "Metric 하나",
          "One metric"
        ],
        [
          "알림 수신자만",
          "Only a notification recipient"
        ]
      ],
      "explanation": [
        "여러 관측을 한 화면에 모은다.",
        "It groups related observations."
      ],
      "concept": "grafana-l1-q3",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Panel의 역할은?",
        "What does a panel do?"
      ],
      "choices": [
        [
          "질의 결과 표현",
          "Display query results"
        ],
        [
          "모든 로그 보존",
          "Retain every log"
        ],
        [
          "서버 자동 확장",
          "Automatically scale servers"
        ],
        [
          "사용자 인증서 발급",
          "Issue user certificates"
        ]
      ],
      "explanation": [
        "Panel은 결과를 시각화한다.",
        "Panels visualize results."
      ],
      "concept": "grafana-l1-q4",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Explore의 용도는?",
        "Purpose of Explore?"
      ],
      "choices": [
        [
          "대화식 데이터 탐색",
          "Interactive data investigation"
        ],
        [
          "배포 branch 승인",
          "Approve deployment branches"
        ],
        [
          "모든 알림 삭제",
          "Delete all alerts"
        ],
        [
          "Metric 생성 코드",
          "Metric generation code"
        ]
      ],
      "explanation": [
        "임시 질의로 데이터를 조사한다.",
        "Investigate data with ad hoc queries."
      ],
      "concept": "grafana-l1-q5",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Dashboard variable의 역할은?",
        "What do dashboard variables provide?"
      ],
      "choices": [
        [
          "질의·화면의 선택 매개변수",
          "Selection parameters for queries and views"
        ],
        [
          "자동 보안 경계",
          "Automatic security boundary"
        ],
        [
          "영구 데이터 복제",
          "Permanent data copies"
        ],
        [
          "모든 경보 권한",
          "All alert permissions"
        ]
      ],
      "explanation": [
        "변수는 필터 편의 기능이다.",
        "Variables parameterize dashboard queries."
      ],
      "concept": "grafana-l1-q6",
      "reference": "https://grafana.com/docs/grafana/latest/dashboards/variables/"
    },
    {
      "prompt": [
        "Transformation은?",
        "What is a transformation?"
      ],
      "choices": [
        [
          "질의 결과의 후처리",
          "Post-processing of query results"
        ],
        [
          "원본 저장소 수정",
          "Modify source storage"
        ],
        [
          "사용자 계정 생성",
          "Create user accounts"
        ],
        [
          "Scrape 요청 발송",
          "Send scrape requests"
        ]
      ],
      "explanation": [
        "표시 데이터를 변환하며 원본 수정과 다르다.",
        "It transforms displayed results, not source storage."
      ],
      "concept": "grafana-l1-q7",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Annotation의 역할은?",
        "What does an annotation add?"
      ],
      "choices": [
        [
          "배포 같은 시점 사건 표시",
          "Time-based event markers such as deployments"
        ],
        [
          "Metric 원본 삭제",
          "Delete source metrics"
        ],
        [
          "질의 접근 허가",
          "Grant query access"
        ],
        [
          "알림 비밀 키",
          "Alert secret key"
        ]
      ],
      "explanation": [
        "관측 변화와 사건을 연결한다.",
        "It correlates observed changes with events."
      ],
      "concept": "grafana-l1-q8",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Contact point는?",
        "What is a contact point?"
      ],
      "choices": [
        [
          "알림 전달 대상 설정",
          "Notification destination configuration"
        ],
        [
          "데이터 보관 경로",
          "Data-retention path"
        ],
        [
          "Metric label",
          "Metric label"
        ],
        [
          "Panel 계산식",
          "Panel expression"
        ]
      ],
      "explanation": [
        "알림을 어디로 보낼지 정의한다.",
        "It defines notification destinations."
      ],
      "concept": "grafana-l1-q9",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Provisioning의 용도는?",
        "Purpose of provisioning?"
      ],
      "choices": [
        [
          "설정의 코드 기반 관리",
          "Manage configuration as code"
        ],
        [
          "원본 데이터 복구",
          "Restore raw data"
        ],
        [
          "모든 경보 자동 해결",
          "Resolve all alerts"
        ],
        [
          "업무 요청 검증",
          "Validate business requests"
        ]
      ],
      "explanation": [
        "설정을 반복 가능하게 배포한다.",
        "It deploys configuration reproducibly."
      ],
      "concept": "grafana-l1-q10",
      "reference": "https://grafana.com/docs/grafana/latest/administration/provisioning/"
    }
  ]
} satisfies AuthoredLesson;
