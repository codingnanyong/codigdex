import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "계보와 변경 영향: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Lineage and change impact: Combine constraints into an action and verification plan."
  ],
  "example": "source → staging → fact → metric → dashboard\nchange field → trace transitive consumers\nrecord job + run + input/output versions + owners",
  "questions": [
    {
      "prompt": [
        "원천 필드를 바꾸고 중요한 보고서를 보호해야 한다. 계획은?",
        "A source field must change while critical reports remain correct. Which plan fits?"
      ],
      "choices": [
        [
          "전이 소비자와 담당자를 식별하고 계약 이행·대표 보고서 대조를 수행한다",
          "Identify transitive consumers and owners and perform contract migration and representative-report reconciliation"
        ],
        [
          "논리 작업·시도 ID를 구분하고 각 입력·출력·종료 상태의 연결을 검증한다",
          "Separate logical job and attempt IDs and verify links to inputs, outputs and terminal states"
        ],
        [
          "열 계보와 수식을 확인하고 관련 지표를 고정 기간의 원천 계산과 대조한다",
          "Inspect column lineage and formulas and reconcile related metrics against source calculations over a fixed window"
        ],
        [
          "전이 영향 후보를 찾고 각 보고서의 실제 자료 버전·신선도·품질로 상태를 검증한다",
          "Find transitive impact candidates and verify each report using actual version, freshness and quality"
        ]
      ],
      "explanation": [
        "전이 소비자와 담당자를 식별하고 계약 이행·대표 보고서 대조를 수행한다. 계보는 한 단계 연결뿐 아니라 최종 소비자까지의 영향을 보여 줘야 한다",
        "Identify transitive consumers and owners and perform contract migration and representative-report reconciliation. Lineage should expose effects through final consumers rather than only one-hop links"
      ],
      "concept": "analytics-lineage-stag/data-lineage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "작업 재시도와 감사 추적이 필요하다. 계획은?",
        "Job retries and audit tracing are required. Which plan fits?"
      ],
      "choices": [
        [
          "논리 작업·시도 ID를 구분하고 각 입력·출력·종료 상태의 연결을 검증한다",
          "Separate logical job and attempt IDs and verify links to inputs, outputs and terminal states"
        ],
        [
          "식별 변경·이행 관계를 명시하고 구·신 자산의 혼동과 이력 연결을 검증한다",
          "Specify identity migration and verify old-new asset separation and history links"
        ],
        [
          "수집 범위를 명시하고 사용 로그·담당자 조사로 누락 소비자를 보완해 제거를 검증한다",
          "State coverage and supplement missing consumers using usage logs and owner checks before verifying removal"
        ],
        [
          "중요 스냅샷·변환·보존 기간을 정하고 표본 과거 실행의 재현 가능성을 시험한다",
          "Define critical snapshots, transforms and retention periods and test reproduction of sampled historical runs"
        ]
      ],
      "explanation": [
        "논리 작업·시도 ID를 구분하고 각 입력·출력·종료 상태의 연결을 검증한다. 작업 이름 하나로 어느 날 어떤 자료를 썼는지 확정할 수 없다",
        "Separate logical job and attempt IDs and verify links to inputs, outputs and terminal states. One job name cannot establish when or which data it used"
      ],
      "concept": "analytics-lineage-stag/job-and-its-run",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "환경 이사로 경로가 바뀌나 이력을 이어야 한다. 계획은?",
        "Paths change during environment migration but history must remain traceable. Which plan fits?"
      ],
      "choices": [
        [
          "식별 변경·이행 관계를 명시하고 구·신 자산의 혼동과 이력 연결을 검증한다",
          "Specify identity migration and verify old-new asset separation and history links"
        ],
        [
          "열 계보와 수식을 확인하고 관련 지표를 고정 기간의 원천 계산과 대조한다",
          "Inspect column lineage and formulas and reconcile related metrics against source calculations over a fixed window"
        ],
        [
          "소비자별 소유자와 전환 책임을 확인하고 통지 수신·승인·회귀 결과를 추적한다",
          "Confirm consumer owners and migration responsibility and track notice receipt, approval and regression evidence"
        ],
        [
          "주기 소비자 실행까지 이행을 추적하고 대표 월말 재생과 사용 증거 후 제거한다",
          "Track periodic consumers through execution and remove only after representative month-end replay and usage evidence"
        ]
      ],
      "explanation": [
        "식별 변경·이행 관계를 명시하고 구·신 자산의 혼동과 이력 연결을 검증한다. 짧은 테이블 이름만으로 전역 자산을 구분하기 어렵다",
        "Specify identity migration and verify old-new asset separation and history links. A short table name is insufficient to distinguish assets globally"
      ],
      "concept": "analytics-lineage-stag/dataset-identity",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "원천 할인 열만 바꾸고 영향 보고서를 좁혀야 한다. 계획은?",
        "Only a discount column changes and affected reports must be narrowed. Which plan fits?"
      ],
      "choices": [
        [
          "열 계보와 수식을 확인하고 관련 지표를 고정 기간의 원천 계산과 대조한다",
          "Inspect column lineage and formulas and reconcile related metrics against source calculations over a fixed window"
        ],
        [
          "수집 범위를 명시하고 사용 로그·담당자 조사로 누락 소비자를 보완해 제거를 검증한다",
          "State coverage and supplement missing consumers using usage logs and owner checks before verifying removal"
        ],
        [
          "전이 영향 후보를 찾고 각 보고서의 실제 자료 버전·신선도·품질로 상태를 검증한다",
          "Find transitive impact candidates and verify each report using actual version, freshness and quality"
        ],
        [
          "허용 메타데이터와 권한을 정의하고 합성 비밀·권한별 조회로 누출을 검증한다",
          "Define permitted metadata and access and test leakage with synthetic secrets and role-specific queries"
        ]
      ],
      "explanation": [
        "열 계보와 수식을 확인하고 관련 지표를 고정 기간의 원천 계산과 대조한다. 테이블 의존은 열 의미가 그대로라는 보장을 주지 않는다",
        "Inspect column lineage and formulas and reconcile related metrics against source calculations over a fixed window. Table dependency does not guarantee preserved column semantics"
      ],
      "concept": "analytics-lineage-stag/column-level-lineage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "계보가 일부 도구만 수집하고 필드를 삭제해야 한다. 계획은?",
        "Lineage covers only some tools and a field must be deleted. Which plan fits?"
      ],
      "choices": [
        [
          "수집 범위를 명시하고 사용 로그·담당자 조사로 누락 소비자를 보완해 제거를 검증한다",
          "State coverage and supplement missing consumers using usage logs and owner checks before verifying removal"
        ],
        [
          "소비자별 소유자와 전환 책임을 확인하고 통지 수신·승인·회귀 결과를 추적한다",
          "Confirm consumer owners and migration responsibility and track notice receipt, approval and regression evidence"
        ],
        [
          "중요 스냅샷·변환·보존 기간을 정하고 표본 과거 실행의 재현 가능성을 시험한다",
          "Define critical snapshots, transforms and retention periods and test reproduction of sampled historical runs"
        ],
        [
          "전이 소비자와 담당자를 식별하고 계약 이행·대표 보고서 대조를 수행한다",
          "Identify transitive consumers and owners and perform contract migration and representative-report reconciliation"
        ]
      ],
      "explanation": [
        "수집 범위를 명시하고 사용 로그·담당자 조사로 누락 소비자를 보완해 제거를 검증한다. 그래프에 없다는 사실은 사용되지 않는다는 완전한 증거가 아니다",
        "State coverage and supplement missing consumers using usage logs and owner checks before verifying removal. Absence from a graph is not complete evidence of nonuse"
      ],
      "concept": "analytics-lineage-stag/lineage-completeness",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "중요 원천 변경이 여러 팀에 걸친다. 계획은?",
        "A critical source change spans several teams. Which plan fits?"
      ],
      "choices": [
        [
          "소비자별 소유자와 전환 책임을 확인하고 통지 수신·승인·회귀 결과를 추적한다",
          "Confirm consumer owners and migration responsibility and track notice receipt, approval and regression evidence"
        ],
        [
          "전이 영향 후보를 찾고 각 보고서의 실제 자료 버전·신선도·품질로 상태를 검증한다",
          "Find transitive impact candidates and verify each report using actual version, freshness and quality"
        ],
        [
          "주기 소비자 실행까지 이행을 추적하고 대표 월말 재생과 사용 증거 후 제거한다",
          "Track periodic consumers through execution and remove only after representative month-end replay and usage evidence"
        ],
        [
          "논리 작업·시도 ID를 구분하고 각 입력·출력·종료 상태의 연결을 검증한다",
          "Separate logical job and attempt IDs and verify links to inputs, outputs and terminal states"
        ]
      ],
      "explanation": [
        "소비자별 소유자와 전환 책임을 확인하고 통지 수신·승인·회귀 결과를 추적한다. 소유자 필드 존재와 실제 책임 인수는 다르다",
        "Confirm consumer owners and migration responsibility and track notice receipt, approval and regression evidence. An owner field existing differs from actual acceptance of responsibility"
      ],
      "concept": "analytics-lineage-stag/ownership-metadata",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "원천 장애 뒤 중요한 보고서의 사용 가능성을 판단해야 한다. 계획은?",
        "Critical-report usability must be judged after a source incident. Which plan fits?"
      ],
      "choices": [
        [
          "전이 영향 후보를 찾고 각 보고서의 실제 자료 버전·신선도·품질로 상태를 검증한다",
          "Find transitive impact candidates and verify each report using actual version, freshness and quality"
        ],
        [
          "중요 스냅샷·변환·보존 기간을 정하고 표본 과거 실행의 재현 가능성을 시험한다",
          "Define critical snapshots, transforms and retention periods and test reproduction of sampled historical runs"
        ],
        [
          "허용 메타데이터와 권한을 정의하고 합성 비밀·권한별 조회로 누출을 검증한다",
          "Define permitted metadata and access and test leakage with synthetic secrets and role-specific queries"
        ],
        [
          "식별 변경·이행 관계를 명시하고 구·신 자산의 혼동과 이력 연결을 검증한다",
          "Specify identity migration and verify old-new asset separation and history links"
        ]
      ],
      "explanation": [
        "전이 영향 후보를 찾고 각 보고서의 실제 자료 버전·신선도·품질로 상태를 검증한다. 계보는 조사 범위를 좁히지만 실패 상태 자체를 대신하지 않는다",
        "Find transitive impact candidates and verify each report using actual version, freshness and quality. Lineage narrows investigation scope but does not substitute for failure-state evidence"
      ],
      "concept": "analytics-lineage-stag/impact-scope-versus-run-status",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "감사 재현과 저장 비용 제한이 있다. 계획은?",
        "Audit reproduction is required under storage limits. Which plan fits?"
      ],
      "choices": [
        [
          "중요 스냅샷·변환·보존 기간을 정하고 표본 과거 실행의 재현 가능성을 시험한다",
          "Define critical snapshots, transforms and retention periods and test reproduction of sampled historical runs"
        ],
        [
          "주기 소비자 실행까지 이행을 추적하고 대표 월말 재생과 사용 증거 후 제거한다",
          "Track periodic consumers through execution and remove only after representative month-end replay and usage evidence"
        ],
        [
          "전이 소비자와 담당자를 식별하고 계약 이행·대표 보고서 대조를 수행한다",
          "Identify transitive consumers and owners and perform contract migration and representative-report reconciliation"
        ],
        [
          "열 계보와 수식을 확인하고 관련 지표를 고정 기간의 원천 계산과 대조한다",
          "Inspect column lineage and formulas and reconcile related metrics against source calculations over a fixed window"
        ]
      ],
      "explanation": [
        "중요 스냅샷·변환·보존 기간을 정하고 표본 과거 실행의 재현 가능성을 시험한다. 경로를 기록하는 것과 그 시점의 내용을 보존하는 것은 다르다",
        "Define critical snapshots, transforms and retention periods and test reproduction of sampled historical runs. Recording a path differs from retaining its contents at a specific time"
      ],
      "concept": "analytics-lineage-stag/run-lineage-and-data-versions",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "열 삭제 기한이 있지만 드문 월말 보고서가 있다. 계획은?",
        "A column-removal deadline exists but a rare month-end report uses it. Which plan fits?"
      ],
      "choices": [
        [
          "주기 소비자 실행까지 이행을 추적하고 대표 월말 재생과 사용 증거 후 제거한다",
          "Track periodic consumers through execution and remove only after representative month-end replay and usage evidence"
        ],
        [
          "허용 메타데이터와 권한을 정의하고 합성 비밀·권한별 조회로 누출을 검증한다",
          "Define permitted metadata and access and test leakage with synthetic secrets and role-specific queries"
        ],
        [
          "논리 작업·시도 ID를 구분하고 각 입력·출력·종료 상태의 연결을 검증한다",
          "Separate logical job and attempt IDs and verify links to inputs, outputs and terminal states"
        ],
        [
          "수집 범위를 명시하고 사용 로그·담당자 조사로 누락 소비자를 보완해 제거를 검증한다",
          "State coverage and supplement missing consumers using usage logs and owner checks before verifying removal"
        ]
      ],
      "explanation": [
        "주기 소비자 실행까지 이행을 추적하고 대표 월말 재생과 사용 증거 후 제거한다. 최근 실행이 없다는 사실만으로 주기 소비자가 사라진 것은 아니다",
        "Track periodic consumers through execution and remove only after representative month-end replay and usage evidence. No recent runs do not mean a periodic consumer has disappeared"
      ],
      "concept": "analytics-lineage-stag/lineage-for-contract-migration",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "팀 간 계보 공유와 민감 원천 보호가 필요하다. 계획은?",
        "Teams need shared lineage while sensitive sources remain protected. Which plan fits?"
      ],
      "choices": [
        [
          "허용 메타데이터와 권한을 정의하고 합성 비밀·권한별 조회로 누출을 검증한다",
          "Define permitted metadata and access and test leakage with synthetic secrets and role-specific queries"
        ],
        [
          "전이 소비자와 담당자를 식별하고 계약 이행·대표 보고서 대조를 수행한다",
          "Identify transitive consumers and owners and perform contract migration and representative-report reconciliation"
        ],
        [
          "식별 변경·이행 관계를 명시하고 구·신 자산의 혼동과 이력 연결을 검증한다",
          "Specify identity migration and verify old-new asset separation and history links"
        ],
        [
          "소비자별 소유자와 전환 책임을 확인하고 통지 수신·승인·회귀 결과를 추적한다",
          "Confirm consumer owners and migration responsibility and track notice receipt, approval and regression evidence"
        ]
      ],
      "explanation": [
        "허용 메타데이터와 권한을 정의하고 합성 비밀·권한별 조회로 누출을 검증한다. 행 데이터가 없어도 메타데이터 내용과 권한을 검토해야 한다",
        "Define permitted metadata and access and test leakage with synthetic secrets and role-specific queries. Metadata contents and permissions need review even without row data"
      ],
      "concept": "analytics-lineage-stag/lineage-metadata-protection",
      "reference": "https://openlineage.io/docs/"
    }
  ]
} satisfies AuthoredLesson;
