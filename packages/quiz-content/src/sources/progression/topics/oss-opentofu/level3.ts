import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "OpenTofu 관측 증거로 원인을 진단한다.",
    "Diagnose OpenTofu from observed evidence."
  ],
  "example": "inspect plan, state and API diagnostics",
  "questions": [
    {
      "prompt": [
        "Plan이 같은 객체를 새로 만들려는데 state 연결이 없다. 확인은?",
        "Plan proposes creating an existing object; state lacks its mapping. Check?"
      ],
      "choices": [
        [
          "올바른 state·import 필요",
          "Correct state and import needs"
        ],
        [
          "CPU 사용률만",
          "CPU usage only"
        ],
        [
          "Output 제목만",
          "Output title only"
        ],
        [
          "변수 설명문만",
          "Variable description only"
        ]
      ],
      "explanation": [
        "실제 존재와 관리 연결은 다르다.",
        "Physical existence differs from state association."
      ],
      "concept": "opentofu-l3-q1",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "Apply가 state lock 획득 실패다. 다음은?",
        "Apply cannot acquire the state lock. Next?"
      ],
      "choices": [
        [
          "다른 실행·lock 소유 확인",
          "Check other execution and lock ownership"
        ],
        [
          "즉시 lock 비활성화",
          "Immediately disable locking"
        ],
        [
          "State 삭제",
          "Delete state"
        ],
        [
          "Provider 모두 제거",
          "Remove all providers"
        ]
      ],
      "explanation": [
        "동시 writer를 먼저 배제한다.",
        "Rule out concurrent writers first."
      ],
      "concept": "opentofu-l3-q2",
      "reference": "https://opentofu.org/docs/language/state/locking/"
    },
    {
      "prompt": [
        "수동 인프라 변경 뒤 plan에 diff가 보인다. 진단은?",
        "Plan shows differences after manual infrastructure edits. Diagnosis?"
      ],
      "choices": [
        [
          "Drift",
          "Drift"
        ],
        [
          "항상 provider 손상",
          "Always provider corruption"
        ],
        [
          "Module 미설치 확정",
          "Module certainly missing"
        ],
        [
          "HCL 형식 문제만",
          "Only HCL formatting"
        ]
      ],
      "explanation": [
        "실제와 선언이 어긋났다.",
        "Actual state diverged from configuration."
      ],
      "concept": "opentofu-l3-q3",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "Apply가 권한 거부다. 우선 확인은?",
        "Apply receives permission denied. Check first?"
      ],
      "choices": [
        [
          "Provider 자격증명·대상 권한",
          "Provider credentials and target permissions"
        ],
        [
          "fmt 결과만",
          "fmt output only"
        ],
        [
          "변수 이름 길이",
          "Variable-name length"
        ],
        [
          "Output 정렬",
          "Output sort order"
        ]
      ],
      "explanation": [
        "API 접근권한을 확인한다.",
        "Inspect API authorization."
      ],
      "concept": "opentofu-l3-q4",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "계획에서 변경 대신 교체가 보인다. 이유 확인은?",
        "Plan shows replacement rather than update. What to inspect?"
      ],
      "choices": [
        [
          "Provider 속성의 교체 의미",
          "Provider attribute replacement semantics"
        ],
        [
          "파일명만",
          "Filename only"
        ],
        [
          "모듈 설명문",
          "Module description"
        ],
        [
          "Output 개수만",
          "Output count only"
        ]
      ],
      "explanation": [
        "일부 속성은 제자리 변경이 불가하다.",
        "Some attributes cannot be updated in place."
      ],
      "concept": "opentofu-l3-q5",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "count 목록 중간을 지워 엉뚱한 객체가 교체된다. 개선은?",
        "Removing a middle list item shifts count identities. Improve?"
      ],
      "choices": [
        [
          "안정적 키의 for_each",
          "for_each with stable keys"
        ],
        [
          "순서 임의 변경",
          "Randomly reorder"
        ],
        [
          "State 즉시 삭제",
          "Delete state immediately"
        ],
        [
          "모든 값 sensitive",
          "Mark all sensitive"
        ]
      ],
      "explanation": [
        "순번 기반 주소는 순서 변화에 취약하다.",
        "Positional identity is sensitive to order changes."
      ],
      "concept": "opentofu-l3-q6",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "Provider 버전이 환경별로 달라 plan이 다르다. 확인은?",
        "Plans differ with provider versions across environments. Check?"
      ],
      "choices": [
        [
          "버전 제약·lockfile",
          "Version constraints and lockfile"
        ],
        [
          "Output 이름만",
          "Output names only"
        ],
        [
          "서버 uptime만",
          "Server uptime only"
        ],
        [
          "fmt만 실행",
          "Run fmt only"
        ]
      ],
      "explanation": [
        "의존성 버전도 결과에 영향 준다.",
        "Dependency versions affect behavior."
      ],
      "concept": "opentofu-l3-q7",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "순환 의존성 오류다. 수정은?",
        "A dependency cycle is reported. Fix?"
      ],
      "choices": [
        [
          "참조 그래프를 비순환으로 재설계",
          "Redesign references into an acyclic graph"
        ],
        [
          "모든 depends_on 추가",
          "Add every depends_on"
        ],
        [
          "병렬도 증가",
          "Increase parallelism"
        ],
        [
          "Lock 강제 해제",
          "Force-unlock"
        ]
      ],
      "explanation": [
        "더 많은 간선은 순환을 해결하지 못한다.",
        "Adding edges does not resolve a cycle."
      ],
      "concept": "opentofu-l3-q8",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "Apply 중 일부 객체만 생성되고 실패했다. 다음은?",
        "Apply fails after creating some objects. Next?"
      ],
      "choices": [
        [
          "실제·state 확인 후 새 plan",
          "Inspect actual/state then replan"
        ],
        [
          "전부 rollback 가정",
          "Assume full rollback"
        ],
        [
          "State 덮어쓰기",
          "Overwrite state"
        ],
        [
          "기존 plan 무조건 반복",
          "Repeat old plan blindly"
        ]
      ],
      "explanation": [
        "부분 성공 상태를 확인해야 한다.",
        "Inspect partial success before proceeding."
      ],
      "concept": "opentofu-l3-q9",
      "reference": "https://opentofu.org/docs/intro/"
    },
    {
      "prompt": [
        "원격 backend 대신 로컬 state를 읽고 있다. 증상은?",
        "The workspace reads local instead of intended remote state. Likely symptom?"
      ],
      "choices": [
        [
          "기존 객체의 관리 연결 누락",
          "Missing mappings for existing objects"
        ],
        [
          "항상 동일 계획",
          "Always identical plan"
        ],
        [
          "모든 비밀 제거",
          "All secrets removed"
        ],
        [
          "Provider 자동 변경",
          "Provider auto-changes"
        ]
      ],
      "explanation": [
        "올바른 state 경계를 확인한다.",
        "Verify the intended state boundary."
      ],
      "concept": "opentofu-l3-q10",
      "reference": "https://opentofu.org/docs/language/state/"
    }
  ]
} satisfies AuthoredLesson;
