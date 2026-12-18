import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 예시, 설정, 수치를 보고 Delta Lake 명령의 실제 결과를 예측하고 적용한다.",
    "Apply Delta Lake commands and predict their actual results from small examples, settings and numbers."
  ],
  "example": "version | operation\n0 | CREATE TABLE (empty)\n1 | WRITE append 100 rows\n2 | DELETE 20 rows\n3 | WRITE append 50 rows",
  "questions": [
    {
      "prompt": [
        "v0 빈 테이블 생성, v1 100행 추가, v2 20행 삭제, v3 50행 추가. SELECT count(*) FROM t VERSION AS OF 2 의 결과는?",
        "v0 creates an empty table, v1 appends 100 rows, v2 deletes 20, v3 appends 50. What does SELECT count(*) FROM t VERSION AS OF 2 return?"
      ],
      "choices": [
        [
          "80",
          "80"
        ],
        [
          "100",
          "100"
        ],
        [
          "130",
          "130"
        ],
        [
          "150",
          "150"
        ]
      ],
      "explanation": [
        "버전 2는 v1의 100행에서 20행을 뺀 상태입니다. 130은 최신 버전 v3의 결과입니다.",
        "Version 2 is v1's 100 rows minus 20. 130 is the result for the latest version, v3."
      ],
      "concept": "time-travel-count",
      "reference": "https://docs.delta.io/latest/delta-batch.html#query-an-older-snapshot-of-a-table-time-travel"
    },
    {
      "prompt": [
        "체크포인트 간격이 기본값 10이고, 버전 20 체크포인트가 있으며, 테이블은 버전 23이다. 최신 스냅샷을 만들 때 읽는 것은?",
        "Assume the default checkpoint interval of 10, a checkpoint at version 20, and a table at version 23. What is read to build the latest snapshot?"
      ],
      "choices": [
        [
          "버전 20 체크포인트 + 21~23 JSON 커밋",
          "Checkpoint 20 plus JSON commits 21–23"
        ],
        [
          "0~23 JSON 커밋 전부",
          "All JSON commits 0–23"
        ],
        [
          "버전 20 체크포인트만",
          "Only checkpoint 20"
        ],
        [
          "체크포인트 10과 20, 그리고 모든 JSON",
          "Checkpoints 10 and 20 plus every JSON commit"
        ]
      ],
      "explanation": [
        "체크포인트는 그 시점까지의 상태를 요약합니다. 그 이후의 커밋만 더 재생하면 되며, 체크포인트만 읽으면 21~23이 빠집니다.",
        "A checkpoint summarizes state up to its version, so only the commits after it need replaying. Reading the checkpoint alone would miss 21–23."
      ],
      "concept": "checkpoint-replay",
      "reference": "https://github.com/delta-io/delta/blob/master/PROTOCOL.md#checkpoints"
    },
    {
      "prompt": [
        "테이블 (id, amount)에 (id, amount, coupon) DataFrame을 mergeSchema=true로 append했다. 기존 행을 읽으면 coupon은?",
        "You append an (id, amount, coupon) DataFrame to an (id, amount) table with mergeSchema=true. What is coupon when you read existing rows?"
      ],
      "choices": [
        [
          "coupon 열이 추가되고 기존 행은 NULL",
          "coupon is added and existing rows read NULL"
        ],
        [
          "기존 행에는 빈 문자열이 채워진다",
          "Existing rows are filled with an empty string"
        ],
        [
          "쓰기가 스키마 불일치로 거부된다",
          "The write is rejected for a schema mismatch"
        ],
        [
          "coupon은 새 행에서만 보이고 스키마는 그대로다",
          "coupon is visible only on new rows; the schema is unchanged"
        ]
      ],
      "explanation": [
        "mergeSchema는 새 열을 스키마에 추가합니다. 그 열이 없던 기존 행은 NULL로 읽히며, 기본값이 채워지지는 않습니다.",
        "mergeSchema adds the new column to the schema. Rows written before it read as NULL; no default value is filled in."
      ],
      "concept": "merge-schema-add-column",
      "reference": "https://docs.delta.io/latest/delta-batch.html#automatic-schema-update"
    },
    {
      "prompt": [
        "date로 파티션된 테이블에 01-01~01-05 데이터가 있다. replaceWhere \"date = '2024-01-03'\"로 01-03 행만 담은 DataFrame을 overwrite하면?",
        "A date-partitioned table holds 01-01 to 01-05. You overwrite with replaceWhere \"date = '2024-01-03'\" and a DataFrame containing only 01-03 rows. What results?"
      ],
      "choices": [
        [
          "01-03 행만 교체되고 다른 날짜는 그대로다",
          "Only 01-03 rows are replaced; other dates are unchanged"
        ],
        [
          "테이블 전체가 01-03 행으로 바뀐다",
          "The whole table becomes just the 01-03 rows"
        ],
        [
          "01-03 기존 행 옆에 새 행이 추가된다",
          "New 01-03 rows are added alongside the old ones"
        ],
        [
          "다른 날짜 행이 NULL이 된다",
          "Rows for the other dates become NULL"
        ]
      ],
      "explanation": [
        "replaceWhere는 조건에 맞는 범위만 원자적으로 덮어씁니다. 일반 overwrite였다면 테이블 전체가 바뀌었을 것입니다.",
        "replaceWhere atomically overwrites only the rows matching the predicate. A plain overwrite would have replaced the entire table."
      ],
      "concept": "replace-where",
      "reference": "https://docs.delta.io/latest/delta-batch.html#selectively-overwrite-data-with-replacewhere"
    },
    {
      "prompt": [
        "보존 기간은 기본값 7일이다. 파일 A는 3일 전에, 파일 B는 10일 전에 현재 버전에서 제거됐다. 지금 기본 설정으로 VACUUM을 실행하면?",
        "Retention is the default 7 days. File A stopped being referenced 3 days ago; file B 10 days ago. You run VACUUM with defaults. What gets deleted?"
      ],
      "choices": [
        [
          "B만 삭제된다",
          "Only B is deleted"
        ],
        [
          "A와 B 모두 삭제된다",
          "Both A and B are deleted"
        ],
        [
          "A만 삭제된다",
          "Only A is deleted"
        ],
        [
          "DRY RUN이 아니므로 아무것도 지우지 않는다",
          "Nothing, because it was not a DRY RUN"
        ]
      ],
      "explanation": [
        "보존 기간보다 오래 전에 참조가 끊긴 파일만 지웁니다. DRY RUN은 미리 보기일 뿐이며, 일반 실행은 실제로 삭제합니다.",
        "Only files unreferenced for longer than retention are deleted. DRY RUN only previews; a normal run deletes for real."
      ],
      "concept": "vacuum-retention-window",
      "reference": "https://docs.delta.io/latest/delta-utility.html#remove-files-no-longer-referenced-by-a-delta-table"
    },
    {
      "prompt": [
        "대상 id {1,2,3}, 원본 id {2,4}. MERGE ON id로 일치하면 UPDATE, 없으면 INSERT. 결과 id 집합은?",
        "Target ids are {1,2,3} and source ids are {2,4}. A MERGE ON id updates matches and inserts non-matches. What are the resulting ids?"
      ],
      "choices": [
        [
          "{1,2,3,4} (2는 갱신됨)",
          "{1,2,3,4}, with 2 updated"
        ],
        [
          "{2,4}",
          "{2,4}"
        ],
        [
          "{1,2,2,3,4}",
          "{1,2,2,3,4}"
        ],
        [
          "{1,3,4}",
          "{1,3,4}"
        ]
      ],
      "explanation": [
        "원본에 없는 대상 행(1, 3)은 그대로 남습니다. 2는 같은 행이 갱신될 뿐 중복으로 생기지 않습니다.",
        "Target rows absent from the source (1, 3) stay. Id 2 is updated in place, not duplicated."
      ],
      "concept": "merge-result",
      "reference": "https://docs.delta.io/latest/delta-update.html#upsert-into-a-table-using-merge"
    },
    {
      "prompt": [
        "Change Data Feed가 켜진 테이블에서 id=7의 값을 10→12로 UPDATE했다. 그 버전의 변경 피드에 나오는 행은?",
        "Change Data Feed is enabled. An UPDATE changes id=7 from 10 to 12. What does that version's change feed contain?"
      ],
      "choices": [
        [
          "update_preimage(10)와 update_postimage(12) 두 행",
          "Two rows: update_preimage (10) and update_postimage (12)"
        ],
        [
          "_change_type이 update인 12 한 행",
          "One row with _change_type update and value 12"
        ],
        [
          "delete 한 행과 insert 한 행",
          "One delete row and one insert row"
        ],
        [
          "UPDATE는 기록되지 않아 아무 행도 없다",
          "Nothing, because UPDATEs are not recorded"
        ]
      ],
      "explanation": [
        "CDF는 갱신을 이전 값과 이후 값의 두 행으로 기록합니다. delete와 insert 유형은 실제 삭제와 삽입에만 쓰입니다.",
        "CDF records an update as a pre-image row and a post-image row. The delete and insert types are reserved for real deletes and inserts."
      ],
      "concept": "change-data-feed-update",
      "reference": "https://docs.delta.io/latest/delta-change-data-feed.html"
    },
    {
      "prompt": [
        "테이블이 버전 8일 때 RESTORE TABLE t TO VERSION AS OF 5를 실행했다. 이후 히스토리는?",
        "The table is at version 8. You run RESTORE TABLE t TO VERSION AS OF 5. What does history look like afterward?"
      ],
      "choices": [
        [
          "내용이 v5와 같은 새 버전 9가 생기고 6~8 기록은 남는다",
          "A new version 9 matching v5 is added; versions 6–8 remain in history"
        ],
        [
          "현재 버전이 5가 되고 6~8은 삭제된다",
          "The current version becomes 5 and 6–8 are deleted"
        ],
        [
          "0~5만 남도록 히스토리가 잘린다",
          "History is truncated to versions 0–5"
        ],
        [
          "테이블은 그대로이고 v5를 읽는 뷰만 생긴다",
          "The table is unchanged; only a view of v5 is created"
        ]
      ],
      "explanation": [
        "RESTORE는 과거 상태를 새 커밋으로 기록합니다. 히스토리를 지우지 않으므로 6~8도 여전히 남아 있습니다.",
        "RESTORE records the past state as a new commit. It does not erase history, so 6–8 still exist."
      ],
      "concept": "restore-new-commit",
      "reference": "https://docs.delta.io/latest/delta-utility.html#restore-a-delta-table-to-an-earlier-state"
    },
    {
      "prompt": [
        "append만 되는 Delta 테이블을 스트림으로 읽는 작업이 같은 checkpointLocation으로 재시작됐다. 어디서부터 읽나?",
        "A stream reading an append-only Delta table restarts with the same checkpointLocation. Where does it resume?"
      ],
      "choices": [
        [
          "체크포인트에 기록된 마지막 처리 지점 다음부터",
          "After the last processed position recorded in its checkpoint"
        ],
        [
          "항상 버전 0부터 다시",
          "Always from version 0 again"
        ],
        [
          "재시작 이후 들어온 데이터만",
          "Only data arriving after the restart"
        ],
        [
          "startingVersion을 다시 지정해야만 시작한다",
          "It starts only if startingVersion is specified again"
        ]
      ],
      "explanation": [
        "스트림 체크포인트가 진행 위치를 보관합니다. 기존 체크포인트가 있으면 처음 위치를 지정하는 옵션보다 그 기록이 우선합니다.",
        "The stream checkpoint stores progress. When a checkpoint exists, its recorded position takes precedence over starting-position options."
      ],
      "concept": "streaming-checkpoint-resume",
      "reference": "https://docs.delta.io/latest/delta-streaming.html"
    },
    {
      "prompt": [
        "CHECK (amount > 0) 제약이 있다. 한 INSERT로 amount 5, 8, -2 세 행을 넣으면?",
        "A CHECK (amount > 0) constraint exists. One INSERT adds three rows with amounts 5, 8 and -2. What is committed?"
      ],
      "choices": [
        [
          "트랜잭션이 실패해 세 행 모두 들어가지 않는다",
          "The transaction fails and none of the three rows are written"
        ],
        [
          "5와 8만 들어가고 -2는 버려진다",
          "Only 5 and 8 are written; -2 is dropped"
        ],
        [
          "세 행 모두 들어가고 경고만 남는다",
          "All three are written with a warning"
        ],
        [
          "-2는 0으로 바뀌어 저장된다",
          "-2 is stored as 0"
        ]
      ],
      "explanation": [
        "제약 위반이 하나라도 있으면 쓰기 전체가 실패합니다. 커밋은 원자적이어서 일부 행만 들어가는 일은 없습니다.",
        "Any single violation fails the whole write. Commits are atomic, so no partial set of rows lands."
      ],
      "concept": "check-constraint-atomic",
      "reference": "https://docs.delta.io/latest/delta-constraints.html"
    }
  ]
} satisfies AuthoredLesson;
