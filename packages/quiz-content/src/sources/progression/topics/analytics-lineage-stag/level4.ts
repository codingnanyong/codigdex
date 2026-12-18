import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "계보와 변경 영향: 경계와 실패 조건을 검증한다.",
    "Lineage and change impact: Verify boundaries and failure conditions."
  ],
  "example": "source → staging → fact → metric → dashboard\nchange field → trace transitive consumers\nrecord job + run + input/output versions + owners",
  "questions": [
    {
      "prompt": [
        "직접 소비자만 검사했다. 빠진 계보 경계 검증은?",
        "Only direct consumers were inspected. Which lineage boundary is missing?"
      ],
      "choices": [
        [
          "여러 단계를 거친 지표·대시보드까지 전이 의존을 추적한다",
          "Trace transitive dependencies through multiple stages to metrics and dashboards"
        ],
        [
          "재시도·실패·동시 실행에서 ID와 상태 이벤트를 대조한다",
          "Reconcile IDs and state events for retries, failures and concurrent runs"
        ],
        [
          "수식·별칭·조인·집계에서 입력 열과 출력 열 연결을 확인한다",
          "Check input-output column links through formulas, aliases, joins and aggregates"
        ],
        [
          "실제 입력 버전·실행 시각·상태·발행 결과를 대조한다",
          "Reconcile actual input versions, run times, states and published results"
        ]
      ],
      "explanation": [
        "여러 단계를 거친 지표·대시보드까지 전이 의존을 추적한다. 계보는 한 단계 연결뿐 아니라 최종 소비자까지의 영향을 보여 줘야 한다",
        "Trace transitive dependencies through multiple stages to metrics and dashboards. Lineage should expose effects through final consumers rather than only one-hop links"
      ],
      "concept": "analytics-lineage-stag/data-lineage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "성공 실행 하나만 검사했다. 빠진 실행 경계는?",
        "Only one successful run was inspected. Which run boundary is missing?"
      ],
      "choices": [
        [
          "재시도·실패·동시 실행에서 ID와 상태 이벤트를 대조한다",
          "Reconcile IDs and state events for retries, failures and concurrent runs"
        ],
        [
          "다른 환경·스키마의 같은 이름 데이터셋이 분리되는지 확인한다",
          "Check separation of same-named datasets across environments and schemas"
        ],
        [
          "동적 SQL·외부 스크립트·수동 내보내기 의존을 원본 실행과 대조한다",
          "Compare dynamic SQL, external scripts and manual-export dependencies with actual executions"
        ],
        [
          "과거 실행에서 보존 입력·코드로 재계산해 결과를 대조한다",
          "Recompute a past run from retained inputs and code and compare results"
        ]
      ],
      "explanation": [
        "재시도·실패·동시 실행에서 ID와 상태 이벤트를 대조한다. 작업 이름 하나로 어느 날 어떤 자료를 썼는지 확정할 수 없다",
        "Reconcile IDs and state events for retries, failures and concurrent runs. One job name cannot establish when or which data it used"
      ],
      "concept": "analytics-lineage-stag/job-and-its-run",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "단일 환경만 시험했다. 빠진 식별 경계는?",
        "Only one environment was tested. Which identity boundary is missing?"
      ],
      "choices": [
        [
          "다른 환경·스키마의 같은 이름 데이터셋이 분리되는지 확인한다",
          "Check separation of same-named datasets across environments and schemas"
        ],
        [
          "수식·별칭·조인·집계에서 입력 열과 출력 열 연결을 확인한다",
          "Check input-output column links through formulas, aliases, joins and aggregates"
        ],
        [
          "호출 경로·대체 담당자·인수 응답이 실제 동작하는지 확인한다",
          "Check that contact paths, backups and ownership acknowledgement actually work"
        ],
        [
          "구·신 소비자와 롤백 경로가 전환 기간에 함께 동작하는지 확인한다",
          "Check old and new consumers and rollback paths during coexistence"
        ]
      ],
      "explanation": [
        "다른 환경·스키마의 같은 이름 데이터셋이 분리되는지 확인한다. 짧은 테이블 이름만으로 전역 자산을 구분하기 어렵다",
        "Check separation of same-named datasets across environments and schemas. A short table name is insufficient to distinguish assets globally"
      ],
      "concept": "analytics-lineage-stag/dataset-identity",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "단순 복사 열만 시험했다. 빠진 열 계보 경계는?",
        "Only copied columns were tested. Which column-lineage boundary is missing?"
      ],
      "choices": [
        [
          "수식·별칭·조인·집계에서 입력 열과 출력 열 연결을 확인한다",
          "Check input-output column links through formulas, aliases, joins and aggregates"
        ],
        [
          "동적 SQL·외부 스크립트·수동 내보내기 의존을 원본 실행과 대조한다",
          "Compare dynamic SQL, external scripts and manual-export dependencies with actual executions"
        ],
        [
          "실제 입력 버전·실행 시각·상태·발행 결과를 대조한다",
          "Reconcile actual input versions, run times, states and published results"
        ],
        [
          "SQL 리터럴·경로·오류·확장 속성의 합성 비밀을 검사한다",
          "Inspect synthetic secrets in SQL literals, paths, errors and extension attributes"
        ]
      ],
      "explanation": [
        "수식·별칭·조인·집계에서 입력 열과 출력 열 연결을 확인한다. 테이블 의존은 열 의미가 그대로라는 보장을 주지 않는다",
        "Check input-output column links through formulas, aliases, joins and aggregates. Table dependency does not guarantee preserved column semantics"
      ],
      "concept": "analytics-lineage-stag/column-level-lineage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "관리된 SQL만 시험했다. 빠진 수집 경계는?",
        "Only managed SQL was tested. Which collection boundary is missing?"
      ],
      "choices": [
        [
          "동적 SQL·외부 스크립트·수동 내보내기 의존을 원본 실행과 대조한다",
          "Compare dynamic SQL, external scripts and manual-export dependencies with actual executions"
        ],
        [
          "호출 경로·대체 담당자·인수 응답이 실제 동작하는지 확인한다",
          "Check that contact paths, backups and ownership acknowledgement actually work"
        ],
        [
          "과거 실행에서 보존 입력·코드로 재계산해 결과를 대조한다",
          "Recompute a past run from retained inputs and code and compare results"
        ],
        [
          "여러 단계를 거친 지표·대시보드까지 전이 의존을 추적한다",
          "Trace transitive dependencies through multiple stages to metrics and dashboards"
        ]
      ],
      "explanation": [
        "동적 SQL·외부 스크립트·수동 내보내기 의존을 원본 실행과 대조한다. 그래프에 없다는 사실은 사용되지 않는다는 완전한 증거가 아니다",
        "Compare dynamic SQL, external scripts and manual-export dependencies with actual executions. Absence from a graph is not complete evidence of nonuse"
      ],
      "concept": "analytics-lineage-stag/lineage-completeness",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "이름 존재만 확인했다. 빠진 소유권 검증은?",
        "Only the presence of an owner name was checked. Which ownership verification is missing?"
      ],
      "choices": [
        [
          "호출 경로·대체 담당자·인수 응답이 실제 동작하는지 확인한다",
          "Check that contact paths, backups and ownership acknowledgement actually work"
        ],
        [
          "실제 입력 버전·실행 시각·상태·발행 결과를 대조한다",
          "Reconcile actual input versions, run times, states and published results"
        ],
        [
          "구·신 소비자와 롤백 경로가 전환 기간에 함께 동작하는지 확인한다",
          "Check old and new consumers and rollback paths during coexistence"
        ],
        [
          "재시도·실패·동시 실행에서 ID와 상태 이벤트를 대조한다",
          "Reconcile IDs and state events for retries, failures and concurrent runs"
        ]
      ],
      "explanation": [
        "호출 경로·대체 담당자·인수 응답이 실제 동작하는지 확인한다. 소유자 필드 존재와 실제 책임 인수는 다르다",
        "Check that contact paths, backups and ownership acknowledgement actually work. An owner field existing differs from actual acceptance of responsibility"
      ],
      "concept": "analytics-lineage-stag/ownership-metadata",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "그래프 도달성만 시험했다. 빠진 영향 검증은?",
        "Only graph reachability was tested. Which impact verification is missing?"
      ],
      "choices": [
        [
          "실제 입력 버전·실행 시각·상태·발행 결과를 대조한다",
          "Reconcile actual input versions, run times, states and published results"
        ],
        [
          "과거 실행에서 보존 입력·코드로 재계산해 결과를 대조한다",
          "Recompute a past run from retained inputs and code and compare results"
        ],
        [
          "SQL 리터럴·경로·오류·확장 속성의 합성 비밀을 검사한다",
          "Inspect synthetic secrets in SQL literals, paths, errors and extension attributes"
        ],
        [
          "다른 환경·스키마의 같은 이름 데이터셋이 분리되는지 확인한다",
          "Check separation of same-named datasets across environments and schemas"
        ]
      ],
      "explanation": [
        "실제 입력 버전·실행 시각·상태·발행 결과를 대조한다. 계보는 조사 범위를 좁히지만 실패 상태 자체를 대신하지 않는다",
        "Reconcile actual input versions, run times, states and published results. Lineage narrows investigation scope but does not substitute for failure-state evidence"
      ],
      "concept": "analytics-lineage-stag/impact-scope-versus-run-status",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "현재 실행만 시험했다. 빠진 이력 검증은?",
        "Only the current run was tested. Which historical verification is missing?"
      ],
      "choices": [
        [
          "과거 실행에서 보존 입력·코드로 재계산해 결과를 대조한다",
          "Recompute a past run from retained inputs and code and compare results"
        ],
        [
          "구·신 소비자와 롤백 경로가 전환 기간에 함께 동작하는지 확인한다",
          "Check old and new consumers and rollback paths during coexistence"
        ],
        [
          "여러 단계를 거친 지표·대시보드까지 전이 의존을 추적한다",
          "Trace transitive dependencies through multiple stages to metrics and dashboards"
        ],
        [
          "수식·별칭·조인·집계에서 입력 열과 출력 열 연결을 확인한다",
          "Check input-output column links through formulas, aliases, joins and aggregates"
        ]
      ],
      "explanation": [
        "과거 실행에서 보존 입력·코드로 재계산해 결과를 대조한다. 경로를 기록하는 것과 그 시점의 내용을 보존하는 것은 다르다",
        "Recompute a past run from retained inputs and code and compare results. Recording a path differs from retaining its contents at a specific time"
      ],
      "concept": "analytics-lineage-stag/run-lineage-and-data-versions",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "새 모델 하나만 시험했다. 빠진 이행 경계는?",
        "Only one new model was tested. Which migration boundary is missing?"
      ],
      "choices": [
        [
          "구·신 소비자와 롤백 경로가 전환 기간에 함께 동작하는지 확인한다",
          "Check old and new consumers and rollback paths during coexistence"
        ],
        [
          "SQL 리터럴·경로·오류·확장 속성의 합성 비밀을 검사한다",
          "Inspect synthetic secrets in SQL literals, paths, errors and extension attributes"
        ],
        [
          "재시도·실패·동시 실행에서 ID와 상태 이벤트를 대조한다",
          "Reconcile IDs and state events for retries, failures and concurrent runs"
        ],
        [
          "동적 SQL·외부 스크립트·수동 내보내기 의존을 원본 실행과 대조한다",
          "Compare dynamic SQL, external scripts and manual-export dependencies with actual executions"
        ]
      ],
      "explanation": [
        "구·신 소비자와 롤백 경로가 전환 기간에 함께 동작하는지 확인한다. 최근 실행이 없다는 사실만으로 주기 소비자가 사라진 것은 아니다",
        "Check old and new consumers and rollback paths during coexistence. No recent runs do not mean a periodic consumer has disappeared"
      ],
      "concept": "analytics-lineage-stag/lineage-for-contract-migration",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "테이블 이름만 시험했다. 빠진 정보 보호 경계는?",
        "Only table names were checked. Which privacy boundary is missing?"
      ],
      "choices": [
        [
          "SQL 리터럴·경로·오류·확장 속성의 합성 비밀을 검사한다",
          "Inspect synthetic secrets in SQL literals, paths, errors and extension attributes"
        ],
        [
          "여러 단계를 거친 지표·대시보드까지 전이 의존을 추적한다",
          "Trace transitive dependencies through multiple stages to metrics and dashboards"
        ],
        [
          "다른 환경·스키마의 같은 이름 데이터셋이 분리되는지 확인한다",
          "Check separation of same-named datasets across environments and schemas"
        ],
        [
          "호출 경로·대체 담당자·인수 응답이 실제 동작하는지 확인한다",
          "Check that contact paths, backups and ownership acknowledgement actually work"
        ]
      ],
      "explanation": [
        "SQL 리터럴·경로·오류·확장 속성의 합성 비밀을 검사한다. 행 데이터가 없어도 메타데이터 내용과 권한을 검토해야 한다",
        "Inspect synthetic secrets in SQL literals, paths, errors and extension attributes. Metadata contents and permissions need review even without row data"
      ],
      "concept": "analytics-lineage-stag/lineage-metadata-protection",
      "reference": "https://openlineage.io/docs/"
    }
  ]
} satisfies AuthoredLesson;
