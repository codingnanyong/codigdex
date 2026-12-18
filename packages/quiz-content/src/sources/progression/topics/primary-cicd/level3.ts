import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작업 그래프·산출물·권한의 증거로 파이프라인 실패를 진단합니다.",
    "Diagnose pipeline failures using job graphs, artifacts and permissions."
  ],
  "example": "build -> tests -> release; release consumes the build artifact",
  "questions": [
    {
      "prompt": [
        "deploy에 needs: build만 있고 test는 병렬이다. 테스트 실패에도 배포됐다. 원인은?",
        "deploy needs only build; test runs in parallel. A test failure did not prevent deployment. Why?"
      ],
      "choices": [
        [
          "배포가 테스트 성공에 의존하지 않았다",
          "Deployment did not depend on test success"
        ],
        [
          "테스트 이름이 너무 길었다",
          "The test name was too long"
        ],
        [
          "빌드 캐시가 비어 있었다",
          "The build cache was empty"
        ],
        [
          "배포 파일이 압축됐다",
          "The deployment file was compressed"
        ]
      ],
      "explanation": [
        "필수 성공 조건을 작업 그래프에 연결해야 합니다.",
        "Required success conditions must be represented in the job graph."
      ],
      "concept": "pipeline-missing-edge",
      "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs"
    },
    {
      "prompt": [
        "build 작업 파일이 deploy 작업에 없다. 각각 별도 러너다. 원인은?",
        "Files from build are absent in deploy; each job uses a separate runner. Why?"
      ],
      "choices": [
        [
          "작업 간 산출물 전달이 없다",
          "No artifact transfer exists between jobs"
        ],
        [
          "같은 커밋을 사용할 수 없다",
          "Jobs cannot use the same commit"
        ],
        [
          "deploy가 반드시 먼저 실행된다",
          "deploy must always run first"
        ],
        [
          "파일명은 러너마다 바뀐다",
          "Filenames automatically change per runner"
        ]
      ],
      "explanation": [
        "별도 러너의 로컬 파일은 자동 공유되지 않습니다.",
        "Local files on separate runners are not automatically shared."
      ],
      "concept": "pipeline-artifact-transfer",
      "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs"
    },
    {
      "prompt": [
        "새 의존성을 추가했는데 오래된 캐시만 복원된다. 캐시 키에 무엇이 빠졌나?",
        "New dependencies were added, but an old cache is restored. What is missing from the cache key?"
      ],
      "choices": [
        [
          "lockfile 변경 식별자",
          "An identifier for lockfile changes"
        ],
        [
          "PR 작성자 이름",
          "The PR author's name"
        ],
        [
          "운영 서버 포트",
          "The production server port"
        ],
        [
          "테스트 결과 메시지",
          "The test result message"
        ]
      ],
      "explanation": [
        "의존성이 바뀌면 캐시 키도 달라져야 합니다.",
        "Dependency changes should affect cache identity."
      ],
      "concept": "pipeline-cache-key",
      "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs"
    },
    {
      "prompt": [
        "포크 PR에서만 비밀 값이 비어 있다. 가장 유력한 설명은?",
        "A secret is empty only in fork pull requests. What is the likely explanation?"
      ],
      "choices": [
        [
          "신뢰 경계 때문에 비밀이 제공되지 않는다",
          "The trust boundary withholds secrets"
        ],
        [
          "모든 PR은 반드시 비밀을 받는다",
          "Every PR must receive secrets"
        ],
        [
          "비밀 이름이 자동 번역됐다",
          "Secret names were translated automatically"
        ],
        [
          "빌드 산출물이 너무 크다",
          "The build artifact is too large"
        ]
      ],
      "explanation": [
        "외부 기여 코드는 제한된 권한으로 실행될 수 있습니다.",
        "External contributions can run with restricted privileges."
      ],
      "concept": "pipeline-fork-secrets",
      "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs"
    },
    {
      "prompt": [
        "deploy가 CI의 최신 산출물을 받아 다른 커밋을 배포했다. 원인은?",
        "deploy downloads the latest CI artifact and releases a different commit. What went wrong?"
      ],
      "choices": [
        [
          "실행·커밋별 산출물 식별이 빠졌다",
          "Artifact identity was not tied to the run and commit"
        ],
        [
          "산출물이 압축됐다",
          "The artifact was compressed"
        ],
        [
          "테스트 수가 짝수다",
          "The test count is even"
        ],
        [
          "로그에 시간대가 있다",
          "Logs include a time zone"
        ]
      ],
      "explanation": [
        "최신이라는 조건은 승인한 커밋과의 일치를 보장하지 않습니다.",
        "Latest does not imply the approved commit."
      ],
      "concept": "pipeline-wrong-artifact",
      "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs"
    },
    {
      "prompt": [
        "동일 브랜치의 느린 이전 배포가 새 배포 뒤 완료돼 덮어썼다. 원인은?",
        "An older slow deployment finishes after a newer one and overwrites it. Why?"
      ],
      "choices": [
        [
          "배포 동시성·순서 제어가 없다",
          "Deployment concurrency and ordering are uncontrolled"
        ],
        [
          "빌드가 너무 재현 가능하다",
          "Builds are too reproducible"
        ],
        [
          "테스트 로그가 너무 상세하다",
          "Test logs are too detailed"
        ],
        [
          "캐시 키에 SHA가 있다",
          "Cache keys include a SHA"
        ]
      ],
      "explanation": [
        "같은 환경의 실행을 직렬화하거나 오래된 실행을 차단해야 합니다.",
        "Serialize environment changes or prevent stale runs."
      ],
      "concept": "pipeline-stale-run",
      "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs"
    },
    {
      "prompt": [
        "필수 검사가 경로 필터 때문에 실행되지 않아 PR이 대기한다. 원인은?",
        "A required check never runs due to a path filter, leaving a PR pending. Why?"
      ],
      "choices": [
        [
          "필수 검사 정책과 트리거가 불일치한다",
          "Required-check policy and triggers disagree"
        ],
        [
          "테스트가 모두 성공했다",
          "Every test passed"
        ],
        [
          "러너 메모리가 무한하다",
          "Runner memory is unlimited"
        ],
        [
          "Git SHA가 변하지 않는다",
          "The Git SHA never changes"
        ]
      ],
      "explanation": [
        "필수로 요구한 검사가 생성되는 경로를 보장해야 합니다.",
        "Required checks need a reliable path to being created."
      ],
      "concept": "pipeline-trigger-gap",
      "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs"
    },
    {
      "prompt": [
        "API 호출이 403이고 토큰 권한이 contents: read뿐이다. 릴리스 생성 실패 원인은?",
        "Release creation returns 403; token permissions are only contents: read. Why?"
      ],
      "choices": [
        [
          "쓰기 권한이 없다",
          "Write permission is missing"
        ],
        [
          "태그가 너무 짧다",
          "The tag is too short"
        ],
        [
          "로그 시간이 빠르다",
          "The log clock is fast"
        ],
        [
          "산출물이 같은 이름이다",
          "Artifacts share a name"
        ]
      ],
      "explanation": [
        "작업 권한은 필요한 API 작업을 허용해야 합니다.",
        "Job permissions must authorize the required API operation."
      ],
      "concept": "pipeline-permission",
      "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs"
    },
    {
      "prompt": [
        "승인 뒤 배포 작업이 다시 소스를 빌드해 다른 패키지를 받았다. 결함은?",
        "After approval, deployment rebuilds source and resolves different packages. What is defective?"
      ],
      "choices": [
        [
          "승인 산출물 대신 재빌드 결과를 배포했다",
          "It deployed a rebuild instead of the approved artifact"
        ],
        [
          "승인이 빌드 전에 있었다는 것만 문제",
          "Only the timing of approval is wrong"
        ],
        [
          "테스트가 자동이었다",
          "Tests were automated"
        ],
        [
          "커밋이 기록됐다",
          "The commit was recorded"
        ]
      ],
      "explanation": [
        "한 번 만든 산출물을 승격해야 검증과 배포가 연결됩니다.",
        "Promote one built artifact to connect validation with delivery."
      ],
      "concept": "pipeline-rebuild-drift",
      "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs"
    },
    {
      "prompt": [
        "배포는 성공 표시인데 업로드 명령은 실패했다. 스크립트 마지막 echo는 성공했다. 원인은?",
        "Upload failed, but deployment is green; a final echo succeeded. Why?"
      ],
      "choices": [
        [
          "실패 종료 상태가 전파되지 않았다",
          "The failing exit status was not propagated"
        ],
        [
          "산출물이 자동 복구됐다",
          "The artifact was automatically recovered"
        ],
        [
          "에코가 업로드를 재시도했다",
          "echo retried the upload"
        ],
        [
          "서버가 자동 승인했다",
          "The server automatically approved it"
        ]
      ],
      "explanation": [
        "스크립트는 핵심 명령의 실패를 전체 실패로 전달해야 합니다.",
        "The script must propagate failures from critical commands."
      ],
      "concept": "pipeline-exit-propagation",
      "reference": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-jobs"
    }
  ]
} satisfies AuthoredLesson;
