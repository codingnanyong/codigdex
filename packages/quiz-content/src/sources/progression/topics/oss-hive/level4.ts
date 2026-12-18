import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "NULL, 경계값, 메타데이터 전용 변경, 동시 접근에서 Hive의 동작을 검증한다.",
    "Verify Hive behavior at edge cases: NULLs, boundaries, metadata-only changes and concurrent access."
  ],
  "example": "-- assume defaults unless stated\nhive.exec.max.dynamic.partitions=1000\nhive.exec.default.partition.name=__HIVE_DEFAULT_PARTITION__",
  "questions": [
    {
      "prompt": [
        "a와 b 모두 k가 NULL인 행이 하나씩 있다. a JOIN b ON a.k = b.k(INNER)에서 두 NULL 행은 어떻게 될까?",
        "Tables a and b each have one row with k = NULL. In a JOIN b ON a.k = b.k (inner), what happens to those NULL rows?"
      ],
      "choices": [
        [
          "서로 매칭되지 않아 결과에 나오지 않는다",
          "They do not match each other and are absent from the result"
        ],
        [
          "서로 매칭되어 한 행이 나온다",
          "They match each other, producing one row"
        ],
        [
          "NULL을 빈 문자열로 바꿔 매칭한다",
          "NULL is converted to an empty string and matched"
        ],
        [
          "NULL 키 때문에 쿼리가 실패한다",
          "The query fails because of a NULL key"
        ]
      ],
      "explanation": [
        "NULL = NULL은 참이 아니므로 등호 조인 조건을 만족하지 않습니다. 오류가 나는 것이 아니라 그 행들이 결과에서 빠질 뿐입니다.",
        "NULL = NULL is not true, so the equality join condition fails. There is no error; those rows simply drop out."
      ],
      "concept": "null-join-keys",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Joins"
    },
    {
      "prompt": [
        "EXTERNAL 테이블 logs에서 ALTER TABLE logs DROP PARTITION (dt='d1') 후 같은 위치로 ADD PARTITION (dt='d1')을 했다. d1을 조회하면?",
        "On EXTERNAL table logs, ALTER TABLE logs DROP PARTITION (dt='d1') runs, then ADD PARTITION (dt='d1') with the same location. What does querying d1 show?"
      ],
      "choices": [
        [
          "원래 행이 다시 보인다 — 파일이 남아 있었다",
          "The original rows reappear, because the files were kept"
        ],
        [
          "0행 — DROP이 파일도 지웠다",
          "Zero rows, because DROP also deleted the files"
        ],
        [
          "ADD PARTITION이 이미 쓰인 위치라 거부된다",
          "ADD PARTITION is refused because the location was used before"
        ],
        [
          "행이 두 배로 보인다",
          "The rows appear twice"
        ]
      ],
      "explanation": [
        "외부 테이블에서 파티션을 DROP하면 메타데이터만 사라지고 파일은 남습니다. 같은 위치로 다시 등록하면 같은 데이터가 그대로 보입니다.",
        "For an external table, DROP PARTITION removes only metadata; the files stay. Re-registering the same location exposes the same data."
      ],
      "concept": "external-drop-partition-keeps-data",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL"
    },
    {
      "prompt": [
        "기본 설정에서 동적 파티션 INSERT의 일부 행은 region이 NULL이다. 이 행들은 어디로 갈까?",
        "With default settings, some rows in a dynamic-partition INSERT have region NULL. Where do they go?"
      ],
      "choices": [
        [
          "region=__HIVE_DEFAULT_PARTITION__ 파티션",
          "The region=__HIVE_DEFAULT_PARTITION__ partition"
        ],
        [
          "버려지고 경고만 남는다",
          "They are dropped with only a warning"
        ],
        [
          "region=NULL이라는 문자열 파티션",
          "A partition named with the literal string region=NULL"
        ],
        [
          "전체 INSERT가 실패한다",
          "The whole INSERT fails"
        ]
      ],
      "explanation": [
        "NULL이나 빈 값의 동적 파티션 값은 기본 파티션 이름으로 저장됩니다. 그러니 region 필터 쿼리에서 이 행들이 빠질 수 있는지 확인해야 합니다.",
        "NULL or empty dynamic partition values go to the default partition name. Check whether region-filtered queries silently miss these rows."
      ],
      "concept": "default-dynamic-partition",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/DynamicPartitions"
    },
    {
      "prompt": [
        "대상에 dt=d1, d2, d3이 있다. INSERT OVERWRITE TABLE t PARTITION (dt) SELECT ...의 원본에는 d1, d2 행만 있다. d3은 어떻게 될까?",
        "Target has dt=d1, d2, d3. INSERT OVERWRITE TABLE t PARTITION (dt) SELECT ... has source rows only for d1 and d2. What happens to d3?"
      ],
      "choices": [
        [
          "그대로 남는다 — 결과에 나온 파티션만 덮어쓴다",
          "It stays unchanged; only partitions present in the output are overwritten"
        ],
        [
          "빈 파티션으로 덮어써진다",
          "It is overwritten as an empty partition"
        ],
        [
          "파티션이 삭제된다",
          "The partition is dropped"
        ],
        [
          "d1, d2 행이 d3에도 복사된다",
          "d1 and d2 rows are copied into d3 as well"
        ]
      ],
      "explanation": [
        "동적 파티션 OVERWRITE는 출력에 값이 있는 파티션만 교체합니다. 결과에 없는 파티션은 비우거나 삭제하지 않습니다.",
        "Dynamic-partition OVERWRITE replaces only partitions that receive output. Partitions absent from the output are neither emptied nor dropped."
      ],
      "concept": "dynamic-overwrite-untouched-partitions",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/DynamicPartitions"
    },
    {
      "prompt": [
        "hive.exec.max.dynamic.partitions=1000인데 INSERT가 서로 다른 dt 값 1,200개를 만든다. 결과는?",
        "hive.exec.max.dynamic.partitions=1000, and an INSERT produces 1,200 distinct dt values. What is the outcome?"
      ],
      "choices": [
        [
          "너무 많은 동적 파티션 오류로 문장이 실패한다",
          "The statement fails with a too-many-dynamic-partitions error"
        ],
        [
          "처음 1,000개만 쓰고 성공한다",
          "It writes the first 1,000 and succeeds"
        ],
        [
          "남는 200개는 기본 파티션에 합쳐진다",
          "The extra 200 are merged into the default partition"
        ],
        [
          "제한을 무시하고 1,200개를 모두 만든다",
          "It ignores the limit and creates all 1,200"
        ]
      ],
      "explanation": [
        "이 한도는 잘못된 파티션 열로 디렉터리가 폭증하는 것을 막는 안전장치라서, 넘으면 일부만 쓰지 않고 실패합니다. 한도를 올리기 전에 파티션 열이 맞는지부터 확인하세요.",
        "The limit is a guard against partition explosions from a wrong partition column, so exceeding it fails the statement rather than writing a subset. Check the column before raising the limit."
      ],
      "concept": "max-dynamic-partitions",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/Configuration+Properties"
    },
    {
      "prompt": [
        "transactional 테이블(100행)에서 세션 A가 SELECT COUNT(*)를 시작했다. 실행 중에 세션 B가 50행 INSERT를 커밋했다. A의 결과는?",
        "Session A starts SELECT COUNT(*) on a transactional table with 100 rows. While it runs, session B commits an INSERT of 50 rows. What does A return?"
      ],
      "choices": [
        [
          "100 — 시작 시점의 스냅샷을 읽는다",
          "100, because A reads the snapshot taken when it started"
        ],
        [
          "150 — 커밋된 행은 바로 보인다",
          "150, because committed rows are visible immediately"
        ],
        [
          "100과 150 사이의 임의 값",
          "Some value between 100 and 150"
        ],
        [
          "충돌 오류로 A가 실패한다",
          "A fails with a conflict error"
        ]
      ],
      "explanation": [
        "Hive ACID 읽기는 스냅샷 격리를 써서, 쿼리 시작 시점에 커밋된 데이터만 봅니다. 그래서 중간 값이 섞이지 않습니다.",
        "Hive ACID readers use snapshot isolation and see only data committed when the query started, so no partial in-between count appears."
      ],
      "concept": "acid-snapshot-isolation",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/Hive+Transactions"
    },
    {
      "prompt": [
        "dt는 STRING이고 일부 값이 '2026-9-30'처럼 0 없이 저장됐다. WHERE dt < '2026-10-01'에 '2026-9-30'이 포함될까?",
        "dt is STRING, and some values were stored without padding, like '2026-9-30'. Does WHERE dt < '2026-10-01' include '2026-9-30'?"
      ],
      "choices": [
        [
          "포함되지 않는다 — 문자열 비교에서 '9'가 '1'보다 크다",
          "No; in string comparison '9' sorts after '1'"
        ],
        [
          "포함된다 — 날짜 순서로 비교한다",
          "Yes; values are compared as dates"
        ],
        [
          "형식이 다르니 타입 오류가 난다",
          "No; the mismatched format raises a type error"
        ],
        [
          "포함된다 — 짧은 문자열이 항상 앞선다",
          "Yes; shorter strings always sort first"
        ]
      ],
      "explanation": [
        "STRING은 문자 단위로 비교되므로 '2026-9-30'이 '2026-10-01'보다 뒤로 정렬됩니다. 범위 조건과 파티션 가지치기가 올바르려면 0을 채운 고정 형식이 필요합니다.",
        "STRING compares character by character, so '2026-9-30' sorts after '2026-10-01'. Range filters and pruning need a fixed, zero-padded format."
      ],
      "concept": "string-date-comparison",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+UDF"
    },
    {
      "prompt": [
        "user 7은 orders에 3건이 있다. SELECT u.* FROM users u LEFT SEMI JOIN orders o ON u.id = o.user_id에서 user 7은 몇 번 나올까?",
        "user 7 has 3 rows in orders. In SELECT u.* FROM users u LEFT SEMI JOIN orders o ON u.id = o.user_id, how many times does user 7 appear?"
      ],
      "choices": [
        [
          "1번",
          "Once"
        ],
        [
          "3번",
          "3 times"
        ],
        [
          "0번",
          "0 times"
        ],
        [
          "orders 열을 선택하지 않아 오류",
          "Error, because no orders column is selected"
        ]
      ],
      "explanation": [
        "LEFT SEMI JOIN은 매칭되는 행이 있는지만 확인하므로 왼쪽 행을 최대 한 번만 반환합니다. 오른쪽 테이블 열은 SELECT에 쓸 수 없으며, 쓰지 않는 것이 정상입니다.",
        "LEFT SEMI JOIN only checks whether a match exists, so each left row appears at most once. Right-side columns cannot be selected, so omitting them is correct."
      ],
      "concept": "left-semi-join-once",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Joins"
    },
    {
      "prompt": [
        "대시보드가 조회 중인 ACID 테이블에서 메이저 컴팩션이 실행된다. 읽는 쪽에서는 어떤 일이 일어날까?",
        "A major compaction runs on an ACID table while dashboards query it. What do the readers experience?"
      ],
      "choices": [
        [
          "기존 base/delta 파일을 계속 읽고, 낡은 파일은 나중에 정리된다",
          "They keep reading the existing base/delta files; obsolete files are cleaned up later"
        ],
        [
          "컴팩션이 끝날 때까지 모든 조회가 막힌다",
          "All queries block until compaction finishes"
        ],
        [
          "반쯤 합쳐진 파일을 읽어 행이 누락된다",
          "They read a half-merged file and miss rows"
        ],
        [
          "컴팩션 동안 테이블이 오프라인이 된다",
          "The table goes offline during compaction"
        ]
      ],
      "explanation": [
        "컴팩션은 새 base를 따로 만들고, 기존 파일은 그것을 읽는 쿼리가 끝난 뒤에 정리합니다. 그래서 읽기를 막지 않고 반쯤 합쳐진 상태를 보여 주지도 않습니다.",
        "Compaction writes a new base separately and cleans old files only after readers using them finish, so it neither blocks reads nor exposes half-merged state."
      ],
      "concept": "compaction-and-readers",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/Hive+Transactions"
    },
    {
      "prompt": [
        "데이터가 있는 테이블이 INTO 8 BUCKETS다. ALTER TABLE t CLUSTERED BY (user_id) INTO 16 BUCKETS를 실행하면 기존 파일은?",
        "A table with data is bucketed INTO 8 BUCKETS. After ALTER TABLE t CLUSTERED BY (user_id) INTO 16 BUCKETS, what happens to the existing files?"
      ],
      "choices": [
        [
          "그대로다 — 메타데이터만 바뀌니 다시 써야 재배치된다",
          "Unchanged; only metadata changes, so data must be rewritten to rebucket"
        ],
        [
          "즉시 16개 버킷으로 재분배된다",
          "They are immediately redistributed into 16 buckets"
        ],
        [
          "기존 8개 파일이 삭제된다",
          "The existing 8 files are deleted"
        ],
        [
          "다음 쿼리 때 자동으로 재분배된다",
          "They are redistributed automatically on the next query"
        ]
      ],
      "explanation": [
        "버킷 설정을 ALTER로 바꾸면 메타데이터만 수정되고 기존 데이터는 재배치되지 않습니다. 버킷 정보에 의존하는 최적화를 쓰기 전에 데이터를 다시 써야 합니다.",
        "ALTERing the bucket spec changes metadata only and does not reorganize existing data. Rewrite the data before relying on bucket-based optimizations."
      ],
      "concept": "alter-buckets-metadata-only",
      "reference": "https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL"
    }
  ]
} satisfies AuthoredLesson;
