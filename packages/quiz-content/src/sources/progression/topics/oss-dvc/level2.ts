import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "DVC 코드와 설정의 결과를 예측한다.",
    "Predict DVC code and configuration results."
  ],
  "example": "dvc push\ndvc pull",
  "questions": [
    {
      "prompt": [
        "dvc add data.csv 뒤 Git에 보통 추가할 것은?",
        "After dvc add data.csv, what normally enters Git?"
      ],
      "choices": [
        [
          "data.csv.dvc와 .gitignore",
          "data.csv.dvc and .gitignore"
        ],
        [
          "data.csv 전체",
          "Entire data.csv"
        ],
        [
          ".dvc/cache 전체",
          "Entire .dvc/cache"
        ],
        [
          "원격 비밀번호",
          "Remote password"
        ]
      ],
      "explanation": [
        "참조는 Git, 내용은 캐시에 있다.",
        "References enter Git; contents enter cache."
      ],
      "concept": "dvc-l2-q1",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "새 내용이 캐시에 있다. dvc push는?",
        "New content is cached. What does dvc push do?"
      ],
      "choices": [
        [
          "원격으로 내용 전송",
          "Transfer content to remote"
        ],
        [
          "Git commit 생성",
          "Create Git commit"
        ],
        [
          "학습 자동 시작",
          "Automatically train"
        ],
        [
          "모든 branch 병합",
          "Merge all branches"
        ]
      ],
      "explanation": [
        "데이터 전송과 Git 이력은 별개다.",
        "Data transfer differs from Git history."
      ],
      "concept": "dvc-l2-q2",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "Clone 후 참조만 있다. dvc pull은?",
        "After cloning, only references exist. What does dvc pull do?"
      ],
      "choices": [
        [
          "내용 다운로드·작업공간 복원",
          "Download content and populate workspace"
        ],
        [
          "Git branch 삭제",
          "Delete Git branch"
        ],
        [
          "모델 등록",
          "Register model"
        ],
        [
          "전체 단계 강제 실행",
          "Force every stage"
        ]
      ],
      "explanation": [
        "Pull은 데이터 가져오기와 checkout을 결합한다.",
        "Pull combines data fetching and checkout."
      ],
      "concept": "dvc-l2-q3",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "dvc fetch 성공 뒤 작업 파일이 없다. 이유는?",
        "dvc fetch succeeds but workspace files are absent. Why?"
      ],
      "choices": [
        [
          "캐시만 받고 checkout 안 함",
          "Cache fetched without checkout"
        ],
        [
          "Git이 데이터 삭제",
          "Git deleted data"
        ],
        [
          "Metric 형식 오류",
          "Metric format error"
        ],
        [
          "원격이 비어 있음 필수",
          "Remote must be empty"
        ]
      ],
      "explanation": [
        "Fetch는 작업공간 배치를 하지 않는다.",
        "Fetch does not populate the workspace."
      ],
      "concept": "dvc-l2-q4",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "deps: [raw.csv]인 단계에서 raw.csv 변경 뒤 repro하면?",
        "A stage depends on raw.csv. It changes, then repro runs. Outcome?"
      ],
      "choices": [
        [
          "그 단계 재실행 대상",
          "That stage becomes stale"
        ],
        [
          "무조건 무시",
          "Always ignored"
        ],
        [
          "Git 기록만 변경",
          "Only Git history changes"
        ],
        [
          "원격만 삭제",
          "Only remote deleted"
        ]
      ],
      "explanation": [
        "선언 입력 변화가 단계를 무효화한다.",
        "Declared input changes invalidate the stage."
      ],
      "concept": "dvc-l2-q5",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "A 출력이 B의 deps다. A의 출력이 바뀌면 실행 순서는?",
        "A produces B's dependency and its output changes. Order?"
      ],
      "choices": [
        [
          "A 다음 B",
          "A then B"
        ],
        [
          "B 다음 A",
          "B then A"
        ],
        [
          "항상 병렬",
          "Always parallel"
        ],
        [
          "B 절대 안 함",
          "Never B"
        ]
      ],
      "explanation": [
        "그래프의 입력 의존성을 따른다.",
        "Execution follows dependency order."
      ],
      "concept": "dvc-l2-q6",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "params에 train.depth만 선언했다. unrelated.note 변경의 직접 효과는?",
        "Only train.depth is declared in params. unrelated.note changes. Direct effect?"
      ],
      "choices": [
        [
          "해당 param 때문에 재실행하지 않음",
          "No rerun from that undeclared parameter"
        ],
        [
          "반드시 재실행",
          "Must rerun"
        ],
        [
          "원격 초기화",
          "Remote reset"
        ],
        [
          "Git branch 삭제",
          "Git branch deleted"
        ]
      ],
      "explanation": [
        "선언한 키를 기준으로 추적한다.",
        "Tracking follows declared keys."
      ],
      "concept": "dvc-l2-q7",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "params.yaml depth를 바꿔 학습한다. 선언할 것은?",
        "Training reads depth in params.yaml. What should be declared?"
      ],
      "choices": [
        [
          "params의 depth 키",
          "The depth key in params"
        ],
        [
          "Artifact 별칭",
          "Artifact alias"
        ],
        [
          "Git username",
          "Git username"
        ],
        [
          "원격 토큰",
          "Remote token"
        ]
      ],
      "explanation": [
        "읽는 설정을 선언해야 변화를 감지한다.",
        "Declare configuration actually consumed."
      ],
      "concept": "dvc-l2-q8",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "변경 없는 결정적 단계에서 repro하면 일반적인 결과는?",
        "For an unchanged deterministic stage, what normally happens on repro?"
      ],
      "choices": [
        [
          "건너뜀",
          "Skipped"
        ],
        [
          "무조건 새 학습",
          "Always retrained"
        ],
        [
          "원격 삭제",
          "Remote deleted"
        ],
        [
          "Git commit 생성",
          "Git commit created"
        ]
      ],
      "explanation": [
        "변경이 없으면 재실행을 피한다.",
        "Unchanged stages avoid unnecessary execution."
      ],
      "concept": "dvc-l2-q9",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "Git checkout으로 참조가 이전 버전이 됐다. 작업 데이터 배치는?",
        "Git checkout restores old references. How to populate matching data?"
      ],
      "choices": [
        [
          "dvc checkout 또는 필요시 pull",
          "dvc checkout or pull if needed"
        ],
        [
          "Git push만",
          "Git push only"
        ],
        [
          "dvc init 재실행",
          "Reinitialize DVC"
        ],
        [
          "Metric 이름 변경",
          "Rename metrics"
        ]
      ],
      "explanation": [
        "참조 변경과 내용 배치는 구분된다.",
        "Reference changes differ from content checkout."
      ],
      "concept": "dvc-l2-q10",
      "reference": "https://doc.dvc.org/start/data-management"
    }
  ]
} satisfies AuthoredLesson;
