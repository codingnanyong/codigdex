import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그와 기록의 구체적인 증거로 계보 단절의 원인을 진단하되, 증거가 뒷받침하는 만큼만 결론 내린다.",
    "Diagnose lineage breaks from concrete log and record evidence, concluding only what the evidence supports."
  ],
  "example": "run 7f3a: git_commit=abc123  git_dirty=true\n$ git diff abc123 -- train.py\n-    loss = bce(y, p)\n+    loss = focal(y, p)",
  "questions": [
    {
      "prompt": [
        "실행 기록 git_commit=abc123, git_dirty=true. abc123에서 다시 학습하니 손실이 달랐다. diff는 train.py의 손실 함수 변경을 보여준다. 가장 증거에 맞는 진단은?",
        "Run record: git_commit=abc123, git_dirty=true. Retraining at abc123 gives a different loss, and the diff shows a changed loss in train.py. Which diagnosis fits the evidence best?"
      ],
      "choices": [
        [
          "실제 실행 코드에 커밋되지 않은 수정이 포함됐다",
          "The executed code included uncommitted edits"
        ],
        [
          "커밋 SHA가 손상되었다",
          "The commit SHA is corrupted"
        ],
        [
          "학습 데이터가 바뀌었다",
          "The training data changed"
        ],
        [
          "GPU가 다른 결과를 냈다",
          "The GPU produced different results"
        ]
      ],
      "explanation": [
        "dirty 표시와 diff가 함께 커밋 밖의 코드 변경을 보여준다. 데이터나 GPU를 의심할 증거는 제시되지 않았다. 수정을 커밋한 뒤 다시 실행해 확인한다.",
        "The dirty flag plus the diff show code changes outside the commit. Nothing presented implicates data or the GPU. Commit the edit and rerun to confirm."
      ],
      "concept": "dirty-working-tree",
      "reference": "https://git-scm.com/docs/git-status"
    },
    {
      "prompt": [
        "두 환경의 커밋 SHA와 데이터 해시는 같다. pip freeze 비교 결과 numpy만 1.26.4와 2.0.1로 다르고, 지표가 달라졌다. 다음 확인으로 가장 알맞은 것은?",
        "Commit SHA and data hash match in both environments. pip freeze differs only in numpy (1.26.4 vs 2.0.1), and metrics differ. What is the best next check?"
      ],
      "choices": [
        [
          "numpy를 1.26.4로 맞춰 다시 실행해 차이가 사라지는지 본다",
          "Rerun with numpy pinned to 1.26.4 and see whether the gap disappears"
        ],
        [
          "데이터를 다시 내려받는다",
          "Redownload the data"
        ],
        [
          "코드를 이전 커밋으로 되돌린다",
          "Revert the code to an earlier commit"
        ],
        [
          "시드를 바꿔 여러 번 돌린다",
          "Rerun with several different seeds"
        ]
      ],
      "explanation": [
        "관찰된 유일한 차이는 의존성 버전이므로 그것만 바꿔 비교하는 것이 원인을 가리는 실험이다. 데이터와 코드는 이미 같다고 확인됐다.",
        "The only observed difference is the dependency version, so varying just that isolates the cause. Data and code are already shown to match."
      ],
      "concept": "isolate-dependency-difference",
      "reference": "https://pip.pypa.io/en/stable/topics/repeatable-installs/"
    },
    {
      "prompt": [
        "학습 기록은 sales version=9다. 오늘 'VERSION AS OF 9' 조회가 데이터 파일 없음 오류로 실패한다. 이력에는 보존 기간 7일로 VACUUM 실행이 있고, 버전 9는 30일 전 것이다. 진단은?",
        "The record says sales version=9. Today 'VERSION AS OF 9' fails with missing data files. History shows VACUUM with 7-day retention, and version 9 is 30 days old. Diagnosis?"
      ],
      "choices": [
        [
          "VACUUM이 버전 9에 필요한 오래된 파일을 지웠다",
          "VACUUM removed old files that version 9 needed"
        ],
        [
          "버전 번호가 잘못 기록됐다",
          "The version number was recorded wrongly"
        ],
        [
          "테이블 스키마가 바뀌었다",
          "The table schema changed"
        ],
        [
          "조회 권한이 사라졌다",
          "Query permission was revoked"
        ]
      ],
      "explanation": [
        "VACUUM은 보존 기간보다 오래되어 현재 버전이 참조하지 않는 파일을 지운다. 그러면 그보다 오래된 버전은 시간 여행으로 읽을 수 없다. 오류가 '파일 없음'이라 권한 문제와도 다르다.",
        "VACUUM deletes unreferenced files older than the retention period, so older versions can no longer be time-traveled. The error is missing files, not a permission denial."
      ],
      "concept": "vacuum-breaks-time-travel",
      "reference": "https://docs.delta.io/latest/delta-utility.html"
    },
    {
      "prompt": [
        "계보 그래프에서 train_fraud 작업의 입력이 비어 있다. 저장된 START·COMPLETE 이벤트 모두 inputs: []다. 작업은 원시 SQL 연결로 테이블을 읽는다. 가장 근거 있는 결론은?",
        "The lineage graph shows no inputs for train_fraud. Its stored START and COMPLETE events both have inputs: []. The job reads tables through a raw SQL connection. Best-supported conclusion?"
      ],
      "choices": [
        [
          "이벤트가 입력을 보고하지 않았으니 수집 계측을 확인한다",
          "Events did not report inputs, so inspect the instrumentation"
        ],
        [
          "작업은 실제로 아무 데이터도 읽지 않았다",
          "The job truly read no data"
        ],
        [
          "백엔드가 입력을 삭제했다",
          "The backend deleted the inputs"
        ],
        [
          "입력 테이블이 존재하지 않는다",
          "The input tables do not exist"
        ]
      ],
      "explanation": [
        "그래프는 받은 이벤트만큼만 보여준다. 이벤트 자체에 입력이 비어 있으므로 문제는 보고 단계에 있다. 계보가 비었다고 작업이 데이터를 안 읽었다고 결론 낼 수는 없다.",
        "The graph shows only what events report, and the events themselves are empty, so the gap is in reporting. An empty lineage does not prove the job read nothing."
      ],
      "concept": "missing-lineage-instrumentation",
      "reference": "https://openlineage.io/docs/spec/object-model"
    },
    {
      "prompt": [
        "계보 그래프에 같은 버킷 데이터가 s3://lake/clicks와 s3a://lake/clicks 두 노드로 나뉘어 연결이 끊겼다. 원인으로 가장 알맞은 것은?",
        "The lineage graph splits the same data into nodes s3://lake/clicks and s3a://lake/clicks, breaking the chain. Most fitting cause?"
      ],
      "choices": [
        [
          "생산자와 소비자가 서로 다른 데이터셋 이름 규칙을 썼다",
          "Producer and consumer used different dataset naming"
        ],
        [
          "데이터가 두 벌로 복제됐다",
          "The data was duplicated into two copies"
        ],
        [
          "두 작업이 서로 다른 runId를 썼다",
          "The two jobs used different runIds"
        ],
        [
          "버킷 권한이 달라졌다",
          "Bucket permissions changed"
        ]
      ],
      "explanation": [
        "데이터셋은 namespace와 name으로 식별되므로 표기가 다르면 다른 노드가 된다. runId는 실행을 묶을 뿐 데이터셋 연결과는 무관하다. 이름 규칙을 통일해야 한다.",
        "Datasets are identified by namespace and name, so different spellings become different nodes. runId groups a run and does not join datasets. Align the naming convention."
      ],
      "concept": "dataset-naming-identity",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "기록된 SHA-256은 a1…, 내려받은 model.pt는 e3b0c442…이고 크기는 0바이트다. 기록상 크기는 120MB다. 먼저 할 일은?",
        "Recorded SHA-256 is a1…, the downloaded model.pt hashes to e3b0c442… and is 0 bytes, while the record says 120MB. What should you do first?"
      ],
      "choices": [
        [
          "다운로드가 불완전하다고 보고 다시 받아 해시를 재확인한다",
          "Treat it as an incomplete download; refetch and recheck the hash"
        ],
        [
          "기록된 해시를 새 값으로 갱신한다",
          "Update the recorded hash to the new value"
        ],
        [
          "모델을 다시 학습한다",
          "Retrain the model"
        ],
        [
          "0바이트 파일을 그대로 배포한다",
          "Deploy the 0-byte file as is"
        ]
      ],
      "explanation": [
        "e3b0c442…는 빈 입력의 SHA-256이고 크기도 0이므로 전송이 실패했을 가능성이 크다. 기록을 바꾸면 불일치를 숨기게 된다. 재학습은 필요 없을 수 있다.",
        "e3b0c442… is the SHA-256 of empty input, and the size is 0, pointing to a failed transfer. Changing the record would hide the mismatch, and retraining may be unnecessary."
      ],
      "concept": "checksum-truncated-download",
      "reference": "https://www.gnu.org/software/coreutils/manual/html_node/sha2-utilities.html"
    },
    {
      "prompt": [
        "감사 로그: 10:02 champion 별칭이 v5→v6로 이동. 서비스는 10:04에 모델을 다시 불러왔고 10:05부터 오류가 늘었다. 증거에 맞는 판단은?",
        "Audit log: 10:02 alias champion moved v5→v6. The service reloaded at 10:04, and errors rose from 10:05. Which judgment fits the evidence?"
      ],
      "choices": [
        [
          "v6 전환이 유력한 가설이니, 서빙 버전을 확인하고 별칭을 v5로 되돌려 검증한다",
          "v6 is the leading hypothesis; confirm the served version and revert the alias to v5 to test"
        ],
        [
          "v6가 원인임이 확정됐으니 v6를 삭제한다",
          "v6 is proven to be the cause, so delete v6"
        ],
        [
          "별칭과 무관하니 인프라만 조사한다",
          "The alias is unrelated, so investigate only infrastructure"
        ],
        [
          "v5도 결함이 있으니 둘 다 폐기한다",
          "v5 is also faulty, so discard both"
        ]
      ],
      "explanation": [
        "시간 순서는 강한 단서지만 인과를 증명하지는 않는다. 별칭을 되돌리는 것은 빠르게 되돌릴 수 있는 검증이다. 버전을 삭제하면 조사 증거가 사라진다.",
        "Timing is a strong clue but not proof. Reverting the alias is a fast, reversible test. Deleting the version would destroy evidence."
      ],
      "concept": "alias-change-incident",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "같은 시드·코드·데이터·환경인데 GPU 실행마다 val_loss가 0.4123, 0.4127처럼 조금씩 다르다. 모델에 scatter_add가 있다. 다음으로 할 확인은?",
        "Same seed, code, data and environment, yet GPU runs give val_loss 0.4123 vs 0.4127. The model uses scatter_add. What is the next check?"
      ],
      "choices": [
        [
          "torch.use_deterministic_algorithms(True)로 다시 돌려 차이가 사라지는지 본다",
          "Rerun with torch.use_deterministic_algorithms(True) and see if it vanishes"
        ],
        [
          "시드가 기록되지 않았다고 결론 낸다",
          "Conclude that the seed was not logged"
        ],
        [
          "데이터가 몰래 바뀌었다고 결론 낸다",
          "Conclude the data silently changed"
        ],
        [
          "모델 파일이 손상됐다고 결론 낸다",
          "Conclude the model file is corrupted"
        ]
      ],
      "explanation": [
        "일부 CUDA 연산은 같은 시드에서도 비결정적일 수 있다. 결정적 모드로 확인하는 것이 증거에 맞는 실험이다. 시드와 데이터는 같다고 주어졌다.",
        "Some CUDA operations can be nondeterministic even with one seed, so deterministic mode is the evidence-based test. Seed and data are given as identical."
      ],
      "concept": "gpu-nondeterminism",
      "reference": "https://pytorch.org/docs/stable/notes/randomness.html"
    },
    {
      "prompt": [
        "모델 v7(5월 1일 학습)의 기록에는 input=features_v3만 있다. 이 테이블은 5월 2일 같은 이름으로 덮어써졌다. 현재 features_v3로 v7을 재현하면 지표가 다르다. 결론은?",
        "Model v7 (trained May 1) records only input=features_v3. That table was overwritten in place on May 2. Retraining from today's features_v3 gives different metrics. Conclusion?"
      ],
      "choices": [
        [
          "현재 테이블이 학습 당시 입력과 같다고 볼 수 없다",
          "Today's table cannot be assumed to equal the training input"
        ],
        [
          "v7 코드에 버그가 있다",
          "v7's code has a bug"
        ],
        [
          "지표 계산이 틀렸다",
          "The metric calculation is wrong"
        ],
        [
          "v7이 다른 테이블로 학습됐다",
          "v7 was trained on a different table"
        ]
      ],
      "explanation": [
        "이름만 기록되고 버전이 없으니, 덮어쓴 뒤의 내용은 학습 입력을 대신할 수 없다. 코드 버그나 다른 테이블에 대한 증거는 없다.",
        "Only the name was recorded and the table was overwritten, so its current content cannot stand in for the training input. Nothing supports a code bug or another table."
      ],
      "concept": "in-place-overwrite-lineage",
      "reference": "https://docs.delta.io/latest/delta-batch.html"
    },
    {
      "prompt": [
        "레지스트리 v4의 source는 runs:/7f3a/model이다. 결과물 저장소에는 7f3a/artifacts/model_final/만 있다. 로드는 RESOURCE_DOES_NOT_EXIST로 실패한다. 먼저 의심할 것은?",
        "Registry v4 has source runs:/7f3a/model, but the artifact store holds only 7f3a/artifacts/model_final/. Loading fails with RESOURCE_DOES_NOT_EXIST. What should you suspect first?"
      ],
      "choices": [
        [
          "등록에 쓴 결과물 경로가 실제 기록된 경로와 다르다",
          "The registered artifact path differs from what was logged"
        ],
        [
          "모델 파일 내용이 손상됐다",
          "The model file content is corrupted"
        ],
        [
          "실행 7f3a가 존재하지 않는다",
          "Run 7f3a does not exist"
        ],
        [
          "레지스트리 버전 번호가 바뀌었다",
          "The registry version number changed"
        ]
      ],
      "explanation": [
        "실행 폴더는 있지만 등록에 쓴 하위 경로 이름이 다르다. 이는 손상이 아니라 경로 불일치 증거다. 실행이 없다는 판단은 남아 있는 폴더와 맞지 않는다.",
        "The run folder exists, but the registered subpath name differs. That is evidence of a path mismatch, not corruption. A missing run contradicts the existing folder."
      ],
      "concept": "artifact-path-mismatch",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    }
  ]
} satisfies AuthoredLesson;
