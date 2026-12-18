import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Grafana 경계 조건과 실패 의미를 판단한다.",
    "Reason about Grafana limits and failure semantics."
  ],
  "example": "No Data != healthy",
  "questions": [
    {
      "prompt": [
        "tenant 드롭다운을 B에서 A로 바꾸면 A 데이터가 보인다. B 전용 사용자의 실제 접근 경계를 입증하는 검사는?\n\nA B-only session can send a direct data-source query, independently of the dropdown.",
        "Changing a tenant dropdown from B to A shows A's data. Which check establishes a B-only user's real authorization boundary?\n\nA B-only session can send a direct data-source query, independently of the dropdown."
      ],
      "choices": [
        [
          "B 세션의 A 대상 직접 질의가 거부되는지 확인",
          "Verify that a direct A query from the B session is denied"
        ],
        [
          "드롭다운 숨김만 확인",
          "Only hide the dropdown"
        ],
        [
          "기본값을 B로 저장",
          "Save B as the default"
        ],
        [
          "대시보드 제목 변경",
          "Rename the dashboard"
        ]
      ],
      "explanation": [
        "변수는 표시·질의 선택 장치이지 데이터 권한 경계가 아닙니다. 실제 요청의 거부를 확인해야 합니다.",
        "A variable controls display/query selection, not authorization. Verify denial of actual out-of-scope requests."
      ],
      "concept": "grafana-l4-q1",
      "reference": "https://grafana.com/docs/grafana/latest/dashboards/variables/"
    },
    {
      "prompt": [
        "조회가 성공했지만 빈 결과이고 No Data를 Normal로 매핑했다. 화면의 Normal이 증명하지 못하는 것은?\n\nService traffic may be zero or telemetry may be broken; no independent signal exists.",
        "A query succeeds with no rows and No Data is mapped to Normal. What does the Normal indicator fail to establish?\n\nService traffic may be zero or telemetry may be broken; no independent signal exists."
      ],
      "choices": [
        [
          "실제 서비스가 건강하다는 사실",
          "That the service is actually healthy"
        ],
        [
          "알림 정책이 Normal로 매핑했다는 사실",
          "That policy mapped the state to Normal"
        ],
        [
          "빈 결과가 반환됐다는 사실",
          "That the query returned no rows"
        ],
        [
          "정책 설정의 존재",
          "That a policy is configured"
        ]
      ],
      "explanation": [
        "정책에 따른 표시와 관측된 업무 상태는 다릅니다. 독립적인 관측 없이는 둘을 구분할 수 없습니다.",
        "A policy-selected indicator differs from observed business health; an independent signal is needed to distinguish the possibilities."
      ],
      "concept": "grafana-l4-q2",
      "reference": "https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/nodata-and-error-states/"
    },
    {
      "prompt": [
        "패널은 브라우저 플러그인으로 데이터를 읽지만 서버 평가기는 해당 소스를 지원하지 않는다. 검증 대상은?\n\nA Grafana-managed alert must evaluate without an open browser.",
        "A panel reads data through a browser plugin, but the server evaluator does not support that source. What needs verification?\n\nA Grafana-managed alert must evaluate without an open browser."
      ],
      "choices": [
        [
          "서버에서 실행 가능한 소스·질의·권한 경로",
          "A server-compatible source/query/authorization path"
        ],
        [
          "브라우저 새로고침 간격만",
          "Only browser refresh interval"
        ],
        [
          "패널 제목만",
          "Only the panel title"
        ],
        [
          "열린 브라우저 수만",
          "Only the number of open browsers"
        ]
      ],
      "explanation": [
        "패널 성공은 서버 알림 경로의 성공을 입증하지 않습니다. 실제 실행 위치와 지원 경로를 확인합니다.",
        "Panel success does not establish server-side alert execution. Verify the actual execution location and supported path."
      ],
      "concept": "grafana-l4-q3",
      "reference": "https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/nodata-and-error-states/"
    },
    {
      "prompt": [
        "원본 표본은 60초마다 생기는데 패널을 1초마다 갱신한다. 1초 급등을 새로 관측할 수 있는가?\n\nThe source retains only the sixty-second samples; no raw event series exists.",
        "The source emits samples every 60 seconds while a panel refreshes every second. Can this newly observe a one-second spike?\n\nThe source retains only the sixty-second samples; no raw event series exists."
      ],
      "choices": [
        [
          "새 관측이 생기지 않으며 반복 질의만 늘 수 있다",
          "No new observations are created; repeated queries may increase"
        ],
        [
          "정확한 1초 원시 값이 복원된다",
          "Exact one-second raw values are restored"
        ],
        [
          "보간값이 항상 실제값이다",
          "Interpolated values always equal reality"
        ],
        [
          "갱신만으로 source 주기가 바뀐다",
          "Refresh changes the source sampling interval"
        ]
      ],
      "explanation": [
        "표시 주기를 줄여도 원본 관측 해상도가 증가하지는 않습니다.",
        "A shorter display interval does not increase source observation resolution."
      ],
      "concept": "grafana-l4-q4",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "원시 표본이 사라지고 5분 평균만 남았다. 이 자료로 복구할 수 없는 값은?\n\nOne interval had mean=100ms; the sample distribution was not retained.",
        "Raw samples are gone and only five-minute means remain. Which value cannot be reconstructed exactly?\n\nOne interval had mean=100ms; the sample distribution was not retained."
      ],
      "choices": [
        [
          "그 구간의 실제 최대 지연",
          "The actual maximum latency in the interval"
        ],
        [
          "저장된 5분 평균",
          "The retained five-minute mean"
        ],
        [
          "구간의 시작 시각",
          "The interval start time"
        ],
        [
          "평균값의 단위",
          "The mean's unit"
        ]
      ],
      "explanation": [
        "같은 평균을 만드는 분포가 여러 개이므로 원래 최대값을 확정할 수 없습니다.",
        "Different distributions can share one mean, so the original maximum is not determined."
      ],
      "concept": "grafana-l4-q5",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "알림을 silence한 동안 조건은 계속 참이었다. 담당자가 확인할 수 있는 정상적인 결과는?\n\nRule evaluation remains enabled; the silence matches its notification labels.",
        "A condition remains true during a silence. Which outcome is consistent with normal silence behavior?\n\nRule evaluation remains enabled; the silence matches its notification labels."
      ],
      "choices": [
        [
          "평가는 계속되고 해당 통지만 억제",
          "Evaluation continues while matching notifications are suppressed"
        ],
        [
          "평가 자체가 모두 삭제",
          "All evaluations are deleted"
        ],
        [
          "원본 데이터가 수집 중단",
          "Source collection stops"
        ],
        [
          "조건이 자동 거짓으로 변경",
          "The condition becomes false automatically"
        ]
      ],
      "explanation": [
        "통지 억제와 조건 평가는 별도입니다. silence 해제 뒤 실제 라우팅도 검증해야 합니다.",
        "Notification suppression and condition evaluation are separate; verify routing after the silence ends."
      ],
      "concept": "grafana-l4-q6",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "패널의 transform은 ms를 초로 바꾸지만 알림 질의는 원본 ms다. 임계값 2를 그대로 복사하면?\n\nDesired threshold=2 seconds; source values use milliseconds.",
        "A panel transform converts milliseconds to seconds, but the alert query uses raw milliseconds. What happens if threshold 2 is copied unchanged?\n\nDesired threshold=2 seconds; source values use milliseconds."
      ],
      "choices": [
        [
          "2ms 기준이 되어 의도보다 지나치게 민감해질 수 있다",
          "It becomes 2ms and can be much more sensitive than intended"
        ],
        [
          "자동으로 2000ms로 변환된다",
          "It automatically becomes 2000ms"
        ],
        [
          "항상 같은 결과다",
          "The results are always equivalent"
        ],
        [
          "단위가 있으면 알림이 비활성화된다",
          "Units disable alerting"
        ]
      ],
      "explanation": [
        "패널 변환이 알림에 자동 적용된다고 가정하면 단위 오류가 생깁니다. 알림 계산을 따로 검증합니다.",
        "Assuming panel transforms carry into alerts introduces unit errors. Validate the alert computation separately."
      ],
      "concept": "grafana-l4-q7",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "대시보드 JSON만 백업했고 시계열 저장소는 삭제됐다. 복구 가능한 범위는?\n\nNo separate data-source backup exists.",
        "Only dashboard JSON was backed up and the time-series store was deleted. What can this backup restore?\n\nNo separate data-source backup exists."
      ],
      "choices": [
        [
          "대시보드 구성은 복원해도 원본 시계열은 복원하지 못한다",
          "It can restore dashboard configuration but not the source time series"
        ],
        [
          "과거 모든 시계열까지 복원",
          "It restores every historical series"
        ],
        [
          "사용자 권한도 항상 전부 복원",
          "It always restores every permission"
        ],
        [
          "모든 외부 자격 증명 원문을 복원",
          "It restores all external credential plaintext"
        ]
      ],
      "explanation": [
        "구성 백업과 데이터·권한·비밀 백업의 범위는 구분해야 합니다.",
        "Distinguish configuration backups from source data, authorization, and secret backups."
      ],
      "concept": "grafana-l4-q8",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "지역별 평균 지연을 전체 평균으로 합치려 한다. 동일 시간 창의 올바른 결과는?\n\nEast: 100 requests, mean=10ms\nWest: 900 requests, mean=110ms",
        "Regional mean latencies must be combined for one common time window. What is the correct overall mean?\n\nEast: 100 requests, mean=10ms\nWest: 900 requests, mean=110ms"
      ],
      "choices": [
        [
          "100ms",
          "100ms"
        ],
        [
          "60ms",
          "60ms"
        ],
        [
          "110ms",
          "110ms"
        ],
        [
          "120ms",
          "120ms"
        ]
      ],
      "explanation": [
        "(100×10+900×110)/1000=100ms입니다. 지역 평균을 다시 단순 평균하면 요청 수 차이를 잃습니다.",
        "(100×10+900×110)/1000=100ms. Averaging regional means loses request-count weighting."
      ],
      "concept": "grafana-l4-q9",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "B 사용자의 대시보드에는 B 패널만 있지만 Explore 질의로 A 데이터가 나온다. 판정은?\n\nThe user should not access tenant A under any query path.",
        "A B user's dashboard shows only B panels, but Explore returns A's data. What is the assessment?\n\nThe user should not access tenant A under any query path."
      ],
      "choices": [
        [
          "소스 권한 경계가 실패했으므로 직접 질의 경로도 차단·시험",
          "The source authorization boundary failed; restrict and test direct query paths"
        ],
        [
          "패널만 맞으므로 격리 성공",
          "Isolation passed because the panels are correct"
        ],
        [
          "Explore 이름 변경으로 해결",
          "Rename Explore"
        ],
        [
          "스크린샷만 저장하고 종료",
          "Save a screenshot and close"
        ]
      ],
      "explanation": [
        "보이는 패널의 범위가 실제 데이터 접근 범위를 제한하는 것은 아닙니다.",
        "The visible panel set does not restrict the underlying data access scope."
      ],
      "concept": "grafana-l4-q10",
      "reference": "https://grafana.com/docs/grafana/latest/"
    }
  ]
} satisfies AuthoredLesson;
