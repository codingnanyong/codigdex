import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "컨테이너 명령·포트·수명에 따른 결과를 예측합니다.",
    "Predict results of container commands, ports and lifecycle changes."
  ],
  "example": "docker run -d --name api -p 8080:80 app:1",
  "questions": [
    {
      "prompt": [
        "-p 8080:80으로 실행했고 앱은 컨테이너 80번에서 듣는다. 호스트 접속 포트는?",
        "The app listens on container port 80 with -p 8080:80. Which host port is used?"
      ],
      "choices": [
        [
          "8080",
          "8080"
        ],
        [
          "80",
          "80"
        ],
        [
          "둘 다 자동 공개",
          "Both automatically published"
        ],
        [
          "임의 포트만 사용",
          "Only a random port"
        ]
      ],
      "explanation": [
        "왼쪽은 호스트, 오른쪽은 컨테이너 포트입니다.",
        "The left port is on the host, the right on the container."
      ],
      "concept": "container-port-map",
      "reference": "https://docs.docker.com/reference/cli/docker/container/run/"
    },
    {
      "prompt": [
        "기본 포그라운드 프로세스가 종료됐다. 컨테이너 상태는?",
        "The main foreground process exits. What happens to its container?"
      ],
      "choices": [
        [
          "컨테이너가 종료된다",
          "The container stops"
        ],
        [
          "이미지가 삭제된다",
          "The image is deleted"
        ],
        [
          "볼륨이 모두 삭제된다",
          "All volumes are deleted"
        ],
        [
          "새 컨테이너가 항상 생성된다",
          "A new container is always created"
        ]
      ],
      "explanation": [
        "컨테이너 수명은 주 프로세스에 연결됩니다.",
        "The container lifecycle follows its main process."
      ],
      "concept": "container-main-process",
      "reference": "https://docs.docker.com/reference/cli/docker/container/run/"
    },
    {
      "prompt": [
        "docker stop api 후 docker start api를 실행하면?",
        "What happens after docker stop api followed by docker start api?"
      ],
      "choices": [
        [
          "같은 컨테이너를 다시 시작",
          "The same container starts again"
        ],
        [
          "항상 새 이미지를 빌드",
          "A new image is always built"
        ],
        [
          "새 ID의 컨테이너를 생성",
          "A container with a new ID is created"
        ],
        [
          "쓰기 레이어를 항상 초기화",
          "The writable layer is always reset"
        ]
      ],
      "explanation": [
        "start는 기존 컨테이너를 재사용합니다.",
        "start reuses an existing container."
      ],
      "concept": "container-restart-state",
      "reference": "https://docs.docker.com/reference/cli/docker/container/run/"
    },
    {
      "prompt": [
        "볼륨 없이 /tmp/a를 쓴 컨테이너를 삭제하고 같은 이미지로 새로 만든다. 파일은?",
        "A container writes /tmp/a without a volume, is removed, then recreated from the same image. What happens to the file?"
      ],
      "choices": [
        [
          "새 컨테이너에는 없다",
          "It is absent from the new container"
        ],
        [
          "이미지에 자동 저장된다",
          "It is automatically saved in the image"
        ],
        [
          "레지스트리에서 복구된다",
          "It is restored from the registry"
        ],
        [
          "새 ID에 자동 복사된다",
          "It is automatically copied to the new ID"
        ]
      ],
      "explanation": [
        "쓰기 레이어는 해당 컨테이너와 함께 사라집니다.",
        "The writable layer disappears with that container."
      ],
      "concept": "container-remove-layer",
      "reference": "https://docs.docker.com/reference/cli/docker/container/run/"
    },
    {
      "prompt": [
        "docker exec api sh는 무엇을 하는가?",
        "What does docker exec api sh do?"
      ],
      "choices": [
        [
          "실행 중인 api 안에서 추가 프로세스 시작",
          "Starts an additional process inside running api"
        ],
        [
          "새 이미지 빌드",
          "Builds a new image"
        ],
        [
          "정지한 api를 자동 시작",
          "Automatically starts a stopped api"
        ],
        [
          "api를 이미지로 업로드",
          "Uploads api as an image"
        ]
      ],
      "explanation": [
        "exec는 실행 중인 컨테이너에서 명령을 실행합니다.",
        "exec runs a command in a running container."
      ],
      "concept": "container-exec",
      "reference": "https://docs.docker.com/reference/cli/docker/container/run/"
    },
    {
      "prompt": [
        "docker run --rm app:1의 프로세스가 끝나면?",
        "What happens when the process from docker run --rm app:1 exits?"
      ],
      "choices": [
        [
          "컨테이너가 자동 제거된다",
          "The container is automatically removed"
        ],
        [
          "이미지도 자동 제거된다",
          "The image is automatically removed too"
        ],
        [
          "동일 이미지 컨테이너가 모두 제거된다",
          "All containers from that image are removed"
        ],
        [
          "레지스트리 태그가 제거된다",
          "The registry tag is removed"
        ]
      ],
      "explanation": [
        "--rm은 이 컨테이너의 정리를 요청합니다.",
        "--rm requests cleanup of this container."
      ],
      "concept": "container-auto-remove",
      "reference": "https://docs.docker.com/reference/cli/docker/container/run/"
    },
    {
      "prompt": [
        "두 컨테이너가 각각 컨테이너 포트 80을 사용한다. 둘 다 같은 호스트 8080에 공개하면?",
        "Two containers each use internal port 80. What if both publish to the same host address and port 8080?"
      ],
      "choices": [
        [
          "두 번째 바인딩이 충돌한다",
          "The second binding conflicts"
        ],
        [
          "두 포트가 자동 합쳐진다",
          "The ports automatically merge"
        ],
        [
          "내부 포트가 81로 바뀐다",
          "The internal port changes to 81"
        ],
        [
          "이미지 태그가 바뀐다",
          "The image tag changes"
        ]
      ],
      "explanation": [
        "같은 호스트 주소와 포트는 동시에 중복 바인딩할 수 없습니다.",
        "The same host address and port cannot be bound twice concurrently."
      ],
      "concept": "container-port-collision",
      "reference": "https://docs.docker.com/reference/cli/docker/container/run/"
    },
    {
      "prompt": [
        "-e MODE=test로 만든 컨테이너에서 MODE를 읽으면?",
        "What does MODE contain in a container created with -e MODE=test?"
      ],
      "choices": [
        [
          "test",
          "test"
        ],
        [
          "항상 production",
          "Always production"
        ],
        [
          "이미지 태그 문자열",
          "The image tag"
        ],
        [
          "호스트 이름",
          "The host name"
        ]
      ],
      "explanation": [
        "명시한 환경 변수가 컨테이너 프로세스에 전달됩니다.",
        "The specified environment variable reaches the container process."
      ],
      "concept": "container-env",
      "reference": "https://docs.docker.com/reference/cli/docker/container/run/"
    },
    {
      "prompt": [
        "사용자 정의 bridge의 api가 db 컨테이너에 접속한다. 주소로 쓸 것은?",
        "api and db share a user-defined bridge network. Which host should api use for db?"
      ],
      "choices": [
        [
          "db",
          "db"
        ],
        [
          "localhost",
          "localhost"
        ],
        [
          "api",
          "api"
        ],
        [
          "0.0.0.0",
          "0.0.0.0"
        ]
      ],
      "explanation": [
        "같은 네트워크의 이름을 사용하고 localhost는 자기 자신입니다.",
        "Use the peer name; localhost refers to the caller itself."
      ],
      "concept": "container-peer-dns",
      "reference": "https://docs.docker.com/reference/cli/docker/container/run/"
    },
    {
      "prompt": [
        "docker logs api가 수집하는 기본 출력은?",
        "Which output does docker logs api normally show?"
      ],
      "choices": [
        [
          "컨테이너 프로세스의 stdout·stderr",
          "The container process's stdout and stderr"
        ],
        [
          "호스트의 모든 파일 변경",
          "All host filesystem changes"
        ],
        [
          "볼륨의 전체 파일 내용",
          "Every file in its volumes"
        ],
        [
          "레지스트리의 모든 로그인",
          "Every registry login"
        ]
      ],
      "explanation": [
        "파일에만 기록한 로그는 별도 전달 없이는 여기에 나오지 않습니다.",
        "Logs written only to files need separate forwarding."
      ],
      "concept": "container-log-output",
      "reference": "https://docs.docker.com/reference/cli/docker/container/run/"
    }
  ]
} satisfies AuthoredLesson;
