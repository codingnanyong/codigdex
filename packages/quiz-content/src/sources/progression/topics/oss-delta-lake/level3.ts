import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "오류 메시지, 히스토리, 테이블 상세 같은 구체적 증거에서 가장 근거 있는 원인과 다음 조치를 고른다.",
    "From concrete evidence such as error messages, history and table details, choose the best-supported explanation and next step."
  ],
  "example": "ConcurrentAppendException: Files were added to partition [date=2024-05-01]\nby a concurrent update. Please try the operation again.",
  "questions": [
    {
      "prompt": [
        "쓰기 오류: 'A schema mismatch detected when writing to the Delta table', 데이터 쪽에만 promo_code 열이 표시된다. 증거가 가리키는 것은?",
        "A write fails with 'A schema mismatch detected when writing to the Delta table', listing promo_code only on the data side. What does the evidence indicate?"
      ],
      "choices": [
        [
          "들어온 데이터에 테이블에 없는 열이 있다. 열을 빼거나 의도적으로 스키마 진화를 결정해야 한다",
          "The incoming data has a column the table lacks; drop it or deliberately decide on schema evolution"
        ],
        [
          "로그 파일이 손상되어 복구가 필요하다",
          "The log is corrupt and needs repair"
        ],
        [
          "동시 작업이 같은 파티션을 바꿨다",
          "A concurrent job changed the same partition"
        ],
        [
          "Parquet 압축 코덱이 맞지 않는다",
          "The Parquet compression codec does not match"
        ]
      ],
      "explanation": [
        "메시지와 열 비교 결과는 스키마 검사가 작동했음을 보여 줍니다. 로그 손상이나 동시성 문제를 가리키는 증거는 없습니다.",
        "The message and column diff show schema enforcement at work. Nothing in the evidence points to log corruption or concurrency."
      ],
      "concept": "diagnose-schema-mismatch",
      "reference": "https://docs.delta.io/latest/delta-batch.html#schema-validation"
    },
    {
      "prompt": [
        "date=2024-05-01을 DELETE하던 작업이 위 예시의 ConcurrentAppendException으로 실패했다. 같은 시각 다른 작업이 그 날짜에 append했다. 다음 조치는?",
        "A DELETE on date=2024-05-01 failed with the ConcurrentAppendException shown above. Another job appended to that date at the same time. What is the next step?"
      ],
      "choices": [
        [
          "두 작업이 같은 파티션을 건드리지 않게 조정하거나 직렬화하고, 재시도한다",
          "Keep the jobs off the same partition or serialize them, then retry"
        ],
        [
          "실행기 메모리를 늘린다",
          "Increase executor memory"
        ],
        [
          "VACUUM으로 동시 파일을 정리한다",
          "Run VACUUM to clear the concurrent files"
        ],
        [
          "파티션 폴더 권한을 변경한다",
          "Change the partition folder's permissions"
        ]
      ],
      "explanation": [
        "예외는 이 작업이 읽은 파티션에 다른 작업이 파일을 추가했다는 뜻입니다. 자원 부족이나 권한 문제의 신호가 아닙니다.",
        "The exception says another job added files to a partition this job read. It is not a signal of resource or permission problems."
      ],
      "concept": "diagnose-concurrent-append",
      "reference": "https://docs.delta.io/latest/delta-concurrency.html",
      "includeExample": true
    },
    {
      "prompt": [
        "누군가 Parquet 파일을 저장소 복사 명령으로 테이블 폴더에 직접 넣었다. 파일은 존재하지만 쿼리 결과에 없고, HISTORY에도 새 버전이 없다. 설명은?",
        "Someone copied Parquet files straight into the table folder with a storage copy command. The files exist, but queries don't show them and HISTORY has no new version. Why?"
      ],
      "choices": [
        [
          "로그에 커밋되지 않아 어느 스냅샷에도 속하지 않는다. Delta 쓰기 API로 다시 적재한다",
          "They were never committed to the log, so no snapshot includes them; reload through a Delta write"
        ],
        [
          "캐시가 오래됐으니 새로고침하면 보인다",
          "The cache is stale; a refresh will make them appear"
        ],
        [
          "OPTIMIZE를 돌려야 파일이 인식된다",
          "OPTIMIZE must run before the files are recognized"
        ],
        [
          "스키마가 달라 자동으로 숨겨졌다",
          "They were auto-hidden because of a schema difference"
        ]
      ],
      "explanation": [
        "새 버전이 없다는 사실 자체가 커밋되지 않았다는 증거입니다. 새로고침이나 OPTIMIZE를 해도 로그에 없는 파일은 테이블에 추가되지 않습니다.",
        "No new version is itself the evidence of no commit. Neither a refresh nor OPTIMIZE adds files the log doesn't know."
      ],
      "concept": "diagnose-uncommitted-files",
      "reference": "https://github.com/delta-io/delta/blob/master/PROTOCOL.md"
    },
    {
      "prompt": [
        "어제 안전 검사를 끄고 VACUUM RETAIN 0 HOURS를 실행했다. 오늘 VERSION AS OF 3 조회가 데이터 파일을 찾을 수 없다며 실패한다. 근거 있는 설명은?",
        "Yesterday someone disabled the safety check and ran VACUUM RETAIN 0 HOURS. Today VERSION AS OF 3 fails because data files can't be found. What explanation is supported?"
      ],
      "choices": [
        [
          "VACUUM이 v3만 참조하던 파일을 지워 그 버전을 재구성할 수 없다",
          "VACUUM deleted files only v3 referenced, so that version can't be reconstructed"
        ],
        [
          "커밋 3의 JSON 파일 이름이 바뀌었다",
          "Commit 3's JSON file was renamed"
        ],
        [
          "시간 여행 전에 DESCRIBE HISTORY를 먼저 실행해야 한다",
          "DESCRIBE HISTORY must be run before time travel"
        ],
        [
          "버전 번호는 1부터라 3이 존재하지 않는다",
          "Versions start at 1, so 3 doesn't exist"
        ]
      ],
      "explanation": [
        "보존 기간 0인 VACUUM은 옛 버전의 데이터 파일을 지웁니다. 로그 기록이 남아 있어도 파일이 없으면 그 버전은 읽을 수 없습니다.",
        "A zero-retention VACUUM removes old versions' data files. The log entry may remain, but without the files the version can't be read."
      ],
      "concept": "diagnose-vacuum-time-travel",
      "reference": "https://docs.delta.io/latest/delta-utility.html#remove-files-no-longer-referenced-by-a-delta-table"
    },
    {
      "prompt": [
        "MERGE 오류: 'multiple source rows matched and attempted to modify the same target row'. 원본에 customer_id 42가 두 행 있다. 조치는?",
        "MERGE fails: 'multiple source rows matched and attempted to modify the same target row'. The source has two rows for customer_id 42. What is the fix?"
      ],
      "choices": [
        [
          "MERGE 전에 원본을 키별로 한 행(예: 최신)만 남기도록 정리한다",
          "Deduplicate the source to one row per key (for example, the latest) before MERGE"
        ],
        [
          "WHEN NOT MATCHED INSERT 절을 추가한다",
          "Add a WHEN NOT MATCHED INSERT clause"
        ],
        [
          "mergeSchema를 켠다",
          "Enable mergeSchema"
        ],
        [
          "재시도 횟수를 늘린다",
          "Increase the retry count"
        ]
      ],
      "explanation": [
        "한 대상 행에 갱신 후보가 둘이면 결과가 모호해집니다. 절을 추가하거나 재시도해도 이 모호함은 사라지지 않습니다.",
        "Two candidate updates for one target row make the result ambiguous. Adding a clause or retrying does not remove that ambiguity."
      ],
      "concept": "diagnose-merge-multiple-match",
      "reference": "https://docs.delta.io/latest/delta-update.html#upsert-into-a-table-using-merge"
    },
    {
      "prompt": [
        "Delta 원본 스트림이 실패했다. 오류는 원본의 특정 버전에서 append가 아닌 데이터 변경이 감지됐다고 하고, 그 버전 HISTORY에는 UPDATE가 있다. 다음 조치는?",
        "A Delta source stream fails with an error about a non-append data change in a source version, and HISTORY shows an UPDATE at that version. What next?"
      ],
      "choices": [
        [
          "기존 파일을 다시 쓴 커밋을 건너뛸지(문서화된 옵션) 아니면 변경 피드로 처리할지 의도적으로 정한다",
          "Deliberately choose to skip rewriting commits via a documented option, or consume the change feed instead"
        ],
        [
          "스트림 체크포인트를 지우고 처음부터 다시 돌린다",
          "Delete the stream checkpoint and rerun from scratch"
        ],
        [
          "트리거 간격을 늘린다",
          "Lengthen the trigger interval"
        ],
        [
          "원본 테이블에 mergeSchema를 켠다",
          "Enable mergeSchema on the source table"
        ]
      ],
      "explanation": [
        "Delta 스트림 원본은 기본적으로 append만 기대합니다. 체크포인트를 지우면 중복 처리될 뿐 UPDATE 커밋 문제는 해결되지 않습니다.",
        "A Delta stream source expects appends by default. Deleting the checkpoint causes reprocessing and does not resolve the UPDATE commit."
      ],
      "concept": "diagnose-stream-non-append",
      "reference": "https://docs.delta.io/latest/delta-streaming.html"
    },
    {
      "prompt": [
        "DESCRIBE DETAIL 결과 sizeInBytes가 약 60GB, numFiles는 48,000이다. 필터 쿼리가 느리다. 이 증거로 먼저 할 조치는?",
        "DESCRIBE DETAIL shows sizeInBytes about 60 GB and numFiles 48,000. Filtered queries are slow. Given this evidence, what is the first step?"
      ],
      "choices": [
        [
          "평균 약 1.3MB의 작은 파일 문제로 보고 OPTIMIZE로 합친 뒤 다시 측정한다",
          "Treat it as a small-file problem (~1.3 MB average), run OPTIMIZE, then re-measure"
        ],
        [
          "VACUUM으로 파일을 합친다",
          "Run VACUUM to merge files"
        ],
        [
          "체크포인트 간격을 늘린다",
          "Raise the checkpoint interval"
        ],
        [
          "시간 여행 기능을 끈다",
          "Disable time travel"
        ]
      ],
      "explanation": [
        "파일 수 대비 크기가 작다는 것이 직접적인 증거입니다. VACUUM은 파일을 합치지 않고 참조가 끊긴 파일만 지웁니다.",
        "The tiny average file size is the direct evidence. VACUUM doesn't merge files; it only removes unreferenced ones."
      ],
      "concept": "diagnose-small-files",
      "reference": "https://docs.delta.io/latest/optimizations-oss.html"
    },
    {
      "prompt": [
        "동료가 새 런타임으로 테이블 기능(예: column mapping)을 켠 직후, 구버전 클라이언트가 더 높은 reader 프로토콜이나 지원하지 않는 기능이 필요하다는 오류를 낸다. 조치는?",
        "Right after a teammate enabled a table feature such as column mapping from a newer runtime, an older client errors that it needs a higher reader protocol or unsupported feature. What next?"
      ],
      "choices": [
        [
          "해당 기능을 지원하는 버전으로 읽기 클라이언트를 올린다",
          "Upgrade the reading client to a version that supports that feature"
        ],
        [
          "로그가 손상됐으니 RESTORE한다",
          "The log is corrupt; RESTORE the table"
        ],
        [
          "클라이언트 캐시를 지운다",
          "Clear the client's cache"
        ],
        [
          "스키마 검사를 끈다",
          "Disable schema enforcement"
        ]
      ],
      "explanation": [
        "오류는 프로토콜 호환성 문제를 직접 가리킵니다. RESTORE를 해도 업그레이드된 프로토콜 요구가 낮아지지 않을 수 있습니다.",
        "The error names protocol compatibility directly. RESTORE may not lower the upgraded protocol requirement."
      ],
      "concept": "diagnose-protocol-version",
      "reference": "https://docs.delta.io/latest/versioning.html"
    },
    {
      "prompt": [
        "재시도 후 HISTORY에 같은 작업이 만든 WRITE(Append) 두 버전이 있고, numOutputRows가 같다. 행 수도 두 배가 됐다. 가장 근거 있는 해석은?",
        "After a retry, HISTORY shows two WRITE (Append) versions from the same job with identical numOutputRows, and row counts doubled. What is the best-supported reading?"
      ],
      "choices": [
        [
          "재시도가 멱등하지 않은 append를 다시 실행했다. 멱등 쓰기 옵션이나 키 기반 MERGE를 쓴다",
          "The retry re-ran a non-idempotent append; use idempotent write options or a keyed MERGE"
        ],
        [
          "체크포인트가 행을 복제했다",
          "A checkpoint duplicated the rows"
        ],
        [
          "OPTIMIZE가 행을 중복시켰다",
          "OPTIMIZE duplicated rows"
        ],
        [
          "시간 여행 캐시 때문에 두 번 보인다",
          "A time-travel cache shows rows twice"
        ]
      ],
      "explanation": [
        "같은 지표의 append 커밋 두 개가 중복의 직접 증거입니다. 체크포인트와 OPTIMIZE는 행 내용을 바꾸지 않습니다.",
        "Two append commits with matching metrics are the direct evidence. Checkpoints and OPTIMIZE don't change row content."
      ],
      "concept": "diagnose-non-idempotent-retry",
      "reference": "https://docs.delta.io/latest/delta-batch.html#idempotent-writes"
    },
    {
      "prompt": [
        "변경 피드를 버전 0~10으로 읽자 오류가 난다. HISTORY상 버전 6에서야 enableChangeDataFeed가 설정됐다. 조치는?",
        "Reading the change feed for versions 0–10 errors. HISTORY shows enableChangeDataFeed was set only at version 6. What next?"
      ],
      "choices": [
        [
          "CDF를 켠 시점 이후 버전만 요청하고, 그 이전 변경은 다른 방법(예: 버전 비교)으로 얻는다",
          "Request only versions from when CDF was enabled; get earlier changes another way, such as version diffs"
        ],
        [
          "0~5 버전의 변경도 자동 생성되도록 다시 실행한다",
          "Rerun so changes for 0–5 are generated automatically"
        ],
        [
          "테이블을 RESTORE하면 과거 변경이 기록된다",
          "RESTORE the table to record past changes"
        ],
        [
          "VACUUM 후 다시 읽는다",
          "Run VACUUM and read again"
        ]
      ],
      "explanation": [
        "CDF는 켠 뒤의 변경만 기록합니다. 다시 실행하거나 RESTORE해도 과거 커밋의 변경 기록이 소급해서 생기지 않습니다.",
        "CDF records only changes made after it is enabled. Rerunning or restoring does not create change records for past commits."
      ],
      "concept": "diagnose-cdf-range",
      "reference": "https://docs.delta.io/latest/delta-change-data-feed.html"
    }
  ]
} satisfies AuthoredLesson;
