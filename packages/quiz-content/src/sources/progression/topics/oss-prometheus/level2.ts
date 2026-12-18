import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Prometheus 코드와 설정의 결과를 예측한다.",
    "Predict Prometheus code and configuration results."
  ],
  "example": "sum by(job) (rate(http_requests_total[5m]))",
  "questions": [
    {
      "prompt": [
        "10초에 counter 100→130, reset 없이 균일 증가다. 속도는?",
        "Counter 100→130 over 10s, uniformly without reset. Rate?"
      ],
      "choices": [
        [
          "3/s",
          "3/s"
        ],
        [
          "30/s",
          "30/s"
        ],
        [
          "13/s",
          "13/s"
        ],
        [
          "10/s",
          "10/s"
        ]
      ],
      "explanation": [
        "30을 10으로 나눈다.",
        "Divide 30 by 10."
      ],
      "concept": "prometheus-l2-q1",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
    },
    {
      "prompt": [
        "req_total{job=\"api\"}가 선택하는 것은?",
        "What does req_total{job=\"api\"} select?"
      ],
      "choices": [
        [
          "api의 해당 metric",
          "That metric for api"
        ],
        [
          "모든 job 평균",
          "All-job average"
        ],
        [
          "api 로그",
          "api logs"
        ],
        [
          "경보 상태",
          "Alert state"
        ]
      ],
      "explanation": [
        "라벨이 일치하는 시계열이다.",
        "It selects matching labeled series."
      ],
      "concept": "prometheus-l2-q2",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "sum by(job)(rate(req_total[5m]))의 결과 차원은?",
        "Remaining dimension after sum by(job)(rate(req_total[5m]))?"
      ],
      "choices": [
        [
          "job",
          "job"
        ],
        [
          "instance",
          "instance"
        ],
        [
          "user",
          "user"
        ],
        [
          "path",
          "path"
        ]
      ],
      "explanation": [
        "By의 라벨로 묶는다.",
        "By groups on selected labels."
      ],
      "concept": "prometheus-l2-q3",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "Gauge가 8→3이다. 유효한가?",
        "A gauge goes 8→3. Valid?"
      ],
      "choices": [
        [
          "예",
          "Yes"
        ],
        [
          "Counter reset만 가능",
          "Only counter reset"
        ],
        [
          "항상 수집 오류",
          "Always scrape failure"
        ],
        [
          "음수만 가능",
          "Only negative values"
        ]
      ],
      "explanation": [
        "Gauge 감소는 정상이다.",
        "Gauges may decrease."
      ],
      "concept": "prometheus-l2-q4",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "Bucket le=1은 8, le=2는 10이다. (1,2] 개수는?",
        "Bucket le=1 is 8, le=2 is 10. Count in (1,2]?"
      ],
      "choices": [
        [
          "2",
          "2"
        ],
        [
          "8",
          "8"
        ],
        [
          "10",
          "10"
        ],
        [
          "18",
          "18"
        ]
      ],
      "explanation": [
        "누적값의 차이다.",
        "Subtract cumulative counts."
      ],
      "concept": "prometheus-l2-q5",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "_count=4, _sum=12초다. 평균은?",
        "_count=4, _sum=12s. Mean?"
      ],
      "choices": [
        [
          "3초",
          "3s"
        ],
        [
          "4초",
          "4s"
        ],
        [
          "12초",
          "12s"
        ],
        [
          "48초",
          "48s"
        ]
      ],
      "explanation": [
        "합을 관측 수로 나눈다.",
        "Divide sum by count."
      ],
      "concept": "prometheus-l2-q6",
      "reference": "https://prometheus.io/docs/concepts/metric_types/"
    },
    {
      "prompt": [
        "rate(c[5m])의 입력은?",
        "Input to rate(c[5m])?"
      ],
      "choices": [
        [
          "5분 range vector",
          "Five-minute range vector"
        ],
        [
          "문자열",
          "String"
        ],
        [
          "스칼라 하나",
          "One scalar"
        ],
        [
          "규칙 파일",
          "Rule file"
        ]
      ],
      "explanation": [
        "구간 내 여러 샘플을 쓴다.",
        "It uses samples across a range."
      ],
      "concept": "prometheus-l2-q7",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/"
    },
    {
      "prompt": [
        "for:5m 조건이 2분째 참이다. 상태는?",
        "A for:5m condition has stayed true for two minutes. State?"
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
          "Silenced",
          "Silenced"
        ],
        [
          "삭제됨",
          "Deleted"
        ]
      ],
      "explanation": [
        "연속 유지 시간을 채워야 한다.",
        "The condition must persist long enough."
      ],
      "concept": "prometheus-l2-q8",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "오류 5/s, 요청 100/s다. 비율은?",
        "Errors 5/s; requests 100/s. Ratio?"
      ],
      "choices": [
        [
          "0.05",
          "0.05"
        ],
        [
          "20",
          "20"
        ],
        [
          "5",
          "5"
        ],
        [
          "0.95",
          "0.95"
        ]
      ],
      "explanation": [
        "같은 범위에서 5/100이다.",
        "Use 5/100 with aligned scope."
      ],
      "concept": "prometheus-l2-q9",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    },
    {
      "prompt": [
        "status=\"500\"과 정규식 5.. 선택의 차이는?",
        "Difference between exact status 500 and regex 5..?"
      ],
      "choices": [
        [
          "정확값과 5xx 범위",
          "One value versus 5xx family"
        ],
        [
          "둘 다 500만",
          "Both only 500"
        ],
        [
          "전자는 모든 상태",
          "First is all statuses"
        ],
        [
          "후자는 500 제외",
          "Second excludes 500"
        ]
      ],
      "explanation": [
        "일치와 정규식 선택은 다르다.",
        "Exact matching differs from regex matching."
      ],
      "concept": "prometheus-l2-q10",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/basics/"
    }
  ]
} satisfies AuthoredLesson;
