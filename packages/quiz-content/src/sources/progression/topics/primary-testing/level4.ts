import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "실제 연결과 실패 경계에서 통합 동작을 검증합니다.",
    "Verify integrated behavior at real boundaries and failure cases."
  ],
  "example": "HTTP request -> controller -> real test database -> response",
  "questions": [
    {
      "prompt": [
        "실제 DB와 저장소를 연결했다. 열 이름 오타를 잡으려면?",
        "A repository uses a real test DB. How should a column-name typo be verified?"
      ],
      "choices": [
        [
          "마이그레이션 후 실제 저장·조회 단언",
          "Migrate, then assert a real write and read"
        ],
        [
          "저장소 전체를 목으로 교체",
          "Mock the entire repository"
        ],
        [
          "SQL 문자열 길이만 검사",
          "Check SQL string length only"
        ],
        [
          "HTTP 상태만 항상 200으로 고정",
          "Always force HTTP status 200"
        ]
      ],
      "explanation": [
        "실제 스키마와 쿼리가 함께 실행돼야 불일치를 잡습니다.",
        "The real schema and query must run together."
      ],
      "concept": "integration-schema",
      "reference": "https://docs.nestjs.com/fundamentals/testing"
    },
    {
      "prompt": [
        "결제 API만 목이고 DB는 실제다. 이 테스트로 확인 가능한 것은?",
        "Only the payment API is mocked; the DB is real. What can this test verify?"
      ],
      "choices": [
        [
          "주문 저장 쿼리와 DB의 호환성",
          "Compatibility of the order query with the DB"
        ],
        [
          "결제사의 실제 응답 변경",
          "An actual provider response change"
        ],
        [
          "운영 결제 키의 유효성",
          "Validity of production payment keys"
        ],
        [
          "결제사 네트워크 지연",
          "Provider network latency"
        ]
      ],
      "explanation": [
        "실행한 구성 요소 사이의 연결만 직접 검증됩니다.",
        "Only boundaries involving running components are directly verified."
      ],
      "concept": "integration-mocked-limit",
      "reference": "https://docs.nestjs.com/fundamentals/testing"
    },
    {
      "prompt": [
        "실제 UNIQUE 제약 아래 같은 이메일로 동시에 가입한다. 검증할 결과는?",
        "Two signups concurrently use one email under a real UNIQUE constraint. What should be verified?"
      ],
      "choices": [
        [
          "한 건만 저장되고 다른 요청은 충돌 처리",
          "One row saved and the other request handled as a conflict"
        ],
        [
          "두 요청 모두 별도 계정 생성",
          "Both create separate accounts"
        ],
        [
          "저장 여부와 무관하게 둘 다 200",
          "Both return 200 regardless of storage"
        ],
        [
          "최종 행 수만 검사하고 응답은 무시",
          "Check only row count and ignore responses"
        ]
      ],
      "explanation": [
        "저장 제약과 API 오류 변환을 함께 검증합니다.",
        "Verify both the storage constraint and API error mapping."
      ],
      "concept": "integration-concurrency",
      "reference": "https://docs.nestjs.com/fundamentals/testing"
    },
    {
      "prompt": [
        "테스트 DB 컨테이너가 시작됐지만 연결은 거부된다. 실행 전 확인할 것은?",
        "A test DB container starts, but connections are refused. What should be checked before tests?"
      ],
      "choices": [
        [
          "DB 준비 상태와 마이그레이션 완료",
          "Database readiness and completed migrations"
        ],
        [
          "컨테이너 이름의 길이",
          "Container-name length"
        ],
        [
          "테스트 파일 정렬 순서",
          "Test file alphabetical order"
        ],
        [
          "빌드 캐시 크기",
          "Build-cache size"
        ]
      ],
      "explanation": [
        "프로세스 시작은 쿼리 준비 완료와 다릅니다.",
        "Process startup does not imply readiness for queries."
      ],
      "concept": "integration-readiness",
      "reference": "https://docs.nestjs.com/fundamentals/testing"
    },
    {
      "prompt": [
        "테스트 트랜잭션 밖의 워커가 데이터를 쓴다. 롤백 정리만으로 충분한가?",
        "A worker writes outside the test transaction. Is rollback-only cleanup sufficient?"
      ],
      "choices": [
        [
          "아니다. 외부 쓰기도 별도로 정리해야 한다",
          "No; writes outside it need separate cleanup"
        ],
        [
          "그렇다. 모든 연결이 자동 롤백된다",
          "Yes; all connections automatically roll back"
        ],
        [
          "그렇다. 워커 쓰기는 임시다",
          "Yes; worker writes are temporary"
        ],
        [
          "아니다. DB 테스트는 정리할 수 없다",
          "No; database tests cannot be cleaned up"
        ]
      ],
      "explanation": [
        "롤백은 해당 트랜잭션에 참여한 쓰기만 되돌립니다.",
        "Rollback covers only writes participating in that transaction."
      ],
      "concept": "integration-cleanup-boundary",
      "reference": "https://docs.nestjs.com/fundamentals/testing"
    },
    {
      "prompt": [
        "오류 응답에 내부 SQL이 노출되지 않아야 한다. 검증 방법은?",
        "An error response must not expose internal SQL. How should this be checked?"
      ],
      "choices": [
        [
          "실제 DB 오류를 유발하고 응답 본문 검사",
          "Trigger a real DB error and inspect the response body"
        ],
        [
          "정상 응답 상태만 검사",
          "Check only a success status"
        ],
        [
          "저장소 목의 호출 수만 검사",
          "Check only mock repository call count"
        ],
        [
          "오류 로그를 전부 비활성화",
          "Disable all error logs"
        ]
      ],
      "explanation": [
        "오류 경로의 직렬화 결과를 직접 확인해야 합니다.",
        "Inspect the serialized result on the actual error path."
      ],
      "concept": "integration-error-leak",
      "reference": "https://docs.nestjs.com/fundamentals/testing"
    },
    {
      "prompt": [
        "서버가 JSON 숫자를 문자열로 직렬화하는 버그를 잡으려면?",
        "How can a bug serializing a JSON number as a string be caught?"
      ],
      "choices": [
        [
          "HTTP 응답을 파싱해 값과 타입 단언",
          "Parse the HTTP response and assert value and type"
        ],
        [
          "서비스 반환 객체만 단언",
          "Assert only the service return object"
        ],
        [
          "컨트롤러 파일 크기 검사",
          "Check controller file size"
        ],
        [
          "DB 행 수만 단언",
          "Assert only the database row count"
        ]
      ],
      "explanation": [
        "전송 계층을 지나야 직렬화 결함을 관찰합니다.",
        "The request must cross serialization to reveal this defect."
      ],
      "concept": "integration-wire-type",
      "reference": "https://docs.nestjs.com/fundamentals/testing"
    },
    {
      "prompt": [
        "같은 DB를 쓰는 병렬 테스트가 서로의 행을 삭제한다. 격리 검증은?",
        "Parallel tests sharing a DB delete each other's rows. How should isolation be verified?"
      ],
      "choices": [
        [
          "별도 스키마나 고유 데이터로 병렬 재실행",
          "Rerun in parallel with separate schemas or unique data"
        ],
        [
          "재시도 횟수만 늘리기",
          "Only increase retries"
        ],
        [
          "어떤 테스트든 전체 테이블 비우기",
          "Let every test truncate all tables"
        ],
        [
          "단언 순서만 뒤집기",
          "Only reverse assertion order"
        ]
      ],
      "explanation": [
        "테스트 간 데이터 영역을 분리해 간섭을 없앱니다.",
        "Separate test data domains to remove interference."
      ],
      "concept": "integration-parallel-isolation",
      "reference": "https://docs.nestjs.com/fundamentals/testing"
    },
    {
      "prompt": [
        "만료된 토큰 요청이 DB 변경 없이 401이어야 한다. 필요한 검증은?",
        "An expired token request must return 401 without changing the DB. What checks are needed?"
      ],
      "choices": [
        [
          "응답과 DB 전후 상태 모두 검사",
          "Inspect the response and DB state before and after"
        ],
        [
          "응답 본문의 길이만 검사",
          "Check only response-body length"
        ],
        [
          "저장 후 401로 덮어쓰기",
          "Save first, then replace the response with 401"
        ],
        [
          "미들웨어 이름만 검사",
          "Check only the middleware name"
        ]
      ],
      "explanation": [
        "실패 상태와 부수 효과 부재를 함께 확인합니다.",
        "Verify both failure status and absence of side effects."
      ],
      "concept": "integration-auth-side-effect",
      "reference": "https://docs.nestjs.com/fundamentals/testing"
    },
    {
      "prompt": [
        "구버전 API 소비자가 새 서버를 쓴다. 누락 필드의 호환성을 어떻게 검증할까?",
        "An old API consumer calls a new server. How should missing-field compatibility be verified?"
      ],
      "choices": [
        [
          "구버전 요청을 실제 서버에 보내 계약 단언",
          "Send old-version requests to the real server and assert the contract"
        ],
        [
          "새 클라이언트만 목으로 실행",
          "Run only a mocked new client"
        ],
        [
          "서버 컴파일만 확인",
          "Check only server compilation"
        ],
        [
          "DB 용량만 비교",
          "Compare only DB capacity"
        ]
      ],
      "explanation": [
        "실제 경계에서 이전 계약을 실행해야 호환성을 알 수 있습니다.",
        "Exercise the earlier contract at the real boundary."
      ],
      "concept": "integration-backward-contract",
      "reference": "https://docs.nestjs.com/fundamentals/testing"
    }
  ]
} satisfies AuthoredLesson;
