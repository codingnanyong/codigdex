import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "빌드 입력·의존성·산출물을 구별합니다.",
    "Distinguish build inputs, dependencies and artifacts."
  ],
  "example": "checkout -> install locked dependencies -> build -> artifact",
  "questions": [
    {
      "prompt": [
        "TypeScript를 JavaScript로 변환하는 단계는?",
        "Which stage transforms TypeScript into JavaScript?"
      ],
      "choices": [
        [
          "빌드",
          "Build"
        ],
        [
          "배포 트래픽 전환",
          "Deployment traffic switch"
        ],
        [
          "롤백",
          "Rollback"
        ],
        [
          "운영 모니터링",
          "Production monitoring"
        ]
      ],
      "explanation": [
        "빌드는 소스를 실행·배포할 산출물로 변환합니다.",
        "A build converts source into runnable or deployable artifacts."
      ],
      "concept": "build-transform",
      "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
    },
    {
      "prompt": [
        "다음 중 빌드 산출물인 것은?",
        "Which is a build artifact?"
      ],
      "choices": [
        [
          "컴파일된 앱 번들",
          "A compiled app bundle"
        ],
        [
          "담당자 이메일",
          "An owner's email"
        ],
        [
          "배포 승인 댓글",
          "A deployment approval comment"
        ],
        [
          "운영 장애 티켓",
          "A production incident ticket"
        ]
      ],
      "explanation": [
        "번들은 빌드가 생성한 결과물입니다.",
        "The bundle is an output produced by the build."
      ],
      "concept": "build-artifact",
      "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
    },
    {
      "prompt": [
        "lockfile이 주로 기록하는 것은?",
        "What does a lockfile primarily record?"
      ],
      "choices": [
        [
          "해결된 의존성 버전",
          "Resolved dependency versions"
        ],
        [
          "운영 요청 수",
          "Production request counts"
        ],
        [
          "배포 승인자",
          "Deployment approvers"
        ],
        [
          "DB 백업 시각",
          "Database backup times"
        ]
      ],
      "explanation": [
        "의존성 해석 결과를 보존해 재설치를 일관되게 합니다.",
        "It preserves dependency resolution for consistent installation."
      ],
      "concept": "build-lockfile",
      "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
    },
    {
      "prompt": [
        "소스 체크아웃이 필요한 이유는?",
        "Why is source checkout needed?"
      ],
      "choices": [
        [
          "빌드할 커밋의 파일을 가져오기 위해",
          "To obtain files for the commit to build"
        ],
        [
          "모든 운영 서버를 재시작하기 위해",
          "To restart all production servers"
        ],
        [
          "실패한 배포를 승인하기 위해",
          "To approve failed deployments"
        ],
        [
          "접근 토큰을 발급하기 위해",
          "To issue access tokens"
        ]
      ],
      "explanation": [
        "러너는 빌드할 소스에 접근해야 합니다.",
        "The runner needs access to the source being built."
      ],
      "concept": "build-checkout",
      "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
    },
    {
      "prompt": [
        "빌드 캐시와 릴리스 산출물의 차이는?",
        "How does a build cache differ from a release artifact?"
      ],
      "choices": [
        [
          "캐시는 재사용으로 작업을 빠르게 하고 산출물은 배포 대상이다",
          "A cache speeds work through reuse; an artifact is the deployment output"
        ],
        [
          "캐시는 반드시 운영에 배포된다",
          "Caches must be deployed to production"
        ],
        [
          "산출물은 항상 임시 의존성뿐이다",
          "Artifacts are always only temporary dependencies"
        ],
        [
          "둘 다 승인 권한을 저장한다",
          "Both store approval privileges"
        ]
      ],
      "explanation": [
        "캐시는 최적화 수단이고 산출물은 실행할 결과입니다.",
        "A cache is an optimization; an artifact is a usable output."
      ],
      "concept": "build-cache-artifact",
      "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
    },
    {
      "prompt": [
        "빌드 환경의 도구 버전을 명시하는 이유는?",
        "Why specify build-tool versions?"
      ],
      "choices": [
        [
          "환경 차이에 따른 결과 변화를 줄이기 위해",
          "To reduce output variation caused by environment differences"
        ],
        [
          "컴파일을 생략하기 위해",
          "To skip compilation"
        ],
        [
          "테스트 실패를 숨기기 위해",
          "To hide test failures"
        ],
        [
          "트래픽을 분산하기 위해",
          "To distribute traffic"
        ]
      ],
      "explanation": [
        "같은 소스라도 도구 버전에 따라 결과가 달라질 수 있습니다.",
        "Tool versions can affect output even for unchanged source."
      ],
      "concept": "build-tool-version",
      "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
    },
    {
      "prompt": [
        "빌드 로그의 역할은?",
        "What is a build log used for?"
      ],
      "choices": [
        [
          "명령 실행과 오류 원인 확인",
          "Inspecting executed commands and errors"
        ],
        [
          "운영 데이터 영구 보관",
          "Permanently storing production data"
        ],
        [
          "배포 권한 자동 부여",
          "Automatically granting deployment access"
        ],
        [
          "레지스트리 자체 실행",
          "Running a registry itself"
        ]
      ],
      "explanation": [
        "로그는 빌드 진행과 실패의 증거입니다.",
        "Logs provide evidence of build progress and failure."
      ],
      "concept": "build-log",
      "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
    },
    {
      "prompt": [
        "빌드 중 필요한 비밀 토큰의 적절한 출처는?",
        "Where should a secret token needed during a build come from?"
      ],
      "choices": [
        [
          "권한이 제한된 비밀 저장소",
          "An access-controlled secret store"
        ],
        [
          "공개 소스 코드 상수",
          "A public source-code constant"
        ],
        [
          "산출물 이름",
          "The artifact name"
        ],
        [
          "공개 캐시 키",
          "A public cache key"
        ]
      ],
      "explanation": [
        "비밀은 일반 소스나 공개 식별자와 분리합니다.",
        "Secrets are kept separate from ordinary source and public identifiers."
      ],
      "concept": "build-secret-source",
      "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
    },
    {
      "prompt": [
        "CI 러너란?",
        "What is a CI runner?"
      ],
      "choices": [
        [
          "워크플로 명령을 실행하는 환경",
          "An environment that executes workflow commands"
        ],
        [
          "빌드한 앱의 사용자",
          "A user of the built app"
        ],
        [
          "승인된 릴리스 태그",
          "An approved release tag"
        ],
        [
          "운영 DB의 스키마",
          "A production database schema"
        ]
      ],
      "explanation": [
        "러너가 작업의 명령을 수행합니다.",
        "The runner performs job commands."
      ],
      "concept": "build-runner",
      "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
    },
    {
      "prompt": [
        "산출물을 커밋 SHA와 연결하는 목적은?",
        "Why associate an artifact with a commit SHA?"
      ],
      "choices": [
        [
          "어떤 소스에서 생성됐는지 추적",
          "To trace which source produced it"
        ],
        [
          "파일 크기를 자동 축소",
          "To automatically shrink its size"
        ],
        [
          "테스트를 자동 통과",
          "To automatically pass tests"
        ],
        [
          "운영 권한을 자동 확장",
          "To automatically expand production privileges"
        ]
      ],
      "explanation": [
        "소스와 결과물의 연결은 릴리스 추적에 필요합니다.",
        "Linking source and output supports release traceability."
      ],
      "concept": "build-provenance",
      "reference": "https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching"
    }
  ]
} satisfies AuthoredLesson;
