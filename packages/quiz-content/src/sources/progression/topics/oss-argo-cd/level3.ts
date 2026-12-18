import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Argo CD 관측 증거로 원인을 진단한다.",
    "Diagnose Argo CD from observed evidence."
  ],
  "example": "compare sync status with health status",
  "questions": [
    {
      "prompt": [
        "Synced인데 Deployment Progressing이 오래간다. 확인은?",
        "Synced but Deployment stays Progressing. Check?"
      ],
      "choices": [
        [
          "Pod·readiness·rollout 사건",
          "Pods, readiness and rollout events"
        ],
        [
          "Git diff만",
          "Git diff only"
        ],
        [
          "Repo URL 길이",
          "Repo URL length"
        ],
        [
          "Application 표시명",
          "Application display name"
        ]
      ],
      "explanation": [
        "선언 적용 성공과 준비 완료는 다르다.",
        "Applied manifests do not prove readiness."
      ],
      "concept": "argo-cd-l3-q1",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "Manifest generation error이고 Helm 필수 값이 없다. 수정은?",
        "Manifest generation fails with a missing Helm value. Fix?"
      ],
      "choices": [
        [
          "원본 values·렌더링 입력",
          "Source values and rendering inputs"
        ],
        [
          "Pod 메모리만",
          "Pod memory only"
        ],
        [
          "Sync wave만",
          "Sync wave only"
        ],
        [
          "알림 제목",
          "Notification title"
        ]
      ],
      "explanation": [
        "적용 전에 선언 생성이 실패했다.",
        "Generation failed before application."
      ],
      "concept": "argo-cd-l3-q2",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "수동 replica 변경이 계속 돌아온다. selfHeal이 켜졌다. 판단은?",
        "Manual replicas keep reverting; selfHeal is enabled. Assessment?"
      ],
      "choices": [
        [
          "선언 상태 조정의 예상 동작",
          "Expected reconciliation behavior"
        ],
        [
          "무조건 API 장애",
          "Always API failure"
        ],
        [
          "Pod 자체가 Git 수정",
          "Pod edits Git"
        ],
        [
          "Prune가 모든 값 변경",
          "Prune changes every value"
        ]
      ],
      "explanation": [
        "지속 변경은 Git 선언으로 반영한다.",
        "Make persistent changes in the desired source."
      ],
      "concept": "argo-cd-l3-q3",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/"
    },
    {
      "prompt": [
        "Sync가 금지된 repo URL이라 거절됐다. 확인은?",
        "Sync is rejected for a forbidden repo URL. Check?"
      ],
      "choices": [
        [
          "AppProject source 정책",
          "AppProject source policy"
        ],
        [
          "Pod probe만",
          "Pod probe only"
        ],
        [
          "이미지 CPU 아키텍처",
          "Image CPU architecture"
        ],
        [
          "서비스 port만",
          "Service port only"
        ]
      ],
      "explanation": [
        "정책 경계 오류는 원본 허용을 확인한다.",
        "Source-boundary failures require policy checks."
      ],
      "concept": "argo-cd-l3-q4",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "대상에 접근 불가·인증 오류다. 우선은?",
        "Destination access fails authentication. First check?"
      ],
      "choices": [
        [
          "Cluster 자격증명·RBAC",
          "Cluster credentials and RBAC"
        ],
        [
          "Git tag 이름",
          "Git tag name"
        ],
        [
          "Wave 숫자만",
          "Wave numbers only"
        ],
        [
          "리소스 annotation 설명",
          "Annotation prose"
        ]
      ],
      "explanation": [
        "클러스터 연결 권한을 확인한다.",
        "Inspect cluster access authorization."
      ],
      "concept": "argo-cd-l3-q5",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "Namespace가 없어서 sync가 실패했다. 계획은?",
        "Sync fails because namespace is absent. Plan?"
      ],
      "choices": [
        [
          "Namespace 생성 경로·권한 확인",
          "Verify namespace creation and permissions"
        ],
        [
          "이미지 재빌드",
          "Rebuild image"
        ],
        [
          "Replica만 증가",
          "Increase replicas only"
        ],
        [
          "Git history 삭제",
          "Delete Git history"
        ]
      ],
      "explanation": [
        "대상 준비도와 적용 권한이 필요하다.",
        "Destination preparation and permission are needed."
      ],
      "concept": "argo-cd-l3-q6",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "HPA가 replicas를 바꿔 diff가 반복된다. 확인은?",
        "HPA changes replicas and diff repeats. Check?"
      ],
      "choices": [
        [
          "필드 소유권·ignore 정책의 의도",
          "Field ownership and intended ignore policy"
        ],
        [
          "전체 diff 무시",
          "Ignore every difference"
        ],
        [
          "HPA를 항상 삭제",
          "Always delete HPA"
        ],
        [
          "Git을 매초 덮기",
          "Overwrite Git every second"
        ]
      ],
      "explanation": [
        "조정 주체 사이의 필드 책임을 정한다.",
        "Define field responsibility across controllers."
      ],
      "concept": "argo-cd-l3-q7",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    },
    {
      "prompt": [
        "낮은 wave 리소스가 Unhealthy여서 다음 wave가 대기한다. 진단은?",
        "A low-wave resource is unhealthy and later waves wait. Diagnosis?"
      ],
      "choices": [
        [
          "순서·건강 게이트에 막힘",
          "Blocked by order and health gate"
        ],
        [
          "Git fetch만 실패",
          "Only Git fetch failed"
        ],
        [
          "모든 wave 병렬 보장",
          "All waves guaranteed parallel"
        ],
        [
          "알림 설정 문제",
          "Notification configuration issue"
        ]
      ],
      "explanation": [
        "선행 wave의 상태를 먼저 해결한다.",
        "Resolve the preceding wave's health first."
      ],
      "concept": "argo-cd-l3-q8",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
    },
    {
      "prompt": [
        "Hook 재실행으로 중복 데이터가 생겼다. 개선은?",
        "Hook reruns produce duplicate data. Improve how?"
      ],
      "choices": [
        [
          "멱등성·중복 방지",
          "Idempotence and deduplication"
        ],
        [
          "Hook 이름만",
          "Hook name only"
        ],
        [
          "무한 재시도",
          "Infinite retries"
        ],
        [
          "성공 표시 강제",
          "Force success status"
        ]
      ],
      "explanation": [
        "Hook도 여러 번 실행될 수 있다.",
        "Hooks can execute more than once."
      ],
      "concept": "argo-cd-l3-q9",
      "reference": "https://argo-cd.readthedocs.io/en/stable/user-guide/sync-waves/"
    },
    {
      "prompt": [
        "Diff가 없는데 새 이미지를 기대했다. 태그 문자열은 그대로다. 확인은?",
        "No diff despite expecting a new image; tag text is unchanged. Check?"
      ],
      "choices": [
        [
          "불변 digest·명시적 선언 변경",
          "Immutable digest and explicit desired change"
        ],
        [
          "Panel 갱신",
          "Refresh panel"
        ],
        [
          "Git username",
          "Git username"
        ],
        [
          "Pod label 길이",
          "Pod-label length"
        ]
      ],
      "explanation": [
        "같은 선언이 새 내용 변경을 표현하지 못할 수 있다.",
        "Unchanged declarations may not express changed image bytes."
      ],
      "concept": "argo-cd-l3-q10",
      "reference": "https://argo-cd.readthedocs.io/en/stable/"
    }
  ]
} satisfies AuthoredLesson;
