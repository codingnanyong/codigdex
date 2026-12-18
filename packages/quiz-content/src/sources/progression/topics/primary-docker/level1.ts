import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "이미지와 실행 상태·태그·레이어를 구분합니다.",
    "Distinguish images from runtime state, tags and layers."
  ],
  "example": "docker image ls\ndocker image inspect app:1",
  "questions": [
    {
      "prompt": [
        "앱 파일과 실행 환경을 묶은 읽기 전용 템플릿은?",
        "Which read-only template packages app files and their environment?"
      ],
      "choices": [
        [
          "이미지",
          "Image"
        ],
        [
          "컨테이너",
          "Container"
        ],
        [
          "볼륨",
          "Volume"
        ],
        [
          "네트워크",
          "Network"
        ]
      ],
      "explanation": [
        "컨테이너는 이미지로부터 실행됩니다.",
        "Containers are instantiated from images."
      ],
      "concept": "image-template",
      "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
    },
    {
      "prompt": [
        "같은 이미지에서 두 컨테이너를 만들 때 공유하는 것은?",
        "What do two containers created from one image share?"
      ],
      "choices": [
        [
          "이미지의 읽기 전용 레이어",
          "Read-only image layers"
        ],
        [
          "프로세스 메모리 전체",
          "All process memory"
        ],
        [
          "컨테이너 쓰기 레이어",
          "The container writable layer"
        ],
        [
          "컨테이너 ID",
          "The container ID"
        ]
      ],
      "explanation": [
        "쓰기 상태와 프로세스는 컨테이너별입니다.",
        "Writable state and processes belong to individual containers."
      ],
      "concept": "image-layer-sharing",
      "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
    },
    {
      "prompt": [
        "app:2에서 2는 무엇인가?",
        "What is 2 in app:2?"
      ],
      "choices": [
        [
          "태그",
          "A tag"
        ],
        [
          "컨테이너 ID",
          "A container ID"
        ],
        [
          "포트",
          "A port"
        ],
        [
          "볼륨 이름",
          "A volume name"
        ]
      ],
      "explanation": [
        "콜론 뒤의 이름표는 태그입니다.",
        "The label after the colon is a tag."
      ],
      "concept": "image-tag-syntax",
      "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
    },
    {
      "prompt": [
        "app@sha256:abc에서 sha256:abc가 가리키는 것은?",
        "What does sha256:abc identify in app@sha256:abc?"
      ],
      "choices": [
        [
          "내용 다이제스트",
          "A content digest"
        ],
        [
          "컨테이너 실행 시간",
          "Container uptime"
        ],
        [
          "호스트 사용자",
          "A host user"
        ],
        [
          "공개 포트",
          "A published port"
        ]
      ],
      "explanation": [
        "다이제스트는 내용 기반 식별자입니다.",
        "A digest is a content-based identifier."
      ],
      "concept": "image-digest",
      "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
    },
    {
      "prompt": [
        "이미지를 내려받기만 하고 실행하지 않는 명령은?",
        "Which command downloads an image without running it?"
      ],
      "choices": [
        [
          "docker pull app:1",
          "docker pull app:1"
        ],
        [
          "docker run app:1",
          "docker run app:1"
        ],
        [
          "docker start app",
          "docker start app"
        ],
        [
          "docker exec app sh",
          "docker exec app sh"
        ]
      ],
      "explanation": [
        "pull은 이미지를 가져오고 컨테이너를 시작하지 않습니다.",
        "pull retrieves an image without starting a container."
      ],
      "concept": "image-pull",
      "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
    },
    {
      "prompt": [
        "로컬에 저장된 이미지 목록을 보려면?",
        "Which command lists locally stored images?"
      ],
      "choices": [
        [
          "docker image ls",
          "docker image ls"
        ],
        [
          "docker container ls",
          "docker container ls"
        ],
        [
          "docker volume ls",
          "docker volume ls"
        ],
        [
          "docker network ls",
          "docker network ls"
        ]
      ],
      "explanation": [
        "각 ls 명령은 서로 다른 객체 종류를 나열합니다.",
        "Each ls command lists a different object type."
      ],
      "concept": "image-list",
      "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
    },
    {
      "prompt": [
        "베이스 이미지의 의미는?",
        "What is a base image?"
      ],
      "choices": [
        [
          "다른 이미지 빌드의 출발점",
          "A starting point for building another image"
        ],
        [
          "항상 실행 중인 컨테이너",
          "An always-running container"
        ],
        [
          "호스트 전체 디스크 복사",
          "A copy of the entire host disk"
        ],
        [
          "컨테이너 로그 저장소",
          "A container log store"
        ]
      ],
      "explanation": [
        "빌드는 베이스 위에 변경을 더합니다.",
        "Builds add changes on top of a base."
      ],
      "concept": "image-base",
      "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
    },
    {
      "prompt": [
        "이미지 레이어가 주로 나타내는 것은?",
        "What does an image layer primarily represent?"
      ],
      "choices": [
        [
          "파일시스템 변경 집합",
          "A set of filesystem changes"
        ],
        [
          "실행 중인 스레드 집합",
          "A set of running threads"
        ],
        [
          "공개된 포트 집합",
          "A set of published ports"
        ],
        [
          "볼륨의 실시간 백업",
          "A live backup of a volume"
        ]
      ],
      "explanation": [
        "레이어를 합쳐 이미지의 파일시스템을 구성합니다.",
        "Layers combine to form the image filesystem."
      ],
      "concept": "image-layer-diff",
      "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
    },
    {
      "prompt": [
        "이미지와 호스트 커널의 관계는?",
        "How does a typical Linux container image relate to the host kernel?"
      ],
      "choices": [
        [
          "사용자 공간을 담고 호스트 커널을 공유한다",
          "It contains userspace and shares the host kernel"
        ],
        [
          "독립 커널을 반드시 포함한다",
          "It must include an independent kernel"
        ],
        [
          "호스트 커널을 레지스트리에 저장한다",
          "It stores the host kernel in a registry"
        ],
        [
          "커널 대신 볼륨을 실행한다",
          "It runs volumes instead of a kernel"
        ]
      ],
      "explanation": [
        "컨테이너 격리는 일반적인 VM의 별도 커널과 다릅니다.",
        "Container isolation differs from a typical VM's separate kernel."
      ],
      "concept": "image-userspace",
      "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
    },
    {
      "prompt": [
        "멀티 플랫폼 이미지가 필요한 주된 이유는?",
        "Why is a multi-platform image useful?"
      ],
      "choices": [
        [
          "CPU 아키텍처별 이미지를 선택하도록 하기 위해",
          "To select images for different CPU architectures"
        ],
        [
          "컨테이너 ID를 고정하기 위해",
          "To fix container IDs"
        ],
        [
          "로그 회전을 자동화하기 위해",
          "To automate log rotation"
        ],
        [
          "볼륨을 이미지에 포함하기 위해",
          "To embed volumes into an image"
        ]
      ],
      "explanation": [
        "플랫폼에 맞는 이미지 변형을 배포할 수 있습니다.",
        "It distributes image variants appropriate for each platform."
      ],
      "concept": "image-platform",
      "reference": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/"
    }
  ]
} satisfies AuthoredLesson;
