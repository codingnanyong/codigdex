import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "DVC의 구성 역할을 구분한다.",
    "Distinguish DVC component roles."
  ],
  "example": "dvc add data.csv",
  "questions": [
    {
      "prompt": [
        "큰 데이터 자체 대신 Git에 넣는 것은?",
        "What enters Git instead of a large tracked file?"
      ],
      "choices": [
        [
          ".dvc 메타데이터",
          ".dvc metadata"
        ],
        [
          "캐시 전체",
          "Entire cache"
        ],
        [
          "원격 비밀 키",
          "Remote secret key"
        ],
        [
          "모든 복제본",
          "Every replica"
        ]
      ],
      "explanation": [
        "Git은 작은 참조를 보관한다.",
        "Git stores small references."
      ],
      "concept": "dvc-l1-q1",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "DVC 캐시의 주 역할은?",
        "What is the DVC cache for?"
      ],
      "choices": [
        [
          "내용별 파일 보관",
          "Content-addressed storage"
        ],
        [
          "Git branch 승인",
          "Git branch approval"
        ],
        [
          "SQL 행 잠금",
          "SQL row locks"
        ],
        [
          "모델 추론",
          "Model inference"
        ]
      ],
      "explanation": [
        "캐시는 추적 내용의 로컬 저장소다.",
        "The cache stores tracked content locally."
      ],
      "concept": "dvc-l1-q2",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "협업용 큰 파일 저장 위치는?",
        "Where are large files shared between collaborators?"
      ],
      "choices": [
        [
          "DVC remote",
          "DVC remote"
        ],
        [
          "Git commit 메시지",
          "Git commit message"
        ],
        [
          "Pipeline stage 이름",
          "Pipeline stage name"
        ],
        [
          "Metric 열 이름",
          "Metric column name"
        ]
      ],
      "explanation": [
        "Remote는 데이터 전송 대상이다.",
        "A remote is a data-transfer destination."
      ],
      "concept": "dvc-l1-q3",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "파이프라인 단계 정의 파일은?",
        "Which file defines pipeline stages?"
      ],
      "choices": [
        [
          "dvc.yaml",
          "dvc.yaml"
        ],
        [
          "dvc.lock만",
          "Only dvc.lock"
        ],
        [
          ".gitignore만",
          "Only .gitignore"
        ],
        [
          "README만",
          "Only README"
        ]
      ],
      "explanation": [
        "YAML에 명령·입출력을 정의한다.",
        "YAML defines commands and dependencies."
      ],
      "concept": "dvc-l1-q4",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "실행된 단계의 해시 상태를 기록하는 것은?",
        "What records resolved stage hashes?"
      ],
      "choices": [
        [
          "dvc.lock",
          "dvc.lock"
        ],
        [
          "Git tag만",
          "Only Git tag"
        ],
        [
          "원격 이름",
          "Remote name"
        ],
        [
          "실험 제목",
          "Experiment title"
        ]
      ],
      "explanation": [
        "Lock은 재현 판단의 상태다.",
        "The lockfile records reproduction state."
      ],
      "concept": "dvc-l1-q5",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "deps의 의미는?",
        "What does deps declare?"
      ],
      "choices": [
        [
          "단계가 읽는 의존성",
          "Inputs a stage depends on"
        ],
        [
          "출력 보존 기간",
          "Output retention"
        ],
        [
          "원격 암호",
          "Remote password"
        ],
        [
          "Git 권한",
          "Git permissions"
        ]
      ],
      "explanation": [
        "선언된 입력 변화가 재실행 판단에 쓰인다.",
        "Declared input changes guide reproduction."
      ],
      "concept": "dvc-l1-q6",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "outs의 의미는?",
        "What does outs declare?"
      ],
      "choices": [
        [
          "단계가 만드는 출력",
          "Outputs produced by a stage"
        ],
        [
          "예약 시간",
          "Scheduled time"
        ],
        [
          "평가 기준 방향",
          "Metric direction"
        ],
        [
          "사용자 역할",
          "User role"
        ]
      ],
      "explanation": [
        "출력은 단계가 생성하는 자료다.",
        "Outputs are stage products."
      ],
      "concept": "dvc-l1-q7",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "params의 목적은?",
        "What does params track?"
      ],
      "choices": [
        [
          "동작에 쓰는 설정값",
          "Configuration used by a stage"
        ],
        [
          "서버 권한",
          "Server permissions"
        ],
        [
          "Git 원격 URL만",
          "Only Git remote URLs"
        ],
        [
          "표시 색상",
          "Display colors"
        ]
      ],
      "explanation": [
        "선언된 설정 변화를 추적한다.",
        "Declared configuration changes are tracked."
      ],
      "concept": "dvc-l1-q8",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "dvc repro의 역할은?",
        "What does dvc repro do?"
      ],
      "choices": [
        [
          "필요한 파이프라인 단계 재현",
          "Reproduce needed pipeline stages"
        ],
        [
          "Git push 대체",
          "Replace Git push"
        ],
        [
          "권한 생성",
          "Create permissions"
        ],
        [
          "모든 원격 삭제",
          "Delete all remotes"
        ]
      ],
      "explanation": [
        "변경 의존성을 보고 단계를 실행한다.",
        "It executes stages based on changes."
      ],
      "concept": "dvc-l1-q9",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "dvc status로 확인할 것은?",
        "What does dvc status inspect?"
      ],
      "choices": [
        [
          "추적 상태 변화",
          "Tracked-state changes"
        ],
        [
          "모델 정확도 보장",
          "Guaranteed model accuracy"
        ],
        [
          "서버 월 요금",
          "Server monthly bill"
        ],
        [
          "Git 리뷰 승인",
          "Git review approval"
        ]
      ],
      "explanation": [
        "상태 확인과 모델 평가는 다르다.",
        "Status inspection differs from model evaluation."
      ],
      "concept": "dvc-l1-q10",
      "reference": "https://doc.dvc.org/start/data-management"
    }
  ]
} satisfies AuthoredLesson;
