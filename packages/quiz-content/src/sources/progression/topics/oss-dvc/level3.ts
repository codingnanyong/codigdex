import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "DVC 관측 증거로 원인을 진단한다.",
    "Diagnose DVC from observed evidence."
  ],
  "example": "dvc status\ndvc repro",
  "questions": [
    {
      "prompt": [
        "동료가 Git pull 뒤 데이터가 없다고 한다. 데이터는 원격에 있다. 해결은?",
        "A teammate has Git metadata but no data; remote has it. Fix?"
      ],
      "choices": [
        [
          "dvc pull",
          "dvc pull"
        ],
        [
          "git init",
          "git init"
        ],
        [
          "dvc destroy",
          "dvc destroy"
        ],
        [
          "학습률 변경",
          "Change learning rate"
        ]
      ],
      "explanation": [
        "Git은 큰 내용을 전송하지 않는다.",
        "Git does not transfer tracked data bytes."
      ],
      "concept": "dvc-l3-q1",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "참조는 push했지만 remote에 해시가 없다. 원인은?",
        "References were pushed but remote lacks their hashes. Cause?"
      ],
      "choices": [
        [
          "dvc push 누락",
          "Missing dvc push"
        ],
        [
          "Alias 누락",
          "Missing alias"
        ],
        [
          "Metric 소수점",
          "Metric precision"
        ],
        [
          "Git author 오류",
          "Git author error"
        ]
      ],
      "explanation": [
        "참조와 내용은 별도로 공유한다.",
        "References and contents are shared separately."
      ],
      "concept": "dvc-l3-q2",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "코드가 바뀌어도 repro가 건너뛴다. 스크립트가 deps에 없다. 수정은?",
        "Code changes but repro skips; script is absent from deps. Fix?"
      ],
      "choices": [
        [
          "스크립트를 deps에 선언",
          "Declare script as dependency"
        ],
        [
          "출력 삭제만 반복",
          "Repeatedly delete output"
        ],
        [
          "Git 이름 변경",
          "Rename Git user"
        ],
        [
          "remote 변경",
          "Change remote"
        ]
      ],
      "explanation": [
        "숨은 입력은 변경 추적을 깨뜨린다.",
        "Hidden inputs undermine change tracking."
      ],
      "concept": "dvc-l3-q3",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "학습이 설정을 읽는데 params 선언이 없다. 결과가 오래됐다. 원인은?",
        "Training reads config, but params are undeclared; output is stale. Cause?"
      ],
      "choices": [
        [
          "설정 변경 미추적",
          "Untracked config changes"
        ],
        [
          "캐시 해시 충돌 필수",
          "Cache collision required"
        ],
        [
          "Git 충돌 필수",
          "Git conflict required"
        ],
        [
          "remote 권한 필수",
          "Remote permissions required"
        ]
      ],
      "explanation": [
        "실제 입력을 선언해야 한다.",
        "Declare actual inputs."
      ],
      "concept": "dvc-l3-q4",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "출력이 수동 편집되어 status가 modified다. 의미는?",
        "Manual output editing causes modified status. Meaning?"
      ],
      "choices": [
        [
          "기록 상태와 내용 불일치",
          "Content differs from recorded state"
        ],
        [
          "품질 개선 증명",
          "Proof of quality improvement"
        ],
        [
          "원격 동기화 완료",
          "Remote fully synchronized"
        ],
        [
          "Git 자동 commit",
          "Automatic Git commit"
        ]
      ],
      "explanation": [
        "상태 변화는 품질을 평가하지 않는다.",
        "State changes do not measure quality."
      ],
      "concept": "dvc-l3-q5",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "repro 때 같은 단계가 매번 다른 결과다. 외부 API를 읽는다. 확인은?",
        "A stage differs each rerun and reads an external API. Check?"
      ],
      "choices": [
        [
          "고정되지 않은 외부 입력",
          "Unpinned external input"
        ],
        [
          "원격 이름 길이",
          "Remote-name length"
        ],
        [
          "Git 색상",
          "Git color"
        ],
        [
          "파일 확장자만",
          "Only file extension"
        ]
      ],
      "explanation": [
        "추적 밖의 변동 입력은 재현성을 해친다.",
        "Untracked changing inputs harm reproducibility."
      ],
      "concept": "dvc-l3-q6",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "dvc pull이 인증 오류다. 적절한 확인은?",
        "dvc pull fails authentication. Check?"
      ],
      "choices": [
        [
          "원격 자격증명·접근권한",
          "Remote credentials and access"
        ],
        [
          "학습 seed",
          "Training seed"
        ],
        [
          "Metric 이름",
          "Metric name"
        ],
        [
          "단계 정렬",
          "Stage ordering"
        ]
      ],
      "explanation": [
        "인증은 데이터 경로 접근 문제다.",
        "Authentication concerns storage access."
      ],
      "concept": "dvc-l3-q7",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "추적 파일이 지워졌지만 캐시에는 있다. 복구는?",
        "A tracked workspace file is deleted but cached. Recovery?"
      ],
      "choices": [
        [
          "dvc checkout",
          "dvc checkout"
        ],
        [
          "Git branch 삭제",
          "Delete branch"
        ],
        [
          "전체 remote 삭제",
          "Delete remote"
        ],
        [
          "dvc init만",
          "Only dvc init"
        ]
      ],
      "explanation": [
        "캐시 내용으로 작업 파일을 복원한다.",
        "Checkout restores workspace from cache."
      ],
      "concept": "dvc-l3-q8",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "두 단계가 같은 출력 경로를 쓰려다 거절됐다. 수정은?",
        "Two stages claim the same output path and are rejected. Fix?"
      ],
      "choices": [
        [
          "출력 소유 경로 분리",
          "Give outputs distinct ownership paths"
        ],
        [
          "Metric 평균",
          "Average metrics"
        ],
        [
          "Git author 교체",
          "Replace Git author"
        ],
        [
          "압축률 증가",
          "Increase compression"
        ]
      ],
      "explanation": [
        "출력 소유권 충돌은 그래프를 모호하게 한다.",
        "Conflicting output ownership makes the graph ambiguous."
      ],
      "concept": "dvc-l3-q9",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "모델 차이를 보려는데 metric 파일을 추적하지 않았다. 누락은?",
        "Model comparison lacks recorded metric files. Missing?"
      ],
      "choices": [
        [
          "평가 산출물 선언·기록",
          "Declare and record evaluation outputs"
        ],
        [
          "더 많은 remote",
          "More remotes"
        ],
        [
          "Git alias",
          "Git alias"
        ],
        [
          "캐시 색인 삭제",
          "Delete cache index"
        ]
      ],
      "explanation": [
        "데이터 버전만으로 평가값은 생기지 않는다.",
        "Data versions do not create evaluation metrics."
      ],
      "concept": "dvc-l3-q10",
      "reference": "https://doc.dvc.org/start/data-management"
    }
  ]
} satisfies AuthoredLesson;
