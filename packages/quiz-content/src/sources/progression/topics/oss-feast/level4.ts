import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Feast 경계 조건과 실패 의미를 판단한다.",
    "Reason about Feast limits and failure semantics."
  ],
  "example": "label_time = '12:00'; ttl = '1h'",
  "questions": [
    {
      "prompt": [
        "온라인 저장소는 엔티티당 최신값 하나만 보관한다. 어제 09:00의 값을 재현할 때 필요한 추가 자료는?\n\nonline now: user=u7, value=8, event_time=today 12:00",
        "The online store retains one latest value per entity. What additional data is needed to reconstruct yesterday at 09:00?\n\nonline now: user=u7, value=8, event_time=today 12:00"
      ],
      "choices": [
        [
          "과거 시각을 가진 오프라인 이력",
          "Offline history with historical timestamps"
        ],
        [
          "현재값을 어제 값으로 간주",
          "Treat the current value as yesterday's"
        ],
        [
          "엔티티 이름 변경",
          "Rename the entity"
        ],
        [
          "조회 timeout 증가",
          "Increase query timeout"
        ]
      ],
      "explanation": [
        "최신값만 보관하는 경로에서는 임의 과거 값이 사라집니다. 과거 이력을 별도로 조회해야 합니다.",
        "A latest-only path cannot reconstruct arbitrary past values; retrieve historical records separately."
      ],
      "concept": "feast-l4-q1",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "과거 조인이 event_time만 검사한다. 아래 행이 학습에 들어가면 어떤 누수가 있는가?\n\nprediction=10:00; event_time=09:50; became_available=10:20; value=post-processed outcome",
        "Historical retrieval checks only event_time. What leakage occurs if the row below enters training?\n\nprediction=10:00; event_time=09:50; became_available=10:20; value=post-processed outcome"
      ],
      "choices": [
        [
          "예측 당시 아직 없던 값이 들어가는 가용 시각 누수",
          "Availability-time leakage: the value did not exist at prediction time"
        ],
        [
          "TTL을 늘리면 과거 가용성이 보장",
          "A larger TTL guarantees past availability"
        ],
        [
          "미래 event_time만 허용되는 오류",
          "Only future event times are allowed"
        ],
        [
          "단위가 자동 정규화되는 현상",
          "Automatic unit normalization"
        ]
      ],
      "explanation": [
        "사건 시각이 과거라는 것만으로 당시 이용 가능한 값임을 입증하지 못합니다.",
        "A past event timestamp alone does not establish that the value was available at prediction time."
      ],
      "concept": "feast-l4-q2",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "사기 판정 시각은 결제 전인데 feature는 결제 승인 결과다. event_time을 억지로 한 시간 앞당기면?\n\nThe approval result was created after scoring.",
        "Fraud scoring occurs before payment, but the feature is the payment approval result. What if its event_time is artificially backdated by one hour?\n\nThe approval result was created after scoring."
      ],
      "choices": [
        [
          "실제 가용 시각은 바뀌지 않아 누수가 남는다",
          "Availability does not change, so leakage remains"
        ],
        [
          "항상 올바른 point-in-time 데이터가 된다",
          "It always becomes valid point-in-time data"
        ],
        [
          "정확도만 높으면 허용된다",
          "It is acceptable whenever accuracy rises"
        ],
        [
          "엔티티 조인이 자동 차단한다",
          "Entity joins automatically prevent it"
        ]
      ],
      "explanation": [
        "시각 표기 조작으로 미래 결과를 예측 당시 정보로 만들 수 없습니다.",
        "Changing a timestamp cannot turn a future outcome into information available at prediction time."
      ],
      "concept": "feast-l4-q3",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "두 feature를 별도 쓰기로 갱신하는 backend다. 조회가 두 쓰기 사이에 실행되면 가능한 결과는?\n\nbefore=(balance=10,limit=100); write balance=20; read; then write limit=200; no atomic snapshot guarantee",
        "A backend updates two features in separate writes. What can a lookup between the writes return?\n\nbefore=(balance=10,limit=100); write balance=20; read; then write limit=200; no atomic snapshot guarantee"
      ],
      "choices": [
        [
          "(20,100) 같은 혼합 버전",
          "A mixed version such as (20,100)"
        ],
        [
          "반드시 (10,100)",
          "Always (10,100)"
        ],
        [
          "반드시 (20,200)",
          "Always (20,200)"
        ],
        [
          "조회 자체가 항상 불가능",
          "Lookup is always impossible"
        ]
      ],
      "explanation": [
        "개별 feature 갱신 성공은 묶음의 원자 스냅샷을 뜻하지 않습니다.",
        "Successful individual feature updates do not establish an atomic feature-bundle snapshot."
      ],
      "concept": "feast-l4-q4",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "registry만 복구했고 온라인 값은 유실됐다. 서비스 복구 시험에서 무엇이 빠졌는가?\n\nDefinitions exist; all test entity lookups return missing.",
        "The registry was restored but online values were lost. What is missing from the service recovery test?\n\nDefinitions exist; all test entity lookups return missing."
      ],
      "choices": [
        [
          "정의뿐 아니라 데이터 저장소 복원·재물질화와 실제 lookup 검증",
          "Restore/rematerialize data stores and verify lookups, not just definitions"
        ],
        [
          "registry 파일 이름 변경",
          "Rename the registry file"
        ],
        [
          "모델 정확도 과거값 표시",
          "Display an old accuracy value"
        ],
        [
          "TTL을 무한대로 변경",
          "Set TTL to infinity"
        ]
      ],
      "explanation": [
        "정의와 데이터는 다른 복구 대상입니다. 실제 엔티티 값 조회까지 검증해야 합니다.",
        "Definitions and feature data are separate recovery targets. Verify actual entity-value lookups."
      ],
      "concept": "feast-l4-q5",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "같은 엔티티·event_time에 서로 다른 두 값이 있다. 재실행마다 결과가 달라지지 않게 하려면?\n\nu3, 09:00, value=10, revision=1\nu3, 09:00, value=12, revision=2",
        "Two values share the same entity and event_time. How can reruns avoid selecting different results?\n\nu3, 09:00, value=10, revision=1\nu3, 09:00, value=12, revision=2"
      ],
      "choices": [
        [
          "업무상 revision 우선순위와 중복 제거 규칙을 명시·시험",
          "Specify and test business revision priority and deduplication rules"
        ],
        [
          "입력 파일의 현재 줄 순서만 신뢰",
          "Trust only current file order"
        ],
        [
          "값 둘을 임의 평균",
          "Average them arbitrarily"
        ],
        [
          "엔티티 ID를 삭제",
          "Delete entity IDs"
        ]
      ],
      "explanation": [
        "동일 시각의 동률 정책이 없으면 결과가 입력 순서 등에 의존할 수 있습니다.",
        "Without a tie policy, selection can depend on incidental ordering."
      ],
      "concept": "feast-l4-q6",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    },
    {
      "prompt": [
        "0은 유효한 잔액이고 missing은 조회 실패일 수 있다. missing을 0으로 채우는 정책의 반례는?\n\nAn actual balance of 500 is temporarily unavailable during a store outage.",
        "Zero is a valid balance and missing can mean lookup failure. What is a counterexample to blindly filling missing with zero?\n\nAn actual balance of 500 is temporarily unavailable during a store outage."
      ],
      "choices": [
        [
          "조회 장애가 실제 0원으로 오표시된다",
          "A lookup outage is displayed as a real zero balance"
        ],
        [
          "0원 조회가 항상 실패한다",
          "A zero-balance lookup always fails"
        ],
        [
          "TTL이 자동 연장된다",
          "TTL automatically extends"
        ],
        [
          "엔티티 수가 줄어든다",
          "The entity count decreases"
        ]
      ],
      "explanation": [
        "유효한 0과 관측 불가를 구분해야 잘못된 업무 판단을 피합니다.",
        "Distinguish valid zero from unavailability to avoid incorrect business decisions."
      ],
      "concept": "feast-l4-q7",
      "reference": "https://docs.feast.dev/getting-started/components/online-store"
    },
    {
      "prompt": [
        "apply는 성공했지만 원본 금액 단위가 원에서 전으로 바뀌었다. 다음 검증은?\n\nModel expects major units; source now sends 10000 where the former value was 100.",
        "Apply succeeds, but the source amount unit changes to minor units. What must be verified next?\n\nModel expects major units; source now sends 10000 where the former value was 100."
      ],
      "choices": [
        [
          "대표 엔티티의 값·단위·예측 결과를 계약과 대조",
          "Reconcile representative entity values, units, and predictions with the contract"
        ],
        [
          "정의 등록 성공만으로 완료",
          "Declare completion from successful definition registration"
        ],
        [
          "조회 timeout만 증가",
          "Only increase lookup timeout"
        ],
        [
          "엔티티 이름만 바꾸기",
          "Only rename the entity"
        ]
      ],
      "explanation": [
        "정의 적용 성공은 feature의 업무 의미를 검증하지 않습니다.",
        "Successful definition application does not validate feature business semantics."
      ],
      "concept": "feast-l4-q8",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "개인 데이터 삭제 요청 뒤 feature 정의만 지웠다. 원본·온라인·오프라인 저장소에 값이 남아 있다. 완료 조건은?\n\nThe deletion policy applies to all retained copies within the authorized scope.",
        "After a deletion request, only the feature definition was removed. Values remain in source, online, and offline stores. What is required for completion?\n\nThe deletion policy applies to all retained copies within the authorized scope."
      ],
      "choices": [
        [
          "대상 저장소별 삭제·보존 정책과 재유입 방지를 확인",
          "Verify deletion/retention across relevant stores and prevent reintroduction"
        ],
        [
          "정의 삭제 로그만 확인",
          "Only inspect definition-deletion logs"
        ],
        [
          "registry 이름 변경",
          "Rename the registry"
        ],
        [
          "모든 값을 다른 열 이름으로 이동",
          "Move values into differently named columns"
        ]
      ],
      "explanation": [
        "정의 제거가 데이터 사본의 삭제를 뜻하지는 않습니다.",
        "Removing a definition does not delete retained data copies."
      ],
      "concept": "feast-l4-q9",
      "reference": "https://docs.feast.dev/getting-started/architecture-and-components"
    },
    {
      "prompt": [
        "같은 사건이 UTC와 +09:00으로 들어왔다. 올바른 과거 비교 전 필요한 것은?\n\n2026-01-01T00:00:00Z\n2026-01-01T09:00:00+09:00",
        "The same event arrives in UTC and +09:00 notation. What is needed before historical comparisons?\n\n2026-01-01T00:00:00Z\n2026-01-01T09:00:00+09:00"
      ],
      "choices": [
        [
          "같은 순간으로 정규화하고 경계·왕복 변환을 시험",
          "Normalize them to the same instant and test boundaries/round trips"
        ],
        [
          "두 시각을 다른 날로 분리",
          "Split them into different days"
        ],
        [
          "문자열 앞부분만 정렬",
          "Sort only string prefixes"
        ],
        [
          "시간대 정보를 제거하고 현지 시각으로 비교",
          "Drop offsets and compare local wall times"
        ]
      ],
      "explanation": [
        "표기된 현지 시각과 실제 순간을 구분해야 과거 조인 경계가 일관됩니다.",
        "Distinguish wall-time representation from the instant to preserve consistent historical join boundaries."
      ],
      "concept": "feast-l4-q10",
      "reference": "https://docs.feast.dev/getting-started/concepts/point-in-time-joins"
    }
  ]
} satisfies AuthoredLesson;
