import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "상태 파일의 매핑·잠금·이동 결과를 적용합니다.",
    "Apply state mappings, locking and address moves."
  ],
  "example": "configuration address <-> state <-> remote object ID",
  "questions": [
    {
      "prompt": [
        "state가 web 주소를 VM ID i-123에 연결한다. 다음 plan은 무엇을 기준으로 연결하는가?",
        "State maps web to VM ID i-123. What identifies the corresponding remote object?"
      ],
      "choices": [
        [
          "기록된 원격 ID",
          "The recorded remote ID"
        ],
        [
          "VM 표시 이름만",
          "Only the VM display name"
        ],
        [
          "설정 파일 줄 번호",
          "The configuration line number"
        ],
        [
          "최근 생성한 모든 VM",
          "Every recently created VM"
        ]
      ],
      "explanation": [
        "상태는 설정 주소와 원격 객체의 연결을 저장합니다.",
        "State records the mapping between configuration addresses and remote objects."
      ],
      "concept": "state-map",
      "reference": "https://developer.hashicorp.com/terraform/language/state"
    },
    {
      "prompt": [
        "다른 팀원이 같은 state로 apply 중이고 잠금이 걸렸다. 행동은?",
        "Another teammate is applying with the same state, which is locked. What should happen?"
      ],
      "choices": [
        [
          "기다리거나 실행 상태 확인 후 진행",
          "Wait or verify that execution has finished before proceeding"
        ],
        [
          "즉시 잠금 파일 강제 삭제",
          "Immediately force-delete the lock"
        ],
        [
          "새 state로 같은 자원 생성",
          "Create the same resources in fresh state"
        ],
        [
          "원격 ID를 임의 변경",
          "Randomly change remote IDs"
        ]
      ],
      "explanation": [
        "동시 쓰기를 피해야 상태 충돌을 줄입니다.",
        "Avoid concurrent writes to prevent state conflicts."
      ],
      "concept": "state-lock",
      "reference": "https://developer.hashicorp.com/terraform/language/state"
    },
    {
      "prompt": [
        "상태 저장소 접근권을 넓히면 비밀 노출 위험도 커지는 이유는?",
        "Why can broader state-store access expose secrets?"
      ],
      "choices": [
        [
          "state에 민감한 속성이 포함될 수 있다",
          "State may contain sensitive attributes"
        ],
        [
          "state는 공개 로그만 담는다",
          "State contains only public logs"
        ],
        [
          "state에는 자원 이름도 없다",
          "State has no resource names"
        ],
        [
          "sensitive 표시가 모든 값을 암호화한다",
          "The sensitive marker encrypts every value"
        ]
      ],
      "explanation": [
        "출력 숨김과 저장 내용의 보호는 다릅니다.",
        "Hiding output differs from protecting stored contents."
      ],
      "concept": "state-secret",
      "reference": "https://developer.hashicorp.com/terraform/language/state"
    },
    {
      "prompt": [
        "자원을 코드에서 module.app으로 옮겼고 동일 원격 객체를 유지하려 한다. 필요한 선언은?",
        "A resource moves into module.app while keeping the same remote object. What is needed?"
      ],
      "choices": [
        [
          "기존·새 주소를 연결하는 moved 블록",
          "A moved block linking old and new addresses"
        ],
        [
          "새 VM 표시 이름만",
          "Only a new VM display name"
        ],
        [
          "state 전체 삭제",
          "Delete all state"
        ],
        [
          "항상 destroy 후 생성",
          "Always destroy and recreate"
        ]
      ],
      "explanation": [
        "주소 이동을 기록해야 같은 객체임을 알 수 있습니다.",
        "Recording the address move preserves object identity."
      ],
      "concept": "state-moved",
      "reference": "https://developer.hashicorp.com/terraform/language/state"
    },
    {
      "prompt": [
        "terraform state rm으로 객체 연결을 지웠지만 실제 클라우드 객체는?",
        "terraform state rm removes a mapping. What happens to the real cloud object?"
      ],
      "choices": [
        [
          "그 명령만으로 삭제되지 않는다",
          "That command alone does not delete it"
        ],
        [
          "반드시 삭제된다",
          "It is necessarily deleted"
        ],
        [
          "자동으로 새 리전에 복제된다",
          "It is automatically replicated to a new region"
        ],
        [
          "읽기 전용으로 변한다",
          "It becomes read-only"
        ]
      ],
      "explanation": [
        "state 조작과 원격 객체 삭제는 별도입니다.",
        "State manipulation differs from remote-object deletion."
      ],
      "concept": "state-rm-effect",
      "reference": "https://developer.hashicorp.com/terraform/language/state"
    },
    {
      "prompt": [
        "수동 생성한 VM을 Terraform 관리에 편입하려 한다. 필요한 작업은?",
        "A manually created VM should enter Terraform management. What is needed?"
      ],
      "choices": [
        [
          "해당 설정과 원격 객체 import",
          "Matching configuration and import of the remote object"
        ],
        [
          "이름만 같은 VM 추가 생성",
          "Create another VM with the same name"
        ],
        [
          "로그 파일 삭제",
          "Delete log files"
        ],
        [
          "출력 변수만 추가",
          "Add only an output variable"
        ]
      ],
      "explanation": [
        "기존 객체를 상태에 연결해야 합니다.",
        "The existing object must be connected to state."
      ],
      "concept": "state-import",
      "reference": "https://developer.hashicorp.com/terraform/language/state"
    },
    {
      "prompt": [
        "state를 잃은 채 같은 설정으로 plan하면 어떤 위험이 있는가?",
        "What risk arises when planning the same configuration after losing state?"
      ],
      "choices": [
        [
          "기존 객체를 모르고 새 생성 제안",
          "Creation proposals because existing objects are unmapped"
        ],
        [
          "모든 실제 자원이 즉시 삭제",
          "Immediate deletion of all real resources"
        ],
        [
          "모든 비밀이 자동 교체",
          "Automatic rotation of all secrets"
        ],
        [
          "모든 비용이 사라짐",
          "Elimination of all costs"
        ]
      ],
      "explanation": [
        "설정과 원격 객체 사이의 매핑을 잃었습니다.",
        "The mapping between configuration and remote objects was lost."
      ],
      "concept": "state-lost",
      "reference": "https://developer.hashicorp.com/terraform/language/state"
    },
    {
      "prompt": [
        "백엔드를 옮기면서 state를 이전하지 않았다. 예상 문제는?",
        "A backend is changed without migrating state. What problem may result?"
      ],
      "choices": [
        [
          "새 백엔드에서 기존 매핑을 찾지 못한다",
          "The new backend cannot find prior mappings"
        ],
        [
          "모듈 소스가 자동 삭제된다",
          "Module sources are automatically deleted"
        ],
        [
          "프로바이더 API가 바뀐다",
          "The provider API changes"
        ],
        [
          "모든 VM IP가 즉시 변경된다",
          "Every VM IP immediately changes"
        ]
      ],
      "explanation": [
        "백엔드 전환에는 상태 이전 확인이 필요합니다.",
        "Backend changes require verification of state migration."
      ],
      "concept": "state-backend-move",
      "reference": "https://developer.hashicorp.com/terraform/language/state"
    },
    {
      "prompt": [
        "복구한 state가 어제 것인데 오늘 자원이 추가됐다. 바로 apply하기 전은?",
        "Restored state is from yesterday, but resources were added today. What should precede apply?"
      ],
      "choices": [
        [
          "실제 객체와 매핑 대사·plan 검토",
          "Reconcile real objects and mappings, then review the plan"
        ],
        [
          "차이 없이 최신이라고 가정",
          "Assume it is current without comparison"
        ],
        [
          "새 자원을 모두 수동 삭제",
          "Manually delete every new resource"
        ],
        [
          "state를 공개로 업로드",
          "Upload state publicly"
        ]
      ],
      "explanation": [
        "오래된 상태는 현재 인프라와 어긋날 수 있습니다.",
        "Old state may diverge from current infrastructure."
      ],
      "concept": "state-stale-restore",
      "reference": "https://developer.hashicorp.com/terraform/language/state"
    },
    {
      "prompt": [
        "콘솔에서 VM 크기를 바꿨다. 상태 새로고침을 포함한 정상 plan은?",
        "A VM size changes in the console. What can a normal plan with refresh detect?"
      ],
      "choices": [
        [
          "원격 상태와 설정의 차이",
          "Differences between remote state and configuration"
        ],
        [
          "변경자의 생각",
          "The editor's intentions"
        ],
        [
          "미래의 모든 비용",
          "All future costs"
        ],
        [
          "로그인 비밀번호 원문",
          "The plaintext login password"
        ]
      ],
      "explanation": [
        "새로고침은 관찰한 원격 속성을 비교에 반영합니다.",
        "Refresh incorporates observed remote attributes into comparison."
      ],
      "concept": "state-refresh",
      "reference": "https://developer.hashicorp.com/terraform/language/state"
    }
  ]
} satisfies AuthoredLesson;
