import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경보의 시간 조건·누락 신호·라우팅을 검증합니다.",
    "Verify alert timing, missing signals and routing."
  ],
  "example": "error_ratio > 0.02 for 5m -> page owner",
  "questions": [
    {
      "prompt": [
        "5분 지속 조건인데 오류율이 1분만 높았다. 기대 동작은?",
        "An alert requires five minutes of sustained errors; errors rise for only one minute. What is expected?"
      ],
      "choices": [
        [
          "조건이 유지되지 않아 발화하지 않는다",
          "It does not fire because persistence was not met"
        ],
        [
          "즉시 5개 경보 발생",
          "Five alerts fire immediately"
        ],
        [
          "서버 자동 삭제",
          "The server is automatically deleted"
        ],
        [
          "이후 경보가 영구 비활성",
          "Alerts are permanently disabled afterward"
        ]
      ],
      "explanation": [
        "지속 조건은 일시적 요동을 걸러냅니다.",
        "Persistence conditions filter short-lived fluctuations."
      ],
      "concept": "alert-duration",
      "reference": "https://prometheus.io/docs/practices/alerting/"
    },
    {
      "prompt": [
        "메트릭 수집이 멈췄을 때 경보도 조용하다. 검증할 추가 조건은?",
        "Alerts are silent when metric collection stops. What extra condition should be tested?"
      ],
      "choices": [
        [
          "신호 부재·수집기 상태 경보",
          "Missing-signal and collector-health alerts"
        ],
        [
          "오류율이 항상 0이라는 가정",
          "Assume error rate is always zero"
        ],
        [
          "임계값만 두 배",
          "Only double thresholds"
        ],
        [
          "로그 수준만 INFO로",
          "Only change log levels to INFO"
        ]
      ],
      "explanation": [
        "측정 실패를 정상 상태로 오해하지 않도록 합니다.",
        "Avoid interpreting measurement failure as health."
      ],
      "concept": "alert-no-data",
      "reference": "https://prometheus.io/docs/practices/alerting/"
    },
    {
      "prompt": [
        "한 요청 실패가 20건의 하위 경보를 만든다. 검증할 개선은?",
        "One failure creates twenty dependent alerts. What improvement should be verified?"
      ],
      "choices": [
        [
          "그룹화·중복 제거·의존 경보 억제",
          "Grouping, deduplication and inhibition of dependent alerts"
        ],
        [
          "하위 경보를 모두 무조건 삭제",
          "Unconditionally delete every dependent alert"
        ],
        [
          "모든 경보를 별도 전화로 전송",
          "Send each alert through a separate call"
        ],
        [
          "상태를 항상 정상으로 덮기",
          "Always override state as healthy"
        ]
      ],
      "explanation": [
        "근본 사건을 보존하며 중복 알림을 줄여야 합니다.",
        "Reduce duplicate notifications while preserving the underlying incident."
      ],
      "concept": "alert-dedup",
      "reference": "https://prometheus.io/docs/practices/alerting/"
    },
    {
      "prompt": [
        "경보는 발화하지만 담당자가 받지 못한다. 검증할 경계는?",
        "An alert fires, but the owner receives nothing. What boundary needs checking?"
      ],
      "choices": [
        [
          "알림 라우팅·수신 경로의 실제 전달",
          "Actual delivery through notification routing and receivers"
        ],
        [
          "메트릭 단위만",
          "Only metric units"
        ],
        [
          "트레이스 span 이름만",
          "Only trace span names"
        ],
        [
          "쿼리 정렬만",
          "Only query sorting"
        ]
      ],
      "explanation": [
        "탐지와 통지는 별도 단계이므로 종단 전달을 시험합니다.",
        "Detection and notification are separate; test end-to-end delivery."
      ],
      "concept": "alert-routing",
      "reference": "https://prometheus.io/docs/practices/alerting/"
    },
    {
      "prompt": [
        "경보 메시지에 서비스 이름만 있다. 대응 가능성을 검증할 추가 정보는?",
        "An alert message contains only a service name. What information improves actionability?"
      ],
      "choices": [
        [
          "영향·대시보드·실행 절차·담당",
          "Impact, dashboard, runbook and owner"
        ],
        [
          "개발자 생일",
          "Developer birthdays"
        ],
        [
          "모든 성공 로그 원문",
          "All raw successful logs"
        ],
        [
          "서버 파일 전체",
          "Every server file"
        ]
      ],
      "explanation": [
        "알림을 받은 사람이 범위와 다음 행동을 알 수 있어야 합니다.",
        "The recipient needs scope and a clear next action."
      ],
      "concept": "alert-actionable",
      "reference": "https://prometheus.io/docs/practices/alerting/"
    },
    {
      "prompt": [
        "트래픽 1건 중 오류 1건으로 100% 경보가 났다. 검증할 보완은?",
        "One error in one request triggers a 100% error alert. What should be assessed?"
      ],
      "choices": [
        [
          "표본 수·절대 오류량과 저트래픽 의미",
          "Sample size, absolute errors and low-traffic significance"
        ],
        [
          "비율을 항상 무시",
          "Always ignore ratios"
        ],
        [
          "모든 저트래픽 서비스 제외",
          "Exclude every low-traffic service"
        ],
        [
          "오류 요청을 정상으로 기록",
          "Record errors as successes"
        ]
      ],
      "explanation": [
        "작은 분모에서 비율의 의미와 실제 영향을 함께 봅니다.",
        "Consider denominator size and actual impact together."
      ],
      "concept": "alert-small-denominator",
      "reference": "https://prometheus.io/docs/practices/alerting/"
    },
    {
      "prompt": [
        "유지보수 silence가 종료 뒤에도 남았다. 검증할 정책은?",
        "A maintenance silence remains after maintenance ends. What policy should be checked?"
      ],
      "choices": [
        [
          "기한·범위·소유자와 종료 후 재탐지",
          "Expiry, scope, ownership and renewed detection afterward"
        ],
        [
          "무기한 전체 silence",
          "An indefinite global silence"
        ],
        [
          "정상 메트릭 삭제",
          "Delete healthy metrics"
        ],
        [
          "모든 경보 임계값 제거",
          "Remove every threshold"
        ]
      ],
      "explanation": [
        "억제는 제한된 범위와 종료를 가져야 합니다.",
        "Suppression needs bounded scope and an end condition."
      ],
      "concept": "alert-silence-expiry",
      "reference": "https://prometheus.io/docs/practices/alerting/"
    },
    {
      "prompt": [
        "디스크 잔여 10% 경보가 서버 크기마다 너무 다르게 작동한다. 검증할 보완은?",
        "A 10%-free disk alert behaves differently across disk sizes. What else should be tested?"
      ],
      "choices": [
        [
          "절대 여유량·소진 속도·예상 소진 시간",
          "Absolute free space, consumption rate and time to exhaustion"
        ],
        [
          "이름 길이별 임계값",
          "Thresholds by name length"
        ],
        [
          "트레이스 ID 개수만",
          "Only trace ID count"
        ],
        [
          "CPU 제한만",
          "Only CPU limits"
        ]
      ],
      "explanation": [
        "고정 비율만으로 공간 부족의 긴급도를 알기 어렵습니다.",
        "A fixed ratio alone may not express urgency of exhaustion."
      ],
      "concept": "alert-disk-forecast",
      "reference": "https://prometheus.io/docs/practices/alerting/"
    },
    {
      "prompt": [
        "배포 순간만 CPU가 높고 사용자 오류는 없다. 호출 경보의 적절성 검증은?",
        "CPU spikes only during deploys without user errors. How should paging suitability be assessed?"
      ],
      "choices": [
        [
          "사용자 영향·지속 시간·실제 조치 필요성",
          "User impact, duration and whether immediate action is needed"
        ],
        [
          "모든 CPU 경보를 영구 삭제",
          "Permanently delete every CPU alert"
        ],
        [
          "순간 최대값만으로 무조건 호출",
          "Always page on any instantaneous maximum"
        ],
        [
          "배포를 모두 금지",
          "Prohibit all deployments"
        ]
      ],
      "explanation": [
        "즉시 대응 경보는 실제 긴급 행동과 연결돼야 합니다.",
        "Paging should correspond to an urgent action."
      ],
      "concept": "alert-page-worthy",
      "reference": "https://prometheus.io/docs/practices/alerting/"
    },
    {
      "prompt": [
        "경보 규칙을 수정했다. 운영 장애 없이 탐지력을 검증하는 방법은?",
        "An alert rule changes. How can detection be verified without a production incident?"
      ],
      "choices": [
        [
          "대표 시계열로 발화·비발화·해제 시험",
          "Test firing, non-firing and recovery against representative time series"
        ],
        [
          "문법 검사만 수행",
          "Perform only syntax checks"
        ],
        [
          "수신자 이름만 확인",
          "Check only recipient names"
        ],
        [
          "실제 장애가 올 때까지 방치",
          "Wait for a real incident"
        ]
      ],
      "explanation": [
        "규칙은 기대한 사건과 정상 대조 사례 모두로 검증합니다.",
        "Validate rules against expected incidents and healthy controls."
      ],
      "concept": "alert-rule-tests",
      "reference": "https://prometheus.io/docs/practices/alerting/"
    }
  ]
} satisfies AuthoredLesson;
