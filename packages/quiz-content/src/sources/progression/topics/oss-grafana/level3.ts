import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Grafana 관측 증거로 원인을 진단한다.",
    "Diagnose Grafana from observed evidence."
  ],
  "example": "compare panel query context with Explore",
  "questions": [
    {
      "prompt": [
        "Panel은 비고 Explore 동일 질의는 된다. 우선 비교는?",
        "Panel is empty but same query works in Explore. Compare first?"
      ],
      "choices": [
        [
          "시간 범위·변수·data source",
          "Time range, variables and data source"
        ],
        [
          "비밀번호 길이",
          "Password length"
        ],
        [
          "Dashboard 제목",
          "Dashboard title"
        ],
        [
          "접속 사용자 별명",
          "User nickname"
        ]
      ],
      "explanation": [
        "질의 실행 문맥 차이를 확인한다.",
        "Check differences in query context."
      ],
      "concept": "grafana-l3-q1",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Panel 값이 천 배 다르다. 초와 ms를 섞었다. 원인은?",
        "Panel values differ by 1000 after mixing seconds and ms. Cause?"
      ],
      "choices": [
        [
          "단위 불일치",
          "Unit mismatch"
        ],
        [
          "Source 권한만",
          "Source permissions only"
        ],
        [
          "시간대만",
          "Timezone only"
        ],
        [
          "폴더 접근만",
          "Folder access only"
        ]
      ],
      "explanation": [
        "값 단위와 표시 단위를 맞춘다.",
        "Align numeric and display units."
      ],
      "concept": "grafana-l3-q2",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Data source 연결 시험이 인증 오류다. 확인은?",
        "Data source connection test fails authentication. Check?"
      ],
      "choices": [
        [
          "자격증명·원본 권한",
          "Credentials and source permissions"
        ],
        [
          "Panel 임계값",
          "Panel threshold"
        ],
        [
          "Legend 위치",
          "Legend position"
        ],
        [
          "집계 함수만",
          "Aggregation only"
        ]
      ],
      "explanation": [
        "접근 오류는 시각화 설정으로 고치지 못한다.",
        "Visualization settings cannot fix access failure."
      ],
      "concept": "grafana-l3-q3",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "원본은 UTC, 화면 사건은 9시간 차이다. 확인은?",
        "Source uses UTC; displayed events differ by nine hours. Check?"
      ],
      "choices": [
        [
          "Timestamp 해석·timezone",
          "Timestamp interpretation and timezone"
        ],
        [
          "보관 기간",
          "Retention period"
        ],
        [
          "데이터 행 수",
          "Row count"
        ],
        [
          "알림 수신자",
          "Alert recipient"
        ]
      ],
      "explanation": [
        "시간대 변환을 일관되게 한다.",
        "Keep timezone interpretation consistent."
      ],
      "concept": "grafana-l3-q4",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "경보가 No Data인데 Panel 변수로 필터한다. 확인은?",
        "Alert has No Data; its query depends on dashboard variables. Check?"
      ],
      "choices": [
        [
          "Backend 평가에 변수 문맥 없음",
          "Backend evaluation lacks dashboard-variable context"
        ],
        [
          "Panel 색상만",
          "Panel colors only"
        ],
        [
          "더 큰 글꼴",
          "Larger font"
        ],
        [
          "폴더 이름만",
          "Folder name only"
        ]
      ],
      "explanation": [
        "경보는 대시보드 선택 상태에 의존하면 안 된다.",
        "Alerts must not depend on dashboard selections."
      ],
      "concept": "grafana-l3-q5",
      "reference": "https://grafana.com/docs/grafana/latest/alerting/fundamentals/alert-rule-evaluation/nodata-and-error-states/"
    },
    {
      "prompt": [
        "경보는 발화했으나 알림이 없다. 다음 확인은?",
        "Alert fires but no notification arrives. Check next?"
      ],
      "choices": [
        [
          "Policy·silence·contact point·전송 로그",
          "Policy, silence, contact point and delivery logs"
        ],
        [
          "Panel 시간만",
          "Panel time only"
        ],
        [
          "Metric 단위만",
          "Metric unit only"
        ],
        [
          "Query alias만",
          "Query alias only"
        ]
      ],
      "explanation": [
        "평가 성공과 전달 성공은 별개다.",
        "Successful evaluation differs from successful delivery."
      ],
      "concept": "grafana-l3-q6",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Transformation 뒤 합계가 두 배다. Join 중복 키가 있다. 원인은?",
        "Total doubles after a transformation; join keys repeat. Cause?"
      ],
      "choices": [
        [
          "Join 행 증폭",
          "Join row multiplication"
        ],
        [
          "모든 값 2배 수집",
          "All values collected twice"
        ],
        [
          "권한 상승",
          "Privilege escalation"
        ],
        [
          "Timezone 문제만",
          "Only timezone issue"
        ]
      ],
      "explanation": [
        "중복 키 조인은 행을 늘릴 수 있다.",
        "Duplicate-key joins can multiply rows."
      ],
      "concept": "grafana-l3-q7",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "급격한 spike가 긴 평균에서 사라졌다. 조치는?",
        "A sharp spike disappears in a long average. Action?"
      ],
      "choices": [
        [
          "구간·집계 해상도 재검토",
          "Review window and aggregation resolution"
        ],
        [
          "항상 최대값만",
          "Always maximum only"
        ],
        [
          "원본 삭제",
          "Delete source"
        ],
        [
          "알림 제목 수정",
          "Edit alert title"
        ]
      ],
      "explanation": [
        "시각화 집계가 사건을 가릴 수 있다.",
        "Visualization aggregation can hide events."
      ],
      "concept": "grafana-l3-q8",
      "reference": "https://grafana.com/docs/grafana/latest/"
    },
    {
      "prompt": [
        "Provisioned dashboard의 UI 수정이 재배포 뒤 사라졌다. 원인은?",
        "UI edits to a provisioned dashboard vanish after redeployment. Cause?"
      ],
      "choices": [
        [
          "관리 원본 설정이 다시 적용됨",
          "Managed source configuration reapplied"
        ],
        [
          "Metric 유실",
          "Metric loss"
        ],
        [
          "원본 DB 삭제",
          "Source DB deletion"
        ],
        [
          "사용자 생성 실패",
          "User creation failure"
        ]
      ],
      "explanation": [
        "관리 원본을 수정해야 지속된다.",
        "Edit the managed source to persist changes."
      ],
      "concept": "grafana-l3-q9",
      "reference": "https://grafana.com/docs/grafana/latest/administration/provisioning/"
    },
    {
      "prompt": [
        "조회는 빠르나 값이 오래됐다. 확인은?",
        "Queries are fast but values are old. Check?"
      ],
      "choices": [
        [
          "원본 최신성·timestamp·수집 경로",
          "Source freshness, timestamps and collection"
        ],
        [
          "Panel 폭만",
          "Panel width only"
        ],
        [
          "Dashboard 제목",
          "Dashboard title"
        ],
        [
          "알림 그룹명만",
          "Alert group name only"
        ]
      ],
      "explanation": [
        "빠른 응답과 최신 데이터는 다르다.",
        "Fast response differs from fresh data."
      ],
      "concept": "grafana-l3-q10",
      "reference": "https://grafana.com/docs/grafana/latest/"
    }
  ]
} satisfies AuthoredLesson;
