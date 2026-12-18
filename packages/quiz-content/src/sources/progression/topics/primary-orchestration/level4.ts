import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "일정의 구간·시간대·겹침·백필을 검증합니다.",
    "Verify scheduling intervals, time zones, overlap and backfills."
  ],
  "example": "explicit daily data-interval schedule: [Jan 1 00:00, Jan 2 00:00), runs after interval end",
  "questions": [
    {
      "prompt": [
        "명시적 일별 data-interval 일정에서 1월 1일 구간은 언제 실행 대상이 되는가?",
        "For an explicit daily data-interval schedule, when does the Jan 1 interval become eligible?"
      ],
      "choices": [
        [
          "1월 2일 00시 구간 종료 후",
          "After its end at Jan 2 00:00"
        ],
        [
          "1월 1일 00시 전에",
          "Before Jan 1 00:00"
        ],
        [
          "항상 1월 1일 정오",
          "Always at Jan 1 noon"
        ],
        [
          "코드 작성 즉시만",
          "Only immediately when code is written"
        ]
      ],
      "explanation": [
        "이 문제의 일정은 구간이 끝난 뒤 그 구간을 처리합니다.",
        "The stated schedule processes an interval after it closes."
      ],
      "concept": "schedule-interval-end",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "서울 09시 마감 작업을 UTC 스케줄로 설정한다. 대응 시각 검증은?",
        "A Seoul 09:00 deadline is scheduled in UTC. Which equivalent time should be verified?"
      ],
      "choices": [
        [
          "UTC 00:00",
          "UTC 00:00"
        ],
        [
          "UTC 09:00",
          "UTC 09:00"
        ],
        [
          "UTC 18:00",
          "UTC 18:00"
        ],
        [
          "UTC 전날 09:00",
          "UTC 09:00 the previous day"
        ]
      ],
      "explanation": [
        "서울은 UTC+9이므로 9시간을 뺍니다.",
        "Seoul is UTC+9, so subtract nine hours."
      ],
      "concept": "schedule-timezone",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "DST를 쓰는 지역의 매일 현지 02:30 작업이다. 검증할 날짜는?",
        "A job runs daily at local 02:30 in a DST-observing region. Which dates need explicit tests?"
      ],
      "choices": [
        [
          "시계가 앞뒤로 바뀌는 전환일",
          "Dates when clocks move forward or backward"
        ],
        [
          "월 첫날만",
          "Only the first day of a month"
        ],
        [
          "윤년 2월 29일만",
          "Only February 29 in leap years"
        ],
        [
          "평일 한 날짜만",
          "Only one weekday"
        ]
      ],
      "explanation": [
        "일부 현지 시각은 없거나 중복될 수 있습니다.",
        "Some local times can be nonexistent or repeated."
      ],
      "concept": "schedule-dst",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "매시간 시작하고 90분 걸린다. 공유 테이블 덮어쓰기 안전성을 검증하려면?",
        "A job starts hourly and takes 90 minutes. What should be checked for shared-table safety?"
      ],
      "choices": [
        [
          "겹침 정책·실행별 파티션·동시 쓰기",
          "Overlap policy, per-run partitions and concurrent writes"
        ],
        [
          "시작 분만 비교",
          "Compare only start minutes"
        ],
        [
          "항상 60분 안에 끝난다고 가정",
          "Assume completion within 60 minutes"
        ],
        [
          "테이블 이름만 바꾸기",
          "Only rename the table"
        ]
      ],
      "explanation": [
        "주기보다 긴 실행은 서로 겹칠 수 있습니다.",
        "Runs longer than their schedule period can overlap."
      ],
      "concept": "schedule-overlap",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "catchup=False인 정기 DAG가 이틀 멈췄다. 누락 구간 복구 검증은?",
        "A scheduled DAG with catchup=False was paused for two days. What verifies missing-interval recovery?"
      ],
      "choices": [
        [
          "별도 backfill 범위를 명시하고 구간별 대사",
          "Specify a backfill range and reconcile each interval"
        ],
        [
          "모든 누락 구간이 자동 완료라고 가정",
          "Assume all missed intervals automatically completed"
        ],
        [
          "오늘 결과만 과거로 복제",
          "Copy today's output to past dates"
        ],
        [
          "스케줄 이름만 변경",
          "Only rename the schedule"
        ]
      ],
      "explanation": [
        "정기 재개와 과거 구간 재처리는 별도 확인이 필요합니다.",
        "Resuming a schedule differs from verifying historical reprocessing."
      ],
      "concept": "schedule-catchup",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "동일 날짜를 수동·정기 실행이 동시에 쓴다. 필요한 검증은?",
        "Manual and scheduled runs write the same date concurrently. What must be verified?"
      ],
      "choices": [
        [
          "동일 구간의 잠금·멱등성·공개 순서",
          "Locking, idempotency and publication ordering for that interval"
        ],
        [
          "run 이름이 다름만",
          "Only that run names differ"
        ],
        [
          "로그 개수만",
          "Only log count"
        ],
        [
          "워커 OS만",
          "Only worker OS"
        ]
      ],
      "explanation": [
        "실행 경로가 달라도 같은 데이터 범위는 충돌할 수 있습니다.",
        "Different trigger paths can still collide on the same data interval."
      ],
      "concept": "schedule-manual-overlap",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "backfill 코드가 now()로 날짜를 정한다. 과거 구간 검사에서 예상 문제는?",
        "Backfill code derives dates from now(). What problem should interval tests expose?"
      ],
      "choices": [
        [
          "현재 날짜를 처리해 과거 범위를 놓침",
          "It processes the current date and misses historical scope"
        ],
        [
          "과거 데이터가 자동 삭제",
          "Historical data is automatically deleted"
        ],
        [
          "스케줄이 자동 취소",
          "The schedule is automatically canceled"
        ],
        [
          "모든 타임존이 일치",
          "All time zones become equal"
        ]
      ],
      "explanation": [
        "처리 날짜는 실행 인스턴스의 논리 구간에서 정해야 합니다.",
        "Processing dates should come from the run's logical interval."
      ],
      "concept": "schedule-now-backfill",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "자정 경계 이벤트를 인접 두 일별 실행에서 검사한다. 중복 방지 조건은?",
        "A midnight event is tested across two adjacent daily runs. What prevents double counting?"
      ],
      "choices": [
        [
          "일관된 반열린 구간 [start,end)",
          "Consistent half-open intervals [start,end)"
        ],
        [
          "양쪽 끝을 모두 포함",
          "Include both ends in both runs"
        ],
        [
          "두 실행에서 모두 제외",
          "Exclude it from both runs"
        ],
        [
          "각 서버 현지 시각 임의 사용",
          "Use arbitrary server-local times"
        ]
      ],
      "explanation": [
        "경계 사건은 정확히 한 구간에 속해야 합니다.",
        "A boundary event should belong to exactly one interval."
      ],
      "concept": "schedule-boundary",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "외부 파일은 08시에서 10시 사이 도착한다. 08시 고정 실행 안전성 검증은?",
        "An external file arrives between 08:00 and 10:00. How should an 08:00 schedule be verified?"
      ],
      "choices": [
        [
          "준비 조건·최대 대기·늦은 도착 처리",
          "Readiness conditions, maximum wait and late-arrival handling"
        ],
        [
          "08시에는 항상 있다고 가정",
          "Assume it always exists at 08:00"
        ],
        [
          "빈 파일로 무조건 성공",
          "Always succeed with an empty file"
        ],
        [
          "모든 후행 결과 공개",
          "Publish all downstream results regardless"
        ]
      ],
      "explanation": [
        "시각 트리거가 데이터 준비를 보장하지 않습니다.",
        "A clock trigger does not guarantee data availability."
      ],
      "concept": "schedule-arrival",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    },
    {
      "prompt": [
        "주말 제외 영업일 보고서다. 일정 검증에 필요한 것은?",
        "A report runs on business days only. What should schedule tests include?"
      ],
      "choices": [
        [
          "주말·공휴일·지역 달력과 구간 정의",
          "Weekends, holidays, regional calendar and interval definitions"
        ],
        [
          "월요일 한 번만",
          "Only one Monday"
        ],
        [
          "항상 24시간 차이만",
          "Only a fixed 24-hour difference"
        ],
        [
          "서버 uptime만",
          "Only server uptime"
        ]
      ],
      "explanation": [
        "영업일은 단순 매일 간격과 다른 업무 달력입니다.",
        "Business days follow a calendar beyond a simple daily interval."
      ],
      "concept": "schedule-business-calendar",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html"
    }
  ]
} satisfies AuthoredLesson;
