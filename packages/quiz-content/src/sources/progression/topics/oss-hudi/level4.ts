import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계값, 동시성, 실패 복구, 호환성 조건에서 Hudi 동작이 맞는지 검증한다.",
    "Verify Hudi behavior at boundary values, under concurrency, during failure recovery and across compatible changes."
  ],
  "example": "timeline: 100 ✓  200 ✓  300 ✓  400 ✓  500 (inflight)\nincremental: begin=100 end=300\nstored: id=1 updated_at=15 val=B\nincoming: id=1 updated_at=12 val=A",
  "questions": [
    {
      "prompt": [
        "테이블은 updated_at 기준 이벤트 시간 순서 병합으로 설정됐다. 저장된 id=1은 updated_at=15, B다. 늦게 온 id=1(updated_at=12, A)을 upsert하면?",
        "The table uses event-time ordering merge on updated_at. Stored id=1 has updated_at=15, value B. A late id=1 (updated_at=12, value A) is upserted. Result?"
      ],
      "choices": [
        [
          "저장된 B가 유지된다",
          "Stored value B is kept"
        ],
        [
          "늦게 온 A로 덮어쓴다",
          "It is overwritten with the late value A"
        ],
        [
          "두 버전이 모두 남는다",
          "Both versions remain"
        ],
        [
          "순서 역전으로 쓰기가 실패한다",
          "The write fails due to out-of-order data"
        ]
      ],
      "explanation": [
        "이벤트 시간 순서 병합은 저장값과 들어온 값의 순서 필드를 비교해 큰 쪽을 남깁니다. 단순히 마지막 쓰기를 남기는 커밋 시간 방식과 다릅니다.",
        "Event-time ordering compares the ordering field of the stored and incoming values and keeps the larger one. This differs from commit-time behavior, where the last write wins."
      ],
      "concept": "hudi-event-time-ordering",
      "reference": "https://hudi.apache.org/docs/record_merger"
    },
    {
      "prompt": [
        "완료 커밋 200, 300, 400이 있다. begin=100, end=300으로 증분 쿼리를 하면 포함되는 커밋은?",
        "Completed commits are 200, 300 and 400. An incremental query uses begin=100 and end=300. Which commits are included?"
      ],
      "choices": [
        [
          "200, 300",
          "200 and 300"
        ],
        [
          "200만",
          "Only 200"
        ],
        [
          "200, 300, 400",
          "200, 300 and 400"
        ],
        [
          "300만",
          "Only 300"
        ]
      ],
      "explanation": [
        "시작은 배타적이고 종료는 포함입니다. 종료를 배타로 보면 300의 변경을 놓쳐 다음 실행과 경계가 어긋납니다.",
        "Begin is exclusive and end is inclusive. Treating end as exclusive would miss commit 300 and misalign the boundary with the next run."
      ],
      "concept": "hudi-incremental-end-inclusive",
      "reference": "https://hudi.apache.org/docs/sql_queries"
    },
    {
      "prompt": [
        "커밋 500이 inflight일 때 스냅샷 쿼리가 시작됐고, 쿼리 도중 500이 완료됐다. 이 쿼리는 500의 데이터를 볼까?",
        "A snapshot query starts while commit 500 is inflight, and 500 completes during the query. Does this query see commit 500's data?"
      ],
      "choices": [
        [
          "아니다. 시작 시점의 완료 인스턴트만 본다",
          "No. It sees only instants completed when it started"
        ],
        [
          "그렇다. 완료되는 순간부터 보인다",
          "Yes. The data appears as soon as it completes"
        ],
        [
          "일부 파티션만 보인다",
          "Only some partitions show it"
        ],
        [
          "쿼리가 충돌로 실패한다",
          "The query fails with a conflict"
        ]
      ],
      "explanation": [
        "읽기는 시작할 때의 타임라인으로 일관된 스냅샷을 고정합니다. 도중에 일부만 보인다면 스냅샷 격리가 깨진 것입니다.",
        "A read pins a consistent snapshot from the timeline at its start. Seeing part of the commit mid-query would break snapshot isolation."
      ],
      "concept": "hudi-snapshot-isolation",
      "reference": "https://hudi.apache.org/docs/concurrency_control"
    },
    {
      "prompt": [
        "OCC와 잠금 공급자를 쓰는 두 작업이 동시에 커밋한다. A는 dt=01, B는 dt=02 파티션의 서로 다른 파일 그룹만 고친다. 결과는?",
        "Two jobs commit concurrently with OCC and a lock provider. Job A touches only file groups in dt=01; job B only file groups in dt=02. Result?"
      ],
      "choices": [
        [
          "두 커밋 모두 성공한다",
          "Both commits succeed"
        ],
        [
          "나중에 끝난 쪽이 항상 실패한다",
          "The later one always fails"
        ],
        [
          "두 커밋 모두 롤백된다",
          "Both commits are rolled back"
        ],
        [
          "하나로 합쳐 한 커밋이 된다",
          "They merge into one commit"
        ]
      ],
      "explanation": [
        "OCC는 겹치는 파일 그룹이 있을 때만 충돌로 판단합니다. 겹치지 않으면 동시 쓰기가 모두 커밋됩니다.",
        "OCC reports a conflict only when file groups overlap. Without overlap, both concurrent writes commit."
      ],
      "concept": "hudi-occ-disjoint",
      "reference": "https://hudi.apache.org/docs/concurrency_control"
    },
    {
      "prompt": [
        "기본 단일 작성자 모드에서 잠금 공급자 없이 두 Spark 작업이 같은 테이블에 동시에 쓰려 한다. 판단은?",
        "In default single-writer mode, with no lock provider, two Spark jobs want to write the same table concurrently. Judgment?"
      ],
      "choices": [
        [
          "지원되지 않으니 직렬화하거나 OCC와 잠금 공급자를 설정한다",
          "Unsupported; serialize them or configure OCC with a lock provider"
        ],
        [
          "Hudi가 자동으로 충돌을 감지해 하나를 실패시킨다",
          "Hudi detects the conflict automatically and fails one"
        ],
        [
          "파티션만 다르면 설정 없이 안전하다",
          "It is safe without configuration if partitions differ"
        ],
        [
          "타임라인이 순서를 정하므로 항상 안전하다",
          "Always safe because the timeline orders them"
        ]
      ],
      "explanation": [
        "충돌 감지는 다중 작성자 동시성 모드와 잠금이 있어야 동작합니다. 단일 작성자 모드는 동시 작성자를 가정하지 않으므로 보호를 기대할 수 없습니다.",
        "Conflict detection only works in multi-writer concurrency mode with a lock. Single-writer mode assumes no concurrent writers, so it offers no such protection."
      ],
      "concept": "hudi-single-writer",
      "reference": "https://hudi.apache.org/docs/concurrency_control"
    },
    {
      "prompt": [
        "커밋 200에 세이브포인트를 만든 뒤 보존 수가 작은 클리너가 여러 번 돌았다. 200으로의 복원은 가능할까?",
        "A savepoint was created at commit 200, then a cleaner with low retention ran several times. Can the table still be restored to 200?"
      ],
      "choices": [
        [
          "가능하다. 세이브포인트 파일은 클리닝 대상에서 빠진다",
          "Yes. Savepointed files are excluded from cleaning"
        ],
        [
          "불가능하다. 클리너가 보존 수만 따른다",
          "No. The cleaner follows retention only"
        ],
        [
          "메타데이터만 복원되고 데이터는 없다",
          "Only metadata is restored, not data"
        ],
        [
          "아카이빙이 끝나기 전까지만 가능하다",
          "Only until archival runs"
        ]
      ],
      "explanation": [
        "세이브포인트는 해당 커밋의 파일 슬라이스를 클리닝에서 보호해 복원 지점을 남깁니다. 그래서 보존 수를 넘은 뒤에도 복원할 수 있습니다.",
        "A savepoint protects that commit's file slices from cleaning and keeps it as a restore point. That is why restore remains possible beyond retention."
      ],
      "concept": "hudi-savepoint",
      "reference": "https://hudi.apache.org/docs/disaster_recovery"
    },
    {
      "prompt": [
        "dt 파티션 테이블에서 dt=2026-03-01에 delete_partition을 실행한다. 다른 날짜 파티션의 레코드는?",
        "On a table partitioned by dt, delete_partition runs for dt=2026-03-01. What happens to records in other date partitions?"
      ],
      "choices": [
        [
          "변하지 않는다",
          "They are unchanged"
        ],
        [
          "모두 삭제된다",
          "They are all deleted"
        ],
        [
          "같은 키를 가진 레코드도 함께 삭제된다",
          "Records sharing keys are also deleted"
        ],
        [
          "다음 컴팩션까지 읽기가 막힌다",
          "Reads are blocked until the next compaction"
        ]
      ],
      "explanation": [
        "delete_partition은 지정한 파티션만 지웁니다. 테이블 전체를 바꾸는 것은 insert_overwrite_table 같은 다른 작업입니다.",
        "delete_partition removes only the given partitions. Replacing the whole table is a different operation, such as insert_overwrite_table."
      ],
      "concept": "hudi-delete-partition",
      "reference": "https://hudi.apache.org/docs/write_operations"
    },
    {
      "prompt": [
        "테이블에 nullable 열 coupon을 추가한 뒤 새 레코드만 값을 넣었다. 변경 전에 쓴 레코드를 읽으면 coupon은?",
        "A nullable column coupon is added, and only new records set it. When records written before the change are read, what is coupon?"
      ],
      "choices": [
        [
          "null",
          "null"
        ],
        [
          "읽기 오류가 난다",
          "A read error occurs"
        ],
        [
          "직전 레코드 값이 복사된다",
          "The previous record's value is copied"
        ],
        [
          "빈 문자열",
          "An empty string"
        ]
      ],
      "explanation": [
        "nullable 열 추가는 하위 호환되는 스키마 변경이라 이전 파일은 null로 읽힙니다. 오류는 호환되지 않는 타입 변경 같은 경우에 해당합니다.",
        "Adding a nullable column is a backward-compatible schema change, so older files read it as null. Errors belong to incompatible changes such as invalid type changes."
      ],
      "concept": "hudi-schema-evolution",
      "reference": "https://hudi.apache.org/docs/schema_evolution"
    },
    {
      "prompt": [
        "MOR에서 델타 커밋 600이 로그 블록 일부를 쓴 뒤 실패했고 아직 롤백 전이다. 지금 스냅샷 쿼리는 그 부분 레코드를 볼까?",
        "In MOR, delta commit 600 failed after writing some log blocks, and no rollback has run yet. Does a snapshot query now see those partial records?"
      ],
      "choices": [
        [
          "아니다. 완료되지 않은 인스턴트의 블록은 건너뛴다",
          "No. Blocks from an incomplete instant are skipped"
        ],
        [
          "그렇다. 로그에 써진 것은 모두 보인다",
          "Yes. Everything written to the log is visible"
        ],
        [
          "컴팩션이 끝나야 결정된다",
          "It depends on whether compaction has finished"
        ],
        [
          "쿼리가 오류로 실패한다",
          "The query fails with an error"
        ]
      ],
      "explanation": [
        "독자는 완료된 인스턴트의 로그 블록만 병합하므로 실패한 쓰기의 부분 데이터는 보이지 않습니다. 롤백은 나중에 그 블록을 정리합니다.",
        "Readers merge only log blocks from completed instants, so partial data from a failed write stays hidden. A rollback cleans those blocks up later."
      ],
      "concept": "hudi-failed-write-isolation",
      "reference": "https://hudi.apache.org/docs/rollbacks"
    },
    {
      "prompt": [
        "전역 인덱스에 파티션 경로 갱신이 켜져 있다. id=5가 region=EU에 있고, region=US로 upsert된다. 결과는?",
        "A global index has partition-path update enabled. id=5 is in region=EU and is upserted with region=US. Result?"
      ],
      "choices": [
        [
          "EU에서 지워지고 US에 한 건만 남는다",
          "Removed from EU; one record remains in US"
        ],
        [
          "EU와 US에 한 건씩 남는다",
          "One record each remains in EU and US"
        ],
        [
          "EU의 레코드만 갱신된다",
          "Only the EU record is updated"
        ],
        [
          "파티션 변경이라 거부된다",
          "Rejected because the partition changed"
        ]
      ],
      "explanation": [
        "전역 인덱스는 테이블 전체에서 키 위치를 찾고, 파티션 경로 갱신이 켜지면 옛 파티션에서 삭제 후 새 파티션에 씁니다. 두 건이 남는 것은 비전역 인덱스의 결과입니다.",
        "A global index locates the key across the table; with partition-path update on, it deletes from the old partition and writes to the new one. Two records is the non-global outcome."
      ],
      "concept": "hudi-global-index-partition-update",
      "reference": "https://hudi.apache.org/docs/indexes"
    }
  ]
} satisfies AuthoredLesson;
