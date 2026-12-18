import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정·일정·숫자 예시에 Iceberg 규칙을 적용해 실제 결과를 예측한다.",
    "Apply Iceberg rules to small configs, schedules and numbers to predict actual outcomes."
  ],
  "example": "snapshot_id | committed_at | operation\n101 | 10:00 | append\n102 | 10:30 | append\n103 | 11:00 | overwrite",
  "questions": [
    {
      "prompt": [
        "스냅샷 101(10:00), 102(10:30), 103(11:00)이 커밋됐다. TIMESTAMP AS OF '10:45'로 읽으면 어떤 스냅샷이 보일까?",
        "Snapshots 101 (10:00), 102 (10:30) and 103 (11:00) exist. Reading with TIMESTAMP AS OF '10:45' returns which snapshot?"
      ],
      "choices": [
        [
          "102",
          "102"
        ],
        [
          "103",
          "103"
        ],
        [
          "101",
          "101"
        ],
        [
          "정확히 일치하는 스냅샷이 없어 오류",
          "An error, because no snapshot matches exactly"
        ]
      ],
      "explanation": [
        "시각 기준 조회는 그 시각에 현재였던 스냅샷, 즉 그 이전에 마지막으로 커밋된 102를 읽습니다. 103은 10:45 이후에 커밋됐습니다.",
        "A timestamp query reads the snapshot that was current at that time: the last one committed before it, 102. Snapshot 103 was committed after 10:45."
      ],
      "concept": "timestamp-as-of-resolution",
      "reference": "https://iceberg.apache.org/docs/latest/spark-queries/"
    },
    {
      "prompt": [
        "스냅샷 나이는 S1 10일, S2 6일, S3 2일, S4(현재) 0일이다. expire_snapshots(older_than=>5일 전, retain_last=>1) 실행 뒤 남는 것은?",
        "Snapshot ages: S1 10 days, S2 6 days, S3 2 days, S4 (current) 0 days. After expire_snapshots(older_than => 5 days ago, retain_last => 1), which remain?"
      ],
      "choices": [
        [
          "S3, S4",
          "S3 and S4"
        ],
        [
          "S4만",
          "Only S4"
        ],
        [
          "S2, S3, S4",
          "S2, S3 and S4"
        ],
        [
          "넷 모두",
          "All four"
        ]
      ],
      "explanation": [
        "5일보다 오래된 S1, S2가 만료됩니다. retain_last=1은 S4가 이미 충족하므로 S3까지 지우지는 않습니다.",
        "S1 and S2 are older than 5 days, so they expire. S4 already satisfies retain_last=1, and S3 is too new to expire."
      ],
      "concept": "expire-older-than-retain-last",
      "reference": "https://iceberg.apache.org/docs/latest/spark-procedures/"
    },
    {
      "prompt": [
        "파일 F는 S1에서 추가되어 지금 현재 스냅샷 S4에도 그대로 포함돼 있다. S1을 만료하면 F는?",
        "File F was added in S1 and is still part of current snapshot S4. What happens to F when S1 expires?"
      ],
      "choices": [
        [
          "남는다. 유지되는 S4가 아직 F를 참조한다",
          "It stays; retained snapshot S4 still references it"
        ],
        [
          "S1과 함께 삭제된다",
          "It is deleted along with S1"
        ],
        [
          "S4에서 null 행으로 바뀐다",
          "It turns into null rows in S4"
        ],
        [
          "다음 압축까지 읽기가 막힌다",
          "It becomes unreadable until the next compaction"
        ]
      ],
      "explanation": [
        "만료는 남은 스냅샷 어디에서도 참조되지 않는 파일만 지웁니다. F를 추가한 스냅샷이 만료돼도 현재 스냅샷이 쓰는 파일은 지우지 않습니다.",
        "Expiration deletes only files that no retained snapshot references. A file still used by the current snapshot is kept even after the snapshot that added it expires."
      ],
      "concept": "expire-reachability",
      "reference": "https://iceberg.apache.org/docs/latest/maintenance/"
    },
    {
      "prompt": [
        "1~5월에는 days(ts)로 썼다. 6월에 REPLACE PARTITION FIELD days(ts) WITH hours(ts)를 실행했다. 1~5월 파일은 어떻게 될까?",
        "Jan–May data was written with days(ts). In June, REPLACE PARTITION FIELD days(ts) WITH hours(ts) runs. What happens to the Jan–May files?"
      ],
      "choices": [
        [
          "일 단위 배치를 유지한다. 새 쓰기만 시간 단위이고 두 스펙 모두 가지치기된다",
          "They keep the daily layout; only new writes are hourly, and both specs still prune"
        ],
        [
          "즉시 시간 단위로 모두 다시 쓰인다",
          "They are immediately rewritten hourly"
        ],
        [
          "다시 쓰기 전까지 읽을 수 없다",
          "They are unreadable until rewritten"
        ],
        [
          "읽을 수는 있지만 가지치기가 영원히 꺼진다",
          "They are readable but never pruned again"
        ]
      ],
      "explanation": [
        "파티션 진화는 메타데이터만 바꾸고 기존 파일을 다시 쓰지 않습니다. 쿼리 계획은 파티션 스펙별로 따로 세워지므로 과거 파일도 가지치기됩니다.",
        "Partition evolution changes only metadata and doesn't rewrite existing files. Query planning runs per partition spec, so old files are still pruned."
      ],
      "concept": "partition-evolution-old-data",
      "reference": "https://iceberg.apache.org/docs/latest/evolution/"
    },
    {
      "prompt": [
        "qty 열 타입이 int이다. 다음 중 데이터 다시 쓰기 없이 성공하는 ALTER COLUMN qty TYPE은?",
        "Column qty is int. Which ALTER COLUMN qty TYPE succeeds without rewriting data?"
      ],
      "choices": [
        [
          "BIGINT",
          "BIGINT"
        ],
        [
          "STRING",
          "STRING"
        ],
        [
          "DATE",
          "DATE"
        ],
        [
          "BOOLEAN",
          "BOOLEAN"
        ]
      ],
      "explanation": [
        "Iceberg는 int→long 같은 안전한 넓히기만 허용합니다. 문자열·날짜·불리언으로 바꾸면 기존 값의 의미가 깨지므로 거부됩니다.",
        "Iceberg allows only safe widenings such as int→long. Changing to string, date or boolean would break the meaning of existing values, so it is rejected."
      ],
      "concept": "type-promotion-int-long",
      "reference": "https://iceberg.apache.org/docs/latest/evolution/"
    },
    {
      "prompt": [
        "파티션이 truncate(3, sku)이다. sku = 'ABC-991'인 행의 파티션 값은?",
        "A table is partitioned by truncate(3, sku). What is the partition value for a row with sku = 'ABC-991'?"
      ],
      "choices": [
        [
          "'ABC'",
          "'ABC'"
        ],
        [
          "'ABC-991'",
          "'ABC-991'"
        ],
        [
          "'991'",
          "'991'"
        ],
        [
          "sku 해시를 3으로 나눈 나머지",
          "The sku hash modulo 3"
        ]
      ],
      "explanation": [
        "문자열 truncate는 앞에서 지정 길이만큼 자릅니다. 해시로 나누는 것은 bucket 변환이고, 전체 값을 쓰는 것은 identity입니다.",
        "String truncate keeps a prefix of the given length. Hashing into groups is the bucket transform, and keeping the full value is identity."
      ],
      "concept": "truncate-transform",
      "reference": "https://iceberg.apache.org/spec/"
    },
    {
      "prompt": [
        "note 열을 DROP했다가 나중에 같은 이름으로 ADD COLUMN note string을 실행했다. 기존 행에서 예전 note 값이 다시 보일까?",
        "Column note is dropped, then later ADD COLUMN note string runs. Do existing rows show their old note values?"
      ],
      "choices": [
        [
          "아니다. 새 열은 새 필드 ID이므로 기존 행은 null이다",
          "No; the new column has a new field ID, so existing rows read null"
        ],
        [
          "그렇다. 이름이 같아 예전 값이 되살아난다",
          "Yes; the same name revives the old values"
        ],
        [
          "ADD는 테이블을 다시 쓸 때까지 실패한다",
          "ADD fails until the table is rewritten"
        ],
        [
          "예전 값이 문자열로 변환되어 보인다",
          "Old values appear converted to strings"
        ]
      ],
      "explanation": [
        "필드 ID 덕분에 삭제된 열의 데이터가 우연히 되살아나지 않습니다. 이름만 같다고 예전 값으로 연결되지 않습니다.",
        "Field IDs prevent dropped data from accidentally coming back. Reusing a name does not link the new column to the old values."
      ],
      "concept": "drop-readd-no-zombie",
      "reference": "https://iceberg.apache.org/docs/latest/evolution/"
    },
    {
      "prompt": [
        "write.delete.mode=copy-on-write이다. 100만 행 데이터 파일에서 1행을 DELETE하면 무엇이 일어날까?",
        "write.delete.mode=copy-on-write. A DELETE removes 1 row from a data file with 1,000,000 rows. What happens?"
      ],
      "choices": [
        [
          "새 스냅샷에서 그 파일이 999,999행으로 다시 쓴 파일로 교체된다",
          "A new snapshot replaces that file with a rewritten 999,999-row file"
        ],
        [
          "그 행을 기록한 삭제 파일만 추가된다",
          "Only a delete file recording that row is added"
        ],
        [
          "기존 파일의 푸터에 삭제 표시가 들어간다",
          "A delete marker is written into the existing file's footer"
        ],
        [
          "원래 파일이 저장소에서 즉시 지워진다",
          "The original file is removed from storage immediately"
        ]
      ],
      "explanation": [
        "copy-on-write는 영향받은 데이터 파일을 다시 씁니다. 삭제 파일은 merge-on-read 방식이고, 원래 파일은 스냅샷이 만료될 때까지 남습니다.",
        "Copy-on-write rewrites the affected data file. Delete files belong to merge-on-read, and the original file stays until its snapshots expire."
      ],
      "concept": "copy-on-write-delete",
      "reference": "https://iceberg.apache.org/docs/latest/configuration/"
    },
    {
      "prompt": [
        "write.wap.enabled=true, 세션 spark.wap.branch=audit 상태에서 INSERT를 실행했다. main을 읽는 사용자에게 새 행이 보일까?",
        "With write.wap.enabled=true and session spark.wap.branch=audit, an INSERT runs. Do users reading main see the new rows?"
      ],
      "choices": [
        [
          "아니다. main을 audit으로 fast-forward해 게시하기 전까지는 보이지 않는다",
          "No, not until main is fast-forwarded to audit to publish them"
        ],
        [
          "그렇다. 모든 쓰기는 main에 바로 반영된다",
          "Yes; every write goes to main immediately"
        ],
        [
          "main을 읽는 쿼리가 실패한다",
          "Queries on main fail"
        ],
        [
          "audit 브랜치가 자동 삭제되고 main에 합쳐진다",
          "The audit branch is auto-deleted and merged into main"
        ]
      ],
      "explanation": [
        "WAP는 쓰기를 브랜치에 격리하고 검사 뒤에 게시합니다. 게시는 명시적인 단계이며 자동으로 합쳐지지 않습니다.",
        "WAP isolates writes on a branch and publishes them after checks. Publishing is an explicit step; nothing merges automatically."
      ],
      "concept": "wap-branch-isolation",
      "reference": "https://iceberg.apache.org/docs/latest/branching/"
    },
    {
      "prompt": [
        "CALL rewrite_data_files로 작은 파일을 압축했다. snapshots 테이블의 새 스냅샷 operation 값은?",
        "CALL rewrite_data_files compacts small files. What operation value does the new snapshot show in the snapshots table?"
      ],
      "choices": [
        [
          "replace",
          "replace"
        ],
        [
          "append",
          "append"
        ],
        [
          "overwrite",
          "overwrite"
        ],
        [
          "delete",
          "delete"
        ]
      ],
      "explanation": [
        "압축은 논리 데이터를 바꾸지 않고 파일만 교체하므로 replace입니다. overwrite는 데이터 내용이 바뀌는 커밋에 쓰입니다.",
        "Compaction swaps files without changing logical data, so it is replace. overwrite is used for commits that change data content."
      ],
      "concept": "replace-operation",
      "reference": "https://iceberg.apache.org/spec/"
    }
  ]
} satisfies AuthoredLesson;
