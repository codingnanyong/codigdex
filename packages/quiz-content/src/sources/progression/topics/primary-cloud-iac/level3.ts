import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "계획의 변경 종류·범위·드리프트를 진단합니다.",
    "Diagnose plan actions, scope and drift."
  ],
  "example": "plan: + create; ~ update; - destroy; -/+ replace",
  "questions": [
    {
      "prompt": [
        "plan에 DB -/+가 보인다. 가장 먼저 진단할 것은?",
        "A plan shows -/+ for a database. What should be examined first?"
      ],
      "choices": [
        [
          "교체를 유발한 속성과 데이터 영향",
          "The replacement-triggering attribute and data impact"
        ],
        [
          "파일 들여쓰기만",
          "Only indentation"
        ],
        [
          "로그 색만",
          "Only log colors"
        ],
        [
          "출력 이름 길이만",
          "Only output-name length"
        ]
      ],
      "explanation": [
        "교체는 단순 수정과 달리 기존 객체 삭제를 포함할 수 있습니다.",
        "Replacement can involve destroying the existing object."
      ],
      "concept": "plan-replacement",
      "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
    },
    {
      "prompt": [
        "이름만 리팩터링했는데 삭제·생성이 한 쌍씩 나온다. 유력 원인은?",
        "Only resource addresses were refactored, yet paired destroy/create actions appear. What is likely missing?"
      ],
      "choices": [
        [
          "주소 이동 기록",
          "Address-move records"
        ],
        [
          "더 큰 CPU",
          "More CPU"
        ],
        [
          "새 태그 색",
          "A new tag color"
        ],
        [
          "추가 로그 포맷",
          "An extra log format"
        ]
      ],
      "explanation": [
        "주소 변경을 객체 이동으로 연결하지 않으면 별개로 인식할 수 있습니다.",
        "Unmapped address changes can appear as different objects."
      ],
      "concept": "plan-address-drift",
      "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
    },
    {
      "prompt": [
        "승인한 plan 뒤 state가 다른 apply로 바뀌어 적용이 거부됐다. 설명은?",
        "An approved saved plan is rejected after another apply changes state. Why?"
      ],
      "choices": [
        [
          "저장 계획의 기준 상태가 오래됐다",
          "The saved plan's baseline state is stale"
        ],
        [
          "계획 파일은 원래 실행 불가",
          "Saved plans are never executable"
        ],
        [
          "승인 댓글이 너무 짧다",
          "The approval comment is too short"
        ],
        [
          "원격 객체가 모두 없어졌다",
          "Every remote object disappeared"
        ]
      ],
      "explanation": [
        "계획은 생성 당시 상태를 기준으로 하므로 다시 계획·검토해야 합니다.",
        "Plans depend on their baseline state and need replanning and review."
      ],
      "concept": "plan-stale",
      "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
    },
    {
      "prompt": [
        "plan에서 DB 삭제만 나오고 설정 블록이 사라졌다. 원인은?",
        "A plan proposes deleting a DB whose configuration block disappeared. Why?"
      ],
      "choices": [
        [
          "관리 설정에서 자원을 제거했다",
          "The managed resource was removed from configuration"
        ],
        [
          "DB가 자동 백업됐다",
          "The DB was automatically backed up"
        ],
        [
          "출력 변수 타입이 바뀌었다",
          "An output variable changed type"
        ],
        [
          "코멘트가 추가됐다",
          "A comment was added"
        ]
      ],
      "explanation": [
        "관리 객체의 선언 제거는 삭제 계획을 만들 수 있습니다.",
        "Removing a managed declaration can produce a deletion plan."
      ],
      "concept": "plan-config-removal",
      "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
    },
    {
      "prompt": [
        "provider 업그레이드 후 기본 속성이 바뀌어 많은 변경이 나왔다. 진단은?",
        "After a provider upgrade, changed defaults produce many plan differences. What should be investigated?"
      ],
      "choices": [
        [
          "버전 변경의 스키마·기본값 영향",
          "Schema and default changes introduced by the version"
        ],
        [
          "커밋 작성자의 시간대만",
          "Only the commit author's time zone"
        ],
        [
          "로그 파일의 정렬만",
          "Only log-file ordering"
        ],
        [
          "모든 차이가 무조건 실제 장애",
          "Assume every difference is an actual outage"
        ]
      ],
      "explanation": [
        "제공자 버전은 계획 해석과 기본 동작에 영향을 줄 수 있습니다.",
        "Provider versions can affect plan interpretation and defaults."
      ],
      "concept": "plan-provider-upgrade",
      "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
    },
    {
      "prompt": [
        "-target로 한 자원만 계획해 정상이다. 전체 변경도 안전하다고 할 수 없는 이유는?",
        "A targeted plan looks fine. Why does this not establish safety of all configuration changes?"
      ],
      "choices": [
        [
          "범위 밖 자원과 관계를 충분히 보지 못한다",
          "It does not fully cover resources and relationships outside its scope"
        ],
        [
          "target은 모든 자원을 강제 삭제한다",
          "target forces all resources to be destroyed"
        ],
        [
          "계획은 상태를 읽지 않는다",
          "Plans do not read state"
        ],
        [
          "타깃 이름이 곧 권한이다",
          "The target name itself grants permission"
        ]
      ],
      "explanation": [
        "부분 계획은 전체 구성 검토를 대체하지 못합니다.",
        "A partial plan cannot replace reviewing the whole configuration."
      ],
      "concept": "plan-target-scope",
      "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
    },
    {
      "prompt": [
        "계획에 known after apply인 IP가 있다. 의미는?",
        "An IP is shown as known after apply. What does that mean?"
      ],
      "choices": [
        [
          "현재 계획 시점에는 확정되지 않았다",
          "It is not yet determined at planning time"
        ],
        [
          "IP가 반드시 유효하지 않다",
          "The IP must be invalid"
        ],
        [
          "자원이 반드시 실패한다",
          "The resource must fail"
        ],
        [
          "IP를 수동 삭제해야 한다",
          "The IP must be manually deleted"
        ]
      ],
      "explanation": [
        "일부 값은 생성 결과가 나와야 알 수 있습니다.",
        "Some values become known only from creation results."
      ],
      "concept": "plan-unknown",
      "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
    },
    {
      "prompt": [
        "콘솔 변경을 유지하려는데 plan은 원래 값으로 되돌린다. 왜 그런가?",
        "A console change should be retained, but the plan restores the old value. Why?"
      ],
      "choices": [
        [
          "설정의 원하는 값이 아직 원래 값이다",
          "The desired value in configuration is still the old one"
        ],
        [
          "콘솔 변경은 항상 금지된다",
          "Console changes are always forbidden"
        ],
        [
          "state가 모든 값을 고정한다",
          "State permanently freezes every value"
        ],
        [
          "plan은 API를 전혀 읽지 않는다",
          "plan never reads APIs"
        ]
      ],
      "explanation": [
        "유지할 의도라면 코드의 원하는 상태도 일치시켜야 합니다.",
        "Keeping the change requires aligning desired configuration."
      ],
      "concept": "plan-console-intent",
      "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
    },
    {
      "prompt": [
        "dev만 바꾸려는데 prod 자원 삭제가 나온다. 먼저 확인할 것은?",
        "Only dev should change, but the plan deletes prod resources. What should be checked first?"
      ],
      "choices": [
        [
          "백엔드·워크스페이스·입력·계정 선택",
          "Backend, workspace, inputs and account selection"
        ],
        [
          "주석의 맞춤법",
          "Comment spelling"
        ],
        [
          "로그 파일 확장자",
          "Log file extension"
        ],
        [
          "새 태그 문자열 길이",
          "New tag string length"
        ]
      ],
      "explanation": [
        "실행 대상의 식별 오류는 변경 범위를 바꿉니다.",
        "Incorrect target context changes the affected scope."
      ],
      "concept": "plan-wrong-environment",
      "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
    },
    {
      "prompt": [
        "계획에 변경 없음이지만 앱이 장애다. 이 결과로 알 수 없는 것은?",
        "The plan says no changes, but the app is down. What does the plan not establish?"
      ],
      "choices": [
        [
          "애플리케이션의 실제 정상 동작",
          "Actual application health"
        ],
        [
          "설정 대상 속성의 일치",
          "Agreement of the compared managed attributes"
        ],
        [
          "해당 계획의 변경 작업 없음",
          "Absence of proposed actions in that plan"
        ],
        [
          "현재 설정 비교 결과",
          "The result of comparing current configuration"
        ]
      ],
      "explanation": [
        "인프라 속성 일치와 사용자 동작의 건강은 다릅니다.",
        "Infrastructure configuration agreement differs from application health."
      ],
      "concept": "plan-health-limit",
      "reference": "https://developer.hashicorp.com/terraform/cli/commands/plan"
    }
  ]
} satisfies AuthoredLesson;
