import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Prometheus 관측 증거로 원인을 진단한다.",
    "Diagnose Prometheus from observed evidence."
  ],
  "example": "up == 0",
  "questions": [
    {
      "prompt": [
        "재시작 때 counter가 하락했다. 트래픽 감소 확정인가?",
        "A counter falls at restart. Proof of lower traffic?"
      ],
      "choices": [
        [
          "아니며 reset-aware rate 확인",
          "No; check reset-aware rate"
        ],
        [
          "항상 0",
          "Always zero"
        ],
        [
          "Gauge 오류 확정",
          "Certainly gauge error"
        ],
        [
          "모든 이력 손실",
          "All history lost"
        ]
      ],
      "explanation": [
        "누적값과 속도는 다르다.",
        "Cumulative count differs from rate."
      ],
      "concept": "prometheus-l3-q1",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
    },
    {
      "prompt": [
        "user_id 라벨 뒤 메모리가 폭증했다. 원인은?",
        "Memory explodes after user_id labels. Cause?"
      ],
      "choices": [
        [
          "카디널리티 증가",
          "Cardinality growth"
        ],
        [
          "낮은 수집 빈도",
          "Low scrape frequency"
        ],
        [
          "짧은 이름",
          "Short names"
        ],
        [
          "경보 문구",
          "Alert text"
        ]
      ],
      "explanation": [
        "고유 조합이 시계열을 만든다.",
        "Unique combinations create series."
      ],
      "concept": "prometheus-l3-q2",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "Scrape timeout이 계속된다. 우선 확인은?",
        "Scrapes repeatedly time out. Check first?"
      ],
      "choices": [
        [
          "연결·대상 응답·timeout",
          "Connectivity, response and timeout"
        ],
        [
          "경보 제목",
          "Alert title"
        ],
        [
          "표시 단위",
          "Display units"
        ],
        [
          "Histogram 평균만",
          "Histogram mean only"
        ]
      ],
      "explanation": [
        "수집 경로부터 확인한다.",
        "Inspect the collection path first."
      ],
      "concept": "prometheus-l3-q3",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "틀린 label 이름으로 빈 결과다. 해결은?",
        "A wrong label name returns empty results. Fix?"
      ],
      "choices": [
        [
          "실제 label 확인·선택식 수정",
          "Inspect labels and fix selector"
        ],
        [
          "Counter 타입 변경",
          "Change counter type"
        ],
        [
          "원본 삭제",
          "Delete source"
        ],
        [
          "경보 모두 중지",
          "Stop all alerts"
        ]
      ],
      "explanation": [
        "빈 결과는 0과 다르다.",
        "Empty results differ from zero."
      ],
      "concept": "prometheus-l3-q4",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "Counter를 먼저 합쳐 reset이 가려졌다. 수정은?",
        "Summing counters first hides resets. Fix?"
      ],
      "choices": [
        [
          "각 rate 후 합산",
          "Rate first, then sum"
        ],
        [
          "Raw 합만",
          "Raw sum only"
        ],
        [
          "Gauge로 이름 변경",
          "Rename to gauge"
        ],
        [
          "모든 label 삭제",
          "Delete all labels"
        ]
      ],
      "explanation": [
        "개별 reset을 먼저 처리한다.",
        "Handle each series' resets first."
      ],
      "concept": "prometheus-l3-q5",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
    },
    {
      "prompt": [
        "나눗셈의 양쪽 label이 달라 결과가 없다. 확인은?",
        "Division is empty because labels differ. Check?"
      ],
      "choices": [
        [
          "Vector matching",
          "Vector matching"
        ],
        [
          "Target timeout만",
          "Target timeout only"
        ],
        [
          "보관 경로만",
          "Storage path only"
        ],
        [
          "Rule 이름만",
          "Rule name only"
        ]
      ],
      "explanation": [
        "이항 연산은 label 대응이 필요하다.",
        "Binary operations need matching series."
      ],
      "concept": "prometheus-l3-q6",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "p99가 넓은 bucket에서 부정확하다. 원인은?",
        "p99 is imprecise inside wide buckets. Cause?"
      ],
      "choices": [
        [
          "Bucket 해상도",
          "Bucket resolution"
        ],
        [
          "정확한 원시값 사용",
          "Exact raw values used"
        ],
        [
          "수집 성공률만",
          "Scrape success rate only"
        ],
        [
          "Counter 타입 필수 오류",
          "Mandatory counter-type error"
        ]
      ],
      "explanation": [
        "경계 배치가 추정 정밀도를 제한한다.",
        "Boundaries limit estimation precision."
      ],
      "concept": "prometheus-l3-q7",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
    },
    {
      "prompt": [
        "순간 spike가 1시간 평균에 숨는다. 조치는?",
        "A short spike is hidden in an hourly mean. Action?"
      ],
      "choices": [
        [
          "짧은 적정 구간도 확인",
          "Inspect a suitable shorter window"
        ],
        [
          "Counter 총합만",
          "Counter total only"
        ],
        [
          "Label 전부 추가",
          "Add every label"
        ],
        [
          "보류 시간 무한",
          "Infinite pending duration"
        ]
      ],
      "explanation": [
        "긴 구간은 짧은 변동을 희석한다.",
        "Long windows dilute short variations."
      ],
      "concept": "prometheus-l3-q8",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "Metric이 사라져 경보가 정상처럼 보인다. 확인은?",
        "Missing metric makes an alert look normal. Check?"
      ],
      "choices": [
        [
          "부재·target 상태 감시",
          "Absence and target-health monitoring"
        ],
        [
          "무조건 0 대체",
          "Always substitute zero"
        ],
        [
          "최대값만",
          "Maximum only"
        ],
        [
          "보존 기간만",
          "Retention only"
        ]
      ],
      "explanation": [
        "부재는 정상의 증거가 아니다.",
        "Absence does not prove health."
      ],
      "concept": "prometheus-l3-q9",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "Range가 scrape 간격보다 짧아 rate가 빈다. 원인은?",
        "Range is shorter than scrape interval and rate is empty. Cause?"
      ],
      "choices": [
        [
          "샘플 부족",
          "Insufficient samples"
        ],
        [
          "트래픽 0 확정",
          "Definitely zero traffic"
        ],
        [
          "저장소 삭제 확정",
          "Definitely deleted storage"
        ],
        [
          "Label 인증",
          "Label authentication"
        ]
      ],
      "explanation": [
        "Rate에는 충분한 관측이 필요하다.",
        "Rate requires enough observations."
      ],
      "concept": "prometheus-l3-q10",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
    }
  ]
} satisfies AuthoredLesson;
