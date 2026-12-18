import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "계보와 변경 영향: 구체적인 입력으로 결과를 예측한다.",
    "Lineage and change impact: Predict results from concrete inputs."
  ],
  "example": "source → staging → fact → metric → dashboard\nchange field → trace transitive consumers\nrecord job + run + input/output versions + owners",
  "questions": [
    {
      "prompt": [
        "원천→정제→매출→대시보드다. 원천 변경의 간접 영향 대상은?",
        "Source → staging → revenue → dashboard. Which indirect consumers can a source change affect?"
      ],
      "choices": [
        [
          "매출 모델과 대시보드까지 이어질 수 있다",
          "It can extend to the revenue model and dashboard"
        ],
        [
          "직접 정제 모델에만 한정된다",
          "It is limited to the direct staging model"
        ],
        [
          "대시보드는 직접 안 읽으니 무관하다",
          "The dashboard is unaffected because it does not read directly"
        ],
        [
          "동일 이름의 모든 자산에만 영향 준다",
          "It affects only all identically named assets"
        ]
      ],
      "explanation": [
        "매출 모델과 대시보드까지 이어질 수 있다. 계보는 한 단계 연결뿐 아니라 최종 소비자까지의 영향을 보여 줘야 한다",
        "It can extend to the revenue model and dashboard. Lineage should expose effects through final consumers rather than only one-hop links"
      ],
      "concept": "analytics-lineage-stag/data-lineage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "매일 같은 SQL을 실행한다. 오늘 실패한 한 번을 가리키는 것은?",
        "The same SQL runs daily. What identifies today's particular failed attempt?"
      ],
      "choices": [
        [
          "작업 이름에 연결된 고유 실행 ID다",
          "A unique run ID linked to the job name"
        ],
        [
          "SQL 문자열만 쓴다",
          "Use only the SQL string"
        ],
        [
          "작업 이름만으로 오늘 실행을 구분한다",
          "Use the job name alone to distinguish today's run"
        ],
        [
          "테이블 이름만으로 실패 시도를 구분한다",
          "Use only table names to identify the failed attempt"
        ]
      ],
      "explanation": [
        "작업 이름에 연결된 고유 실행 ID다. 작업 이름 하나로 어느 날 어떤 자료를 썼는지 확정할 수 없다",
        "A unique run ID linked to the job name. One job name cannot establish when or which data it used"
      ],
      "concept": "analytics-lineage-stag/job-and-its-run",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "개발·운영에 모두 orders가 있다. 계보 키에는 무엇이 필요한가?",
        "Development and production both contain orders. What is needed in the lineage key?"
      ],
      "choices": [
        [
          "환경을 구분하는 이름 공간과 데이터셋 이름이다",
          "A namespace distinguishing environments plus dataset name"
        ],
        [
          "orders라는 짧은 이름만 쓴다",
          "Use only the short name orders"
        ],
        [
          "실행 시작 시각만 쓴다",
          "Use only run start time"
        ],
        [
          "열 개수만 데이터셋 키로 쓴다",
          "Use only column count as the dataset key"
        ]
      ],
      "explanation": [
        "환경을 구분하는 이름 공간과 데이터셋 이름이다. 짧은 테이블 이름만으로 전역 자산을 구분하기 어렵다",
        "A namespace distinguishing environments plus dataset name. A short table name is insufficient to distinguish assets globally"
      ],
      "concept": "analytics-lineage-stag/dataset-identity",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "net=price-discount다. discount 변경 시 직접 영향 열은?",
        "net=price-discount. Which output is directly affected by changing discount?"
      ],
      "choices": [
        [
          "net 열이다",
          "The net column"
        ],
        [
          "변환과 무관한 고객 이름 열이다",
          "An unrelated customer-name column"
        ],
        [
          "discount를 안 읽는 독립 열이다",
          "An independent column that does not read discount"
        ],
        [
          "이 식에서는 출력 영향이 없다",
          "There is no output effect in this expression"
        ]
      ],
      "explanation": [
        "net 열이다. 테이블 의존은 열 의미가 그대로라는 보장을 주지 않는다",
        "The net column. Table dependency does not guarantee preserved column semantics"
      ],
      "concept": "analytics-lineage-stag/column-level-lineage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "스크립트가 직접 읽는 CSV가 그래프에 없다. 변경 영향 판단은?",
        "A script reads a CSV missing from the graph. What about impact analysis?"
      ],
      "choices": [
        [
          "그래프가 실제 의존을 빠뜨릴 수 있다",
          "The graph may omit actual dependencies"
        ],
        [
          "그래프에 없으니 영향이 없다",
          "No graph entry means no impact"
        ],
        [
          "CSV는 계보에 포함될 수 없다",
          "CSV files cannot belong to lineage"
        ],
        [
          "스크립트는 SQL이 아니니 의존이 없다",
          "A non-SQL script has no dependency"
        ]
      ],
      "explanation": [
        "그래프가 실제 의존을 빠뜨릴 수 있다. 그래프에 없다는 사실은 사용되지 않는다는 완전한 증거가 아니다",
        "The graph may omit actual dependencies. Absence from a graph is not complete evidence of nonuse"
      ],
      "concept": "analytics-lineage-stag/lineage-completeness",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "오류 지표의 담당자를 모른다. 계보에 더할 정보는?",
        "The owner of a faulty metric is unknown. Which lineage metadata is needed?"
      ],
      "choices": [
        [
          "모델·지표의 책임 팀과 연락 경로다",
          "The responsible team and contact path for models and metrics"
        ],
        [
          "실패한 행의 원문 전부다",
          "All raw failing rows"
        ],
        [
          "서버 CPU 사양이다",
          "Server CPU specifications"
        ],
        [
          "최근 쿼리 실행 시간만이다",
          "Only the latest query duration"
        ]
      ],
      "explanation": [
        "모델·지표의 책임 팀과 연락 경로다. 소유자 필드 존재와 실제 책임 인수는 다르다",
        "The responsible team and contact path for models and metrics. An owner field existing differs from actual acceptance of responsibility"
      ],
      "concept": "analytics-lineage-stag/ownership-metadata",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "계보에 하위 모델 8개가 있다. 8개 모두 실패했다고 할 수 있는가?",
        "There are eight downstream models in lineage. Can all eight be declared failed?"
      ],
      "choices": [
        [
          "아니다. 각 실행 상태와 데이터 결과가 필요하다",
          "No; run states and data outcomes are needed"
        ],
        [
          "그렇다. 의존은 실패와 같다",
          "Yes; dependency equals failure"
        ],
        [
          "그렇다. 하위는 같은 시각에만 실행된다",
          "Yes; downstream runs only simultaneously"
        ],
        [
          "그렇다. 그래프 연결이 실행 상태다",
          "Yes; graph edges are run states"
        ]
      ],
      "explanation": [
        "아니다. 각 실행 상태와 데이터 결과가 필요하다. 계보는 조사 범위를 좁히지만 실패 상태 자체를 대신하지 않는다",
        "No; run states and data outcomes are needed. Lineage narrows investigation scope but does not substitute for failure-state evidence"
      ],
      "concept": "analytics-lineage-stag/impact-scope-versus-run-status",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "같은 원천 경로가 매일 갱신된다. 지난 매출 재현에 필요한 것은?",
        "The same source path changes daily. What is needed to reproduce earlier revenue?"
      ],
      "choices": [
        [
          "당시 입력 스냅샷과 변환 버전이다",
          "The input snapshot and transformation version used then"
        ],
        [
          "같은 파일 이름만이다",
          "Only the same filename"
        ],
        [
          "현재 원천 최신값이다",
          "Only current latest source values"
        ],
        [
          "보고서 색상 설정이다",
          "Report color settings"
        ]
      ],
      "explanation": [
        "당시 입력 스냅샷과 변환 버전이다. 경로를 기록하는 것과 그 시점의 내용을 보존하는 것은 다르다",
        "The input snapshot and transformation version used then. Recording a path differs from retaining its contents at a specific time"
      ],
      "concept": "analytics-lineage-stag/run-lineage-and-data-versions",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "원천 열을 rename하려는데 구 소비자가 있다. 첫 선택은?",
        "A source column must be renamed while old consumers remain. What comes first?"
      ],
      "choices": [
        [
          "구·신 이름의 호환 경로와 소비자 이행 목록을 만든다",
          "Create a compatibility path and consumer-migration inventory"
        ],
        [
          "구 열을 즉시 지운다",
          "Delete the old column immediately"
        ],
        [
          "새 열만 배포하고 소비자는 추측한다",
          "Deploy only the new column and guess consumer readiness"
        ],
        [
          "사용량 확인 없이 모두 이행됐다고 본다",
          "Assume migration without usage checks"
        ]
      ],
      "explanation": [
        "구·신 이름의 호환 경로와 소비자 이행 목록을 만든다. 최근 실행이 없다는 사실만으로 주기 소비자가 사라진 것은 아니다",
        "Create a compatibility path and consumer-migration inventory. No recent runs do not mean a periodic consumer has disappeared"
      ],
      "concept": "analytics-lineage-stag/lineage-for-contract-migration",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "계보 이벤트의 SQL에 비밀 토큰 리터럴이 있다. 필요한 처리는?",
        "SQL in a lineage event contains a secret-token literal. What is needed?"
      ],
      "choices": [
        [
          "수집 전 비밀을 제거하고 접근 범위를 제한한다",
          "Remove the secret before collection and restrict access"
        ],
        [
          "계보는 메타데이터니 원문을 공개한다",
          "Publish raw metadata because it is only lineage"
        ],
        [
          "SQL을 모든 팀에 무제한 공유한다",
          "Share raw SQL with all teams without limits"
        ],
        [
          "접근 제한 대신 비밀 이름만 바꾼다",
          "Rename the secret instead of restricting access"
        ]
      ],
      "explanation": [
        "수집 전 비밀을 제거하고 접근 범위를 제한한다. 행 데이터가 없어도 메타데이터 내용과 권한을 검토해야 한다",
        "Remove the secret before collection and restrict access. Metadata contents and permissions need review even without row data"
      ],
      "concept": "analytics-lineage-stag/lineage-metadata-protection",
      "reference": "https://openlineage.io/docs/"
    }
  ]
} satisfies AuthoredLesson;
