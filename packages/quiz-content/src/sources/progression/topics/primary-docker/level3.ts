import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Dockerfile 빌드 실패와 캐시·컨텍스트 문제를 진단합니다.",
    "Diagnose Dockerfile failures involving cache and build context."
  ],
  "example": "FROM node:22\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .",
  "questions": [
    {
      "prompt": [
        "COPY ../secret.txt /app/가 실패한다. 빌드 컨텍스트는 현재 폴더다. 이유는?",
        "COPY ../secret.txt /app/ fails with the current folder as build context. Why?"
      ],
      "choices": [
        [
          "파일이 컨텍스트 밖에 있다",
          "The file is outside the build context"
        ],
        [
          "WORKDIR가 너무 짧다",
          "WORKDIR is too short"
        ],
        [
          "COPY는 JSON만 지원한다",
          "COPY supports only JSON"
        ],
        [
          "레이어가 이미 세 개다",
          "There are already three layers"
        ]
      ],
      "explanation": [
        "COPY는 빌드에 전달된 컨텍스트의 파일을 사용합니다.",
        "COPY reads files supplied in the build context."
      ],
      "concept": "dockerfile-context",
      "reference": "https://docs.docker.com/build/building/best-practices/"
    },
    {
      "prompt": [
        "소스 한 줄 변경마다 npm ci가 다시 돈다. 앞에 COPY . .가 있다. 원인은?",
        "npm ci reruns after every source edit; COPY . . comes first. Why?"
      ],
      "choices": [
        [
          "의존성 설치 이전 레이어가 무효화됐다",
          "A layer before dependency installation was invalidated"
        ],
        [
          "npm ci는 캐시할 수 없다",
          "npm ci can never be cached"
        ],
        [
          "CMD가 매번 빌드된다",
          "CMD is rebuilt each time"
        ],
        [
          "포트 공개가 캐시를 지운다",
          "Publishing ports clears cache"
        ]
      ],
      "explanation": [
        "앞선 COPY의 변경이 후속 설치 레이어에 영향을 줍니다.",
        "Changes to an earlier COPY invalidate later installation layers."
      ],
      "concept": "dockerfile-cache-order",
      "reference": "https://docs.docker.com/build/building/best-practices/"
    },
    {
      "prompt": [
        "node_modules와 .git 때문에 컨텍스트 전송이 크다. 빠진 설정은?",
        "node_modules and .git make context transfer large. What is missing?"
      ],
      "choices": [
        [
          ".dockerignore",
          ".dockerignore"
        ],
        [
          ".npmrc의 registry",
          "The registry in .npmrc"
        ],
        [
          "EXPOSE",
          "EXPOSE"
        ],
        [
          "HEALTHCHECK",
          "HEALTHCHECK"
        ]
      ],
      "explanation": [
        ".dockerignore는 빌드에 보낼 파일을 제외합니다.",
        ".dockerignore excludes files from the build context."
      ],
      "concept": "dockerfile-ignore",
      "reference": "https://docs.docker.com/build/building/best-practices/"
    },
    {
      "prompt": [
        "빌드에는 컴파일러가 필요하지만 런타임에도 남아 이미지가 크다. 원인은?",
        "A compiler needed only for building remains in a large runtime image. What is the missing design?"
      ],
      "choices": [
        [
          "빌드·실행 단계 분리",
          "Separation of build and runtime stages"
        ],
        [
          "더 큰 베이스 선택",
          "Choosing a larger base"
        ],
        [
          "포트 번호 변경",
          "Changing the port number"
        ],
        [
          "컨테이너 이름 고정",
          "Fixing the container name"
        ]
      ],
      "explanation": [
        "멀티 스테이지로 결과물만 최종 이미지에 옮길 수 있습니다.",
        "Multi-stage builds copy only artifacts into the final image."
      ],
      "concept": "dockerfile-multistage",
      "reference": "https://docs.docker.com/build/building/best-practices/"
    },
    {
      "prompt": [
        "RUN export MODE=prod 다음 RUN echo $MODE가 비었다. 이유는?",
        "RUN export MODE=prod is followed by RUN echo $MODE, which is empty. Why?"
      ],
      "choices": [
        [
          "별도 RUN의 셸 환경은 이어지지 않는다",
          "Shell environment changes do not persist across RUN steps"
        ],
        [
          "Docker는 환경 변수를 지원하지 않는다",
          "Docker does not support environment variables"
        ],
        [
          "echo가 숫자만 출력한다",
          "echo prints only numbers"
        ],
        [
          "MODE는 항상 읽기 전용이다",
          "MODE is always read-only"
        ]
      ],
      "explanation": [
        "지속할 환경 변수는 ENV 등으로 지정해야 합니다.",
        "Use ENV or an equivalent mechanism for persistent environment configuration."
      ],
      "concept": "dockerfile-run-env",
      "reference": "https://docs.docker.com/build/building/best-practices/"
    },
    {
      "prompt": [
        "EXPOSE 80을 썼지만 호스트 80으로 접속 안 된다. 원인은?",
        "EXPOSE 80 exists, but host port 80 is unreachable. Why?"
      ],
      "choices": [
        [
          "EXPOSE만으로 호스트 포트를 공개하지 않는다",
          "EXPOSE alone does not publish a host port"
        ],
        [
          "EXPOSE가 방화벽을 모두 막는다",
          "EXPOSE blocks all firewalls"
        ],
        [
          "포트는 이미지 태그로만 설정한다",
          "Ports are set only through image tags"
        ],
        [
          "80은 컨테이너에서 금지된다",
          "Port 80 is forbidden in containers"
        ]
      ],
      "explanation": [
        "호스트 공개에는 실행 시 포트 매핑이 필요합니다.",
        "Publishing requires runtime port mapping."
      ],
      "concept": "dockerfile-expose",
      "reference": "https://docs.docker.com/build/building/best-practices/"
    },
    {
      "prompt": [
        "빌드 ARG로 넣은 토큰이 이미지 기록에 남았다. 설계 문제는?",
        "A token supplied through a build ARG appears in image metadata. What is wrong?"
      ],
      "choices": [
        [
          "비밀 전달에 ARG를 사용했다",
          "ARG was used to pass a secret"
        ],
        [
          "COPY가 너무 늦다",
          "COPY is too late"
        ],
        [
          "CMD가 배열이다",
          "CMD uses an array"
        ],
        [
          "WORKDIR가 절대 경로다",
          "WORKDIR is absolute"
        ]
      ],
      "explanation": [
        "비밀은 빌드 secret mount 같은 전용 수단으로 전달합니다.",
        "Use a dedicated facility such as build secret mounts."
      ],
      "concept": "dockerfile-secret-arg",
      "reference": "https://docs.docker.com/build/building/best-practices/"
    },
    {
      "prompt": [
        "한 레이어에 비밀 파일을 COPY하고 다음 RUN에서 삭제했다. 여전히 유출 가능한 이유는?",
        "A secret is copied in one layer and deleted in the next. Why can it still leak?"
      ],
      "choices": [
        [
          "이전 레이어에 내용이 남는다",
          "Its content remains in an earlier layer"
        ],
        [
          "삭제가 항상 실패한다",
          "Deletion always fails"
        ],
        [
          "이미지는 파일을 압축하지 않는다",
          "Images never compress files"
        ],
        [
          "레지스트리가 원본 소스를 수집한다",
          "The registry collects source automatically"
        ]
      ],
      "explanation": [
        "뒤 레이어 삭제는 과거 레이어의 바이트를 지우지 않습니다.",
        "A later deletion does not erase bytes from an earlier layer."
      ],
      "concept": "dockerfile-secret-layer",
      "reference": "https://docs.docker.com/build/building/best-practices/"
    },
    {
      "prompt": [
        "비루트 USER로 바꾼 뒤 /app/cache 쓰기가 거부된다. 원인은?",
        "After switching to a non-root USER, writes to /app/cache are denied. Why?"
      ],
      "choices": [
        [
          "대상 디렉터리 소유권·권한이 맞지 않는다",
          "Directory ownership or permissions do not fit the user"
        ],
        [
          "비루트는 네트워크만 쓸 수 있다",
          "Non-root users can only use networks"
        ],
        [
          "CMD가 없어서다",
          "CMD is missing"
        ],
        [
          "이미지 다이제스트가 바뀌어서다",
          "The image digest changed"
        ]
      ],
      "explanation": [
        "프로세스 사용자에게 쓰기 권한이 있어야 합니다.",
        "The process user needs write permission."
      ],
      "concept": "dockerfile-user-permissions",
      "reference": "https://docs.docker.com/build/building/best-practices/"
    },
    {
      "prompt": [
        "COPY --from=build /out/app /app이 경로 없음으로 실패했다. 먼저 조사할 것은?",
        "COPY --from=build /out/app /app fails because the path is absent. What should be inspected first?"
      ],
      "choices": [
        [
          "build 단계의 실제 출력 경로",
          "The actual artifact path in the build stage"
        ],
        [
          "호스트의 8080 포트",
          "Host port 8080"
        ],
        [
          "레지스트리 로그인 만료",
          "Registry login expiry"
        ],
        [
          "실행 컨테이너 로그 회전",
          "Runtime log rotation"
        ]
      ],
      "explanation": [
        "단계 간 복사는 원본 단계의 파일 경로를 사용합니다.",
        "Cross-stage COPY reads the source stage's filesystem."
      ],
      "concept": "dockerfile-stage-path",
      "reference": "https://docs.docker.com/build/building/best-practices/"
    }
  ]
} satisfies AuthoredLesson;
