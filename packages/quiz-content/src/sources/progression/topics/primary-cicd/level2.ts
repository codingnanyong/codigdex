import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "자동 테스트의 종료 상태와 실행 조건을 적용합니다.",
    "Apply automated-test exit statuses and execution conditions."
  ],
  "example": "test exit 0 -> pass; test exit 1 -> fail",
  "questions": [
    {
      "prompt": [
        "테스트 명령이 종료 코드 1을 반환한다. 기본 단계 결과는?",
        "A test command exits with code 1. What is the default step result?"
      ],
      "choices": [
        [
          "실패",
          "Failure"
        ],
        [
          "성공",
          "Success"
        ],
        [
          "승인 대기",
          "Awaiting approval"
        ],
        [
          "예약 취소",
          "Schedule cancellation"
        ]
      ],
      "explanation": [
        "0이 아닌 종료 코드는 일반적으로 실패를 나타냅니다.",
        "A nonzero exit code normally indicates failure."
      ],
      "concept": "ci-test-exit",
      "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
    },
    {
      "prompt": [
        "test || true로 실행했고 테스트가 실패했다. 셸 단계 결과는?",
        "Tests fail under test || true. What does the shell step report?"
      ],
      "choices": [
        [
          "성공으로 가려질 수 있다",
          "The failure can be masked as success"
        ],
        [
          "항상 실패한다",
          "It always fails"
        ],
        [
          "빌드 파일이 삭제된다",
          "Build files are deleted"
        ],
        [
          "자동으로 롤백한다",
          "It automatically rolls back"
        ]
      ],
      "explanation": [
        "true가 성공을 반환해 실패 상태를 가립니다.",
        "true returns success and masks the failed command."
      ],
      "concept": "ci-test-masked",
      "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
    },
    {
      "prompt": [
        "테스트 작업이 실패했는데 continue-on-error: true다. 효과는?",
        "A test job uses continue-on-error: true and fails. What is the effect?"
      ],
      "choices": [
        [
          "워크플로가 그 실패를 허용하고 계속할 수 있다",
          "The workflow can tolerate that failure and continue"
        ],
        [
          "테스트가 실행되지 않는다",
          "Tests do not run"
        ],
        [
          "실패한 단언을 고친다",
          "Failed assertions are repaired"
        ],
        [
          "운영 배포를 항상 취소한다",
          "Production deployment is always canceled"
        ]
      ],
      "explanation": [
        "이 옵션은 실패를 허용하며 정확성을 고치지 않습니다.",
        "This option tolerates failure without fixing correctness."
      ],
      "concept": "ci-test-tolerance",
      "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
    },
    {
      "prompt": [
        "테스트가 필요한 환경 변수 없이 실행돼 시작부터 실패한다. 조치는?",
        "Tests fail at startup because a required environment variable is absent. What should happen?"
      ],
      "choices": [
        [
          "테스트용 값을 명시하고 재실행",
          "Provide an explicit test value and rerun"
        ],
        [
          "단언 기대값을 변경",
          "Change assertion expectations"
        ],
        [
          "종료 코드를 0으로 덮기",
          "Override the exit code to 0"
        ],
        [
          "실패 테스트 파일 삭제",
          "Delete the failing test file"
        ]
      ],
      "explanation": [
        "실행 전제 조건을 제공해야 실제 검증이 가능합니다.",
        "Execution prerequisites must be supplied before behavior can be checked."
      ],
      "concept": "ci-test-env",
      "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
    },
    {
      "prompt": [
        "OS 두 개와 런타임 세 버전의 전체 조합을 검사한다. 작업 수는?",
        "A full matrix tests two operating systems and three runtime versions. How many combinations run?"
      ],
      "choices": [
        [
          "6",
          "6"
        ],
        [
          "2",
          "2"
        ],
        [
          "3",
          "3"
        ],
        [
          "5",
          "5"
        ]
      ],
      "explanation": [
        "전체 조합은 2 곱하기 3입니다.",
        "The full cross product is 2 times 3."
      ],
      "concept": "ci-test-matrix",
      "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
    },
    {
      "prompt": [
        "실패한 테스트도 보고서를 남겨야 한다. 업로드 단계 조건은?",
        "Test reports must upload even after test failure. Which condition fits?"
      ],
      "choices": [
        [
          "always()",
          "always()"
        ],
        [
          "success()",
          "success()"
        ],
        [
          "테스트 성공일 때만",
          "Only when tests pass"
        ],
        [
          "배포 태그일 때만",
          "Only for deployment tags"
        ]
      ],
      "explanation": [
        "always 조건은 앞 단계 실패 후에도 보고서 수집을 허용합니다.",
        "An always condition allows collecting reports after prior failures."
      ],
      "concept": "ci-test-report",
      "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
    },
    {
      "prompt": [
        "테스트를 4개 shard로 나누고 모두 필수로 설정했다. 하나 실패하면?",
        "Tests use four required shards. What if one shard fails?"
      ],
      "choices": [
        [
          "전체 필수 검사는 실패",
          "The required check set fails"
        ],
        [
          "다수결로 통과",
          "It passes by majority vote"
        ],
        [
          "마지막 shard만 판단",
          "Only the final shard decides"
        ],
        [
          "첫 shard만 판단",
          "Only the first shard decides"
        ]
      ],
      "explanation": [
        "모든 필수 부분이 성공해야 전체 성공입니다.",
        "All required partitions must pass."
      ],
      "concept": "ci-test-shards",
      "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
    },
    {
      "prompt": [
        "테스트가 로컬 시간대에 의존한다. CI 결과를 UTC 기준으로 맞추려면?",
        "Tests depend on local time zone. How should CI behavior be made explicitly UTC-based?"
      ],
      "choices": [
        [
          "지원되는 방식으로 TZ=UTC를 지정하고 날짜 기대값 확인",
          "Set TZ=UTC where supported and verify date expectations"
        ],
        [
          "테스트 이름에 UTC 추가",
          "Add UTC to test names"
        ],
        [
          "실패 결과를 캐시",
          "Cache failing results"
        ],
        [
          "타임아웃을 줄이기",
          "Reduce the timeout"
        ]
      ],
      "explanation": [
        "시간대 설정과 기대 동작을 함께 일치시켜야 합니다.",
        "Align time-zone configuration with expected behavior."
      ],
      "concept": "ci-test-timezone",
      "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
    },
    {
      "prompt": [
        "2분 내 끝나야 하는 검사에 10분 timeout을 둔다. 무엇이 보장되는가?",
        "A check is expected to finish in two minutes but has a ten-minute timeout. What is guaranteed by that timeout?"
      ],
      "choices": [
        [
          "10분을 넘기면 중단 대상이 된다",
          "It becomes eligible for termination after ten minutes"
        ],
        [
          "항상 2분 안에 끝난다",
          "It always finishes within two minutes"
        ],
        [
          "모든 단언이 통과한다",
          "Every assertion passes"
        ],
        [
          "환경 차이가 사라진다",
          "Environment differences disappear"
        ]
      ],
      "explanation": [
        "timeout은 상한을 제어하며 목표 성능을 증명하지 않습니다.",
        "A timeout bounds execution rather than proving target performance."
      ],
      "concept": "ci-test-timeout",
      "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
    },
    {
      "prompt": [
        "브라우저 테스트 전에 서버를 백그라운드 실행했다. 요청 실패를 피할 다음 단계는?",
        "A server starts in the background before browser tests. What should happen next to avoid startup races?"
      ],
      "choices": [
        [
          "준비 상태를 기다린 뒤 테스트",
          "Wait for readiness, then test"
        ],
        [
          "고정 0초 대기",
          "Wait a fixed zero seconds"
        ],
        [
          "브라우저 단언 제거",
          "Remove browser assertions"
        ],
        [
          "서버 로그 무시",
          "Ignore server logs"
        ]
      ],
      "explanation": [
        "프로세스 생성과 서비스 준비는 다른 사건입니다.",
        "Process creation and service readiness are different events."
      ],
      "concept": "ci-test-ready",
      "reference": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax"
    }
  ]
} satisfies AuthoredLesson;
