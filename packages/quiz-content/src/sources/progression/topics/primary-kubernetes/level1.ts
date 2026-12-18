import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Pod의 공유 자원·수명·상태를 구별합니다.",
    "Distinguish a Pod's shared resources, lifecycle and state."
  ],
  "example": "Pod: app container + sidecar; one shared network namespace",
  "questions": [
    {
      "prompt": [
        "Kubernetes에서 배포 가능한 가장 작은 컴퓨팅 단위는?",
        "What is Kubernetes' smallest deployable computing unit?"
      ],
      "choices": [
        [
          "Pod",
          "Pod"
        ],
        [
          "Deployment",
          "Deployment"
        ],
        [
          "Service",
          "Service"
        ],
        [
          "Namespace",
          "Namespace"
        ]
      ],
      "explanation": [
        "Pod는 함께 배치되는 컨테이너의 단위입니다.",
        "A Pod groups containers scheduled together."
      ],
      "concept": "pod-unit",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
    },
    {
      "prompt": [
        "같은 Pod의 두 컨테이너가 공유하는 것은?",
        "What do two containers in one Pod share?"
      ],
      "choices": [
        [
          "네트워크 주소 공간",
          "Network namespace"
        ],
        [
          "컨테이너 이미지",
          "Container image"
        ],
        [
          "루트 파일시스템 전체",
          "The entire root filesystem"
        ],
        [
          "CPU 명령어 집합 선택권",
          "Choice of CPU instruction set"
        ]
      ],
      "explanation": [
        "Pod 컨테이너는 IP와 포트 공간을 공유합니다.",
        "Pod containers share IP and port space."
      ],
      "concept": "pod-network",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
    },
    {
      "prompt": [
        "같은 Pod의 사이드카에 접속할 주소는?",
        "Which address reaches a sidecar in the same Pod?"
      ],
      "choices": [
        [
          "localhost와 해당 포트",
          "localhost and its port"
        ],
        [
          "항상 외부 공개 IP",
          "Always an external public IP"
        ],
        [
          "이미지 다이제스트",
          "The image digest"
        ],
        [
          "노드 이름만",
          "Only the node name"
        ]
      ],
      "explanation": [
        "공유 네트워크에서 루프백으로 서로 접근합니다.",
        "The shared network allows loopback access between containers."
      ],
      "concept": "pod-localhost",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
    },
    {
      "prompt": [
        "Pod 안 컨테이너 간 파일을 공유할 명시적 수단은?",
        "What explicitly shares files between containers in a Pod?"
      ],
      "choices": [
        [
          "양쪽에 마운트한 볼륨",
          "A volume mounted in both"
        ],
        [
          "같은 이미지 태그만",
          "Only the same image tag"
        ],
        [
          "같은 로그 레벨",
          "The same log level"
        ],
        [
          "같은 컨테이너 이름",
          "The same container name"
        ]
      ],
      "explanation": [
        "각 루트 파일시스템은 별개이며 볼륨으로 공유합니다.",
        "Root filesystems are separate; use a volume for sharing."
      ],
      "concept": "pod-volume-share",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
    },
    {
      "prompt": [
        "Pod에 붙은 app=api 같은 선택용 메타데이터는?",
        "What is selection metadata such as app=api on a Pod?"
      ],
      "choices": [
        [
          "레이블",
          "A label"
        ],
        [
          "주석만",
          "Only an annotation"
        ],
        [
          "볼륨",
          "A volume"
        ],
        [
          "이미지 레이어",
          "An image layer"
        ]
      ],
      "explanation": [
        "레이블은 객체 집합을 선택하는 데 쓰입니다.",
        "Labels support selecting sets of objects."
      ],
      "concept": "pod-label",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
    },
    {
      "prompt": [
        "스케줄러가 Pod를 배치하는 대상은?",
        "Where does the scheduler place a Pod?"
      ],
      "choices": [
        [
          "노드",
          "A node"
        ],
        [
          "컨테이너 레지스트리",
          "A container registry"
        ],
        [
          "ConfigMap 키",
          "A ConfigMap key"
        ],
        [
          "Service 포트",
          "A Service port"
        ]
      ],
      "explanation": [
        "Pod의 컨테이너는 선택한 노드에서 실행됩니다.",
        "The Pod's containers run on the selected node."
      ],
      "concept": "pod-node",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
    },
    {
      "prompt": [
        "readiness probe의 목적은?",
        "What is a readiness probe for?"
      ],
      "choices": [
        [
          "요청을 받을 준비가 됐는지 판단",
          "Deciding whether the app is ready for traffic"
        ],
        [
          "이미지 업로드",
          "Uploading the image"
        ],
        [
          "비밀 암호화",
          "Encrypting secrets"
        ],
        [
          "노드 생성",
          "Creating nodes"
        ]
      ],
      "explanation": [
        "준비 상태는 서비스 트래픽 대상 선정에 쓰입니다.",
        "Readiness helps determine service traffic eligibility."
      ],
      "concept": "pod-readiness",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
    },
    {
      "prompt": [
        "liveness probe의 목적은?",
        "What is a liveness probe for?"
      ],
      "choices": [
        [
          "재시작이 필요한 비정상 상태 판단",
          "Detecting unhealthy state requiring restart"
        ],
        [
          "외부 IP 예약",
          "Reserving an external IP"
        ],
        [
          "DB 백업",
          "Backing up a DB"
        ],
        [
          "배포 승인",
          "Approving a release"
        ]
      ],
      "explanation": [
        "활성 검사는 복구를 위한 컨테이너 재시작에 사용됩니다.",
        "Liveness checks can trigger container restart for recovery."
      ],
      "concept": "pod-liveness",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
    },
    {
      "prompt": [
        "Pod가 새 객체로 교체될 때 안정적이라고 가정하면 안 되는 것은?",
        "What should not be assumed stable when a Pod is replaced by a new object?"
      ],
      "choices": [
        [
          "Pod IP",
          "The Pod IP"
        ],
        [
          "Deployment 이름",
          "The Deployment name"
        ],
        [
          "Service 이름",
          "The Service name"
        ],
        [
          "Namespace 이름",
          "The Namespace name"
        ]
      ],
      "explanation": [
        "새 Pod는 새 ID와 다른 IP를 받을 수 있습니다.",
        "A new Pod has a new identity and can have a different IP."
      ],
      "concept": "pod-ephemeral-ip",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
    },
    {
      "prompt": [
        "Pod의 CPU request가 나타내는 것은?",
        "What does a Pod container's CPU request describe?"
      ],
      "choices": [
        [
          "스케줄링에 사용하는 요청 자원량",
          "Requested resources used for scheduling"
        ],
        [
          "이미지 크기",
          "Image size"
        ],
        [
          "외부 요청 횟수",
          "External request count"
        ],
        [
          "항상 쓰는 정확한 CPU 양",
          "The exact CPU it always consumes"
        ]
      ],
      "explanation": [
        "request는 실제 사용량 측정값과 다릅니다.",
        "A request differs from measured actual usage."
      ],
      "concept": "pod-request",
      "reference": "https://kubernetes.io/docs/concepts/workloads/pods/"
    }
  ]
} satisfies AuthoredLesson;
