import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "배포 전환·상태·호환성의 경계를 검증합니다.",
    "Verify deployment cutover, state and compatibility boundaries."
  ],
  "example": "deploy candidate -> readiness -> small traffic -> health checks -> expand",
  "questions": [
    {
      "prompt": [
        "새 인스턴스가 시작됐지만 DB 접속은 아직 안 된다. 트래픽 전환 전 검증은?",
        "New instances started but cannot yet reach the DB. What must be verified before cutover?"
      ],
      "choices": [
        [
          "의존성을 포함한 준비 상태",
          "Readiness including required dependencies"
        ],
        [
          "프로세스 ID 존재만",
          "Only that a process ID exists"
        ],
        [
          "이미지 이름만",
          "Only the image name"
        ],
        [
          "배포 시간만",
          "Only deployment time"
        ]
      ],
      "explanation": [
        "실행 중이라는 사실만으로 요청 처리가 가능한 것은 아닙니다.",
        "Running does not necessarily mean ready to serve requests."
      ],
      "concept": "deploy-readiness",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "카나리에 5%만 보냈는데 전체 지표는 정상이다. 추가 검증은?",
        "Only 5% of traffic reaches a canary; global metrics look normal. What else is needed?"
      ],
      "choices": [
        [
          "카나리와 대조군의 버전별 오류·지연 비교",
          "Compare errors and latency by canary versus control version"
        ],
        [
          "전체 평균만 재확인",
          "Only recheck the global mean"
        ],
        [
          "카나리 로그 삭제",
          "Delete canary logs"
        ],
        [
          "트래픽을 즉시 100%로 전환",
          "Immediately send 100% traffic"
        ]
      ],
      "explanation": [
        "전체 집계는 작은 집단의 실패를 희석할 수 있습니다.",
        "Global aggregates can dilute failures in a small cohort."
      ],
      "concept": "deploy-canary-cohort",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "구버전이 아직 읽는 DB 열을 새 배포가 삭제하려 한다. 검증 판단은?",
        "A deployment removes a column still read by old instances. What is the assessment?"
      ],
      "choices": [
        [
          "공존 기간의 호환성이 깨지므로 삭제를 미뤄야 한다",
          "It breaks coexistence compatibility, so removal must wait"
        ],
        [
          "새 버전만 통과하면 안전",
          "Safe if only the new version passes"
        ],
        [
          "열 삭제는 읽기에 영향 없다",
          "Column removal does not affect reads"
        ],
        [
          "로드밸런서가 SQL을 고친다",
          "The load balancer repairs SQL"
        ]
      ],
      "explanation": [
        "전환 중 두 버전이 모두 사용할 수 있는 스키마가 필요합니다.",
        "Both versions need a compatible schema during transition."
      ],
      "concept": "deploy-schema-coexist",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "블루·그린 전환 직후 일부 세션이 사라졌다. 확인할 경계는?",
        "Some sessions disappear after blue-green cutover. Which boundary needs verification?"
      ],
      "choices": [
        [
          "세션 저장소 공유·호환성",
          "Session-store sharing and compatibility"
        ],
        [
          "태그 길이",
          "Tag length"
        ],
        [
          "빌드 파일 정렬",
          "Build-file ordering"
        ],
        [
          "로그 줄바꿈",
          "Log line endings"
        ]
      ],
      "explanation": [
        "환경 교체 시 세션 상태의 접근성을 유지해야 합니다.",
        "Session state must remain accessible across environment replacement."
      ],
      "concept": "deploy-session",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "종료 중인 인스턴스의 진행 요청이 끊긴다. 검증할 배포 설정은?",
        "In-flight requests are cut off on terminating instances. Which behavior should be verified?"
      ],
      "choices": [
        [
          "트래픽 제외·요청 배출·종료 유예 시간",
          "Traffic removal, request draining and termination grace"
        ],
        [
          "단순 강제 종료 시간 단축",
          "Simply shorten forced termination"
        ],
        [
          "이미지 압축률",
          "Image compression ratio"
        ],
        [
          "빌드 캐시 개수",
          "Build-cache entry count"
        ]
      ],
      "explanation": [
        "새 요청 중단 후 기존 요청을 마칠 시간을 줘야 합니다.",
        "Stop new traffic and allow existing requests time to finish."
      ],
      "concept": "deploy-drain",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "DB 마이그레이션이 재실행될 수 있다. 확인할 성질은?",
        "A migration may execute again. Which property should be verified?"
      ],
      "choices": [
        [
          "중복 실행의 안전성과 버전 기록",
          "Safe repeat execution and migration version tracking"
        ],
        [
          "항상 같은 로그 바이트",
          "Always identical log bytes"
        ],
        [
          "모든 열이 문자열",
          "Every column being a string"
        ],
        [
          "파일명 길이만",
          "Only filename length"
        ]
      ],
      "explanation": [
        "중복 실행이 이미 적용한 변경을 손상시키지 않아야 합니다.",
        "Reexecution must not damage already-applied changes."
      ],
      "concept": "deploy-migration-repeat",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "카나리 오류는 낮지만 주문 쓰기가 누락된다. 필요한 검증은?",
        "Canary errors are low, but order writes are missing. What check is needed?"
      ],
      "choices": [
        [
          "실제 주문 결과와 데이터 무결성",
          "Actual order outcomes and data integrity"
        ],
        [
          "상태 코드 200 비율만",
          "Only the rate of status 200"
        ],
        [
          "CPU 사용률만",
          "Only CPU utilization"
        ],
        [
          "배포 단계 색만",
          "Only deployment step colors"
        ]
      ],
      "explanation": [
        "기술적 성공 신호와 업무 결과를 함께 봐야 합니다.",
        "Technical success signals need business-outcome verification."
      ],
      "concept": "deploy-business-check",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "새 설정이 잘못돼도 프로세스는 시작된다. 트래픽 전 검증은?",
        "A process starts despite invalid configuration. What should be verified before traffic?"
      ],
      "choices": [
        [
          "설정 유효성과 핵심 동작 스모크 검사",
          "Configuration validity and core-behavior smoke checks"
        ],
        [
          "컨테이너 이름만",
          "Only container name"
        ],
        [
          "서버 시작 로그만",
          "Only the startup log"
        ],
        [
          "이미지 크기만",
          "Only image size"
        ]
      ],
      "explanation": [
        "시작 성공은 설정이 의미상 올바르다는 증거가 아닙니다.",
        "Successful startup does not prove semantic configuration correctness."
      ],
      "concept": "deploy-config-smoke",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "배포 후 확인 요청이 캐시의 구버전 응답을 받는다. 검사 개선은?",
        "Post-deploy checks receive cached old-version responses. How should verification improve?"
      ],
      "choices": [
        [
          "버전 식별과 캐시 우회가 가능한 검사",
          "Checks that identify the version and bypass cache appropriately"
        ],
        [
          "캐시 응답만 신뢰",
          "Trust only the cached response"
        ],
        [
          "확인 요청을 없애기",
          "Remove verification requests"
        ],
        [
          "빌드 번호를 숨기기",
          "Hide the build identifier"
        ]
      ],
      "explanation": [
        "실제 새 인스턴스를 검증하는지 확인해야 합니다.",
        "Establish that the check reaches the new instance."
      ],
      "concept": "deploy-cache-check",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "트래픽을 받지 않는 워커도 새 버전이다. 배포 검증에 필요한 것은?",
        "Background workers were updated too, but receive no HTTP traffic. What verification is needed?"
      ],
      "choices": [
        [
          "작업 처리·재시도·큐 적체 검사",
          "Check job processing, retries and queue backlog"
        ],
        [
          "HTTP 홈 페이지만 검사",
          "Check only the HTTP home page"
        ],
        [
          "TLS 인증서 만료만 검사",
          "Check only TLS expiry"
        ],
        [
          "브라우저 화면 크기 검사",
          "Check browser viewport size"
        ]
      ],
      "explanation": [
        "비동기 구성 요소는 자체 작업 경로로 검증합니다.",
        "Verify asynchronous components through their own work paths."
      ],
      "concept": "deploy-worker-check",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    }
  ]
} satisfies AuthoredLesson;
