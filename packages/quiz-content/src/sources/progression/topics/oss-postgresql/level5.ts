import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "PostgreSQL 제약을 통합해 계획하고 검증한다.",
    "Plan and verify PostgreSQL under combined constraints."
  ],
  "example": "test transaction retries and restoration in an isolated environment",
  "questions": [
    {
      "prompt": [
        "두 계좌 이체는 합계 잔액 보존·잔액 음수 금지·응답 유실 재시도를 모두 만족해야 한다. 설계는?\n\nConcurrent transfers can lock the same accounts in opposite order.",
        "Transfers must preserve total balance, prevent negative balances, and tolerate a lost-response retry. Which design fits?\n\nConcurrent transfers can lock the same accounts in opposite order."
      ],
      "choices": [
        [
          "정렬된 계좌 잠금·원자 트랜잭션·잔액 제약·고유 업무 키와 전체 재시도",
          "Ordered account locks, one transaction, balance constraints, unique operation key, and whole-transaction retries"
        ],
        [
          "각 UPDATE를 별도 자동 커밋",
          "Autocommit each UPDATE separately"
        ],
        [
          "클라이언트 검사 후 잠금 생략",
          "Check only on the client and omit locks"
        ],
        [
          "응답 유실 때 새 ID로 재이체",
          "Use a new transfer ID after a lost response"
        ]
      ],
      "explanation": [
        "원자성·업무 제약·잠금 순서·멱등성은 서로 다른 실패를 다룹니다.",
        "Atomicity, business constraints, lock order, and idempotency address different failures."
      ],
      "concept": "postgresql-l5-q1",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "쓰기 서비스가 계속되는 큰 테이블에 인덱스를 추가한다. 장시간 쓰기 차단과 실패 잔여물도 피하려면?\n\nA staging copy can reproduce load; operational rollback must be possible.",
        "A large table serves continuous writes while an index is added. Which plan addresses write blocking and failure residue?\n\nA staging copy can reproduce load; operational rollback must be possible."
      ],
      "choices": [
        [
          "동시 생성 제약·잠금·부하를 확인하고 실패한 invalid 인덱스 정리와 질의 효과를 검증",
          "Check concurrent-build restrictions, locks, and load; verify invalid-index cleanup and query benefit"
        ],
        [
          "운영 트랜잭션 안에서 CONCURRENTLY를 무조건 실행",
          "Always run CONCURRENTLY inside a transaction block"
        ],
        [
          "인덱스 이름만 먼저 생성",
          "Only create an index name"
        ],
        [
          "운영 쓰기를 영구 중단",
          "Permanently stop production writes"
        ]
      ],
      "explanation": [
        "동시 생성도 제약과 비용이 있습니다. 성공 효과뿐 아니라 실패 후 상태를 검증해야 합니다.",
        "Concurrent builds still have restrictions and costs. Verify failure state as well as successful benefit."
      ],
      "concept": "postgresql-l5-q2",
      "reference": "https://www.postgresql.org/docs/current/sql-createindex.html"
    },
    {
      "prompt": [
        "인덱스 후보 A는 읽기를 줄이지만 쓰기를 늘린다. 어떤 후보가 주어진 운영 기준을 만족하는가?\n\nGate: read p95<=80ms AND write p95<=30ms\nA: read=40, write=45\nB: read=75, write=25\nC: read=95, write=20\nD: read=70, write=35",
        "Index candidate A improves reads but increases write cost. Which candidate satisfies the operating gates?\n\nGate: read p95<=80ms AND write p95<=30ms\nA: read=40, write=45\nB: read=75, write=25\nC: read=95, write=20\nD: read=70, write=35"
      ],
      "choices": [
        [
          "B",
          "B"
        ],
        [
          "A",
          "A"
        ],
        [
          "C",
          "C"
        ],
        [
          "D",
          "D"
        ]
      ],
      "explanation": [
        "두 기준을 동시에 통과하는 것은 B뿐입니다. 읽기 개선만으로 채택하면 쓰기 기준을 위반합니다.",
        "Only B meets both gates. Read improvement alone does not justify a write-latency violation."
      ],
      "concept": "postgresql-l5-q3",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "백업 파일은 있지만 목표 RPO 10분·RTO 30분을 입증하지 못했다. 실제 인수 시험은?\n\nBackups and required recovery records can be restored in an isolated environment.",
        "Backup files exist but RPO 10 minutes and RTO 30 minutes are unproven. What is the acceptance test?\n\nBackups and required recovery records can be restored in an isolated environment."
      ],
      "choices": [
        [
          "격리 복구를 수행해 최신 복구 시점·소요 시간·업무 일관성을 측정",
          "Perform an isolated restore and measure recoverable point, duration, and business consistency"
        ],
        [
          "파일 크기와 생성 시각만 확인",
          "Only inspect file size and timestamp"
        ],
        [
          "압축 성공만 확인",
          "Only verify successful compression"
        ],
        [
          "운영 DB 이름을 백업 이름과 동일하게 변경",
          "Only rename the production database"
        ]
      ],
      "explanation": [
        "백업 생성 성공과 복구 목표 충족은 다릅니다. 실제 복구와 업무 결과로 측정해야 합니다.",
        "Backup creation and recovery-goal compliance differ. Measure an actual restoration and its business results."
      ],
      "concept": "postgresql-l5-q4",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "복제 지연은 최대 5초이고 주문 직후 화면에는 자기 주문이 즉시 보여야 한다. 읽기 라우팅은?\n\nCatalog browsing tolerates five seconds of staleness; order confirmation does not.",
        "Replica lag can reach five seconds, but users must see their own order immediately after writing. Which read routing fits?\n\nCatalog browsing tolerates five seconds of staleness; order confirmation does not."
      ],
      "choices": [
        [
          "주문 확인은 필요한 일관성을 보장하는 경로, 허용 가능한 조회만 replica로 분리하고 지연을 시험",
          "Use a consistency-preserving path for confirmation, replicas for tolerant reads, and test lag"
        ],
        [
          "모든 읽기를 무조건 replica로",
          "Route every read to a replica"
        ],
        [
          "UI에 성공만 미리 표시",
          "Only pre-display success in the UI"
        ],
        [
          "복제 지연을 항상 0으로 가정",
          "Always assume zero replica lag"
        ]
      ],
      "explanation": [
        "데이터의 일관성 요구에 따라 읽기 경로를 나눠야 합니다.",
        "Choose read paths according to consistency requirements."
      ],
      "concept": "postgresql-l5-q5",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "분석가는 비식별 열만 조회하고 앱은 제한된 개인 정보 갱신이 필요하다. 최소 권한 인수 시험은?\n\nUse separate roles; direct SQL access is possible.",
        "Analysts may query de-identified columns while the app needs limited personal-data writes. Which least-privilege acceptance test fits?\n\nUse separate roles; direct SQL access is possible."
      ],
      "choices": [
        [
          "각 역할의 허용 열·쓰기 범위와 금지된 원문·권한 상승 요청을 시험",
          "Test each role's allowed columns/writes and denied raw-data/privilege-escalation requests"
        ],
        [
          "관리자 계정으로 SELECT만 실행",
          "Run SELECT only as administrator"
        ],
        [
          "같은 슈퍼유저 암호 공유",
          "Share one superuser password"
        ],
        [
          "대시보드에서 열 숨김만 확인",
          "Only verify hidden dashboard columns"
        ]
      ],
      "explanation": [
        "계정 분리는 실제 SQL 권한 검사로 검증해야 합니다. UI 표시 제한만으로 보호되지 않습니다.",
        "Separate identities must be verified through actual SQL authorization, not UI hiding."
      ],
      "concept": "postgresql-l5-q6",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "API 인스턴스 20개가 pool=50을 가지며 DB의 앱 연결 예산은 400이다. 피크·유출을 함께 다루는 계획은?\n\nWorst-case current demand=1000 connections; some requests may hold connections indefinitely.",
        "Twenty API instances each use pool=50 while the database allows 400 application connections. Which plan handles peaks and leaks?\n\nWorst-case current demand=1000 connections; some requests may hold connections indefinitely."
      ],
      "choices": [
        [
          "전체 연결 예산을 분배하고 대기·실행 제한과 반환·누수 감시를 부하 시험",
          "Allocate the global connection budget and load-test waiting/execution bounds, release, and leak monitoring"
        ],
        [
          "각 pool을 더 크게 설정",
          "Increase each pool further"
        ],
        [
          "인스턴스별 설정만 따로 최적화",
          "Optimize each instance independently"
        ],
        [
          "연결 오류를 모두 성공으로 처리",
          "Treat connection failures as success"
        ]
      ],
      "explanation": [
        "인스턴스별 한도 합이 전체 예산을 넘습니다. 제한뿐 아니라 회수와 대기 동작도 검증해야 합니다.",
        "Per-instance limits exceed the global budget. Verify release and waiting behavior as well as caps."
      ],
      "concept": "postgresql-l5-q7",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "외부 ID는 NULL을 허용하지만 값이 있으면 유일해야 한다. 기존 데이터에 중복과 NULL이 있다. 이행 계획은?\n\nMultiple NULL rows are permitted by the business contract; duplicate non-null IDs are forbidden.",
        "An external ID may be NULL but must be unique when present. Existing data contains duplicates and NULLs. Which migration fits?\n\nMultiple NULL rows are permitted by the business contract; duplicate non-null IDs are forbidden."
      ],
      "choices": [
        [
          "비NULL 중복을 대사·해결하고 NULL 정책에 맞는 고유 제약을 적용·경쟁 삽입 시험",
          "Resolve non-null duplicates, apply uniqueness matching the null policy, and test concurrent inserts"
        ],
        [
          "모든 NULL도 한 행만 남김",
          "Retain only one NULL row"
        ],
        [
          "클라이언트 조회만으로 고유성 보장",
          "Ensure uniqueness only through a client lookup"
        ],
        [
          "중복이 있으니 검증 영구 제거",
          "Remove validation permanently because duplicates exist"
        ]
      ],
      "explanation": [
        "데이터 정리·명시적 NULL 의미·동시 쓰기 제약을 함께 설계해야 합니다.",
        "Combine data reconciliation, explicit null semantics, and concurrent-write enforcement."
      ],
      "concept": "postgresql-l5-q8",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "prompt": [
        "두 배치가 같은 행들을 반대 순서로 잠그며 deadlock이 난다. 데이터 보존과 재시도를 고려한 수정은?\n\nEach batch must update several related rows atomically.",
        "Two batches lock the same rows in reverse order and deadlock. Which correction preserves data and supports retries?\n\nEach batch must update several related rows atomically."
      ],
      "choices": [
        [
          "공통 잠금 순서·짧은 트랜잭션·전체 재시도와 중복 효과 방지를 시험",
          "Use common lock order, short transactions, whole retries, and duplicate-effect protection"
        ],
        [
          "모든 잠금 제거",
          "Remove all locking"
        ],
        [
          "실패한 마지막 문장만 무조건 반복",
          "Always repeat only the final statement"
        ],
        [
          "원자성을 위해 타임아웃을 무한대로",
          "Use infinite timeouts for atomicity"
        ]
      ],
      "explanation": [
        "교착 감소와 피해 트랜잭션의 안전한 재실행을 함께 처리해야 합니다.",
        "Address both deadlock reduction and safe re-execution of the victim transaction."
      ],
      "concept": "postgresql-l5-q9",
      "reference": "https://www.postgresql.org/docs/current/"
    },
    {
      "prompt": [
        "새 필수 열을 도입하면서 구 앱 쓰기와 롤백 창을 유지해야 한다. 릴리스 순서는?\n\nBackfill takes two hours; old apps cannot send the new field yet.",
        "A new required column is introduced while old-client writes and the rollback window must remain supported. Which release sequence fits?\n\nBackfill takes two hours; old apps cannot send the new field yet."
      ],
      "choices": [
        [
          "호환 확장·검증 가능한 backfill·소비자 전환 후 복구 창을 지키며 제약 강화",
          "Expand compatibly, verify backfill, migrate consumers, then tighten constraints respecting the recovery window"
        ],
        [
          "즉시 NOT NULL 강제 후 구 앱 수정",
          "Enforce NOT NULL immediately, then fix old apps"
        ],
        [
          "모든 과거 행 삭제",
          "Delete every historical row"
        ],
        [
          "열 추가 없이 타입만 단언",
          "Only assert a type without adding the column"
        ]
      ],
      "explanation": [
        "지원 중인 쓰기·과거 데이터·복구 버전을 함께 유지하는 순서가 필요합니다.",
        "Sequence the change to preserve supported writers, historical data, and recovery versions together."
      ],
      "concept": "postgresql-l5-q10",
      "reference": "https://www.postgresql.org/docs/current/"
    }
  ]
} satisfies AuthoredLesson;
