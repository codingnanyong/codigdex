import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "보존 기간, 동시성, 플랫폼, 바이트 동일성의 경계에서 계보 기록이 여전히 성립하는지 검증한다.",
    "Verify whether lineage still holds at boundaries of retention, concurrency, platform and byte identity."
  ],
  "example": "$ dvc gc --workspace --cloud\n# keeps only objects used by the current workspace\n$ git checkout v1.2 && dvc pull\nERROR: failed to pull data from the cloud",
  "questions": [
    {
      "prompt": [
        "현재 작업 공간에서 'dvc gc --workspace --cloud'를 실행했다. 이후 예전 태그 v1.2를 체크아웃해 dvc pull을 하니 실패한다. 다른 사본은 없다고 가정할 때 올바른 판단은?",
        "You ran 'dvc gc --workspace --cloud' from the current workspace. Later, checking out tag v1.2 and running dvc pull fails. Assuming no other copy exists, what is correct?"
      ],
      "choices": [
        [
          "원격에서 v1.2 전용 데이터가 지워져 복원할 수 없다",
          "v1.2-only data was removed from the remote and cannot be restored"
        ],
        [
          "dvc checkout을 다시 하면 복원된다",
          "Running dvc checkout again restores it"
        ],
        [
          "Git이 데이터를 보관하므로 git pull로 복원된다",
          "Git stores the data, so git pull restores it"
        ],
        [
          "dvc pull --force로 복원된다",
          "dvc pull --force restores it"
        ]
      ],
      "explanation": [
        "--cloud와 함께 실행한 gc는 현재 작업 공간이 쓰지 않는 원격 객체도 지운다. Git에는 해시만 있으므로 데이터를 되살릴 수 없다. 오래된 버전을 남기려면 --all-commits 같은 범위를 써야 한다.",
        "gc with --cloud also deletes remote objects the current workspace does not use. Git holds only hashes, so the data cannot be restored. Keep old versions with a wider scope such as --all-commits."
      ],
      "concept": "dvc-gc-boundary",
      "reference": "https://dvc.org/doc/command-reference/gc"
    },
    {
      "prompt": [
        "여러 플랫폼을 담은 이미지의 인덱스 다이제스트로 FROM을 고정했다. amd64와 arm64 빌드 서버에서 각각 빌드한다. 무엇을 기대해야 하나?",
        "FROM is pinned to a multi-platform image index digest. You build on an amd64 server and an arm64 server. What should you expect?"
      ],
      "choices": [
        [
          "인덱스는 같지만 각 서버는 자기 플랫폼의 다른 이미지를 받는다",
          "The index is identical, but each server pulls a different platform image"
        ],
        [
          "두 서버가 바이트까지 같은 이미지를 받는다",
          "Both servers pull byte-identical images"
        ],
        [
          "arm64 서버는 빌드를 거부한다",
          "The arm64 server refuses to build"
        ],
        [
          "인덱스 다이제스트가 서버마다 바뀐다",
          "The index digest changes per server"
        ]
      ],
      "explanation": [
        "인덱스는 플랫폼별 매니페스트 목록이고, 각 서버는 자기 아키텍처 항목을 고른다. 그래서 재현 기록에는 플랫폼과 실제 받은 이미지 다이제스트도 남겨야 한다.",
        "An index lists per-platform manifests, and each host selects its own. Reproducibility records should include the platform and the resolved image digest."
      ],
      "concept": "multiplatform-digest",
      "reference": "https://docs.docker.com/build/building/multi-platform/"
    },
    {
      "prompt": [
        "학습이 10:00:00에 'TIMESTAMP AS OF 10:00:00'로 읽었고, 새 커밋이 10:00:00.5에 들어왔다. 계보에는 시각만 남았다. 같은 데이터를 확실히 다시 읽으려면?",
        "Training read with 'TIMESTAMP AS OF 10:00:00', and a commit landed at 10:00:00.5. Only the timestamp was recorded. How do you reliably reread the same data?"
      ],
      "choices": [
        [
          "읽기 시 해석된 테이블 버전 번호를 함께 기록한다",
          "Also record the table version the read resolved to"
        ],
        [
          "시각을 초 단위로 반올림해 기록한다",
          "Round the timestamp to whole seconds"
        ],
        [
          "읽기 전에 1분 기다리게 한다",
          "Wait one minute before reading"
        ],
        [
          "학습 시작 시각만 기록하면 충분하다",
          "Recording the job start time is enough"
        ]
      ],
      "explanation": [
        "시각 조회는 그 시각 이전에 커밋된 최신 버전으로 해석된다. 시계 정밀도나 반올림에 따라 다른 버전이 될 수 있으므로, 실제 읽은 버전 번호가 확실한 기준이다.",
        "A timestamp read resolves to the latest version committed at or before it. Clock precision or rounding can shift the version, so the version actually read is the reliable anchor."
      ],
      "concept": "timestamp-vs-version",
      "reference": "https://docs.delta.io/latest/delta-batch.html"
    },
    {
      "prompt": [
        "학습 결과 파일의 행 집합은 같지만 행 순서만 다르게 다시 쓰였다. 데이터 다이제스트는 파일 바이트로 계산한다. 다이제스트를 비교할 때 맞는 해석은?",
        "A training file was rewritten with the same rows in a different order. The digest is computed over file bytes. How should you interpret a digest comparison?"
      ],
      "choices": [
        [
          "다이제스트가 달라도 행 집합이 같을 수 있으니 별도 확인이 필요하다",
          "Digests may differ while the row set is identical, so check separately"
        ],
        [
          "다이제스트가 반드시 같다",
          "The digests must be identical"
        ],
        [
          "다이제스트가 다르면 행이 바뀐 것이 확실하다",
          "Different digests prove rows changed"
        ],
        [
          "바이트 다이제스트는 순서를 무시한다",
          "Byte digests ignore order"
        ]
      ],
      "explanation": [
        "바이트 해시는 순서에 민감하다. 그래서 '다르다'가 곧 '행이 다르다'를 뜻하지 않는다. 행 집합의 동일성은 정렬 후 비교 같은 별도 기준으로 확인해야 한다.",
        "Byte hashes are order-sensitive, so 'different' does not imply different rows. Verify set equality with a separate rule, such as comparing after sorting."
      ],
      "concept": "digest-order-sensitivity",
      "reference": "https://mlflow.org/docs/latest/ml/dataset/"
    },
    {
      "prompt": [
        "모델 폴더를 tar로 묶어 해시를 기록한다. 파일 내용은 같은데 다시 묶을 때마다 해시가 바뀐다. 가장 가능성 높은 경계 조건과 대응은?",
        "You tar a model folder and record its hash. File contents are unchanged, yet each re-tar gives a new hash. Likely boundary and remedy?"
      ],
      "choices": [
        [
          "아카이브의 시각·순서 메타데이터 차이. 파일별 내용 해시 목록을 기록한다",
          "Archive timestamp/order metadata; record per-file content hashes"
        ],
        [
          "SHA-256의 무작위성. 해시를 여러 번 평균 낸다",
          "SHA-256 randomness; average several hashes"
        ],
        [
          "파일 손상. 모델을 다시 학습한다",
          "File corruption; retrain the model"
        ],
        [
          "tar가 내용을 압축 손실한다. tar를 쓰지 않는다",
          "tar loses content; stop using tar"
        ]
      ],
      "explanation": [
        "tar는 수정 시각, 소유자, 항목 순서를 담으므로 내용이 같아도 아카이브 바이트가 달라질 수 있다. SHA-256은 결정적이다. 파일별 내용 해시 목록은 이 문제를 피한다.",
        "tar stores mtimes, owners and entry order, so archives can differ with identical contents. SHA-256 is deterministic. A per-file content-hash manifest avoids the issue."
      ],
      "concept": "reproducible-archive-hash",
      "reference": "https://www.gnu.org/software/tar/manual/html_node/Reproducibility.html"
    },
    {
      "prompt": [
        "CPU 서버에서 학습한 모델을 GPU 서버에서 같은 시드·코드·데이터로 다시 학습했다. 재현 판정 기준으로 알맞은 것은?",
        "A model trained on a CPU server is retrained on a GPU server with the same seed, code and data. Which reproducibility acceptance rule fits?"
      ],
      "choices": [
        [
          "정한 허용 오차 안의 지표 일치를 기준으로 한다",
          "Require metrics to match within a stated tolerance"
        ],
        [
          "모델 파일이 바이트까지 같아야 한다",
          "Require byte-identical model files"
        ],
        [
          "시드가 같으면 별도 비교가 필요 없다",
          "Identical seeds make comparison unnecessary"
        ],
        [
          "GPU 결과는 재현 판정에서 제외한다",
          "Exclude GPU results from reproducibility checks"
        ]
      ],
      "explanation": [
        "PyTorch는 플랫폼·장치가 다르면 같은 시드라도 완전히 같은 결과를 보장하지 않는다. 그래서 허용 오차를 미리 정해 비교하는 것이 검증 가능한 기준이다.",
        "PyTorch does not guarantee identical results across platforms or devices, even with one seed. A tolerance agreed in advance is the verifiable criterion."
      ],
      "concept": "cross-platform-tolerance",
      "reference": "https://pytorch.org/docs/stable/notes/randomness.html"
    },
    {
      "prompt": [
        "두 학습 작업이 동시에 같은 경로 s3://models/latest.pkl에 모델을 쓴다. 계보에는 경로만 남는다. 어떤 문제가 생기고 어떻게 막나?",
        "Two training jobs concurrently write s3://models/latest.pkl, and lineage records only that path. What breaks, and how do you prevent it?"
      ],
      "choices": [
        [
          "최종 파일을 만든 실행을 알 수 없다. 실행별 고유 경로와 해시를 기록한다",
          "The producing run is unknowable; use run-scoped paths and record hashes"
        ],
        [
          "두 모델이 하나로 자동 병합된다. 병합을 끈다",
          "The models auto-merge; disable merging"
        ],
        [
          "두 번째 쓰기가 항상 실패하니 문제없다",
          "The second write always fails, so nothing breaks"
        ],
        [
          "경로가 같으면 내용도 같다. 그대로 둔다",
          "Same path means same content; leave it"
        ]
      ],
      "explanation": [
        "마지막에 쓴 쪽이 덮어쓰고 경로만으로는 누가 썼는지 구분할 수 없다. 실행 ID가 들어간 경로와 내용 해시가 있어야 결과물과 실행을 정확히 연결할 수 있다.",
        "The last writer wins, and the path alone cannot tell which run wrote it. A run-scoped path plus a content hash ties the artifact to its run."
      ],
      "concept": "concurrent-overwrite",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "OpenLineage 이벤트가 COMPLETE(eventTime 10:05)가 먼저, START(eventTime 10:00)가 나중에 도착했다. runId는 같다. 소비자는 어떻게 처리해야 하나?",
        "OpenLineage events arrive COMPLETE (eventTime 10:05) before START (eventTime 10:00), with one runId. How should a consumer handle this?"
      ],
      "choices": [
        [
          "runId로 묶고 eventTime으로 순서를 정한다",
          "Group by runId and order by eventTime"
        ],
        [
          "도착 순서를 신뢰해 실행을 START 상태로 둔다",
          "Trust arrival order and leave the run in START"
        ],
        [
          "늦게 온 START를 버린다",
          "Discard the late START"
        ],
        [
          "두 이벤트를 다른 실행으로 기록한다",
          "Record the two events as different runs"
        ]
      ],
      "explanation": [
        "이벤트는 네트워크에서 순서가 바뀔 수 있다. 같은 실행인지는 runId로, 순서는 이벤트 시각으로 판단해야 최종 상태가 COMPLETE로 맞게 남는다.",
        "Events can be reordered in transit. Use runId for identity and eventTime for order, so the final state correctly stays COMPLETE."
      ],
      "concept": "out-of-order-events",
      "reference": "https://openlineage.io/docs/spec/run-cycle"
    },
    {
      "prompt": [
        "계보 시각이 지역마다 '2026-05-02 09:00'처럼 오프셋 없이 현지 시각으로 기록됐다. 서울과 런던 작업의 순서를 판단하면?",
        "Lineage times were stored as local times like '2026-05-02 09:00' without offsets. How do you order a Seoul job and a London job?"
      ],
      "choices": [
        [
          "오프셋이 없어 순서를 확정할 수 없다. 오프셋 포함 시각을 기록한다",
          "Order is undeterminable; record times with offsets"
        ],
        [
          "문자열이 작은 쪽이 먼저다",
          "The lexically smaller string came first"
        ],
        [
          "서울 시각이 항상 먼저다",
          "Seoul times always come first"
        ],
        [
          "둘이 같은 시각이다",
          "They happened at the same moment"
        ]
      ],
      "explanation": [
        "오프셋이 없으면 같은 문자열이 서로 다른 절대 시각을 뜻한다. OpenLineage의 eventTime처럼 시간대가 포함된 날짜·시간을 써야 순서를 비교할 수 있다.",
        "Without offsets, identical strings mean different instants. Use timezone-qualified date-times, as OpenLineage eventTime does, to compare order."
      ],
      "concept": "timezone-qualified-timestamps",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "사용자 삭제 요청으로 현재 customers 테이블에서 행을 지웠다. 계보상 모델 v7은 그 행이 있던 과거 스냅샷으로 학습됐다. 이 삭제의 효과 범위는?",
        "A deletion request removed rows from the current customers table. Lineage shows model v7 was trained on a past snapshot containing them. What does this deletion cover?"
      ],
      "choices": [
        [
          "현재 테이블만 바뀐다. 과거 스냅샷과 v7은 따로 처리해야 한다",
          "Only the current table changes; snapshots and v7 need separate handling"
        ],
        [
          "과거 스냅샷에서도 자동으로 지워진다",
          "It also removes rows from past snapshots"
        ],
        [
          "v7이 자동으로 재학습된다",
          "v7 is retrained automatically"
        ],
        [
          "v7의 학습 데이터 기록이 무효가 되어 사라진다",
          "v7's data lineage record is invalidated and deleted"
        ]
      ],
      "explanation": [
        "현재 테이블 삭제는 과거 버전이나 파생 모델에 전파되지 않는다. 계보는 처리할 대상을 찾게 해 줄 뿐이며, 스냅샷 정리와 모델 조치는 정책에 따라 따로 결정한다.",
        "Deleting current rows does not propagate to past versions or derived models. Lineage only locates what must be handled; snapshot cleanup and model actions follow policy separately."
      ],
      "concept": "deletion-propagation-boundary",
      "reference": "https://www.w3.org/TR/prov-primer/"
    }
  ]
} satisfies AuthoredLesson;
