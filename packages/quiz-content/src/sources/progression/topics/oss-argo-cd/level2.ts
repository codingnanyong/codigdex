import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Argo CD 코드와 설정의 결과를 예측한다.",
    "Predict Argo CD code and configuration results."
  ],
  "example": "syncPolicy:\n  automated:\n    prune: true\n    selfHeal: true",
  "questions": [
    {
      "prompt": [
        "replicas:3을 Git에 두고 live가 5다. 상태는?",
        "Git says replicas:3; live says 5, with no ignore rule. Status?"
      ],
      "choices": [
        [
          "OutOfSync",
          "OutOfSync"
        ],
        [
          "항상 Synced",
          "Always Synced"
        ],
        [
          "항상 Healthy",
          "Always Healthy"
        ],
        [
          "자동 prune만",
          "Only automatic prune"
        ]
      ],
      "explanation": [
        "선언과 실제가 다르다.",
        "Desired and actual state differ."
      ],
      "concept": "argo-cd-l2-q1",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "Auto-sync만 켜고 prune은 껐다. Git에서 리소스를 제거하면?",
        "Auto-sync enabled, prune disabled. A resource is removed from Git. Result?"
      ],
      "choices": [
        [
          "자동 삭제 보장 안 됨",
          "Automatic deletion is not enabled"
        ],
        [
          "항상 자동 삭제",
          "Always deleted automatically"
        ],
        [
          "namespace 전체 삭제",
          "Namespace entirely deleted"
        ],
        [
          "Git 복원",
          "Git restored"
        ]
      ],
      "explanation": [
        "자동 동기화와 자동 제거는 별도다.",
        "Automatic sync and pruning are separate."
      ],
      "concept": "argo-cd-l2-q2",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
    },
    {
      "prompt": [
        "selfHeal:true에서 수동 replica 변경이 감지됐다. 기대는?",
        "selfHeal:true detects a manual replica change. Expected?"
      ],
      "choices": [
        [
          "선언 상태 재조정",
          "Reconcile back to desired state"
        ],
        [
          "Git에 변경 저장",
          "Save change into Git"
        ],
        [
          "이미지 재빌드",
          "Rebuild image"
        ],
        [
          "모델 재학습",
          "Retrain model"
        ]
      ],
      "explanation": [
        "Live 수정이 선언을 바꾸지 않는다.",
        "Live edits do not change Git declarations."
      ],
      "concept": "argo-cd-l2-q3",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
    },
    {
      "prompt": [
        "같은 phase wave -1,0,2의 적용 순서는?",
        "Same phase has waves -1,0,2. Apply order?"
      ],
      "choices": [
        [
          "-1→0→2",
          "-1→0→2"
        ],
        [
          "2→0→-1",
          "2→0→-1"
        ],
        [
          "모두 무조건 동시",
          "Always all simultaneous"
        ],
        [
          "0→-1→2",
          "0→-1→2"
        ]
      ],
      "explanation": [
        "낮은 값이 먼저다.",
        "Lower values come first."
      ],
      "concept": "argo-cd-l2-q4",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
    },
    {
      "prompt": [
        "PreSync Job이 실패했다. 일반 리소스 적용은?",
        "A PreSync job fails. What happens to normal resource application?"
      ],
      "choices": [
        [
          "진행 중단·sync 실패",
          "Stops; sync fails"
        ],
        [
          "계속 진행 보장",
          "Guaranteed to continue"
        ],
        [
          "Git 자동 되돌림",
          "Git auto-reverts"
        ],
        [
          "모든 리소스 삭제",
          "All resources deleted"
        ]
      ],
      "explanation": [
        "전 단계 실패가 다음 적용을 막는다.",
        "A prerequisite hook failure blocks progression."
      ],
      "concept": "argo-cd-l2-q5",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
    },
    {
      "prompt": [
        "PostSync는 어떤 조건 뒤 실행되는가?",
        "What precedes PostSync execution?"
      ],
      "choices": [
        [
          "성공적 sync와 Healthy 리소스",
          "Successful sync and healthy resources"
        ],
        [
          "Git commit 직후 무조건",
          "Immediately after any commit"
        ],
        [
          "이미지 빌드 직전",
          "Before image build"
        ],
        [
          "매 요청 전",
          "Before every request"
        ]
      ],
      "explanation": [
        "PostSync는 성공·건강 조건 뒤다.",
        "PostSync follows successful synchronization and health."
      ],
      "concept": "argo-cd-l2-q6",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
    },
    {
      "prompt": [
        "Selective sync로 일부 리소스만 적용한다. Hook은?",
        "Selective sync applies only selected resources. Hooks?"
      ],
      "choices": [
        [
          "실행되지 않음",
          "Do not run"
        ],
        [
          "항상 모두 실행",
          "Always all run"
        ],
        [
          "PreSync만 항상",
          "Always PreSync only"
        ],
        [
          "PostSync만 항상",
          "Always PostSync only"
        ]
      ],
      "explanation": [
        "선택 동기화는 hook 실행을 생략한다.",
        "Hooks are skipped during selective sync."
      ],
      "concept": "argo-cd-l2-q7",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
    },
    {
      "prompt": [
        "targetRevision을 고정 commit으로 지정했다. 새 branch commit은?",
        "targetRevision is a pinned commit. New branch commits?"
      ],
      "choices": [
        [
          "자동 대상이 되지 않음",
          "Do not automatically become desired revision"
        ],
        [
          "항상 최신으로 이동",
          "Always move to latest"
        ],
        [
          "Git branch 삭제",
          "Delete branch"
        ],
        [
          "모든 이미지 재생성",
          "Regenerate all images"
        ]
      ],
      "explanation": [
        "고정 revision은 이동 branch와 다르다.",
        "Pinned revisions differ from moving branches."
      ],
      "concept": "argo-cd-l2-q8",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "프로젝트가 namespace dev만 허용한다. prod 배포 요청은?",
        "Project allows only namespace dev. A prod deployment request?"
      ],
      "choices": [
        [
          "정책에 막혀야 함",
          "Should be blocked by policy"
        ],
        [
          "자동 허용",
          "Automatically allowed"
        ],
        [
          "dev가 prod로 변경",
          "dev renamed to prod"
        ],
        [
          "권한 자동 상승",
          "Automatically escalated"
        ]
      ],
      "explanation": [
        "대상 허용 범위가 적용된다.",
        "Destination restrictions apply."
      ],
      "concept": "argo-cd-l2-q9",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "명시적 deny window가 적용되고 override는 없다. 자동 sync는?",
        "An applicable deny window exists with no override. Auto-sync?"
      ],
      "choices": [
        [
          "창 정책에 의해 차단",
          "Blocked by window policy"
        ],
        [
          "항상 실행",
          "Always runs"
        ],
        [
          "Git 삭제",
          "Git deleted"
        ],
        [
          "건강 검사 생략",
          "Health checks skipped"
        ]
      ],
      "explanation": [
        "시간 정책도 조정 실행을 제한한다.",
        "Window policies constrain reconciliation."
      ],
      "concept": "argo-cd-l2-q10",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    }
  ]
} satisfies AuthoredLesson;
