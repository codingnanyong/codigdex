import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "계보와 변경 영향: 기본 역할을 구분한다.",
    "Lineage and change impact: Distinguish basic roles."
  ],
  "example": "source → staging → fact → metric → dashboard\nchange field → trace transitive consumers\nrecord job + run + input/output versions + owners",
  "questions": [
    {
      "prompt": [
        "데이터 계보의 역할은?",
        "What is the role of data lineage?"
      ],
      "choices": [
        [
          "입력·변환·출력의 의존을 연결한다",
          "Connect dependencies among inputs, transformations and outputs"
        ],
        [
          "변환 정의와 그 특정 실행을 구분한다",
          "Distinguish a transformation definition from a particular execution"
        ],
        [
          "출력 열이 어떤 입력 열에서 유도됐는지 나타낸다",
          "Show which input columns produce an output column"
        ],
        [
          "의존 가능성과 실제 실패 증거를 구분한다",
          "Distinguish possible dependency impact from evidence of actual failure"
        ]
      ],
      "explanation": [
        "입력·변환·출력의 의존을 연결한다. 계보는 한 단계 연결뿐 아니라 최종 소비자까지의 영향을 보여 줘야 한다",
        "Connect dependencies among inputs, transformations and outputs. Lineage should expose effects through final consumers rather than only one-hop links"
      ],
      "concept": "analytics-lineage-stag/data-lineage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "작업과 실행의 역할은?",
        "What is the role of a job and its run?"
      ],
      "choices": [
        [
          "변환 정의와 그 특정 실행을 구분한다",
          "Distinguish a transformation definition from a particular execution"
        ],
        [
          "이름 공간과 이름 등으로 자료 대상을 구분한다",
          "Distinguish data assets using namespace and name"
        ],
        [
          "실제 의존이 수집된 그래프에 반영됐는지 본다",
          "Check whether actual dependencies are represented in the collected graph"
        ],
        [
          "특정 결과가 사용한 정확한 입력을 연결한다",
          "Link a particular result to its exact inputs"
        ]
      ],
      "explanation": [
        "변환 정의와 그 특정 실행을 구분한다. 작업 이름 하나로 어느 날 어떤 자료를 썼는지 확정할 수 없다",
        "Distinguish a transformation definition from a particular execution. One job name cannot establish when or which data it used"
      ],
      "concept": "analytics-lineage-stag/job-and-its-run",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "데이터셋 식별의 역할은?",
        "What is the role of dataset identity?"
      ],
      "choices": [
        [
          "이름 공간과 이름 등으로 자료 대상을 구분한다",
          "Distinguish data assets using namespace and name"
        ],
        [
          "출력 열이 어떤 입력 열에서 유도됐는지 나타낸다",
          "Show which input columns produce an output column"
        ],
        [
          "자산의 변경·품질 책임자를 연결한다",
          "Associate assets with owners for changes and quality"
        ],
        [
          "구·신 스키마 전환의 소비자 상태를 추적한다",
          "Track consumer state during old-to-new schema migration"
        ]
      ],
      "explanation": [
        "이름 공간과 이름 등으로 자료 대상을 구분한다. 짧은 테이블 이름만으로 전역 자산을 구분하기 어렵다",
        "Distinguish data assets using namespace and name. A short table name is insufficient to distinguish assets globally"
      ],
      "concept": "analytics-lineage-stag/dataset-identity",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "열 수준 계보의 역할은?",
        "What is the role of column-level lineage?"
      ],
      "choices": [
        [
          "출력 열이 어떤 입력 열에서 유도됐는지 나타낸다",
          "Show which input columns produce an output column"
        ],
        [
          "실제 의존이 수집된 그래프에 반영됐는지 본다",
          "Check whether actual dependencies are represented in the collected graph"
        ],
        [
          "의존 가능성과 실제 실패 증거를 구분한다",
          "Distinguish possible dependency impact from evidence of actual failure"
        ],
        [
          "계보에 필요한 정보만 적절한 권한으로 제공한다",
          "Expose necessary lineage metadata under appropriate permissions"
        ]
      ],
      "explanation": [
        "출력 열이 어떤 입력 열에서 유도됐는지 나타낸다. 테이블 의존은 열 의미가 그대로라는 보장을 주지 않는다",
        "Show which input columns produce an output column. Table dependency does not guarantee preserved column semantics"
      ],
      "concept": "analytics-lineage-stag/column-level-lineage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "계보 완전성의 역할은?",
        "What is the role of lineage completeness?"
      ],
      "choices": [
        [
          "실제 의존이 수집된 그래프에 반영됐는지 본다",
          "Check whether actual dependencies are represented in the collected graph"
        ],
        [
          "자산의 변경·품질 책임자를 연결한다",
          "Associate assets with owners for changes and quality"
        ],
        [
          "특정 결과가 사용한 정확한 입력을 연결한다",
          "Link a particular result to its exact inputs"
        ],
        [
          "입력·변환·출력의 의존을 연결한다",
          "Connect dependencies among inputs, transformations and outputs"
        ]
      ],
      "explanation": [
        "실제 의존이 수집된 그래프에 반영됐는지 본다. 그래프에 없다는 사실은 사용되지 않는다는 완전한 증거가 아니다",
        "Check whether actual dependencies are represented in the collected graph. Absence from a graph is not complete evidence of nonuse"
      ],
      "concept": "analytics-lineage-stag/lineage-completeness",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "소유자 메타데이터의 역할은?",
        "What is the role of ownership metadata?"
      ],
      "choices": [
        [
          "자산의 변경·품질 책임자를 연결한다",
          "Associate assets with owners for changes and quality"
        ],
        [
          "의존 가능성과 실제 실패 증거를 구분한다",
          "Distinguish possible dependency impact from evidence of actual failure"
        ],
        [
          "구·신 스키마 전환의 소비자 상태를 추적한다",
          "Track consumer state during old-to-new schema migration"
        ],
        [
          "변환 정의와 그 특정 실행을 구분한다",
          "Distinguish a transformation definition from a particular execution"
        ]
      ],
      "explanation": [
        "자산의 변경·품질 책임자를 연결한다. 소유자 필드 존재와 실제 책임 인수는 다르다",
        "Associate assets with owners for changes and quality. An owner field existing differs from actual acceptance of responsibility"
      ],
      "concept": "analytics-lineage-stag/ownership-metadata",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "영향 범위와 실행 상태의 역할은?",
        "What is the role of impact scope versus run status?"
      ],
      "choices": [
        [
          "의존 가능성과 실제 실패 증거를 구분한다",
          "Distinguish possible dependency impact from evidence of actual failure"
        ],
        [
          "특정 결과가 사용한 정확한 입력을 연결한다",
          "Link a particular result to its exact inputs"
        ],
        [
          "계보에 필요한 정보만 적절한 권한으로 제공한다",
          "Expose necessary lineage metadata under appropriate permissions"
        ],
        [
          "이름 공간과 이름 등으로 자료 대상을 구분한다",
          "Distinguish data assets using namespace and name"
        ]
      ],
      "explanation": [
        "의존 가능성과 실제 실패 증거를 구분한다. 계보는 조사 범위를 좁히지만 실패 상태 자체를 대신하지 않는다",
        "Distinguish possible dependency impact from evidence of actual failure. Lineage narrows investigation scope but does not substitute for failure-state evidence"
      ],
      "concept": "analytics-lineage-stag/impact-scope-versus-run-status",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "실행 계보와 자료 버전의 역할은?",
        "What is the role of run lineage and data versions?"
      ],
      "choices": [
        [
          "특정 결과가 사용한 정확한 입력을 연결한다",
          "Link a particular result to its exact inputs"
        ],
        [
          "구·신 스키마 전환의 소비자 상태를 추적한다",
          "Track consumer state during old-to-new schema migration"
        ],
        [
          "입력·변환·출력의 의존을 연결한다",
          "Connect dependencies among inputs, transformations and outputs"
        ],
        [
          "출력 열이 어떤 입력 열에서 유도됐는지 나타낸다",
          "Show which input columns produce an output column"
        ]
      ],
      "explanation": [
        "특정 결과가 사용한 정확한 입력을 연결한다. 경로를 기록하는 것과 그 시점의 내용을 보존하는 것은 다르다",
        "Link a particular result to its exact inputs. Recording a path differs from retaining its contents at a specific time"
      ],
      "concept": "analytics-lineage-stag/run-lineage-and-data-versions",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "계약 이행 계보의 역할은?",
        "What is the role of lineage for contract migration?"
      ],
      "choices": [
        [
          "구·신 스키마 전환의 소비자 상태를 추적한다",
          "Track consumer state during old-to-new schema migration"
        ],
        [
          "계보에 필요한 정보만 적절한 권한으로 제공한다",
          "Expose necessary lineage metadata under appropriate permissions"
        ],
        [
          "변환 정의와 그 특정 실행을 구분한다",
          "Distinguish a transformation definition from a particular execution"
        ],
        [
          "실제 의존이 수집된 그래프에 반영됐는지 본다",
          "Check whether actual dependencies are represented in the collected graph"
        ]
      ],
      "explanation": [
        "구·신 스키마 전환의 소비자 상태를 추적한다. 최근 실행이 없다는 사실만으로 주기 소비자가 사라진 것은 아니다",
        "Track consumer state during old-to-new schema migration. No recent runs do not mean a periodic consumer has disappeared"
      ],
      "concept": "analytics-lineage-stag/lineage-for-contract-migration",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "계보 정보 보호의 역할은?",
        "What is the role of lineage metadata protection?"
      ],
      "choices": [
        [
          "계보에 필요한 정보만 적절한 권한으로 제공한다",
          "Expose necessary lineage metadata under appropriate permissions"
        ],
        [
          "입력·변환·출력의 의존을 연결한다",
          "Connect dependencies among inputs, transformations and outputs"
        ],
        [
          "이름 공간과 이름 등으로 자료 대상을 구분한다",
          "Distinguish data assets using namespace and name"
        ],
        [
          "자산의 변경·품질 책임자를 연결한다",
          "Associate assets with owners for changes and quality"
        ]
      ],
      "explanation": [
        "계보에 필요한 정보만 적절한 권한으로 제공한다. 행 데이터가 없어도 메타데이터 내용과 권한을 검토해야 한다",
        "Expose necessary lineage metadata under appropriate permissions. Metadata contents and permissions need review even without row data"
      ],
      "concept": "analytics-lineage-stag/lineage-metadata-protection",
      "reference": "https://openlineage.io/docs/"
    }
  ]
} satisfies AuthoredLesson;
