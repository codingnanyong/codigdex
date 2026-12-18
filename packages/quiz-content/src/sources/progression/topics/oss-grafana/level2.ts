import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Grafana 코드와 설정의 결과를 예측한다.",
    "Predict Grafana code and configuration results."
  ],
  "example": "env = prod\nrange = last 24 hours",
  "questions": [
    {
      "prompt": [
        "Panel 단위가 ms지만 원본 값은 초다. 단위 표시만 바꾸면?",
        "Source values are seconds; panel unit is ms. Changing display unit alone?"
      ],
      "choices": [
        [
          "값 의미 변환 여부 확인 필요",
          "Must verify whether values were converted"
        ],
        [
          "항상 원본 1000배",
          "Always multiplies source by 1000"
        ],
        [
          "DB 스키마 변경",
          "Changes DB schema"
        ],
        [
          "Sampling 변경",
          "Changes sampling"
        ]
      ],
      "explanation": [
        "표시 단위와 산술 변환을 구별한다.",
        "Distinguish display formatting from numeric conversion."
      ],
      "concept": "grafana-l2-q1",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "시간 범위를 1시간→24시간으로 늘리면?",
        "Dashboard range changes from one hour to 24 hours. Effect?"
      ],
      "choices": [
        [
          "질의 시간 범위 확대",
          "Wider query time range"
        ],
        [
          "원본 보관 기간 증가",
          "Longer source retention"
        ],
        [
          "계정 권한 증가",
          "More account privileges"
        ],
        [
          "알림 대상 증가",
          "More recipients"
        ]
      ],
      "explanation": [
        "화면 범위는 저장 정책이 아니다.",
        "View range is not retention policy."
      ],
      "concept": "grafana-l2-q2",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "변수 env=prod를 질의 필터에 썼다. 선택 결과는?",
        "Variable env=prod is used in a query filter. Selection?"
      ],
      "choices": [
        [
          "prod 데이터",
          "prod data"
        ],
        [
          "항상 모든 환경",
          "Always every environment"
        ],
        [
          "dev만",
          "dev only"
        ],
        [
          "원본 prod 삭제",
          "Delete source prod"
        ]
      ],
      "explanation": [
        "변수 값이 질의에 보간된다.",
        "The variable value is interpolated into the query."
      ],
      "concept": "grafana-l2-q3",
      "reference": "https://grafana.com/docs/grafana/latest/dashboards/variables/"
    },
    {
      "prompt": [
        "Reduce가 [2,4,6]의 mean이다. 결과는?",
        "Reduce computes mean of [2,4,6]. Result?"
      ],
      "choices": [
        [
          "4",
          "4"
        ],
        [
          "12",
          "12"
        ],
        [
          "6",
          "6"
        ],
        [
          "2",
          "2"
        ]
      ],
      "explanation": [
        "합 12를 3으로 나눈다.",
        "Divide sum 12 by 3."
      ],
      "concept": "grafana-l2-q4",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Threshold >80, 값 75다. 임계 조건은?",
        "Threshold >80, value 75. Condition?"
      ],
      "choices": [
        [
          "거짓",
          "False"
        ],
        [
          "참",
          "True"
        ],
        [
          "항상 No Data",
          "Always No Data"
        ],
        [
          "항상 Error",
          "Always Error"
        ]
      ],
      "explanation": [
        "75는 80보다 크지 않다.",
        "75 is not greater than 80."
      ],
      "concept": "grafana-l2-q5",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Refresh 30s 설정은?",
        "What does a 30s refresh setting do?"
      ],
      "choices": [
        [
          "주기적 질의 갱신",
          "Periodically rerun view queries"
        ],
        [
          "원본 scrape를 30s로 변경",
          "Set source scraping to 30s"
        ],
        [
          "보관 30s",
          "Retain for 30s"
        ],
        [
          "경보 영구 억제",
          "Permanently silence alerts"
        ]
      ],
      "explanation": [
        "화면 갱신과 수집 간격은 다르다.",
        "View refresh differs from collection interval."
      ],
      "concept": "grafana-l2-q6",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "두 필드 timestamp로 join한다. 일치 키 없는 행의 처리는?",
        "Two fields join by timestamp. Unmatched-row behavior depends on?"
      ],
      "choices": [
        [
          "선택한 join 방식",
          "Selected join mode"
        ],
        [
          "Panel 제목",
          "Panel title"
        ],
        [
          "대시보드 폴더명",
          "Dashboard folder name"
        ],
        [
          "계정 표시명",
          "Account display name"
        ]
      ],
      "explanation": [
        "Inner와 outer는 결측 행 의미가 다르다.",
        "Inner and outer joins treat unmatched rows differently."
      ],
      "concept": "grafana-l2-q7",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Panel override로 한 필드 단위를 바꾸면 범위는?",
        "A field override changes one field's unit. Scope?"
      ],
      "choices": [
        [
          "일치 필드 표시",
          "Matching field display"
        ],
        [
          "모든 원본 열",
          "All source columns"
        ],
        [
          "모든 사용자 권한",
          "All user permissions"
        ],
        [
          "모든 Alert 경로",
          "All alert routes"
        ]
      ],
      "explanation": [
        "Override는 조건에 맞는 필드에 적용한다.",
        "Overrides apply to matching fields."
      ],
      "concept": "grafana-l2-q8",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "경보 pending=5m이고 조건이 2m 참이다. 일반 상태는?",
        "Alert pending period 5m; condition true for 2m. Normal state?"
      ],
      "choices": [
        [
          "Pending",
          "Pending"
        ],
        [
          "Firing",
          "Firing"
        ],
        [
          "Error",
          "Error"
        ],
        [
          "삭제됨",
          "Deleted"
        ]
      ],
      "explanation": [
        "지속 조건을 채운 뒤 발화한다.",
        "It fires after sufficient persistence."
      ],
      "concept": "grafana-l2-q9",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Notification policy가 team=ops에 맞는다. 용도는?",
        "A notification policy matches team=ops. Purpose?"
      ],
      "choices": [
        [
          "해당 알림 라우팅",
          "Route matching notifications"
        ],
        [
          "원본 metric 변경",
          "Change source metrics"
        ],
        [
          "Panel unit 수정",
          "Change panel units"
        ],
        [
          "권한 자동 상승",
          "Automatically raise privileges"
        ]
      ],
      "explanation": [
        "알림 label은 라우팅 조건으로 쓰인다.",
        "Alert labels support notification routing."
      ],
      "concept": "grafana-l2-q10",
      "reference": "https://grafana.com/docs/grafana/latest/"
    }
  ]
} satisfies AuthoredLesson;
