import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Grafana 제약을 통합해 계획하고 검증한다.",
    "Plan and verify Grafana under combined constraints."
  ],
  "example": "test alert condition -> route -> contact point -> recovery",
  "questions": [
    {
      "prompt": [
        "결제 운영 대시보드를 인수한다. 성공 요청만 있는 테스트 환경과 단위가 다른 원본 두 개가 있다. 어떤 시험이 필요한가?\n\nSource A latency=ms; source B latency=s; denied and timeout cases have not been exercised.",
        "A payments dashboard is being accepted. Test traffic contains only successes and two sources use different units. Which verification plan fits?\n\nSource A latency=ms; source B latency=s; denied and timeout cases have not been exercised."
      ],
      "choices": [
        [
          "단위·시간·권한을 고정하고 실패·지연·정상 업무 이벤트를 대조",
          "Align units/time/permissions and reconcile failed, delayed, and successful business events"
        ],
        [
          "정상 스크린샷만 승인",
          "Approve only a healthy screenshot"
        ],
        [
          "패널 개수만 비교",
          "Compare only panel counts"
        ],
        [
          "두 source 값을 바로 평균",
          "Average the raw values directly"
        ]
      ],
      "explanation": [
        "보기 좋은 화면만으로 계산과 실패 관측을 보장하지 못합니다. 알려진 업무 이벤트로 끝까지 대조해야 합니다.",
        "A good-looking screen does not establish correct calculations or failure observation. Reconcile known business events end to end."
      ],
      "concept": "grafana-l5-q1",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "배포 직후 평균 지연은 낮아졌지만 요청 구성이 바뀌었다. 배포 회귀 여부를 판단하는 비교는?\n\nBefore: 80% fast route; after: 95% fast route; slow-route p95 may have worsened.",
        "Mean latency fell after deployment, but the request mix changed. Which comparison can assess a deployment regression?\n\nBefore: 80% fast route; after: 95% fast route; slow-route p95 may have worsened."
      ],
      "choices": [
        [
          "배포 시각에 맞춘 같은 경로·구간의 분포와 오류를 비교",
          "Align deployment time and compare matched route/time distributions and errors"
        ],
        [
          "전체 평균만 비교",
          "Compare only the overall mean"
        ],
        [
          "축 범위를 줄여 변화 숨김",
          "Shrink the axis to hide change"
        ],
        [
          "가장 빠른 요청 한 건만 비교",
          "Compare one fastest request"
        ]
      ],
      "explanation": [
        "요청 구성 변화가 전체 평균을 바꿀 수 있으므로 같은 조건의 분포와 오류를 비교해야 합니다.",
        "A changed mix can alter the overall mean. Compare distributions and errors under matched conditions."
      ],
      "concept": "grafana-l5-q2",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "수집기 단절 시 대시보드와 알림이 모두 Normal이다. 서비스 장애와 관측 장애를 구분하는 설계는?\n\nBusiness failure may coincide with missing data; current No Data policy maps to Normal.",
        "Both dashboard and alerts remain Normal when the collector disconnects. Which design distinguishes service and observation failure?\n\nBusiness failure may coincide with missing data; current No Data policy maps to Normal."
      ],
      "choices": [
        [
          "No Data/Error 정책·독립 heartbeat·실제 통지 경로를 장애 주입으로 시험",
          "Fault-test No Data/Error policies, independent heartbeat, and actual notification delivery"
        ],
        [
          "기존 Normal을 그대로 정상 증거로 사용",
          "Keep treating Normal as health evidence"
        ],
        [
          "조회 주기만 두 배로",
          "Only double query frequency"
        ],
        [
          "빈 값을 모두 0으로 채움",
          "Fill every empty value with zero"
        ]
      ],
      "explanation": [
        "관측 실패를 별도 신호로 드러내고 실제 수신까지 확인해야 합니다.",
        "Expose observation failure independently and verify actual delivery."
      ],
      "concept": "grafana-l5-q3",
      "reference": "https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/nodata-and-error-states/"
    },
    {
      "prompt": [
        "공유 Grafana에서 고객 A와 B의 관리자도 서로 원본 데이터를 읽으면 안 된다. 적절한 설계·인수 조합은?\n\nDashboard variables are editable; direct source queries are possible.",
        "Customer A and B administrators in shared Grafana must not read each other's source data. Which design and acceptance plan fits?\n\nDashboard variables are editable; direct source queries are possible."
      ],
      "choices": [
        [
          "실제 소스 접근·자격 증명 경계를 분리하고 직접 질의까지 교차 접근 거부 시험",
          "Separate real source/credential boundaries and test cross-access denial including direct queries"
        ],
        [
          "고객별 기본 변수만 저장",
          "Save only a default variable per customer"
        ],
        [
          "패널 제목에 고객 이름 추가",
          "Add customer names to panel titles"
        ],
        [
          "민감 패널만 접기",
          "Only collapse sensitive panels"
        ]
      ],
      "explanation": [
        "격리는 표시 설정이 아닌 실제 권한·데이터 경계에서 검증해야 합니다.",
        "Verify isolation at actual authorization and data boundaries, not display configuration."
      ],
      "concept": "grafana-l5-q4",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "새 알림은 2분 지연 뒤 통지되어야 하고 수집 중단도 알려야 한다. 검증 행렬은?\n\nCondition values can cross the threshold briefly or persist; notification recovery matters.",
        "A new alert must notify after a two-minute pending interval and also report collection failure. Which test matrix is appropriate?\n\nCondition values can cross the threshold briefly or persist; notification recovery matters."
      ],
      "choices": [
        [
          "짧은 초과·지속 초과·No Data·Error·복구와 라우팅 결과",
          "Brief breach, sustained breach, No Data, Error, recovery, and routing outcomes"
        ],
        [
          "정상 값 한 개",
          "One healthy value"
        ],
        [
          "패널 색상 네 가지",
          "Four panel colors"
        ],
        [
          "JSON 파일 존재 여부",
          "Whether a JSON file exists"
        ]
      ],
      "explanation": [
        "조건 평가·시간 경계·관측 실패·통지는 서로 다른 실패 지점이므로 함께 시험합니다.",
        "Condition evaluation, timing, missing observations, and delivery are different failure points; test them together."
      ],
      "concept": "grafana-l5-q5",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "대시보드 질의가 DB를 포화시킨다. 최근 1시간은 1분 해상도, 1년 추세는 일 단위면 충분하다. 최적화는?\n\nRefresh=1s for every panel; expensive year-long raw queries run on each refresh.",
        "Dashboard queries saturate the database. The last hour needs minute resolution, while yearly trends need only daily resolution. Which optimization fits?\n\nRefresh=1s for every panel; expensive year-long raw queries run on each refresh."
      ],
      "choices": [
        [
          "기간별 해상도·갱신·사전 집계를 조정하고 부하와 지표 오차를 비교",
          "Tune range-specific resolution, refresh, and preaggregation; compare load and metric error"
        ],
        [
          "모든 패널을 0.1초로 갱신",
          "Refresh every panel every 0.1s"
        ],
        [
          "모든 기간을 동일 원시 해상도로 유지",
          "Keep identical raw resolution for all ranges"
        ],
        [
          "오류 패널만 숨기기",
          "Only hide error panels"
        ]
      ],
      "explanation": [
        "필요 해상도에 맞춘 계산을 사용하되 성능만 아니라 지표 의미와 오차도 검증해야 합니다.",
        "Match computation to required resolution and verify metric meaning/error as well as performance."
      ],
      "concept": "grafana-l5-q6",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "provisioning 변경 뒤 편집 UI에서의 수정이 재시작 때 사라졌다. 운영 변경 절차는?\n\nProvisioned configuration is the maintained source; rollback must restore the last approved dashboard.",
        "UI edits disappear on restart after a provisioning change. Which operational change process fits?\n\nProvisioned configuration is the maintained source; rollback must restore the last approved dashboard."
      ],
      "choices": [
        [
          "소스 구성을 버전화하고 staging diff·재시작·복구를 시험",
          "Version source configuration and test staging diffs, restarts, and rollback"
        ],
        [
          "UI 수정만 반복",
          "Repeat only the UI edit"
        ],
        [
          "운영 JSON을 임의로 덮기",
          "Overwrite production JSON arbitrarily"
        ],
        [
          "대시보드 ID만 바꾸기",
          "Only change dashboard IDs"
        ]
      ],
      "explanation": [
        "실제 원본 구성에 반영하고 재시작과 복구까지 검증해야 변경이 유지됩니다.",
        "Update the actual configuration source and verify persistence through restart and recovery."
      ],
      "concept": "grafana-l5-q7",
      "reference": "https://grafana.com/docs/grafana/latest/administration/provisioning/"
    },
    {
      "prompt": [
        "두 소스의 매출 합계가 다르다. 하나는 UTC 주문 시각, 하나는 현지 결제 시각을 쓴다. 먼저 맞출 계약은?\n\nCurrencies and inclusion of refunds also differ; no currency conversion has been applied.",
        "Revenue totals differ between a UTC order-time source and a local payment-time source. Which contract must be aligned first?\n\nCurrencies and inclusion of refunds also differ; no currency conversion has been applied."
      ],
      "choices": [
        [
          "단위·통화·기간 기준·환불 포함·조인 키를 명시하고 같은 거래를 대조",
          "Specify units, currency, time basis, refund inclusion, and join keys; reconcile identical transactions"
        ],
        [
          "대시보드 소수점 자리만",
          "Only dashboard decimal precision"
        ],
        [
          "더 큰 수치를 정답으로 채택",
          "Adopt the larger total"
        ],
        [
          "시간대 이름만 표시하고 그대로 합산",
          "Display timezone names and sum unchanged"
        ]
      ],
      "explanation": [
        "계산 대상과 단위가 다르면 표시를 고쳐도 같은 지표가 되지 않습니다.",
        "Different populations and units do not become one metric by changing presentation."
      ],
      "concept": "grafana-l5-q8",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "DB 장애로 80개 종속 서비스 알림이 동시에 발생한다. 장애는 유지하면서 중복 통지를 줄이는 정책은?\n\nThe primary database incident must page its owner; unrelated failures must still notify.",
        "A database failure triggers alerts from eighty dependent services. Which policy reduces duplicate notifications while preserving the incident?\n\nThe primary database incident must page its owner; unrelated failures must still notify."
      ],
      "choices": [
        [
          "관련 그룹·원인 기반 억제와 소유자 라우팅을 정의하고 무관 장애도 포함해 시험",
          "Define grouping, causal inhibition, and owner routing; test related and unrelated failures"
        ],
        [
          "모든 알림을 영구 silence",
          "Permanently silence all alerts"
        ],
        [
          "DB 경보만 삭제",
          "Delete only the database alert"
        ],
        [
          "오류를 모두 Normal로 매핑",
          "Map every error to Normal"
        ]
      ],
      "explanation": [
        "중복 억제 범위를 제한하고 원인 경보와 무관 장애가 살아 있는지 검증해야 합니다.",
        "Bound suppression scope and verify that the root incident and unrelated failures remain observable."
      ],
      "concept": "grafana-l5-q9",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "새 Grafana로 옮긴 뒤 패널은 보이지만 알림 통지가 오지 않는다. 이관 완료의 근거는?\n\nSource UIDs, credentials, alert policies, and contact points may differ.",
        "Panels render after migration to new Grafana, but alert notifications do not arrive. What evidence is needed for completion?\n\nSource UIDs, credentials, alert policies, and contact points may differ."
      ],
      "choices": [
        [
          "소스·권한·질의·알림 평가·실제 통지·복구를 같은 fixture로 대조",
          "Reconcile sources, permissions, queries, alert evaluation, actual delivery, and recovery with matched fixtures"
        ],
        [
          "대시보드 개수 일치만",
          "Only equal dashboard counts"
        ],
        [
          "스크린샷 비교만",
          "Only screenshot comparison"
        ],
        [
          "새 URL 접속 성공만",
          "Only successful access to the new URL"
        ]
      ],
      "explanation": [
        "화면 렌더링은 전체 운영 경로의 일부입니다. 알림 수신과 권한까지 실제로 시험해야 합니다.",
        "Rendering is only one operational path. Test actual alert delivery and authorization too."
      ],
      "concept": "grafana-l5-q10",
      "reference": "https://grafana.com/docs/grafana/latest/"
    }
  ]
} satisfies AuthoredLesson;
