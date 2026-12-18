import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "계보와 변경 영향: 관측 증거로 가능한 원인을 좁힌다.",
    "Lineage and change impact: Narrow explanations using observed evidence."
  ],
  "example": "source → staging → fact → metric → dashboard\nchange field → trace transitive consumers\nrecord job + run + input/output versions + owners",
  "questions": [
    {
      "prompt": [
        "직접 읽는 모델은 하나지만 하위 지표는 여러 개다. 무엇이 확인되는가?",
        "One model reads the source directly but several metrics depend downstream. What is established?"
      ],
      "choices": [
        [
          "직접 의존 수만으로 전체 영향 범위를 알 수 없다",
          "Direct-dependency count does not establish total impact"
        ],
        [
          "직접 소비자 하나면 전체 영향도 하나다",
          "One direct consumer means one total impact"
        ],
        [
          "간접 의존은 원천과 무관하다",
          "Indirect dependencies are unrelated to the source"
        ],
        [
          "모든 하위 지표가 실제 실패했다",
          "Every downstream metric actually failed"
        ]
      ],
      "explanation": [
        "직접 의존 수만으로 전체 영향 범위를 알 수 없다. 계보는 한 단계 연결뿐 아니라 최종 소비자까지의 영향을 보여 줘야 한다",
        "Direct-dependency count does not establish total impact. Lineage should expose effects through final consumers rather than only one-hop links"
      ],
      "concept": "analytics-lineage-stag/data-lineage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "작업 이름은 같지만 run ID와 입력 버전이 다르다. 해석은?",
        "Job names match but run IDs and input versions differ. How should this be interpreted?"
      ],
      "choices": [
        [
          "서로 다른 실행과 입력을 구분해야 한다",
          "The executions and inputs must be distinguished"
        ],
        [
          "같은 이름이면 같은 실행이다",
          "The same name means the same run"
        ],
        [
          "입력 버전은 실행 재현과 무관하다",
          "Input versions are irrelevant to reproduction"
        ],
        [
          "다른 run ID는 반드시 다른 SQL이다",
          "Different run IDs necessarily mean different SQL"
        ]
      ],
      "explanation": [
        "서로 다른 실행과 입력을 구분해야 한다. 작업 이름 하나로 어느 날 어떤 자료를 썼는지 확정할 수 없다",
        "The executions and inputs must be distinguished. One job name cannot establish when or which data it used"
      ],
      "concept": "analytics-lineage-stag/job-and-its-run",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "개발 실행이 운영 그래프에 합쳐졌고 이름은 orders로 같다. 진단은?",
        "A development run merges into the production graph and both are named orders. What is supported?"
      ],
      "choices": [
        [
          "환경을 구분하지 못하는 식별 충돌을 조사해야 한다",
          "Investigate identity collisions that fail to distinguish environments"
        ],
        [
          "두 orders는 같은 전역 자산이다",
          "Both orders assets are one global asset"
        ],
        [
          "개발·운영 구분은 계보와 무관하다",
          "Environment separation is irrelevant to lineage"
        ],
        [
          "합쳐진 그래프가 의존 일치를 증명한다",
          "The merged graph proves matching dependencies"
        ]
      ],
      "explanation": [
        "환경을 구분하지 못하는 식별 충돌을 조사해야 한다. 짧은 테이블 이름만으로 전역 자산을 구분하기 어렵다",
        "Investigate identity collisions that fail to distinguish environments. A short table name is insufficient to distinguish assets globally"
      ],
      "concept": "analytics-lineage-stag/dataset-identity",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "테이블 계보는 있지만 합계 열의 수식은 없다. 어떤 한계인가?",
        "Table lineage exists but the total column's formula is missing. What is the limitation?"
      ],
      "choices": [
        [
          "열별 의미 변경 영향을 정확히 좁히기 어렵다",
          "Column-specific semantic impact is hard to narrow precisely"
        ],
        [
          "테이블 계보가 수식 의미까지 증명한다",
          "Table lineage proves formula semantics"
        ],
        [
          "열 수준 영향이 이미 확정됐다",
          "Column-level impact is already established"
        ],
        [
          "출력 열은 입력과 무관하다",
          "Output columns are independent of inputs"
        ]
      ],
      "explanation": [
        "열별 의미 변경 영향을 정확히 좁히기 어렵다. 테이블 의존은 열 의미가 그대로라는 보장을 주지 않는다",
        "Column-specific semantic impact is hard to narrow precisely. Table dependency does not guarantee preserved column semantics"
      ],
      "concept": "analytics-lineage-stag/column-level-lineage",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "계보상 소비자 없음인데 수동 보고서가 깨졌다. 무엇이 드러나는가?",
        "The graph shows no consumers but a manual report breaks. What is evident?"
      ],
      "choices": [
        [
          "관측되지 않은 소비자가 있을 수 있다",
          "Unobserved consumers may exist"
        ],
        [
          "사용자 수동 보고서가 존재하지 않는다",
          "The manual report does not exist"
        ],
        [
          "소비자 없음이 완전한 미사용 증거다",
          "No listed consumers fully proves nonuse"
        ],
        [
          "그래프 부재가 보고서 오류를 배제한다",
          "Graph absence rules out report errors"
        ]
      ],
      "explanation": [
        "관측되지 않은 소비자가 있을 수 있다. 그래프에 없다는 사실은 사용되지 않는다는 완전한 증거가 아니다",
        "Unobserved consumers may exist. Absence from a graph is not complete evidence of nonuse"
      ],
      "concept": "analytics-lineage-stag/lineage-completeness",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "소유자로 적힌 팀은 해체됐고 알림은 반송된다. 무엇이 확인되는가?",
        "The listed team was dissolved and notifications bounce. What is established?"
      ],
      "choices": [
        [
          "소유권 메타데이터가 현재 대응에 유효하지 않다",
          "Ownership metadata is not usable for current response"
        ],
        [
          "소유자 이름이 있으면 대응도 확인됐다",
          "An owner name confirms response readiness"
        ],
        [
          "반송은 책임 인수를 증명한다",
          "A bounced message proves ownership acceptance"
        ],
        [
          "해체된 팀도 현재 유효 담당자다",
          "A dissolved team is a valid current owner"
        ]
      ],
      "explanation": [
        "소유권 메타데이터가 현재 대응에 유효하지 않다. 소유자 필드 존재와 실제 책임 인수는 다르다",
        "Ownership metadata is not usable for current response. An owner field existing differs from actual acceptance of responsibility"
      ],
      "concept": "analytics-lineage-stag/ownership-metadata",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "상위 실행 실패지만 하위는 이전 정상 스냅샷을 읽었다. 해석은?",
        "The upstream run failed but a downstream model read a previous healthy snapshot. What follows?"
      ],
      "choices": [
        [
          "의존 관계만으로 현재 하위 실패를 확정할 수 없다",
          "Dependency alone cannot establish current downstream failure"
        ],
        [
          "하위도 반드시 같은 시점에 실패했다",
          "Downstream must have failed at the same time"
        ],
        [
          "이전 스냅샷은 존재할 수 없다",
          "A prior snapshot cannot exist"
        ],
        [
          "상위 실패는 모든 읽기를 무효화한다",
          "Upstream failure invalidates every downstream read"
        ]
      ],
      "explanation": [
        "의존 관계만으로 현재 하위 실패를 확정할 수 없다. 계보는 조사 범위를 좁히지만 실패 상태 자체를 대신하지 않는다",
        "Dependency alone cannot establish current downstream failure. Lineage narrows investigation scope but does not substitute for failure-state evidence"
      ],
      "concept": "analytics-lineage-stag/impact-scope-versus-run-status",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "출력은 보존됐지만 입력은 최신으로 덮였다. 무엇이 한계인가?",
        "Output is retained but inputs were overwritten by latest data. What is the limitation?"
      ],
      "choices": [
        [
          "당시 결과의 재현 근거가 부족하다",
          "Evidence for reproducing the earlier output is insufficient"
        ],
        [
          "출력 보존이 입력 재현도 보장한다",
          "Retained output guarantees reproducible inputs"
        ],
        [
          "최신 입력이 당시 입력과 같다",
          "Latest input equals past input"
        ],
        [
          "경로가 같으면 과거 내용도 같다",
          "The same path means the same historical contents"
        ]
      ],
      "explanation": [
        "당시 결과의 재현 근거가 부족하다. 경로를 기록하는 것과 그 시점의 내용을 보존하는 것은 다르다",
        "Evidence for reproducing the earlier output is insufficient. Recording a path differs from retaining its contents at a specific time"
      ],
      "concept": "analytics-lineage-stag/run-lineage-and-data-versions",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "한 소비자는 새 열로 바뀌었지만 대시보드는 구 열을 읽는다. 무엇이 확인되는가?",
        "One consumer moved to the new column but a dashboard still reads the old one. What is established?"
      ],
      "choices": [
        [
          "이행은 전체 소비자에 완료되지 않았다",
          "Migration has not completed for all consumers"
        ],
        [
          "하나 이행했으니 전체가 완료됐다",
          "One migrated consumer completes the whole migration"
        ],
        [
          "대시보드는 소비자가 아니다",
          "A dashboard is not a consumer"
        ],
        [
          "구 열 사용은 제거와 무관하다",
          "Old-column usage is irrelevant to removal"
        ]
      ],
      "explanation": [
        "이행은 전체 소비자에 완료되지 않았다. 최근 실행이 없다는 사실만으로 주기 소비자가 사라진 것은 아니다",
        "Migration has not completed for all consumers. No recent runs do not mean a periodic consumer has disappeared"
      ],
      "concept": "analytics-lineage-stag/lineage-for-contract-migration",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "원본 행을 수집하지 않았는데 SQL 속성에 이메일이 남았다. 진단은?",
        "No source rows were collected but email appears in a SQL attribute. What is supported?"
      ],
      "choices": [
        [
          "메타데이터도 민감 정보를 노출할 수 있다",
          "Metadata can also expose sensitive information"
        ],
        [
          "행을 안 모았으니 민감 정보는 없다",
          "No collected rows means no sensitive information"
        ],
        [
          "SQL 리터럴은 보호 대상이 아니다",
          "SQL literals need no protection"
        ],
        [
          "메타데이터 권한은 개인정보와 무관하다",
          "Metadata access is irrelevant to privacy"
        ]
      ],
      "explanation": [
        "메타데이터도 민감 정보를 노출할 수 있다. 행 데이터가 없어도 메타데이터 내용과 권한을 검토해야 한다",
        "Metadata can also expose sensitive information. Metadata contents and permissions need review even without row data"
      ],
      "concept": "analytics-lineage-stag/lineage-metadata-protection",
      "reference": "https://openlineage.io/docs/"
    }
  ]
} satisfies AuthoredLesson;
