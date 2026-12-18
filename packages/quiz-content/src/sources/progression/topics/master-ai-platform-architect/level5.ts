import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "모델·특징·설정 호환 묶음과 배포 전략을 수명주기 전체에서 다루고, 롤아웃 실패 시 복구가 실제로 동작함을 증거로 확인한다.",
    "Manage model, feature and configuration bundles and rollout strategy across the lifecycle, and prove with evidence that recovery actually works after a failed rollout."
  ],
  "example": "bundle v7: model=ranker@7 features=fs-2024-05 config=cfg-12\nrollout: canary 5% -> 50% -> 100%\nstatus: Progressing=False reason=ProgressDeadlineExceeded\ndrill: RTO target 15m, measured 42m",
  "questions": [
    {
      "prompt": [
        "kubectl rollout undo로 서빙을 v5 이미지로 되돌렸지만, 같은 이름의 ConfigMap 임계값은 이미 v6용으로 바뀌어 있어 결과가 틀립니다. 설계 교훈은?",
        "kubectl rollout undo restored the v5 image, but the same-named ConfigMap threshold was already changed for v6, so results are wrong. Design lesson?"
      ],
      "choices": [
        [
          "설정을 버전 이름의 불변 ConfigMap으로 만들어 파드 템플릿이 함께 되돌아가게 한다",
          "Version config as immutably named ConfigMaps referenced from the pod template so it rolls back together"
        ],
        [
          "rollout undo를 두 번 실행한다",
          "Run rollout undo twice"
        ],
        [
          "ConfigMap을 손으로 원복하는 절차서를 쓴다",
          "Write a manual ConfigMap revert runbook"
        ],
        [
          "임계값을 모델 코드에 하드코딩한다",
          "Hardcode the threshold in model code"
        ]
      ],
      "explanation": [
        "rollout undo는 파드 템플릿만 되돌리며, 이름으로 참조한 ConfigMap 내용은 그대로입니다. 버전 이름으로 참조하면 템플릿 롤백이 설정까지 함께 되돌립니다.",
        "Rollout undo reverts only the pod template; a ConfigMap referenced by name keeps its new content. Version-named references make the template rollback restore config too."
      ],
      "concept": "versioned-config-bundle",
      "reference": "https://kubernetes.io/docs/concepts/configuration/configmap/"
    },
    {
      "prompt": [
        "저장 공간 정리를 위해 서빙 Deployment의 revisionHistoryLimit을 0으로 설정했습니다. 복구에 미치는 영향은?",
        "To save space, the serving Deployment sets revisionHistoryLimit: 0. Effect on recovery?"
      ],
      "choices": [
        [
          "이전 ReplicaSet이 정리되어 rollout undo로 되돌릴 수 없다",
          "Old ReplicaSets are cleaned up, so rollout undo cannot roll back"
        ],
        [
          "롤백이 더 빨라진다",
          "Rollbacks become faster"
        ],
        [
          "현재 버전도 삭제된다",
          "The current version is deleted too"
        ],
        [
          "영향 없음, 레지스트리에서 자동 복원된다",
          "No effect; it restores from the registry automatically"
        ]
      ],
      "explanation": [
        "Deployment 롤백은 보존된 이전 ReplicaSet에 의존합니다. 0이면 되돌릴 대상이 사라지며, 모델 레지스트리가 이를 자동으로 대신하지 않습니다.",
        "Deployment rollback relies on retained old ReplicaSets. With 0, there is nothing to roll back to, and the model registry doesn't substitute automatically."
      ],
      "concept": "revision-history",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "서빙은 시작 시 models:/ranker@champion을 한 번 로드합니다. 장애로 champion 별칭을 v6로 되돌렸지만 오류가 계속됩니다. 이유는?",
        "Serving loads models:/ranker@champion once at startup. After an incident the champion alias was moved back to v6, but errors continue. Why?"
      ],
      "choices": [
        [
          "이미 로드한 프로세스는 별칭 변경을 모르므로 재로드나 재시작이 필요하다",
          "Running processes already loaded the old target; they need reload or restart"
        ],
        [
          "별칭은 한 번 정하면 바꿀 수 없다",
          "Aliases cannot be changed once set"
        ],
        [
          "v6가 레지스트리에서 자동 삭제되었다",
          "v6 was automatically deleted from the registry"
        ],
        [
          "별칭 변경은 다음 학습 후에 적용된다",
          "Alias changes apply after the next training run"
        ]
      ],
      "explanation": [
        "별칭은 로드 시점에 해석되는 포인터입니다. 이동해도 메모리에 올라간 모델은 바뀌지 않으므로 복구 절차에 소비자 재로드를 포함해야 합니다.",
        "An alias is resolved when loaded. Moving it doesn't change models already in memory, so recovery must include consumer reload."
      ],
      "concept": "alias-rollback-reload",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "카나리 5% 결과: v9 p99와 오류율은 v8과 같지만 예측 분포가 크게 달라졌습니다. 승격 기준은 운영 지표와 출력 분포 모두입니다. 결정은?",
        "Canary at 5%: v9 p99 and error rate match v8, but the prediction distribution shifted sharply. Promotion gate requires both ops metrics and output distribution. Decision?"
      ],
      "choices": [
        [
          "승격 중단: 출력 분포 기준을 통과하지 못했으므로 원인을 확인한다",
          "Halt promotion: the output-distribution gate failed; investigate"
        ],
        [
          "운영 지표가 같으니 100%로 승격",
          "Promote to 100% since ops metrics match"
        ],
        [
          "50%로 올려 표본을 키운다",
          "Go to 50% to enlarge the sample"
        ],
        [
          "기준에서 출력 분포를 빼고 승격",
          "Drop the distribution criterion and promote"
        ]
      ],
      "explanation": [
        "카나리는 정한 모든 기준을 통과해야 진행합니다. 실패한 상태로 비율을 늘리면 피해 범위만 커집니다.",
        "A canary advances only when all defined gates pass. Raising traffic while failing just widens impact."
      ],
      "concept": "canary-gate",
      "reference": "https://kubernetes.io/docs/concepts/workloads/management/"
    },
    {
      "prompt": [
        "복구 목록: v7 묶음 = model ranker@7, features fs-2024-05, config cfg-12. 저장소에 model 7과 cfg-12는 있지만 fs-2024-05 변환은 정리되어 없습니다. 판정은?",
        "Recovery list: bundle v7 = model ranker@7, features fs-2024-05, config cfg-12. Storage has model 7 and cfg-12, but the fs-2024-05 transform was garbage-collected. Verdict?"
      ],
      "choices": [
        [
          "v7은 복구 가능한 대상이 아니므로 보존 정책을 묶음 단위로 고친다",
          "v7 is not a restorable target; fix retention to operate per bundle"
        ],
        [
          "모델만 있으면 복구 가능하다",
          "Restorable, since the model exists"
        ],
        [
          "최신 특징 변환으로 대체하면 된다",
          "Substitute the latest feature transform"
        ],
        [
          "설정만 있으면 특징은 재계산된다",
          "Features recompute from config alone"
        ]
      ],
      "explanation": [
        "모델은 학습 당시 특징 변환과 짝이 맞아야 올바르게 동작합니다. 구성 요소별로 따로 정리하면 묶음이 깨지므로 묶음 단위로 보존해야 합니다.",
        "A model is correct only with the feature transform it was trained against. Per-component cleanup breaks bundles; retain per bundle."
      ],
      "concept": "bundle-retention",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "복구 훈련: RTO 목표 15분, 실제 v6 복구 42분, 그중 30분이 노드 캐시에서 빠진 20GB 이미지 다운로드였습니다. 판정은?",
        "Recovery drill: RTO target 15m; restoring v6 took 42m, 30m of it pulling a 20GB image evicted from node caches. Verdict?"
      ],
      "choices": [
        [
          "불합격: 이전 묶음 결과물을 빠르게 쓸 수 있게 준비한 뒤 다시 훈련한다",
          "Fail: keep prior bundle artifacts quickly available, then re-drill"
        ],
        [
          "결국 복구했으니 합격",
          "Pass, since recovery eventually worked"
        ],
        [
          "이미지 다운로드 시간은 측정에서 뺀다",
          "Exclude image pull time from the measurement"
        ],
        [
          "훈련을 생략하고 실제 장애 때 확인한다",
          "Skip drills and check during real incidents"
        ]
      ],
      "explanation": [
        "복구 훈련의 목적은 목표 시간 안에 되돌릴 수 있음을 입증하는 것입니다. 실제 장애에도 다운로드는 일어나므로 측정에서 뺄 수 없습니다.",
        "A drill must prove recovery within target. Real incidents include the pull, so it can't be excluded."
      ],
      "concept": "recovery-drill-rto",
      "reference": "https://kubernetes.io/docs/concepts/containers/images/"
    },
    {
      "prompt": [
        "GPU 노드에 남는 자리가 없습니다. 기본 maxSurge 25% 설정으로 모델 업데이트 롤아웃을 하자 새 파드가 Pending이라 멈춥니다. 용량 내에서 진행하려면?",
        "GPU nodes have no spare slots. A model rollout with default maxSurge 25% stalls because new pods stay Pending. How can it proceed within capacity?"
      ],
      "choices": [
        [
          "maxSurge 0, maxUnavailable 1로 한 개씩 교체하고 일시적 용량 감소를 감수한다",
          "Set maxSurge 0 and maxUnavailable 1 to replace one at a time, accepting temporary reduced capacity"
        ],
        [
          "maxSurge를 100%로 올린다",
          "Raise maxSurge to 100%"
        ],
        [
          "Recreate 전략이 무중단이다",
          "Use Recreate, which has no downtime"
        ],
        [
          "Pending 파드를 손으로 삭제한다",
          "Manually delete Pending pods"
        ]
      ],
      "explanation": [
        "surge는 추가 자리가 필요합니다. 하나씩 줄이고 늘리면 추가 용량 없이 진행되지만 그동안 용량이 줄어듭니다. Recreate는 모두 내린 뒤 올리므로 중단이 생깁니다.",
        "Surge needs extra slots. Replacing one at a time proceeds without extra capacity at the cost of reduced capacity. Recreate stops all pods first, causing downtime."
      ],
      "concept": "rolling-update-capacity",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "Deployment 상태가 Progressing=False, reason=ProgressDeadlineExceeded입니다. 팀은 Kubernetes가 자동으로 이전 버전으로 되돌렸다고 생각합니다. 맞나?",
        "The Deployment shows Progressing=False, reason=ProgressDeadlineExceeded. The team assumes Kubernetes rolled back automatically. Correct?"
      ],
      "choices": [
        [
          "아니다: 상태만 보고하므로 롤백은 운영자나 자동화가 수행해야 한다",
          "No: it only reports the condition; an operator or automation must roll back"
        ],
        [
          "맞다: 기한 초과 시 자동 롤백된다",
          "Yes: it auto-rolls back on deadline"
        ],
        [
          "맞다: 이전 ReplicaSet이 자동 확장된다",
          "Yes: the old ReplicaSet scales up automatically"
        ],
        [
          "Deployment가 삭제된다",
          "The Deployment is deleted"
        ]
      ],
      "explanation": [
        "Kubernetes는 진행 기한 초과를 조건으로 표시할 뿐 롤백하지 않습니다. 이 조건을 감지해 되돌리는 절차가 복구 설계에 포함되어야 합니다.",
        "Kubernetes surfaces the deadline as a condition but does not roll back. Recovery design must detect it and act."
      ],
      "concept": "progress-deadline",
      "reference": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
    },
    {
      "prompt": [
        "보관된 v4 모델 결과물이 손상되었습니다. 누군가 같은 코드와 데이터로 다시 학습하면 같은 모델이 나온다고 주장합니다. 판단은?",
        "The archived v4 model artifact is corrupted. Someone claims retraining with the same code and data yields the same model. Judgment?"
      ],
      "choices": [
        [
          "무작위성과 환경 차이로 동일 가중치를 보장할 수 없으니 보관된 결과물을 복구 기준으로 삼는다",
          "Randomness and environment differences don't guarantee identical weights; recovery should rely on retained artifacts"
        ],
        [
          "재학습은 항상 같은 모델을 만든다",
          "Retraining always produces the same model"
        ],
        [
          "다른 데이터로 학습해도 같다",
          "Even with different data it matches"
        ],
        [
          "가중치는 평가 점수만 같으면 동일하다",
          "Weights are identical if eval scores match"
        ]
      ],
      "explanation": [
        "재학습은 결과물 복구를 대신하지 못하며, 비슷한 점수가 같은 동작을 보장하지도 않습니다. 실행 결과물을 보관하고 무결성을 검사해야 합니다.",
        "Retraining is not artifact recovery, and similar scores don't guarantee identical behavior. Retain run artifacts and verify their integrity."
      ],
      "concept": "artifact-not-retraining",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "이전 묶음으로 복구하자 새 파드가 시작 직후 Ready가 되어 트래픽을 받았지만, 모델 로딩 전이라 30초간 500 오류가 났습니다. 수정할 것은?",
        "After restoring a prior bundle, new pods became Ready right after starting and took traffic before the model loaded, returning 500s for 30s. What should be fixed?"
      ],
      "choices": [
        [
          "준비 검사가 모델 적재 완료를 확인하도록 바꾼다",
          "Make the readiness probe check that the model has finished loading"
        ],
        [
          "liveness 검사 주기를 줄인다",
          "Shorten the liveness probe period"
        ],
        [
          "복제본 수를 늘린다",
          "Increase the replica count"
        ],
        [
          "오류를 무시하고 재시도에 맡긴다",
          "Ignore errors and rely on retries"
        ]
      ],
      "explanation": [
        "Ready 판정이 트래픽 투입 기준입니다. liveness는 재시작 여부만 다루므로 이 문제를 막지 못하고, 복제본이 늘어도 모두 같은 방식으로 일찍 Ready가 됩니다.",
        "Readiness gates traffic. Liveness only decides restarts, and more replicas would all turn Ready too early the same way."
      ],
      "concept": "readiness-model-loaded",
      "reference": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/"
    }
  ]
} satisfies AuthoredLesson;
