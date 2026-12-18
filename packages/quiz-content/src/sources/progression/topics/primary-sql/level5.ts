import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "트랜잭션 기록관이 길을 막고 있어요. 동시성, 실패, 운영 제약을 함께 따져 실행 가능한 계획과 검증 방법을 고르세요.",
    "Transaction Archivist blocks the path. Weigh concurrency, failure and operational constraints together, then choose an actionable plan and its verification."
  ],
  "example": "-- Assume PostgreSQL, READ COMMITTED unless stated\nBEGIN;\nUPDATE accounts SET balance = balance - 100\n WHERE id = 1 AND balance >= 100;   -- UPDATE 0 or UPDATE 1\n-- if UPDATE 1:\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;   -- otherwise ROLLBACK",
  "questions": [
    {
      "prompt": [
        "계좌 1→2 이체: 잔액이 음수가 되면 안 되고, 동시 출금이 있으며, 출금과 입금은 함께 반영되거나 함께 취소돼야 한다. 맞는 계획은?",
        "Transfer from account 1 to 2: balances must never go negative, withdrawals run concurrently, and debit and credit must apply together or not at all. Which plan is right?"
      ],
      "choices": [
        [
          "한 트랜잭션에서 WHERE balance >= 100 조건부 차감, 1행 갱신일 때만 입금 후 COMMIT, 아니면 ROLLBACK. 동시 출금 테스트로 확인",
          "In one transaction, debit with WHERE balance >= 100; credit and COMMIT only if 1 row updated, else ROLLBACK. Verify with concurrent withdrawals"
        ],
        [
          "앱에서 잔액을 SELECT로 확인한 뒤 자동 커밋 UPDATE 두 번을 실행",
          "SELECT the balance in the app, then run two autocommit UPDATEs"
        ],
        [
          "차감과 입금을 별도 트랜잭션으로 나누고 입금만 재시도",
          "Run debit and credit as separate transactions and retry only the credit"
        ],
        [
          "READ UNCOMMITTED로 낮춰 가장 최신 잔액을 읽고 차감",
          "Lower to READ UNCOMMITTED to read the newest balance, then debit"
        ]
      ],
      "explanation": [
        "조건부 UPDATE는 동시 갱신이 있으면 기다렸다가 갱신된 행으로 조건을 다시 평가하므로 이중 출금을 막습니다. 앱에서 읽고 쓰면 사이에 끼어들 수 있고, 트랜잭션을 나누면 원자성이 깨지며, PostgreSQL의 READ UNCOMMITTED는 READ COMMITTED처럼 동작합니다.",
        "A conditional UPDATE waits for a concurrent update and re-checks its condition on the updated row, preventing double withdrawals. Read-then-write in the app races, split transactions lose atomicity, and READ UNCOMMITTED behaves like READ COMMITTED in PostgreSQL."
      ],
      "concept": "txn-guarded-transfer",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html#XACT-READ-COMMITTED"
    },
    {
      "prompt": [
        "1→2 이체와 2→1 이체가 동시에 돌면 가끔 deadlock detected 오류가 난다. 이체는 계속 원자적이어야 한다. 맞는 계획은?",
        "Transfers 1→2 and 2→1 running together sometimes fail with deadlock detected. Transfers must stay atomic. Which plan is right?"
      ],
      "choices": [
        [
          "모든 이체가 id가 작은 계좌부터 갱신하게 하고, 교착 오류 시 트랜잭션 전체를 재시도. 반대 방향 이체를 동시에 돌려 확인",
          "Make every transfer update the lower id first, retry the whole transaction on a deadlock error, and verify with opposite transfers in parallel"
        ],
        [
          "격리 수준만 SERIALIZABLE로 올리고 재시도는 하지 않는다",
          "Only raise isolation to SERIALIZABLE, with no retry"
        ],
        [
          "deadlock_timeout을 크게 늘린다",
          "Raise deadlock_timeout a lot"
        ],
        [
          "두 UPDATE를 각각 별도 트랜잭션으로 실행한다",
          "Run each UPDATE in its own transaction"
        ]
      ],
      "explanation": [
        "항상 같은 순서로 락을 잡으면 서로를 기다리는 순환이 생기지 않고, 남은 경우는 재시도로 처리합니다. 격리 수준만 올려도 행 락 순환은 남고, deadlock_timeout은 감지를 늦출 뿐이며, 트랜잭션을 나누면 원자성이 깨집니다.",
        "Acquiring locks in a consistent order prevents wait cycles, and retry covers the rest. Raising isolation alone leaves row-lock cycles, deadlock_timeout only delays detection, and splitting the transaction breaks atomicity."
      ],
      "concept": "txn-deadlock-lock-ordering",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html#LOCKING-DEADLOCKS"
    },
    {
      "prompt": [
        "규칙: 당직 의사는 최소 1명. 두 의사가 동시에 '당직 수가 2명인지' 확인한 뒤 각자 자기를 해제한다. REPEATABLE READ에서 둘 다 커밋돼 0명이 됐다. 맞는 계획은?",
        "Rule: at least one doctor on call. Two doctors concurrently check that 2 are on call, then each removes themself. Under REPEATABLE READ both commit, leaving 0. Which plan is right?"
      ],
      "choices": [
        [
          "두 트랜잭션을 SERIALIZABLE로 돌리고 SQLSTATE 40001이면 처음부터 재시도. 동시 해제 테스트로 1명 유지를 확인",
          "Run both under SERIALIZABLE and retry from the start on SQLSTATE 40001; verify with concurrent removals that one stays on call"
        ],
        [
          "REPEATABLE READ면 충분하니 코드만 다시 배포한다",
          "REPEATABLE READ is enough; just redeploy the code"
        ],
        [
          "READ COMMITTED로 낮추고 앱에서 한 번 더 확인한다",
          "Lower to READ COMMITTED and re-check once more in the app"
        ],
        [
          "on_call 열에 인덱스를 추가한다",
          "Add an index on the on_call column"
        ]
      ],
      "explanation": [
        "각자 다른 행을 고치면서 서로의 읽기 결과를 무효로 만드는 write skew는 REPEATABLE READ에서 막히지 않습니다. SERIALIZABLE은 이를 감지해 한쪽을 실패시키며, 그때 재시도해야 합니다. 앱 재확인은 같은 경쟁을 반복하고, 인덱스는 정합성과 무관합니다.",
        "Write skew, where each transaction updates a different row and invalidates the other's read, is not prevented by REPEATABLE READ. SERIALIZABLE detects it and fails one transaction, which must be retried. Re-checking in the app repeats the race, and an index doesn't affect correctness."
      ],
      "concept": "txn-write-skew-serializable-retry",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html#XACT-SERIALIZABLE"
    },
    {
      "prompt": [
        "여러 워커가 jobs 테이블에서 대기 작업을 가져간다. 한 작업을 두 번 처리하면 안 되고, 워커끼리 서로 기다리면 안 되며, 워커가 죽으면 작업이 다시 대기 상태여야 한다. 맞는 계획은?",
        "Several workers take pending jobs from a jobs table. No job may be processed twice, workers must not block each other, and a job must return to pending if a worker dies. Which plan is right?"
      ],
      "choices": [
        [
          "트랜잭션 안에서 SELECT … LIMIT 1 FOR UPDATE SKIP LOCKED, 처리 후 done 표시하고 COMMIT. 워커 N개로 작업당 처리 1회를 확인",
          "In a transaction, SELECT … LIMIT 1 FOR UPDATE SKIP LOCKED, process, mark done and COMMIT; verify with N workers that each job runs once"
        ],
        [
          "락 없이 SELECT로 고른 뒤 UPDATE로 처리 중 표시",
          "Pick with a plain SELECT, then UPDATE to mark it in progress"
        ],
        [
          "FOR UPDATE NOWAIT로 고르고 실패하면 워커를 종료",
          "Pick with FOR UPDATE NOWAIT and exit the worker on failure"
        ],
        [
          "LOCK TABLE jobs로 테이블 전체를 잠그고 하나씩 처리",
          "LOCK TABLE jobs and process one job at a time"
        ]
      ],
      "explanation": [
        "SKIP LOCKED는 다른 워커가 잡은 행을 건너뛰어 대기 없이 서로 다른 작업을 가져갑니다. 커밋 전에 워커가 죽으면 락이 풀려 작업이 다시 보입니다. 락 없는 SELECT는 중복 선택, NOWAIT는 오류, 테이블 락은 모든 워커를 직렬화합니다.",
        "SKIP LOCKED skips rows other workers locked, so workers take different jobs without waiting. If a worker dies before commit, its lock is released and the job reappears. A plain SELECT double-picks, NOWAIT errors, and a table lock serializes every worker."
      ],
      "concept": "txn-skip-locked-queue",
      "reference": "https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE"
    },
    {
      "prompt": [
        "1만 행을 한 트랜잭션으로 가져온다. 잘못된 행은 기록하고 건너뛰되, 정상 행은 함께 커밋돼야 한다. 오류 후 current transaction is aborted가 났다. 맞는 계획은?",
        "You import 10k rows in one transaction. Bad rows must be logged and skipped, and good rows committed together. After an error you get current transaction is aborted. Which plan is right?"
      ],
      "choices": [
        [
          "행(또는 묶음)마다 SAVEPOINT, 오류 시 ROLLBACK TO SAVEPOINT 후 기록하고 계속, 끝에 COMMIT. 정상+거부 건수 합이 1만인지 확인",
          "SAVEPOINT per row (or chunk); on error ROLLBACK TO SAVEPOINT, log and continue; COMMIT at the end. Verify good plus rejected equals 10k"
        ],
        [
          "오류를 무시하고 남은 INSERT를 계속 보낸 뒤 COMMIT",
          "Ignore the error, keep sending INSERTs, then COMMIT"
        ],
        [
          "행마다 자동 커밋으로 따로 넣는다",
          "Insert each row separately in autocommit"
        ],
        [
          "오류가 나면 전체를 ROLLBACK하고 처음부터 다시 시작",
          "On any error, ROLLBACK everything and restart from the beginning"
        ]
      ],
      "explanation": [
        "PostgreSQL은 오류 후 트랜잭션의 명령을 무시하므로, 세이브포인트로 실패한 부분만 되돌려야 계속 진행할 수 있습니다. 자동 커밋은 '함께 커밋' 요구를 어기고, 전체 재시작은 나쁜 행이 있는 한 끝나지 않습니다.",
        "After an error PostgreSQL ignores further commands in the transaction, so a savepoint must undo just the failed part before continuing. Autocommit breaks the 'commit together' requirement, and restarting everything never finishes while a bad row exists."
      ],
      "concept": "txn-savepoint-partial-rollback",
      "reference": "https://www.postgresql.org/docs/current/sql-savepoint.html"
    },
    {
      "prompt": [
        "보고서가 SELECT 세 개(전체 합계, 지역별 합, 상태별 합)를 실행하는데 합계가 서로 맞아야 한다. 쓰기는 계속 들어오고, 보고서는 쓰지 않으며 쓰기를 막으면 안 된다. 맞는 계획은?",
        "A report runs three SELECTs (grand total, per-region sum, per-status sum) whose totals must agree. Writes keep arriving; the report writes nothing and must not block writers. Which plan is right?"
      ],
      "choices": [
        [
          "BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY로 세 쿼리를 실행 후 COMMIT. 지역별 합과 상태별 합이 전체와 같은지 확인",
          "Run the three queries in BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY, then COMMIT; verify both breakdowns sum to the total"
        ],
        [
          "기본 READ COMMITTED 트랜잭션 하나로 세 쿼리를 실행",
          "Run the three queries in one default READ COMMITTED transaction"
        ],
        [
          "LOCK TABLE orders 후 세 쿼리를 실행",
          "LOCK TABLE orders, then run the three queries"
        ],
        [
          "READ UNCOMMITTED로 최신 값을 읽는다",
          "Use READ UNCOMMITTED to read the newest values"
        ]
      ],
      "explanation": [
        "REPEATABLE READ는 트랜잭션 전체가 하나의 스냅숏을 보므로 세 결과가 일치하고, MVCC라 쓰기를 막지 않습니다. READ COMMITTED는 문장마다 새 스냅숏을 쓰고, 테이블 락은 쓰기를 막습니다.",
        "REPEATABLE READ gives the whole transaction one snapshot, so the three results agree, and MVCC means writers aren't blocked. READ COMMITTED takes a new snapshot per statement, and a table lock blocks writers."
      ],
      "concept": "txn-repeatable-read-report-snapshot",
      "reference": "https://www.postgresql.org/docs/current/transaction-iso.html#XACT-REPEATABLE-READ"
    },
    {
      "prompt": [
        "주문을 저장하면 워커가 깨어나 영수증을 보내야 한다. 롤백된 주문에는 절대 보내면 안 되고, 알림을 놓쳐도 결국 보내야 한다. 맞는 계획은?",
        "Saving an order must wake a worker to send a receipt. Never send for a rolled-back order, and a missed wake-up must still lead to sending. Which plan is right?"
      ],
      "choices": [
        [
          "같은 트랜잭션에서 주문 INSERT와 NOTIFY. 워커는 LISTEN하다 깨면 커밋된 미발송 주문을 조회. 롤백 테스트로 알림이 없는지 확인",
          "INSERT the order and NOTIFY in the same transaction; the LISTENing worker queries committed unsent orders on wake-up. Verify a rollback sends nothing"
        ],
        [
          "COMMIT 전에 앱이 바로 영수증을 보낸다",
          "The app sends the receipt right before COMMIT"
        ],
        [
          "INSERT 전에 자동 커밋으로 NOTIFY를 먼저 보낸다",
          "Send NOTIFY in autocommit before the INSERT"
        ],
        [
          "워커가 READ UNCOMMITTED로 새 주문을 폴링한다",
          "The worker polls for new orders under READ UNCOMMITTED"
        ]
      ],
      "explanation": [
        "트랜잭션 안의 NOTIFY는 커밋될 때만 전달되고, 롤백되면 사라집니다. 워커가 알림 내용 대신 커밋된 상태를 조회하므로 놓친 알림도 다음 조회에서 처리됩니다. 나머지는 롤백된 주문에도 보내거나 커밋되지 않은 데이터를 기대합니다.",
        "NOTIFY inside a transaction is delivered only on commit and discarded on rollback. The worker queries committed state rather than trusting the message, so a missed wake-up is caught on the next query. The others can send for rolled-back orders or rely on uncommitted data."
      ],
      "concept": "txn-notify-on-commit",
      "reference": "https://www.postgresql.org/docs/current/sql-notify.html"
    },
    {
      "prompt": [
        "서비스 중인 5천만 행 테이블에 열을 추가하고 값을 채워야 한다. 읽기·쓰기를 오래 막으면 안 된다. 맞는 계획은?",
        "You must add a column to a live 50M-row table and fill it in. Reads and writes must not be blocked for long. Which plan is right?"
      ],
      "choices": [
        [
          "NULL 허용 열 추가는 짧은 트랜잭션으로, 채우기는 작은 배치로 각각 커밋. 남은 NULL 수가 0이 될 때까지 확인",
          "Add a nullable column in a short transaction, backfill in small separately committed batches, and check the remaining NULL count reaches 0"
        ],
        [
          "ALTER TABLE과 5천만 행 UPDATE를 한 트랜잭션에서 실행",
          "Run ALTER TABLE and the 50M-row UPDATE in one transaction"
        ],
        [
          "LOCK TABLE로 테이블을 잠근 뒤 배치로 채운다",
          "LOCK TABLE first, then backfill in batches"
        ],
        [
          "READ UNCOMMITTED로 채우면 락이 생기지 않는다",
          "Backfilling under READ UNCOMMITTED takes no locks"
        ]
      ],
      "explanation": [
        "ALTER TABLE이 잡은 ACCESS EXCLUSIVE 락은 트랜잭션이 끝날 때까지 유지되므로, 같은 트랜잭션에서 큰 UPDATE를 하면 그동안 테이블이 막힙니다. 짧은 배치 커밋은 행 락을 금방 풀어 줍니다. 격리 수준은 UPDATE의 행 락을 없애지 않습니다.",
        "The ACCESS EXCLUSIVE lock taken by ALTER TABLE is held until the transaction ends, so a huge UPDATE in the same transaction blocks the table throughout. Short committed batches release row locks quickly. Isolation level doesn't remove UPDATE's row locks."
      ],
      "concept": "txn-migration-lock-duration",
      "reference": "https://www.postgresql.org/docs/current/explicit-locking.html#LOCKING-TABLES"
    },
    {
      "prompt": [
        "결제사가 같은 웹훅 이벤트를 두 번, 때로는 동시에 보낸다. 충전은 이벤트당 한 번만 되어야 한다. 맞는 계획은?",
        "A payment provider may deliver the same webhook event twice, sometimes concurrently. Each event must credit exactly once. Which plan is right?"
      ],
      "choices": [
        [
          "event_id가 PRIMARY KEY인 테이블에 같은 트랜잭션에서 INSERT … ON CONFLICT DO NOTHING, 1행이 들어갔을 때만 충전. 같은 이벤트를 동시에 재전송해 확인",
          "In one transaction INSERT … ON CONFLICT DO NOTHING into a table keyed by event_id, credit only if 1 row was inserted. Verify by replaying the event concurrently"
        ],
        [
          "SELECT로 처리 여부를 확인한 뒤 없으면 INSERT하고 충전",
          "SELECT to check if processed, then INSERT and credit if absent"
        ],
        [
          "앱 메모리에 처리한 event_id를 저장해 중복을 거른다",
          "Store processed event_ids in app memory to filter duplicates"
        ],
        [
          "먼저 충전하고 이벤트 기록은 별도 트랜잭션에서 남긴다",
          "Credit first, then record the event in a separate transaction"
        ]
      ],
      "explanation": [
        "기본 키가 동시 삽입 중 하나만 성공하게 보장하고, 같은 트랜잭션이라 충전과 기록이 함께 반영되거나 취소됩니다. SELECT 후 INSERT는 경쟁이 생기고, 메모리는 프로세스마다 따로이며, 트랜잭션을 나누면 중간 실패 시 중복 충전됩니다.",
        "The primary key lets only one concurrent insert succeed, and one transaction applies or cancels the credit and the record together. SELECT-then-INSERT races, memory is per process, and split transactions double-credit if a failure lands between them."
      ],
      "concept": "txn-idempotent-upsert",
      "reference": "https://www.postgresql.org/docs/current/sql-insert.html#SQL-ON-CONFLICT"
    },
    {
      "prompt": [
        "pg_stat_activity에 state = 'idle in transaction'인 연결이 40분째 남아 마이그레이션을 막는다. 검증 오류 경로에서 코드가 COMMIT/ROLLBACK 없이 반환한다. 맞는 계획은?",
        "pg_stat_activity shows a connection in state 'idle in transaction' for 40 minutes, blocking a migration. A validation-error path returns without COMMIT/ROLLBACK. Which plan is right?"
      ],
      "choices": [
        [
          "모든 경로에서 트랜잭션을 끝내도록 고치고 idle_in_transaction_session_timeout을 안전망으로 설정. pg_stat_activity에서 그 상태가 사라지는지 확인",
          "Fix every path to end the transaction, set idle_in_transaction_session_timeout as a safety net, and verify the state disappears in pg_stat_activity"
        ],
        [
          "statement_timeout만 설정한다",
          "Set only statement_timeout"
        ],
        [
          "max_connections를 늘린다",
          "Increase max_connections"
        ],
        [
          "매일 밤 서버를 재시작한다",
          "Restart the server every night"
        ]
      ],
      "explanation": [
        "열린 트랜잭션은 끝날 때까지 락을 유지하므로 원인 코드 수정이 우선이고, idle 상태 시간 제한이 재발 시 세션을 끊어 줍니다. statement_timeout은 실행 중인 문장에만 적용되고, 연결 수나 재시작은 원인을 고치지 못합니다.",
        "An open transaction holds its locks until it ends, so fixing the code path comes first, and the idle-in-transaction timeout ends such sessions if it recurs. statement_timeout applies only to running statements, and more connections or restarts don't fix the cause."
      ],
      "concept": "txn-idle-in-transaction",
      "reference": "https://www.postgresql.org/docs/current/runtime-config-client.html#GUC-IDLE-IN-TRANSACTION-SESSION-TIMEOUT"
    }
  ]
} satisfies AuthoredLesson;
