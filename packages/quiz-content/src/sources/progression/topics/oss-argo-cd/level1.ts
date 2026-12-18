import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Argo CD의 구성 역할을 구분한다.",
    "Distinguish Argo CD component roles."
  ],
  "example": "Application: source -> destination",
  "questions": [
    {
      "prompt": [
        "Argo CD의 주 역할은?",
        "Primary role of Argo CD?"
      ],
      "choices": [
        [
          "Git 선언과 Kubernetes 상태 조정",
          "Reconcile Git declarations with Kubernetes"
        ],
        [
          "컨테이너 이미지 빌드 전담",
          "Build container images"
        ],
        [
          "앱 데이터 SQL 변환",
          "Transform app SQL data"
        ],
        [
          "패킷 라우팅",
          "Route packets"
        ]
      ],
      "explanation": [
        "선언된 배포 상태를 클러스터에 맞춘다.",
        "It reconciles declared deployment state."
      ],
      "concept": "argo-cd-l1-q1",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "Application이 연결하는 것은?",
        "What does an Application connect?"
      ],
      "choices": [
        [
          "원본 설정과 배포 대상",
          "Configuration source and deployment destination"
        ],
        [
          "사용자와 결제",
          "User and payment"
        ],
        [
          "Metric과 histogram",
          "Metric and histogram"
        ],
        [
          "모델과 라벨",
          "Model and label"
        ]
      ],
      "explanation": [
        "무엇을 어디에 배포할지 정의한다.",
        "It defines what to deploy and where."
      ],
      "concept": "argo-cd-l1-q2",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "Sync 상태의 기준은?",
        "What does sync status compare?"
      ],
      "choices": [
        [
          "원하는 상태와 live 상태",
          "Desired and live state"
        ],
        [
          "CPU와 메모리",
          "CPU and memory"
        ],
        [
          "요청과 응답 수",
          "Request and response counts"
        ],
        [
          "이미지 크기와 비용",
          "Image size and cost"
        ]
      ],
      "explanation": [
        "Sync는 선언 차이를 나타낸다.",
        "Sync reports declarative differences."
      ],
      "concept": "argo-cd-l1-q3",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "Health 상태의 기준은?",
        "What does health status assess?"
      ],
      "choices": [
        [
          "리소스 동작 준비 상태",
          "Resource operational readiness"
        ],
        [
          "Git commit 승인",
          "Git commit approval"
        ],
        [
          "컨테이너 저장 비용",
          "Container storage cost"
        ],
        [
          "모든 업무 정합성",
          "All business correctness"
        ]
      ],
      "explanation": [
        "동기화와 실행 건강은 별개다.",
        "Synchronization and runtime health differ."
      ],
      "concept": "argo-cd-l1-q4",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "Prune의 역할은?",
        "What does pruning do?"
      ],
      "choices": [
        [
          "선언에서 제거된 관리 리소스 삭제",
          "Delete managed resources absent from desired state"
        ],
        [
          "이미지 압축",
          "Compress images"
        ],
        [
          "Git 이력 삭제",
          "Delete Git history"
        ],
        [
          "모든 namespace 삭제",
          "Delete all namespaces"
        ]
      ],
      "explanation": [
        "Prune은 제거를 배포에 반영한다.",
        "Pruning reconciles removals."
      ],
      "concept": "argo-cd-l1-q5",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
    },
    {
      "prompt": [
        "Self-heal의 목적은?",
        "Purpose of self-healing?"
      ],
      "choices": [
        [
          "Live 변경을 선언 상태로 복원",
          "Restore drifted live state to desired state"
        ],
        [
          "새 코드 작성",
          "Write new code"
        ],
        [
          "모든 Pod 재시작",
          "Restart every pod"
        ],
        [
          "Git 자동 merge",
          "Automatically merge Git"
        ]
      ],
      "explanation": [
        "드리프트를 다시 조정한다.",
        "It reconciles live drift."
      ],
      "concept": "argo-cd-l1-q6",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
    },
    {
      "prompt": [
        "AppProject의 역할은?",
        "What does an AppProject govern?"
      ],
      "choices": [
        [
          "허용 원본·대상·리소스 정책",
          "Allowed sources, destinations and resource policies"
        ],
        [
          "앱 업무 라벨",
          "Business labels"
        ],
        [
          "이미지 레이어",
          "Image layers"
        ],
        [
          "SQL 연결 풀",
          "SQL connection pool"
        ]
      ],
      "explanation": [
        "프로젝트는 배포 경계를 제한한다.",
        "Projects constrain deployment boundaries."
      ],
      "concept": "argo-cd-l1-q7",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "Repo-server의 주요 책임은?",
        "Main responsibility of repo-server?"
      ],
      "choices": [
        [
          "원본에서 매니페스트 생성",
          "Generate manifests from sources"
        ],
        [
          "앱 요청 처리",
          "Handle app requests"
        ],
        [
          "Pod 스케줄링",
          "Schedule pods"
        ],
        [
          "이미지 레지스트리 저장",
          "Store image registry"
        ]
      ],
      "explanation": [
        "선언 렌더링과 클러스터 실행을 구별한다.",
        "Manifest generation differs from cluster execution."
      ],
      "concept": "argo-cd-l1-q8",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "PreSync hook은 언제 실행되는가?",
        "When does a PreSync hook run?"
      ],
      "choices": [
        [
          "일반 리소스 적용 전",
          "Before normal resource application"
        ],
        [
          "모든 리소스 삭제 후",
          "After all resource deletion"
        ],
        [
          "항상 앱 요청마다",
          "For every app request"
        ],
        [
          "Git clone 전만",
          "Only before Git clone"
        ]
      ],
      "explanation": [
        "Hook phase가 배포 순서를 정한다.",
        "Hook phases control deployment order."
      ],
      "concept": "argo-cd-l1-q9",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
    },
    {
      "prompt": [
        "Sync wave의 목적은?",
        "Purpose of sync waves?"
      ],
      "choices": [
        [
          "동일 phase 안 적용 순서 조정",
          "Order application within a phase"
        ],
        [
          "서버 시계 보정",
          "Correct server clocks"
        ],
        [
          "Pod 네트워크 분리",
          "Isolate pod networks"
        ],
        [
          "이미지 다운로드 압축",
          "Compress image downloads"
        ]
      ],
      "explanation": [
        "낮은 wave부터 진행한다.",
        "Lower waves are processed first."
      ],
      "concept": "argo-cd-l1-q10",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
    }
  ]
} satisfies AuthoredLesson;
