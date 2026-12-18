import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그와 레지스트리 기록에서 문제의 위치를 진단하되, 증거가 보여 주는 것 이상을 단정하지 않는다.",
    "Locate registry problems from logs and records without claiming more than the evidence shows."
  ],
  "example": "02:14 set_alias model=rec alias=champion version=9 actor=ci-bot\n09:00 serving loaded models:/rec@champion -> version 9\nERROR missing input 'session_count_30d'",
  "questions": [
    {
      "prompt": [
        "운영팀은 rec의 champion이 v8이라 믿었지만, 서비스는 v9를 로드했습니다. 감사 로그: '02:14 set_alias champion→9 actor=ci-bot'. 증거가 뒷받침하는 진단은?",
        "The team believed rec's champion was v8, but serving loaded v9. Audit log: '02:14 set_alias champion→9 actor=ci-bot'. Which diagnosis does the evidence support?"
      ],
      "choices": [
        [
          "ci-bot이 champion 별칭을 v9로 옮겼고, 서비스는 그 별칭을 따랐다",
          "ci-bot moved champion to v9, and serving followed the alias"
        ],
        [
          "v8의 결과물 파일이 v9 내용으로 덮어써졌다",
          "v8's artifact file was overwritten with v9's content"
        ],
        [
          "서비스가 별칭을 무시하고 가장 최신 버전을 골랐다",
          "Serving ignored the alias and chose the newest version"
        ],
        [
          "레지스트리 데이터베이스가 손상되었다",
          "The registry database is corrupted"
        ]
      ],
      "explanation": [
        "로그에는 별칭 변경과 행위자가 그대로 남아 있습니다. 파일 덮어쓰기나 손상은 이 증거로 뒷받침되지 않고, 서비스 로그도 별칭을 따라 해석했다고 보여 줍니다.",
        "The log records the alias change and who made it. Overwrites or corruption are unsupported by this evidence, and the serving log shows it resolved the alias."
      ],
      "concept": "alias-audit-log-diagnosis",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "v15 승격 직후 오류: \"missing input 'session_count_30d'\". 현재 전처리 출력 열은 user_id, session_count_7d이고, v15 서명은 session_count_30d를 요구합니다. 진단은?",
        "Right after v15's promotion: \"missing input 'session_count_30d'\". Preprocessing emits user_id and session_count_7d; v15's signature requires session_count_30d. Diagnosis?"
      ],
      "choices": [
        [
          "v15의 입력 계약이 현재 전처리 출력과 맞지 않았고, 승격 전에 호환성 검사가 없었다",
          "v15's input contract does not match current preprocessing output, and no compatibility check ran before promotion"
        ],
        [
          "서버 메모리 부족으로 열 하나가 잘렸다",
          "Memory pressure truncated one column"
        ],
        [
          "v15 결과물 파일이 손상되었다",
          "v15's artifact file is corrupted"
        ],
        [
          "champion 별칭이 존재하지 않는다",
          "The champion alias does not exist"
        ]
      ],
      "explanation": [
        "오류 메시지, 서명, 전처리 출력이 서로 맞지 않는 열 이름을 직접 보여 줍니다. 메모리나 파일 손상을 가리키는 증거는 없고, 모델은 정상적으로 로드되었습니다.",
        "The error, the signature and the preprocessing output show the column mismatch directly. Nothing points to memory or file corruption, and the model loaded fine."
      ],
      "concept": "signature-contract-mismatch",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "v10 승인 기록: AUC 0.94, dataset=holdout_2025_q1. 2026년 4분기 운영에서 품질이 떨어졌습니다. 이 증거로 말할 수 있는 것은?",
        "v10's approval record: AUC 0.94 on dataset=holdout_2025_q1. Production quality dropped in Q4 2026. What can this evidence support?"
      ],
      "choices": [
        [
          "승인 근거가 현재 트래픽을 대표하지 않아 v10의 현재 성능은 확인된 적이 없다; 최근 라벨 자료로 재평가가 필요하다",
          "The approval evidence doesn't represent current traffic, so v10's current performance was never verified; re-evaluate on recent labeled data"
        ],
        [
          "v10 결과물이 손상된 것이 확실하다",
          "v10's artifact is certainly corrupted"
        ],
        [
          "분포 변화가 품질 하락의 유일한 원인이다",
          "Distribution shift is the sole cause of the drop"
        ],
        [
          "AUC가 0.94였으므로 문제는 레지스트리와 무관하다",
          "Because AUC was 0.94, the registry is unrelated to the problem"
        ]
      ],
      "explanation": [
        "증거가 보여 주는 것은 평가 자료가 오래되었다는 사실까지입니다. 원인을 하나로 단정하거나 손상을 주장하는 것은 증거를 넘어섭니다.",
        "The evidence shows only that the evaluation data was old. Naming a single cause or claiming corruption goes beyond it."
      ],
      "concept": "stale-evaluation-evidence",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "등록할 때 붙인 태그는 sha256=a1f…인데, 서비스가 내려받은 파일의 sha256은 9c2…입니다. 알맞은 다음 조치는?",
        "The tag recorded at registration is sha256=a1f…, but the file serving downloaded has sha256=9c2…. What is the right next step?"
      ],
      "choices": [
        [
          "등록된 결과물과 다른 파일이므로 제공을 멈추고 저장 위치의 변경 이력을 조사한다",
          "The bytes differ from the registered artifact; stop serving it and investigate the storage location's change history"
        ],
        [
          "해시는 다운로드할 때마다 달라지므로 무시한다",
          "Ignore it, because hashes change on every download"
        ],
        [
          "태그를 새 해시로 고쳐 맞춘다",
          "Update the tag to the new hash"
        ],
        [
          "버전 번호를 올리면 해결된다",
          "Bumping the version number fixes it"
        ]
      ],
      "explanation": [
        "같은 바이트의 sha256은 항상 같습니다. 태그를 고치면 불일치라는 증거를 지우게 되고, 왜 바뀌었는지는 저장소 이력으로 확인해야 합니다.",
        "The sha256 of identical bytes never changes. Editing the tag erases the evidence of the mismatch; the storage history must explain why the bytes changed."
      ],
      "concept": "artifact-checksum-mismatch",
      "reference": "https://mlflow.org/docs/latest/ml/model/"
    },
    {
      "prompt": [
        "v11 승인 근거인 평가 보고서에는 model_uri: runs:/7b1/model이라고 적혀 있고, 레지스트리의 v11 원천 실행은 3e9입니다. 진단은?",
        "v11's supporting evaluation report says model_uri: runs:/7b1/model, but the registry shows v11's source run is 3e9. Diagnosis?"
      ],
      "choices": [
        [
          "보고서는 다른 실행의 모델을 평가했으므로 v11의 승인 근거가 되지 못한다",
          "The report evaluated a different run's model, so it does not support v11"
        ],
        [
          "실행 ID는 등록할 때 바뀌므로 문제없다",
          "Run IDs change at registration, so this is fine"
        ],
        [
          "7b1이 더 최신이므로 v11은 이미 낡았다",
          "7b1 is newer, so v11 is already outdated"
        ],
        [
          "평가 지표가 낮다는 뜻이다",
          "It means the evaluation metrics are low"
        ]
      ],
      "explanation": [
        "등록해도 원천 실행 ID는 바뀌지 않습니다. 평가 대상과 등록 대상의 연결이 끊어졌으니, v11 자체를 평가해야 합니다.",
        "Registration does not change the source run ID. The link between what was evaluated and what was registered is broken, so v11 itself must be evaluated."
      ],
      "concept": "evaluation-version-binding",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "정책: '승인자는 학습 작업 작성자와 달라야 한다'. 기록: v18 trained_by=park, approved_by=park. 진단은?",
        "Policy: the approver must differ from the training job's author. Record: v18 trained_by=park, approved_by=park. Diagnosis?"
      ],
      "choices": [
        [
          "독립 승인 요건 위반이므로 v18의 승인은 유효하지 않고, 다른 승인자가 검토해야 한다",
          "The independent-approval rule is violated, so v18's approval is invalid and another approver must review"
        ],
        [
          "승인 시각만 빠졌을 뿐 문제없다",
          "Only the approval time is missing; nothing else is wrong"
        ],
        [
          "모델 성능이 낮다는 증거다",
          "It proves the model performs poorly"
        ],
        [
          "별칭 이름이 잘못되었다",
          "The alias name is wrong"
        ]
      ],
      "explanation": [
        "기록이 보여 주는 것은 직무 분리(separation of duties) 위반입니다. 성능이나 별칭에 대해서는 아무것도 말해 주지 않습니다.",
        "The record shows a separation-of-duties violation. It says nothing about performance or aliases."
      ],
      "concept": "separation-of-duties",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "관문 로그: 'AUC 0.91>=0.90 PASS; latency SKIPPED (no benchmark artifact); promote: done'. 지연 검사는 필수입니다. 진단은?",
        "Gate log: 'AUC 0.91>=0.90 PASS; latency SKIPPED (no benchmark artifact); promote: done'. Latency is a required check. Diagnosis?"
      ],
      "choices": [
        [
          "필수 검사의 결과가 없는데도 통과로 처리되었다; 결과가 없으면 승격을 막아야 한다",
          "A missing required result was treated as passing; a missing result must block promotion"
        ],
        [
          "AUC가 통과하면 지연 검사는 생략해도 된다",
          "Latency can be skipped once AUC passes"
        ],
        [
          "벤치마크 결과물이 너무 커서 생긴 문제다",
          "The benchmark artifact was too large"
        ],
        [
          "AUC 기준이 너무 낮게 설정되었다",
          "The AUC threshold is set too low"
        ]
      ],
      "explanation": [
        "로그는 지연 검사가 실행되지 않았는데 승격이 끝났다고 보여 줍니다. 크기 문제나 기준값이 적절한지는 이 로그로 판단할 수 없습니다.",
        "The log shows promotion completed without the latency check running. Artifact size or threshold choice cannot be judged from this log."
      ],
      "concept": "fail-closed-gate",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "레지스트리에서 v14에 champion과 challenger 별칭이 함께 붙어 있고, champion 대 challenger 비교 대시보드는 두 쪽 결과가 똑같습니다. 진단은?",
        "In the registry, v14 carries both champion and challenger, and the champion-vs-challenger dashboard shows identical results. Diagnosis?"
      ],
      "choices": [
        [
          "두 별칭이 같은 버전을 가리켜 자기 자신과 비교하고 있다",
          "Both aliases point to the same version, so the dashboard compares v14 with itself"
        ],
        [
          "두 모델의 성능이 우연히 완전히 같다",
          "The two models happen to perform identically"
        ],
        [
          "대시보드 캐시가 오래되었다",
          "The dashboard cache is stale"
        ],
        [
          "challenger 별칭은 원래 비교 지표가 없다",
          "Challenger aliases never have comparison metrics"
        ]
      ],
      "explanation": [
        "한 버전은 여러 별칭을 가질 수 있습니다. 레지스트리 기록이 같은 버전임을 직접 보여 주므로, 우연이나 캐시를 원인으로 가정할 필요가 없습니다.",
        "One version can hold several aliases. The registry record directly shows both point to v14, so coincidence or caching need not be assumed."
      ],
      "concept": "alias-collision",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "로드 오류: \"alias 'prod' not found for model 'fraud'\". 레지스트리의 별칭은 champion→v7, challenger→v8뿐입니다. 진단은?",
        "Load error: \"alias 'prod' not found for model 'fraud'\". The registry's only aliases are champion→v7 and challenger→v8. Diagnosis?"
      ],
      "choices": [
        [
          "설정이 존재하지 않는 별칭 prod를 참조한다; 의도한 별칭으로 설정을 고쳐야 한다",
          "The config references a nonexistent alias 'prod'; correct the config to the intended alias"
        ],
        [
          "v7 결과물이 손상되었다",
          "v7's artifact is corrupted"
        ],
        [
          "레지스트리 서버가 다운되었다",
          "The registry server is down"
        ],
        [
          "fraud 등록 모델이 삭제되었다",
          "The fraud registered model was deleted"
        ]
      ],
      "explanation": [
        "레지스트리가 응답해 별칭 목록을 확인할 수 있으므로 서버 다운이나 모델 삭제는 아닙니다. 버전을 해석하기 전에 실패했으니 결과물 손상과도 관계가 없습니다.",
        "The registry answered and its alias list is visible, so it is not down and the model exists. The load failed before resolving a version, so artifacts are not involved."
      ],
      "concept": "alias-resolution-error",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "후보 AUC 0.99, champion 0.88입니다. 계보 기록을 보니 후보 학습 스냅샷이 평가 holdout ID의 34%를 포함합니다. 진단은?",
        "Candidate AUC is 0.99 vs champion 0.88. Lineage shows the candidate's training snapshot contains 34% of the holdout IDs. Diagnosis?"
      ],
      "choices": [
        [
          "학습·평가 자료가 겹쳐(누수) 평가 근거가 무효이므로 깨끗한 holdout으로 다시 평가해야 한다",
          "Train/eval overlap (leakage) invalidates the evidence; re-evaluate on a clean holdout"
        ],
        [
          "후보가 실제로 훨씬 좋아졌다",
          "The candidate is genuinely far better"
        ],
        [
          "champion 평가가 잘못되었다",
          "Champion's evaluation was wrong"
        ],
        [
          "겹침이 50% 미만이면 무시해도 된다",
          "Overlap under 50% can be ignored"
        ]
      ],
      "explanation": [
        "겹친 행은 모델이 이미 본 자료라 점수가 부풀려집니다. 겹침 비율에 안전한 기준은 없고, 증거가 가리키는 문제는 후보 쪽 평가입니다.",
        "Overlapping rows were already seen in training, which inflates the score. No overlap level is safe, and the evidence points to the candidate's evaluation."
      ],
      "concept": "evaluation-leakage",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    }
  ]
} satisfies AuthoredLesson;
