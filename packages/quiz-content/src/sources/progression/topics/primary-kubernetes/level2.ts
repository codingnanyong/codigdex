import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Deployment의 복제 수와 업데이트 결과를 예측합니다.",
    "Predict Deployment replica and update behavior."
  ],
  "example": "replicas: 3; strategy: RollingUpdate",
  "questions": [
    {
      "prompt": [
        "replicas: 3에서 관리 Pod 하나를 삭제하면?",
        "One managed Pod is deleted from a Deployment with replicas: 3. What happens?"
      ],
      "choices": [
        [
          "컨트롤러가 대체 Pod를 만든다",
          "The controller creates a replacement Pod"
        ],
        [
          "원하는 수가 2로 바뀐다",
          "The desired count becomes 2"
        ],
        [
          "Service가 삭제된다",
          "The Service is deleted"
        ],
        [
          "Deployment가 이미지로 저장된다",
          "The Deployment is saved as an image"
        ]
      ],
      "explanation": [
        "컨트롤러는 원하는 복제 수를 유지합니다.",
        "The controller reconciles toward the desired replica count."
      ],
      "concept": "deployment-reconcile",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "replicas를 2에서 4로 바꾸면 목표는?",
        "replicas changes from 2 to 4. What is the new target?"
      ],
      "choices": [
        [
          "관리 Pod 4개",
          "Four managed Pods"
        ],
        [
          "노드 4개",
          "Four nodes"
        ],
        [
          "Service 4개",
          "Four Services"
        ],
        [
          "이미지 4개",
          "Four images"
        ]
      ],
      "explanation": [
        "복제 수는 관리할 Pod 개수입니다.",
        "Replica count targets the number of managed Pods."
      ],
      "concept": "deployment-scale",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "Pod 템플릿의 이미지가 v1에서 v2로 바뀌면?",
        "The Pod-template image changes from v1 to v2. What happens?"
      ],
      "choices": [
        [
          "새 리비전 롤아웃이 시작된다",
          "A new revision rollout begins"
        ],
        [
          "기존 이미지 파일을 직접 덮어쓴다",
          "Existing image files are overwritten in place"
        ],
        [
          "Service 이름이 바뀐다",
          "The Service is renamed"
        ],
        [
          "Namespace가 교체된다",
          "The Namespace is replaced"
        ]
      ],
      "explanation": [
        "Deployment는 새 템플릿의 Pod로 전환합니다.",
        "The Deployment transitions to Pods using the new template."
      ],
      "concept": "deployment-template",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "Deployment 객체의 설명 annotation만 바꾸고 Pod 템플릿은 그대로다. 롤아웃은?",
        "Only a Deployment's own descriptive annotation changes; its Pod template is unchanged. What about rollout?"
      ],
      "choices": [
        [
          "그 변경만으로 새 Pod 롤아웃은 발생하지 않는다",
          "That change alone does not trigger a new Pod rollout"
        ],
        [
          "모든 Pod가 반드시 교체된다",
          "Every Pod must be replaced"
        ],
        [
          "replicas가 0이 된다",
          "replicas becomes 0"
        ],
        [
          "이미지 태그가 증가한다",
          "The image tag increments"
        ]
      ],
      "explanation": [
        "롤아웃은 Pod 템플릿 변경으로 트리거됩니다.",
        "A rollout is triggered by a Pod-template change."
      ],
      "concept": "deployment-non-template",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "원하는 수 4, maxSurge: 1이다. 업데이트 중 총 Pod의 허용 최대는?",
        "Desired replicas are 4 and maxSurge is 1. What total is permitted during an update?"
      ],
      "choices": [
        [
          "5",
          "5"
        ],
        [
          "4",
          "4"
        ],
        [
          "3",
          "3"
        ],
        [
          "8",
          "8"
        ]
      ],
      "explanation": [
        "maxSurge는 원하는 수를 넘는 추가 Pod 한도입니다.",
        "maxSurge allows extra Pods above the desired count."
      ],
      "concept": "deployment-surge",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "원하는 수 4, maxUnavailable: 1이다. 가용 Pod의 최소 목표는?",
        "Desired replicas are 4 and maxUnavailable is 1. What is the minimum availability target?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "1",
          "1"
        ],
        [
          "4",
          "4"
        ],
        [
          "5",
          "5"
        ]
      ],
      "explanation": [
        "허용 불가용 수를 빼면 3입니다.",
        "Subtracting the allowed unavailable count gives three."
      ],
      "concept": "deployment-unavailable",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "Recreate 전략으로 업데이트하면 일반적인 순서는?",
        "What is the typical update order for the Recreate strategy?"
      ],
      "choices": [
        [
          "기존 Pod 종료 후 새 Pod 생성",
          "Terminate old Pods, then create new ones"
        ],
        [
          "항상 모든 버전 동시 유지",
          "Always keep all versions running"
        ],
        [
          "Service만 교체",
          "Replace only the Service"
        ],
        [
          "DB만 롤백",
          "Roll back only the DB"
        ]
      ],
      "explanation": [
        "Recreate는 롤링 전략과 달리 교체 중 공백이 생길 수 있습니다.",
        "Recreate can introduce a gap unlike a rolling transition."
      ],
      "concept": "deployment-recreate",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "새 이미지가 존재하지 않아 pull이 실패한다. 새 Pod는?",
        "The new image does not exist, so pulls fail. What happens to new Pods?"
      ],
      "choices": [
        [
          "실행 준비 상태에 도달하지 못한다",
          "They cannot become ready to run"
        ],
        [
          "자동으로 이전 태그를 선택한다",
          "They automatically choose the previous tag"
        ],
        [
          "항상 로컬 소스로 빌드한다",
          "They always build local source"
        ],
        [
          "성공 응답을 대신 제공한다",
          "They serve success responses instead"
        ]
      ],
      "explanation": [
        "잘못된 이미지 참조를 자동으로 고쳐주지 않습니다.",
        "The platform does not automatically repair an invalid image reference."
      ],
      "concept": "deployment-bad-image",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "kubectl rollout undo deployment/api가 되돌리는 주 대상은?",
        "What does kubectl rollout undo deployment/api primarily restore?"
      ],
      "choices": [
        [
          "이전 Deployment Pod 템플릿 리비전",
          "A previous Deployment Pod-template revision"
        ],
        [
          "이전 DB 데이터 전체",
          "All previous database data"
        ],
        [
          "레지스트리의 모든 태그",
          "Every registry tag"
        ],
        [
          "노드 운영체제",
          "The node operating system"
        ]
      ],
      "explanation": [
        "배포 롤백과 데이터 복구는 별개입니다.",
        "Deployment rollback and data recovery are separate."
      ],
      "concept": "deployment-undo-scope",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "Pod 한 개의 이미지를 직접 수정했지만 Deployment 템플릿은 v1이다. 다음 교체 Pod는?",
        "A single Pod image is edited directly, but the Deployment template remains v1. What will a replacement use?"
      ],
      "choices": [
        [
          "템플릿의 v1",
          "v1 from the template"
        ],
        [
          "직접 수정한 Pod를 자동 복제",
          "It automatically copies the edited Pod"
        ],
        [
          "항상 latest",
          "Always latest"
        ],
        [
          "무작위 리비전",
          "A random revision"
        ]
      ],
      "explanation": [
        "지속되는 원하는 상태는 컨트롤러의 템플릿입니다.",
        "The controller template holds persistent desired state."
      ],
      "concept": "deployment-direct-edit",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    }
  ]
} satisfies AuthoredLesson;
