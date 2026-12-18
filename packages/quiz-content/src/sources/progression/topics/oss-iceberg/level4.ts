import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "동시성·호환성·경계 조건에서 Iceberg 동작을 검증해 하나의 정확한 결과를 고른다.",
    "Verify Iceberg behavior at concurrency, compatibility and boundary conditions, and pick the one correct outcome."
  ],
  "example": "t0 scan starts on snapshot 200\nt1 writer commits 201 (delete)\nt2 scan finishes -> ? rows",
  "questions": [
    {
      "prompt": [
        "긴 스캔이 스냅샷 200에서 시작됐다. 스캔 도중 다른 작업이 행을 삭제하는 201을 커밋했다. 스캔 결과에 그 삭제가 반영될까?",
        "A long scan starts on snapshot 200. During the scan, another job commits 201, which deletes rows. Does the scan reflect the deletion?"
      ],
      "choices": [
        [
          "아니다. 스캔은 끝까지 스냅샷 200을 읽는다",
          "No; the scan reads snapshot 200 to the end"
        ],
        [
          "그렇다. 남은 파일부터 201이 적용된다",
          "Yes; 201 applies to the remaining files"
        ],
        [
          "스캔이 충돌 오류로 실패한다",
          "The scan fails with a conflict error"
        ],
        [
          "결과가 200과 201의 행을 섞는다",
          "The result mixes rows from 200 and 201"
        ]
      ],
      "explanation": [
        "읽기는 시작할 때 고정한 스냅샷을 일관되게 사용합니다. 그래서 동시 커밋이 진행 중인 읽기를 바꾸거나 실패시키지 않습니다.",
        "A read uses the snapshot it pinned at start throughout. A concurrent commit therefore can't change or fail an in-progress read."
      ],
      "concept": "reader-snapshot-isolation",
      "reference": "https://iceberg.apache.org/docs/latest/reliability/"
    },
    {
      "prompt": [
        "작업 A와 B가 동시에 같은 파티션에 append한다. A가 먼저 커밋해 B의 첫 시도가 실패했고 재시도 횟수는 남아 있다. 결과는?",
        "Jobs A and B append to the same partition concurrently. A commits first, B's first attempt fails, and B has retries left. Outcome?"
      ],
      "choices": [
        [
          "B가 A의 스냅샷 위에 append를 다시 적용해 두 작업의 행이 모두 남는다",
          "B reapplies its append on A's snapshot, and both jobs' rows remain"
        ],
        [
          "B가 A의 행을 덮어쓴다",
          "B overwrites A's rows"
        ],
        [
          "B는 항상 실패하고 데이터를 다시 써야 한다",
          "B always fails and must rewrite its data"
        ],
        [
          "두 커밋이 모두 롤백된다",
          "Both commits are rolled back"
        ]
      ],
      "explanation": [
        "append끼리는 논리적 충돌이 없어서, 재시도 때 새 기반 메타데이터 위에 매니페스트를 다시 붙이면 됩니다. 데이터 파일을 다시 쓸 필요가 없습니다.",
        "Appends don't logically conflict, so a retry reattaches the manifests on the new base metadata. No data files need rewriting."
      ],
      "concept": "append-append-retry",
      "reference": "https://iceberg.apache.org/docs/latest/reliability/"
    },
    {
      "prompt": [
        "2시간짜리 쓰기 작업이 진행 중인데 remove_orphan_files를 older_than=10분 전으로 실행했다. 경계 위험은?",
        "A 2-hour write job is in progress when remove_orphan_files runs with older_than = 10 minutes ago. What is the boundary risk?"
      ],
      "choices": [
        [
          "아직 커밋 전인 진행 중 작업의 파일이 고아로 보여 삭제되고 그 작업이 깨질 수 있다",
          "The job's not-yet-committed files look orphaned and may be deleted, breaking that job"
        ],
        [
          "현재 스냅샷의 커밋된 파일이 삭제된다",
          "Committed files in the current snapshot are deleted"
        ],
        [
          "위험 없음. 고아 판정은 항상 안전하다",
          "No risk; orphan detection is always safe"
        ],
        [
          "진행 중 작업이 끝날 때까지 프로시저가 자동 대기한다",
          "The procedure automatically waits for the job to finish"
        ]
      ],
      "explanation": [
        "커밋 전 파일은 어떤 메타데이터에도 없어서 고아와 구별되지 않습니다. 그래서 older_than은 가장 긴 쓰기 작업보다 충분히 길어야 합니다.",
        "Files written before commit appear in no metadata, so they can't be told apart from orphans. older_than must therefore be well beyond the longest write job."
      ],
      "concept": "orphan-cleanup-window",
      "reference": "https://iceberg.apache.org/docs/latest/maintenance/"
    },
    {
      "prompt": [
        "90일 된 스냅샷 50에 태그 q1_close가 보존 기간 없이 걸려 있다. expire_snapshots(older_than=7일 전)를 실행하면 50은?",
        "Snapshot 50 is 90 days old and carries tag q1_close with no max age. expire_snapshots(older_than = 7 days ago) runs. What happens to 50?"
      ],
      "choices": [
        [
          "유지된다. 태그가 참조하는 스냅샷은 만료되지 않는다",
          "It is kept; snapshots referenced by a tag aren't expired"
        ],
        [
          "7일보다 오래됐으므로 만료된다",
          "It expires because it is older than 7 days"
        ],
        [
          "태그는 남고 데이터 파일만 지워진다",
          "The tag remains but its data files are deleted"
        ],
        [
          "태그가 자동으로 최신 스냅샷으로 옮겨진다",
          "The tag moves to the latest snapshot automatically"
        ]
      ],
      "explanation": [
        "태그와 브랜치 같은 참조는 자신이 가리키는 스냅샷을 보존합니다. 태그는 고정된 스냅샷을 가리키므로 스스로 이동하지 않습니다.",
        "Refs such as tags and branches retain the snapshots they point to. A tag points to a fixed snapshot and never moves on its own."
      ],
      "concept": "tag-retention",
      "reference": "https://iceberg.apache.org/docs/latest/branching/"
    },
    {
      "prompt": [
        "write.delete.isolation-level=snapshot이다. DELETE WHERE day='05-01' 실행 중 다른 작업이 05-01 행을 새 파일로 append했다(파일 겹침 없음). 결과는?",
        "write.delete.isolation-level=snapshot. While DELETE WHERE day='05-01' runs, another job appends 05-01 rows in new files (no file overlap). Result?"
      ],
      "choices": [
        [
          "DELETE가 커밋되고 새로 추가된 05-01 행은 남는다",
          "The DELETE commits, and the newly appended 05-01 rows remain"
        ],
        [
          "DELETE가 충돌 오류로 실패한다",
          "The DELETE fails with a conflict"
        ],
        [
          "새로 추가된 행도 함께 삭제된다",
          "The appended rows are deleted too"
        ],
        [
          "append가 롤백된다",
          "The append is rolled back"
        ]
      ],
      "explanation": [
        "snapshot 격리는 동시 삭제 충돌은 검사하지만 새로 추가된 데이터는 검사하지 않습니다. 그래서 DELETE가 보지 못한 새 행은 남습니다. 새 데이터까지 검사하는 것은 serializable입니다.",
        "Snapshot isolation checks conflicting concurrent deletes but not newly added data, so new rows the DELETE never saw survive. Serializable is the level that also checks new data."
      ],
      "concept": "snapshot-vs-serializable",
      "reference": "https://iceberg.apache.org/docs/latest/configuration/"
    },
    {
      "prompt": [
        "amount 열이 decimal(10,2)이다. 다음 중 Iceberg가 메타데이터만으로 허용하는 변경은?",
        "Column amount is decimal(10,2). Which change does Iceberg allow as a metadata-only update?"
      ],
      "choices": [
        [
          "decimal(12,2)",
          "decimal(12,2)"
        ],
        [
          "decimal(10,4)",
          "decimal(10,4)"
        ],
        [
          "decimal(8,2)",
          "decimal(8,2)"
        ],
        [
          "int",
          "int"
        ]
      ],
      "explanation": [
        "decimal은 scale이 같을 때 precision만 넓힐 수 있습니다. scale을 바꾸거나 precision을 줄이면 기존 값을 그대로 표현할 수 없습니다.",
        "A decimal may only widen its precision while keeping the same scale. Changing the scale or shrinking the precision can't represent existing values unchanged."
      ],
      "concept": "decimal-promotion-boundary",
      "reference": "https://iceberg.apache.org/spec/"
    },
    {
      "prompt": [
        "3월 데이터는 days(ts), 6월 이후는 hours(ts)로 쓰였다. 3월 5일 09시 한 시간만 조회하면 3월 파일은 어떻게 가지치기될까?",
        "March data uses days(ts); data after June uses hours(ts). A query filters one hour, March 5 09:00. How are March files pruned?"
      ],
      "choices": [
        [
          "3월 5일 일 파티션 단위로 남고 그 하루 파일을 읽는다",
          "They are pruned to the March 5 day partition, so that day's files are read"
        ],
        [
          "09시 시간 파티션만 정확히 읽는다",
          "Only an exact 09:00 hour partition is read"
        ],
        [
          "옛 스펙은 가지치기되지 않아 전체를 읽는다",
          "The old spec isn't pruned, so everything is read"
        ],
        [
          "옛 스펙 파일은 결과에서 빠진다",
          "Old-spec files are excluded from results"
        ]
      ],
      "explanation": [
        "각 파일은 자기가 쓰인 스펙으로 가지치기됩니다. 일 단위 파일은 시간보다 잘게 나눌 수 없으므로 해당 하루 전체를 읽고, 결과 행은 필터가 정확히 거릅니다.",
        "Each file is pruned by the spec it was written with. Day-level files can't be split finer than a day, so the whole day is read and the filter then returns exact rows."
      ],
      "concept": "mixed-spec-pruning",
      "reference": "https://iceberg.apache.org/docs/latest/evolution/"
    },
    {
      "prompt": [
        "이력은 101→102→103→104(현재)이다. rollback_to_snapshot(102) 뒤 INSERT가 105를 만들었다. 105의 부모와 103·104의 상태는?",
        "History is 101→102→103→104 (current). After rollback_to_snapshot(102), an INSERT creates 105. What is 105's parent, and what is the status of 103 and 104?"
      ],
      "choices": [
        [
          "부모는 102이고, 103·104는 만료 전까지 남지만 현재 계보에서 빠진다",
          "Parent is 102; 103 and 104 remain until expired but aren't current ancestors"
        ],
        [
          "부모는 104이고, 103·104도 계보에 남는다",
          "Parent is 104; 103 and 104 stay in the lineage"
        ],
        [
          "부모는 102이고, 103·104는 즉시 삭제된다",
          "Parent is 102; 103 and 104 are deleted immediately"
        ],
        [
          "롤백 뒤에는 INSERT가 거부된다",
          "INSERTs are rejected after a rollback"
        ]
      ],
      "explanation": [
        "롤백은 현재 포인터만 102로 옮기므로 이후 커밋은 102에서 이어집니다. 103·104는 만료되기 전까지 메타데이터에 남아 있습니다.",
        "Rollback only moves the current pointer to 102, so later commits build on 102. Snapshots 103 and 104 stay in metadata until they expire."
      ],
      "concept": "rollback-lineage",
      "reference": "https://iceberg.apache.org/docs/latest/spark-procedures/"
    },
    {
      "prompt": [
        "앞 상황에서 현재는 105(부모 102)다. 다시 104로 돌아가려고 rollback_to_snapshot(104)를 호출하면?",
        "In that state, the current snapshot is 105 (parent 102). To go back to 104, rollback_to_snapshot(104) is called. What happens?"
      ],
      "choices": [
        [
          "104가 현재의 조상이 아니어서 실패한다. set_current_snapshot을 써야 한다",
          "It fails because 104 isn't an ancestor of current; use set_current_snapshot"
        ],
        [
          "성공해 104가 현재가 된다",
          "It succeeds and 104 becomes current"
        ],
        [
          "105와 104가 자동 병합된다",
          "105 and 104 are merged automatically"
        ],
        [
          "104가 만료되어 찾을 수 없다",
          "104 was expired and can't be found"
        ]
      ],
      "explanation": [
        "rollback_to_snapshot은 현재 계보의 조상으로만 되돌립니다. 다른 계보의 스냅샷으로 옮기려면 그 제약이 없는 set_current_snapshot을 씁니다.",
        "rollback_to_snapshot only goes back to an ancestor of the current lineage. To jump to a snapshot on another lineage, use set_current_snapshot, which has no such restriction."
      ],
      "concept": "rollback-ancestor-constraint",
      "reference": "https://iceberg.apache.org/docs/latest/spark-procedures/"
    },
    {
      "prompt": [
        "format-version 1 테이블을 행 단위 삭제 파일을 쓰려고 2로 올렸다. 나중에 일부 소비자 때문에 1로 되돌리려 하면?",
        "A format-version 1 table was upgraded to 2 to use row-level delete files. Later, because of some consumers, someone tries to set it back to 1. What happens?"
      ],
      "choices": [
        [
          "지원되지 않는다. 형식 버전 업그레이드는 한 방향이다",
          "Not supported; format version upgrades are one-way"
        ],
        [
          "즉시 되돌아가고 삭제 파일은 무시된다",
          "It reverts immediately and delete files are ignored"
        ],
        [
          "되돌리면 모든 파일이 v1으로 다시 쓰인다",
          "Reverting rewrites every file as v1"
        ],
        [
          "카탈로그를 바꾸면 되돌아간다",
          "Switching catalogs reverts it"
        ]
      ],
      "explanation": [
        "상위 버전 메타데이터나 삭제 파일은 하위 버전이 표현할 수 없으므로 다운그레이드는 거부됩니다. 업그레이드 전에 소비자 호환성을 확인해야 합니다.",
        "A lower version can't represent higher-version metadata or delete files, so downgrades are rejected. Check consumer compatibility before upgrading."
      ],
      "concept": "format-version-one-way",
      "reference": "https://iceberg.apache.org/spec/"
    }
  ]
} satisfies AuthoredLesson;
