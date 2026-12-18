import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계값·동시성·호환성·재시도 같은 한계 조건에서 승격 판단이 옳은지 검증한다.",
    "Verify promotion decisions at boundaries, under concurrency and retries, and for compatibility."
  ],
  "example": "auc: \"> 0.90\"     # strict\np95_ms: \"<= 100\"  # inclusive\nsubgroup_min_n: 200   # n<200 => INCONCLUSIVE (blocks)\napproval_ttl: 168h    # UTC",
  "questions": [
    {
      "prompt": [
        "가정: 별칭 변경은 마지막 쓰기가 이기고 조건부 갱신은 없습니다. 두 CI 작업이 둘 다 champion=v5를 읽고 v6, v7로 각각 옮기려 합니다. 덮어쓰기를 막는 검증은?",
        "Assume alias writes are last-write-wins with no conditional update. Two CI jobs both read champion=v5 and try to set v6 and v7. Which check prevents a silent override?"
      ],
      "choices": [
        [
          "승격을 잠금으로 직렬화하고, 쓰기 직전 champion이 여전히 v5인지 다시 확인해 아니면 중단한다",
          "Serialize promotions with a lock and re-check that champion is still v5 just before writing; abort otherwise"
        ],
        [
          "관문을 더 빨리 실행해 충돌 가능성을 줄인다",
          "Run gates faster to make collisions less likely"
        ],
        [
          "둘 다 쓰게 두고 나중에 쓴 쪽을 정답으로 삼는다",
          "Let both write and treat the later write as correct"
        ],
        [
          "각자 별칭을 만들고 나중에 시각으로 고른다",
          "Give each job its own alias and pick by timestamp later"
        ]
      ],
      "explanation": [
        "마지막 쓰기가 이기면 앞선 승격이 아무 기록 없이 사라질 수 있습니다. 속도는 경쟁 조건을 없애지 못하므로 직렬화와 '기대값 재확인'이 필요합니다.",
        "With last-write-wins, one promotion can vanish without a trace. Speed doesn't remove the race; serialization plus re-checking the expected value does."
      ],
      "concept": "concurrent-alias-promotion",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "예시 정책에서 후보가 AUC 0.900, p95 100ms입니다. 판정은?",
        "Under the example policy, a candidate has AUC 0.900 and p95 100ms. Verdict?"
      ],
      "choices": [
        [
          "불합격 — AUC는 0.90보다 '커야' 하므로 0.900은 미달이다",
          "Fail; AUC must be strictly greater than 0.90, so 0.900 misses"
        ],
        [
          "합격 — 두 값 모두 경계값과 같다",
          "Pass; both values sit exactly on the boundary"
        ],
        [
          "불합격 — p95 100ms가 기준을 넘는다",
          "Fail; p95 of 100ms exceeds the limit"
        ],
        [
          "불합격 — 두 조건 모두 미달이다",
          "Fail; both conditions miss"
        ]
      ],
      "explanation": [
        "AUC는 '>'라서 경계값을 포함하지 않고, 지연은 '<='라서 100ms를 포함합니다. 경계에서는 연산자마다 따로 확인해야 합니다.",
        "AUC uses '>' and excludes the boundary; latency uses '<=' and includes 100ms. At a boundary, check each operator separately."
      ],
      "concept": "threshold-boundary-operators",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "includeExample": true
    },
    {
      "prompt": [
        "champion v9에 문제가 있습니다. v8 서명은 tenure_days를 요구하지만, 현재 전처리(features@v3)는 tenure_months만 냅니다. 별칭만 v8로 옮기는 롤백이 유효한가요?",
        "Champion v9 is failing. v8's signature requires tenure_days, but current preprocessing (features@v3) emits only tenure_months. Is moving the alias alone back to v8 a valid rollback?"
      ],
      "choices": [
        [
          "아니다 — v8과 호환되는 전처리(features@v2)도 함께 되돌리고 계약 테스트로 확인해야 한다",
          "No; restore compatible preprocessing (features@v2) with it and confirm with a contract test"
        ],
        [
          "그렇다 — v8은 예전에 검증되었다",
          "Yes; v8 was verified before"
        ],
        [
          "그렇다 — 모델이 누락된 열을 0으로 채운다",
          "Yes; the model fills the missing column with zeros"
        ],
        [
          "아니다 — 롤백은 항상 재학습으로 해야 한다",
          "No; rollback must always be done by retraining"
        ]
      ],
      "explanation": [
        "v8의 검증은 당시 전처리와 짝을 이룬 상태에서 이루어졌습니다. 열을 자동으로 채운다는 보장은 없고, 재학습은 즉시 복구 수단이 아닙니다.",
        "v8 was verified together with the preprocessing of its time. Nothing guarantees missing columns get filled, and retraining is not an immediate recovery."
      ],
      "concept": "rollback-compatibility",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "champion은 holdout_2026_10에서 AUC 0.90, 후보는 holdout_2026_11에서 AUC 0.92로 평가했습니다. 후보가 더 낫다고 결론 낼 수 있나요?",
        "Champion scored AUC 0.90 on holdout_2026_10; the candidate scored 0.92 on holdout_2026_11. Can we conclude the candidate is better?"
      ],
      "choices": [
        [
          "아니다 — 같은 holdout에서 두 모델을 다시 평가해야 비교할 수 있다",
          "No; both must be evaluated on the same holdout before comparing"
        ],
        [
          "그렇다 — 더 최근 자료에서 더 높았다",
          "Yes; it scored higher on newer data"
        ],
        [
          "그렇다 — 차이가 0.02로 충분히 크다",
          "Yes; a 0.02 gap is large enough"
        ],
        [
          "아니다 — AUC는 모델끼리 비교할 수 없는 지표다",
          "No; AUC can never compare models"
        ]
      ],
      "explanation": [
        "자료가 다르면 점수 차이가 모델 때문인지 자료 난이도 때문인지 구별할 수 없습니다. AUC 자체는 같은 자료에서라면 비교에 쓸 수 있습니다.",
        "With different datasets, a gap could come from data difficulty rather than the model. AUC is fine for comparison on the same data."
      ],
      "concept": "same-holdout-comparison",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "예시 정책에서 하위집단 재현율 하한이 0.80입니다. 어떤 하위집단이 n=150, 재현율 0.86입니다. 판정은?",
        "Under the example policy, the subgroup recall floor is 0.80. One subgroup has n=150 and recall 0.86. Verdict?"
      ],
      "choices": [
        [
          "INCONCLUSIVE이므로 승격이 막힌다 — 표본이 200 미만이다",
          "INCONCLUSIVE, so promotion is blocked: the sample is below 200"
        ],
        [
          "통과 — 0.86은 0.80보다 높다",
          "Pass; 0.86 is above 0.80"
        ],
        [
          "불합격 — 재현율이 기준 미달이다",
          "Fail; recall is below the floor"
        ],
        [
          "해당 하위집단은 무시하고 진행한다",
          "Ignore that subgroup and proceed"
        ]
      ],
      "explanation": [
        "정책은 n<200이면 수치와 상관없이 판정 보류(차단)로 정합니다. 작은 표본에서는 높은 수치도 신뢰할 수 없다는 경계 조건입니다.",
        "The policy makes n<200 inconclusive and blocking, whatever the value. A high score on a small sample is not reliable evidence."
      ],
      "concept": "minimum-sample-boundary",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
      "includeExample": true
    },
    {
      "prompt": [
        "v20은 등록 당시 체크섬이 일치했지만, 결과물 위치가 s3://ml/latest/model.pkl처럼 덮어쓸 수 있는 경로입니다. 운영 로드 때 보장되는 것은?",
        "v20's checksum matched at registration, but its artifact location is an overwritable path such as s3://ml/latest/model.pkl. What is guaranteed when production loads it?"
      ],
      "choices": [
        [
          "보장되지 않는다 — 경로의 내용이 바뀔 수 있으므로 로드할 때 해시를 다시 확인해야 한다",
          "Nothing; the path's contents can change, so verify the hash again at load time"
        ],
        [
          "레지스트리 버전이 불변이라 내용도 같다",
          "The registry version is immutable, so the bytes are too"
        ],
        [
          "latest 경로는 항상 최신 승인본이라 안전하다",
          "A latest path always holds the newest approved model, so it is safe"
        ],
        [
          "등록 때 한 번 확인했으면 충분하다",
          "Checking once at registration is enough"
        ]
      ],
      "explanation": [
        "레지스트리의 메타데이터가 불변이어도, 가리키는 저장소 객체가 덮어써지면 바이트는 달라집니다. 로드 시점 검증이 이 틈을 막습니다.",
        "Registry metadata may be immutable while the storage object it points to is overwritten. Verifying at load time closes that gap."
      ],
      "concept": "mutable-artifact-path",
      "reference": "https://mlflow.org/docs/latest/ml/model/"
    },
    {
      "prompt": [
        "승인 유효기간은 168시간(UTC)입니다. 승인 시각 2026-12-01 09:00, 승격 시도 2026-12-08 10:00(둘 다 UTC). 판정은?",
        "Approval is valid for 168 hours (UTC). Approved at 2026-12-01 09:00; promotion attempted at 2026-12-08 10:00, both UTC. Verdict?"
      ],
      "choices": [
        [
          "만료 — 12-08 09:00에 끝났으므로 재승인이 필요하다",
          "Expired at 12-08 09:00; re-approval is required"
        ],
        [
          "유효 — 같은 날짜(8일) 안이다",
          "Valid; it is still the 8th"
        ],
        [
          "유효 — 7일은 날짜 기준으로 세어 12-08 종일까지다",
          "Valid; 7 days counts by calendar date through all of Dec 8"
        ],
        [
          "시간대가 달라 판단할 수 없다",
          "Cannot tell because of time zones"
        ]
      ],
      "explanation": [
        "168시간 뒤는 12-08 09:00(UTC)이고 시도는 그보다 1시간 늦습니다. 정책이 시간 단위로 정해져 있으므로 날짜 단위로 세면 안 되고, 두 시각 모두 UTC라 모호하지 않습니다.",
        "168 hours later is Dec 8 09:00 UTC, one hour before the attempt. The policy counts hours, not calendar dates, and both times are UTC."
      ],
      "concept": "approval-expiry",
      "reference": "https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
    },
    {
      "prompt": [
        "배치 작업은 00:00에 @champion을 한 번 로드하고 06:00까지 실행됩니다. 02:00에 champion이 v3에서 v4로 옮겨졌습니다. 어떤 버전이 모든 행을 점수화했나요?",
        "A batch job loads @champion once at 00:00 and runs until 06:00. At 02:00 champion moves from v3 to v4. Which version scored all rows?"
      ],
      "choices": [
        [
          "모든 행이 v3 — 로드할 때 해석한 버전을 계속 쓴다; 출력에 해석된 버전을 기록해 확인한다",
          "All rows used v3, the version resolved at load; record the resolved version in the output to confirm"
        ],
        [
          "02:00 이후 행은 v4",
          "Rows after 02:00 used v4"
        ],
        [
          "별칭이 바뀌어 작업이 실패한다",
          "The job fails when the alias changes"
        ],
        [
          "행마다 무작위로 섞인다",
          "Each row randomly gets one of the two"
        ]
      ],
      "explanation": [
        "별칭은 로드하는 순간 한 번 해석되어 프로세스 안의 모델로 고정됩니다. 별칭 이름만 기록하면 나중에 어느 버전이었는지 알 수 없으므로 번호를 남깁니다.",
        "The alias is resolved once at load, fixing the in-process model. Logging only the alias name loses which version was used, so record the number."
      ],
      "concept": "alias-resolution-time",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "CI의 '모델 등록' 단계가 시간 초과로 실패했지만 서버에서는 성공했습니다. 재시도하자 같은 실행에서 v12, v13이 생겼습니다. 재시도를 안전하게 하는 검증은?",
        "CI's register step timed out but actually succeeded server-side. The retry created v12 and v13 from the same run. Which check makes retries safe?"
      ],
      "choices": [
        [
          "등록 전에 같은 원천 실행·결과물 경로의 버전이 이미 있는지 확인하고, 있으면 그 버전을 재사용한다",
          "Before registering, check for an existing version with the same source run and artifact path, and reuse it if found"
        ],
        [
          "시간 초과 한도를 늘리면 충분하다",
          "Raising the timeout is enough"
        ],
        [
          "재시도를 아예 금지한다",
          "Forbid retries entirely"
        ],
        [
          "중복 버전은 나중에 사람이 지운다",
          "Let a person delete duplicates later"
        ]
      ],
      "explanation": [
        "시간 초과는 '실패'가 아니라 '결과를 모름'입니다. 한도를 늘려도 같은 상황은 다시 생기므로, 실행·경로를 기준으로 한 멱등(idempotent) 확인이 필요합니다.",
        "A timeout means the outcome is unknown, not that it failed. A longer timeout can still hit the same case, so an idempotency check keyed on run and path is needed."
      ],
      "concept": "idempotent-registration",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "소비자는 모르는 출력 필드를 무시하지만 score 필드는 반드시 필요합니다. 후보 출력 변경 중 하위 호환되는 것은?",
        "Consumers ignore unknown output fields but require score. Which candidate output change is backward compatible?"
      ],
      "choices": [
        [
          "score를 유지하고 explanation 필드를 새로 추가한다",
          "Keep score and add a new explanation field"
        ],
        [
          "score를 risk_score로 이름만 바꾼다",
          "Rename score to risk_score"
        ],
        [
          "score를 문자열 'high'/'low'로 바꾼다",
          "Change score to the strings 'high'/'low'"
        ],
        [
          "score를 빼고 상세 필드 묶음으로 대체한다",
          "Drop score and replace it with a group of detail fields"
        ]
      ],
      "explanation": [
        "주어진 조건에서 추가된 필드는 무시되고 score는 그대로 남습니다. 이름을 바꾸거나 형식을 바꾸거나 빼는 것은 모두 필수 필드를 깨뜨립니다.",
        "Under these assumptions, an added field is ignored and score is intact. Renaming, retyping or removing score breaks the required field."
      ],
      "concept": "output-schema-compatibility",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    }
  ]
} satisfies AuthoredLesson;
