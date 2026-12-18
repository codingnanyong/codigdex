import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Feast 제약을 통합해 계획하고 검증한다.",
    "Plan and verify Feast under combined constraints."
  ],
  "example": "compare offline retrieval with serving values for fixed entity/time samples",
  "questions": [
    {
      "prompt": [
        "학습 성능은 높지만 서빙 점수가 다르다. 어떤 비교가 시간 누수와 전처리 차이를 함께 분리하는가?\n\nTraining joins by event_time; serving uses values actually available at prediction time; the model version is fixed.",
        "Training performs well but serving scores differ. Which comparison separates temporal leakage from transform mismatch?\n\nTraining joins by event_time; serving uses values actually available at prediction time; the model version is fixed."
      ],
      "choices": [
        [
          "고정 엔티티·예측 시각에 당시 가용 입력과 변환 단계별 벡터·최종 점수를 대조",
          "At fixed entity/prediction times reconcile then-available inputs, stepwise vectors, and final scores"
        ],
        [
          "현재 feature 평균만 비교",
          "Compare only current feature means"
        ],
        [
          "모델만 더 크게 재학습",
          "Retrain only a larger model"
        ],
        [
          "TTL만 늘려 재시험",
          "Only increase TTL and retest"
        ]
      ],
      "explanation": [
        "비교 입력의 시간 조건과 변환 경로를 각각 고정해야 원인을 구분합니다.",
        "Fix temporal input conditions and transformation paths separately to distinguish causes."
      ],
      "concept": "feast-l5-q1",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "lookup p95≤20ms와 데이터 나이≤5분이 모두 필요하다. 다음 중 출시 가능한 후보는?\n\nA: p95=8ms, age=12m\nB: p95=18ms, age=4m\nC: p95=25ms, age=1m\nD: p95=21ms, age=6m",
        "Lookup p95 must be at most 20ms and feature age at most five minutes. Which candidate is eligible?\n\nA: p95=8ms, age=12m\nB: p95=18ms, age=4m\nC: p95=25ms, age=1m\nD: p95=21ms, age=6m"
      ],
      "choices": [
        [
          "B",
          "B"
        ],
        [
          "A",
          "A"
        ],
        [
          "C",
          "C"
        ],
        [
          "D",
          "D"
        ]
      ],
      "explanation": [
        "응답 속도와 신선도는 독립된 기준이며 B만 둘 다 충족합니다.",
        "Lookup speed and freshness are independent; only B satisfies both."
      ],
      "concept": "feast-l5-q2",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "새 feature 정의는 등록됐지만 온라인 값은 아직 없다. 구 모델을 복구할 수 있어야 할 때 전환 순서는?\n\nNew model requires feature v2; old model requires v1; no valid v2 fallback exists.",
        "A new feature definition is registered but online values are absent. The old model must remain recoverable. Which rollout sequence fits?\n\nNew model requires feature v2; old model requires v1; no valid v2 fallback exists."
      ],
      "choices": [
        [
          "v2 과거·온라인 값을 검증하고 v1 복구 경로를 유지한 채 소비자를 단계 전환",
          "Verify v2 historical/online values, retain the v1 recovery path, and migrate consumers gradually"
        ],
        [
          "새 모델을 먼저 전체 배포",
          "Deploy the new model everywhere first"
        ],
        [
          "v1을 먼저 삭제",
          "Delete v1 first"
        ],
        [
          "등록 성공을 온라인 준비로 간주",
          "Treat registration success as online readiness"
        ]
      ],
      "explanation": [
        "정의·값·소비자의 준비 시점이 다릅니다. 실제 조회와 복구 경로를 확인한 뒤 전환합니다.",
        "Definitions, values, and consumers become ready at different times. Verify lookups and recovery before switching."
      ],
      "concept": "feast-l5-q3",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "6개월 전 평가를 감사해야 하지만 원본 테이블은 매일 덮인다. 무엇을 보존해야 하는가?\n\nAudit requires original entity/time rows and feature values; current registry alone is available.",
        "An evaluation from six months ago must be audited, but source tables are overwritten daily. What must be retained?\n\nAudit requires original entity/time rows and feature values; current registry alone is available."
      ],
      "choices": [
        [
          "원본 스냅샷·정의 버전·엔티티/예측 시각·변환 환경과 복구 시험",
          "Source snapshots, definition versions, entity/prediction times, transform environment, and restoration evidence"
        ],
        [
          "현재 registry만",
          "Only the current registry"
        ],
        [
          "현재 온라인 최신값만",
          "Only latest online values"
        ],
        [
          "최고 점수 스크린샷만",
          "Only a screenshot of the best score"
        ]
      ],
      "explanation": [
        "현재 정의만으로 덮인 과거 입력은 재구성되지 않습니다.",
        "Current definitions cannot reconstruct overwritten historical inputs."
      ],
      "concept": "feast-l5-q4",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "온라인 missing 비율이 1%에서 20%로 뛰었다. 잘못된 0 대체를 피하면서 서비스도 유지할 계획은?\n\nZero is valid; a separately validated conservative fallback exists; affected entities share one source.",
        "Online missing rate rises from 1% to 20%. Which plan preserves service without silently treating missing as zero?\n\nZero is valid; a separately validated conservative fallback exists; affected entities share one source."
      ],
      "choices": [
        [
          "영향·신선도·소스를 조사하고 명시적 fallback을 제한 적용하며 복구 시 원래 경로를 검증",
          "Investigate scope/age/source, apply the explicit fallback within its validated scope, and verify recovery to the normal path"
        ],
        [
          "모든 missing을 0으로 고정",
          "Replace every missing value with zero"
        ],
        [
          "전체 모델을 즉시 정상으로 선언",
          "Immediately declare the whole model healthy"
        ],
        [
          "missing 알림만 삭제",
          "Only delete missing alerts"
        ]
      ],
      "explanation": [
        "관측 실패·실제 0·대체 경로를 구분하고 대체의 적용 범위를 검증해야 합니다.",
        "Distinguish observation failure, real zero, and fallback behavior; verify the fallback's applicability."
      ],
      "concept": "feast-l5-q5",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "늦게 도착한 데이터가 과거 event_time을 가진다. 과거 모델 평가와 당시 서비스 사실을 모두 보존하려면?\n\nevent_time=Monday; available_time=Wednesday; Monday predictions lacked it.",
        "Late data carries old event_time. How can both retrospective evaluation and what serving actually knew be preserved?\n\nevent_time=Monday; available_time=Wednesday; Monday predictions lacked it."
      ],
      "choices": [
        [
          "사건·가용 시각과 수정 버전을 보존하고 재계산 평가와 당시 가용 평가를 분리",
          "Retain event/availability times and revision versions; separate restated evaluation from then-available evaluation"
        ],
        [
          "시각을 모두 Monday로 덮기",
          "Overwrite every timestamp as Monday"
        ],
        [
          "모든 과거 평가는 최신값으로 대체",
          "Replace every historical evaluation with latest values"
        ],
        [
          "늦은 데이터는 어떤 용도에도 삭제",
          "Delete all late data for every use"
        ]
      ],
      "explanation": [
        "사후 정정과 당시 의사결정 재현은 다른 질문이므로 기준을 구분해야 합니다.",
        "Restatement and reproduction of historical decisions answer different questions; keep their criteria separate."
      ],
      "concept": "feast-l5-q6",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "같은 user_id 숫자가 두 고객사에 존재한다. 고객 격리와 서빙 정확성을 함께 지키는 설계는?\n\nTenant A user 7 and tenant B user 7 have different feature values.",
        "The same numeric user_id exists in two tenants. Which design preserves tenant isolation and serving correctness?\n\nTenant A user 7 and tenant B user 7 have different feature values."
      ],
      "choices": [
        [
          "tenant를 포함한 식별·권한·저장 경계를 두고 같은 숫자 ID의 교차 조회를 거부 시험",
          "Use tenant-aware identity/authorization/storage boundaries and test denial for same-ID cross-tenant lookups"
        ],
        [
          "user_id만 전역 키로 공유",
          "Share user_id as the global key"
        ],
        [
          "대시보드 필터만 적용",
          "Only add a dashboard filter"
        ],
        [
          "두 고객 값을 평균",
          "Average both tenants' values"
        ]
      ],
      "explanation": [
        "식별자 충돌과 권한 경계를 함께 해결해야 값 혼합과 누출을 막습니다.",
        "Handle identity collisions and authorization together to prevent value mixing and leakage."
      ],
      "concept": "feast-l5-q7",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "온라인 저장소 이관 후보는 빠르지만 지연 갱신·missing 처리 의미가 다르다. 전환 전 비교 범위는?\n\nServing relies on key serialization, freshness, and explicit absence behavior.",
        "A new online store is faster but handles late updates and missing values differently. What must be compared before switching?\n\nServing relies on key serialization, freshness, and explicit absence behavior."
      ],
      "choices": [
        [
          "동일 키·값·누락·지연 쓰기·조회 지연과 복구를 실제 provider 경로로 대조",
          "Reconcile identical keys/values/absence/late writes/latency/recovery through actual provider paths"
        ],
        [
          "평균 latency만",
          "Only mean latency"
        ],
        [
          "정의 개수만",
          "Only definition counts"
        ],
        [
          "스토리지 이름만",
          "Only storage names"
        ]
      ],
      "explanation": [
        "속도가 좋아져도 조회 계약이 달라지면 모델 입력이 바뀔 수 있습니다.",
        "Better speed does not preserve the lookup contract; changed semantics can alter model inputs."
      ],
      "concept": "feast-l5-q8",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "금액 feature를 원에서 전으로 바꾼다. 구 모델은 계속 원을 기대한다. 안전한 이행은?\n\nOld value=12.34; new minor-unit value=1234; both consumers coexist for a week.",
        "An amount feature moves from major to minor units while the old model still expects major units. Which migration is safe?\n\nOld value=12.34; new minor-unit value=1234; both consumers coexist for a week."
      ],
      "choices": [
        [
          "버전 계약을 분리하고 병행 벡터·점수를 대조한 뒤 소비자와 복구 경로를 단계 전환",
          "Separate versioned contracts, compare parallel vectors/scores, and migrate consumers/recovery paths gradually"
        ],
        [
          "같은 이름의 값을 즉시 100배로 변경",
          "Immediately multiply values under the same name"
        ],
        [
          "구 모델을 그대로 새 값에 연결",
          "Connect the old model directly to new values"
        ],
        [
          "모델 정확도가 높으면 단위 검증 생략",
          "Skip unit checks if accuracy is high"
        ]
      ],
      "explanation": [
        "입력 의미를 유지한 양 버전 전환과 복구 가능성을 함께 검증해야 합니다.",
        "Verify both-version migration and recovery while preserving input meaning."
      ],
      "concept": "feast-l5-q9",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "점수가 떨어졌지만 모델은 바뀌지 않았다. source 지연과 전처리 변경이 동시에 있었다. 원인을 좁힐 비교는?\n\nModel version=M4 in both periods; feature age rose; one transform revision changed.",
        "Scores degrade with no model change, while source delay and preprocessing both changed. Which comparison narrows the cause?\n\nModel version=M4 in both periods; feature age rose; one transform revision changed."
      ],
      "choices": [
        [
          "고정 엔티티 집합에서 나이·missing·변환 전후 분포를 분리 비교하고 지연·변환을 각각 통제 재현",
          "For fixed entities compare age/missingness/pre/post-transform distributions and independently reproduce delay and transform effects"
        ],
        [
          "모델을 무조건 롤백",
          "Always roll back the model"
        ],
        [
          "전체 평균만 비교",
          "Only compare the overall mean"
        ],
        [
          "새 모델 학습으로 원인 판정을 대체",
          "Replace diagnosis with training a new model"
        ]
      ],
      "explanation": [
        "동시에 바뀐 원인들을 통제 실험과 단계별 입력 비교로 분리해야 합니다.",
        "Separate simultaneous changes through controlled reproduction and stepwise input comparison."
      ],
      "concept": "feast-l5-q10",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    }
  ]
} satisfies AuthoredLesson;
