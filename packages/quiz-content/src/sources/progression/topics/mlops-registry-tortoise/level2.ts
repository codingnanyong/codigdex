import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 설정·표·수치로 등록과 승격 결과를 실제로 예측한다.",
    "Predict actual registration and promotion outcomes from small configurations, tables and numbers."
  ],
  "example": "promotion_rule:\n  auc_min: 0.90            # >=\n  p95_latency_ms_max: 100  # <=\n  ece_max: 0.05            # <=\n  beat_champion_auc_by: 0.005",
  "questions": [
    {
      "prompt": [
        "fraud에 v1~v3가 있고 삭제된 버전은 없으며 @champion=v3입니다. 파이프라인이 새 결과물을 fraud로 등록하면?",
        "fraud has v1-v3, none deleted, and @champion=v3. A pipeline registers a new artifact under fraud. What happens?"
      ],
      "choices": [
        [
          "v4가 생기고 @champion은 여전히 v3를 가리킨다",
          "v4 is created and @champion still points to v3"
        ],
        [
          "v3가 새 결과물로 덮어써진다",
          "v3 is overwritten by the new artifact"
        ],
        [
          "v4가 생기고 @champion이 자동으로 v4로 옮겨진다",
          "v4 is created and @champion moves to v4 automatically"
        ],
        [
          "같은 이름이 이미 있어 등록이 실패한다",
          "Registration fails because the name already exists"
        ]
      ],
      "explanation": [
        "기존 이름으로 등록하면 다음 번호의 새 버전이 생깁니다. 별칭은 누군가 다시 지정해야만 옮겨지므로, 등록만으로 운영이 바뀌지 않습니다.",
        "Registering under an existing name creates the next numbered version. An alias moves only when it is explicitly reassigned, so registration alone does not change serving."
      ],
      "concept": "registration-creates-version",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "@champion=v2인 상태에서 champion을 v5로 다시 지정했습니다. 이후 models:/fraud@champion을 불러오면?",
        "With @champion=v2, champion is reassigned to v5. What does loading models:/fraud@champion return next?"
      ],
      "choices": [
        [
          "v5가 로드되고, v2에는 champion 별칭이 남지 않는다",
          "v5 loads, and v2 no longer carries the champion alias"
        ],
        [
          "v2와 v5가 모두 champion을 갖는다",
          "Both v2 and v5 carry champion"
        ],
        [
          "가장 최근에 등록된 버전이 로드된다",
          "The most recently registered version loads"
        ],
        [
          "별칭이 이미 있어서 재지정이 거부된다",
          "Reassignment is rejected because the alias already exists"
        ]
      ],
      "explanation": [
        "별칭은 한 버전만 가리키므로 재지정하면 v2에서 v5로 옮겨갑니다. 별칭 URI는 최신 버전이 아니라 지정된 버전으로 해석됩니다.",
        "An alias maps to one version, so reassignment moves it from v2 to v5. An alias URI resolves to the assigned version, not the newest one."
      ],
      "concept": "alias-reassignment",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "예시 규칙(AUC≥0.90, p95≤100ms, ECE≤0.05)에서 승격 가능한 후보는? A 0.93/120ms/0.03, B 0.91/90ms/0.04, C 0.95/80ms/0.07, D 0.89/70ms/0.02",
        "Under the example rule (AUC>=0.90, p95<=100ms, ECE<=0.05), which candidates qualify? A 0.93/120ms/0.03, B 0.91/90ms/0.04, C 0.95/80ms/0.07, D 0.89/70ms/0.02"
      ],
      "choices": [
        [
          "B만",
          "Only B"
        ],
        [
          "C만",
          "Only C"
        ],
        [
          "A와 B",
          "A and B"
        ],
        [
          "B와 D",
          "B and D"
        ]
      ],
      "explanation": [
        "모든 조건을 동시에 만족해야 합니다. A는 지연, C는 보정 오차(ECE), D는 AUC를 넘지 못합니다. 가장 높은 AUC(C)를 고르는 것이 흔한 실수입니다.",
        "Every condition must hold at once. A fails latency, C fails calibration error (ECE) and D fails AUC. Picking the highest AUC (C) is the common mistake."
      ],
      "concept": "multi-criteria-promotion-rule",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "includeExample": true
    },
    {
      "prompt": [
        "서비스 설정이 models:/churn/3을 불러옵니다. champion 별칭을 v3에서 v4로 옮긴 뒤 서비스를 재시작하면 제공되는 버전은?",
        "The service config loads models:/churn/3. After champion moves from v3 to v4, the service restarts. Which version is served?"
      ],
      "choices": [
        [
          "v3 — 번호로 고정한 URI는 별칭 변경을 따르지 않는다",
          "v3, because a URI pinned to a version number ignores alias changes"
        ],
        [
          "v4 — 재시작하면 champion을 다시 읽는다",
          "v4, because a restart re-reads champion"
        ],
        [
          "가장 높은 번호의 버전",
          "The highest-numbered version"
        ],
        [
          "별칭과 설정이 달라 로드에 실패한다",
          "Loading fails because the alias and config disagree"
        ]
      ],
      "explanation": [
        "설정은 별칭이 아니라 버전 3을 직접 가리킵니다. 별칭 변경을 반영하려면 설정이 models:/churn@champion을 써야 합니다.",
        "The config names version 3 directly, not an alias. To follow alias changes, it must use models:/churn@champion."
      ],
      "concept": "pinned-version-uri",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "같은 holdout에서 champion AUC 0.912, 후보 0.915입니다. 규칙은 'champion보다 0.005 이상 높아야 승격'. 결과는?",
        "On the same holdout, champion AUC is 0.912 and the candidate's is 0.915. The rule requires beating champion by at least 0.005. Outcome?"
      ],
      "choices": [
        [
          "승격하지 않는다 — 차이 0.003이 0.005보다 작다",
          "Do not promote; the 0.003 gap is below 0.005"
        ],
        [
          "승격한다 — 후보 점수가 더 높다",
          "Promote; the candidate scores higher"
        ],
        [
          "승격한다 — 0.915가 하한 0.90 이상이다",
          "Promote; 0.915 clears the 0.90 floor"
        ],
        [
          "학습 자료로 다시 평가해 차이를 키운다",
          "Re-evaluate on training data to widen the gap"
        ]
      ],
      "explanation": [
        "비회귀(non-regression) 기준은 최소 개선 폭을 요구합니다. 절대 하한 통과나 단순히 더 높다는 것만으로는 부족하고, 학습 자료로 평가하면 결과가 부풀려집니다.",
        "A non-regression rule requires a minimum improvement. Clearing the absolute floor or merely scoring higher is not enough, and evaluating on training data inflates results."
      ],
      "concept": "non-regression-margin",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "정책: 'ML 리드 역할과 리스크 역할이 각각 서로 다른 사람으로 승인'. v12 기록: kim(ML 리드) 승인, lee(ML 리드) 승인. 승격 가능한가요?",
        "Policy: approvals from the ML lead role and the risk role, by different people. v12 log: kim (ML lead) approved, lee (ML lead) approved. Can v12 be promoted?"
      ],
      "choices": [
        [
          "불가 — 리스크 역할 승인이 없다",
          "No; the risk-role approval is missing"
        ],
        [
          "가능 — 서로 다른 두 사람이 승인했다",
          "Yes; two different people approved"
        ],
        [
          "가능 — ML 리드 승인이 두 번이면 리스크를 대신한다",
          "Yes; two ML lead approvals substitute for risk"
        ],
        [
          "불가 — 같은 역할은 한 명만 승인할 수 있다",
          "No; only one person per role may approve"
        ]
      ],
      "explanation": [
        "조건은 인원 수가 아니라 역할의 조합입니다. 두 사람이 서로 달라도 둘 다 ML 리드라 리스크 승인 요건을 채우지 못합니다.",
        "The rule is about which roles approve, not how many people. Two different ML leads still leave the risk approval missing."
      ],
      "concept": "role-based-approval",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "이력: v5 승인·11월 운영, v6 반려·운영 안 함, v7 현재 champion·오류 발생. 즉시 롤백할 대상은?",
        "History: v5 approved and served in November; v6 rejected, never served; v7 is current champion and failing. What is the immediate rollback target?"
      ],
      "choices": [
        [
          "v5",
          "v5"
        ],
        [
          "v6 — v7 바로 전 버전이다",
          "v6, the version right before v7"
        ],
        [
          "v7을 다시 학습한 새 버전",
          "A retrained replacement for v7"
        ],
        [
          "v4",
          "v4"
        ]
      ],
      "explanation": [
        "롤백 대상은 '직전 번호'가 아니라 '마지막으로 검증되어 운영된 버전'입니다. v6은 반려되었고, 재학습은 즉시 복구가 아닙니다.",
        "The rollback target is the last verified version that actually served, not the previous number. v6 was rejected, and retraining is not an immediate recovery."
      ],
      "concept": "rollback-target-selection",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "같은 섀도 요청 10,000건에서 champion v3 오류율 2.0%, 후보 1.6%입니다. 규칙: '상대 오류 감소 15% 이상이면 승격'. 결과는?",
        "On the same 10,000 shadow requests, champion v3 errs at 2.0% and the candidate at 1.6%. Rule: promote if relative error reduction is at least 15%. Outcome?"
      ],
      "choices": [
        [
          "충족 — 상대 감소 20%",
          "Meets the rule: a 20% relative reduction"
        ],
        [
          "미충족 — 0.4%p는 15보다 작다",
          "Fails: 0.4 points is below 15"
        ],
        [
          "충족 — 1.6%가 2% 미만이기만 하면 된다",
          "Meets the rule only because 1.6% is below 2%"
        ],
        [
          "같은 요청이라 비교할 수 없다",
          "Cannot compare because the requests are identical"
        ]
      ],
      "explanation": [
        "상대 감소는 (2.0−1.6)/2.0=20%입니다. 퍼센트포인트 차이를 상대 비율과 혼동하는 것이 흔한 실수입니다. 같은 요청에서 비교하는 것은 오히려 공정한 조건입니다.",
        "Relative reduction is (2.0−1.6)/2.0 = 20%. Confusing percentage points with a relative rate is the trap. Identical requests make the comparison fair, not invalid."
      ],
      "concept": "relative-improvement-calculation",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "태그 표: v1 passed/contract=v1, v2 failed/v2, v3 passed/v2, v4 pending/v2. 'validation_status=passed AND data_contract=v2'를 만족하는 버전은?",
        "Tags: v1 passed/contract=v1, v2 failed/v2, v3 passed/v2, v4 pending/v2. Which version satisfies validation_status=passed AND data_contract=v2?"
      ],
      "choices": [
        [
          "v3",
          "v3"
        ],
        [
          "v1과 v3",
          "v1 and v3"
        ],
        [
          "v4 — 가장 최신이다",
          "v4, the newest"
        ],
        [
          "v2와 v3",
          "v2 and v3"
        ]
      ],
      "explanation": [
        "두 조건을 모두 만족하는 것은 v3뿐입니다. v1은 계약이 다르고, v2는 실패, v4는 아직 대기 상태입니다.",
        "Only v3 meets both conditions. v1 has a different contract, v2 failed and v4 is still pending."
      ],
      "concept": "tag-based-filtering",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "오늘 2026-12-18. 삭제 규칙: '미승인 AND 30일 넘음 AND 별칭 없음'. v1 승인·8월, v2 반려·9월·별칭 없음, v3 반려·12-10·별칭 없음, v4 반려·10월·challenger. 삭제 가능한 것은?",
        "Today is 2026-12-18. Delete only if unapproved AND older than 30 days AND alias-free. v1 approved, Aug; v2 rejected, Sep, no alias; v3 rejected, Dec 10, no alias; v4 rejected, Oct, challenger. Deletable?"
      ],
      "choices": [
        [
          "v2만",
          "Only v2"
        ],
        [
          "v2와 v4",
          "v2 and v4"
        ],
        [
          "v2와 v3",
          "v2 and v3"
        ],
        [
          "v1과 v2",
          "v1 and v2"
        ]
      ],
      "explanation": [
        "세 조건이 모두 필요합니다. v3는 8일밖에 지나지 않았고, v4는 별칭이 있으며, v1은 승인된 버전입니다.",
        "All three conditions are required. v3 is only 8 days old, v4 still has an alias and v1 is approved."
      ],
      "concept": "version-retention-rule",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    }
  ]
} satisfies AuthoredLesson;
