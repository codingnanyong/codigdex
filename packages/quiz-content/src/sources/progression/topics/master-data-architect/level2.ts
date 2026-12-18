import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "스키마·의미·grain 변경이 소비자를 깨뜨리는지 판별하고, 버전·호환성 규칙으로 안전하게 진화시킨다",
    "Determine whether schema, semantic or grain changes break consumers, and evolve them safely with versions and compatibility rules"
  ],
  "example": "models:\n  - name: fct_revenue\n    latest_version: 1\n    config: {contract: {enforced: true}}\n    columns:\n      - name: amount_minor\n        data_type: bigint\n        constraints: [{type: not_null}]\n    versions: [{v: 1}, {v: 2}]",
  "questions": [
    {
      "prompt": [
        "계약이 enforced인 fct_revenue에서 amount_minor를 numeric으로 의도적으로 바꾸자 dbt가 빌드 전에 실패했다. 다음 조치는?",
        "fct_revenue has an enforced contract. amount_minor was intentionally changed to numeric, and dbt fails before building. What next?"
      ],
      "choices": [
        [
          "새 모델 버전(v2)으로 변경을 게시하고 소비자를 v1에서 이관한다",
          "Publish the change as a new model version (v2) and migrate consumers off v1"
        ],
        [
          "계약 enforcement를 끄고 빌드한다",
          "Turn off contract enforcement and build"
        ],
        [
          "소비자 쪽 쿼리에서 각자 형 변환하게 한다",
          "Have each consumer cast the type in its own queries"
        ],
        [
          "열 이름만 바꿔 검사를 피한다",
          "Rename the column to sidestep the check"
        ]
      ],
      "explanation": [
        "계약 실패는 파괴적 변경을 미리 알려 주는 신호입니다. 의도된 변경이면 버전으로 공존시켜야 하며, enforcement를 끄면 소비자가 조용히 깨집니다.",
        "The contract failure is an early warning of a breaking change. An intended change should coexist as a new version; turning enforcement off lets consumers break silently."
      ],
      "concept": "contract-breaking-change-version",
      "reference": "https://docs.getdbt.com/docs/mesh/govern/model-versions"
    },
    {
      "prompt": [
        "Protobuf 메시지에서 필드 4번 discount를 지우고, 새 필드 promo_code를 같은 번호 4에 문자열로 추가하려 한다. 올바른 처리는?",
        "In a Protobuf message, field 4 (discount) was removed, and a new string field promo_code is about to reuse number 4. What is correct?"
      ],
      "choices": [
        [
          "4번과 이전 이름을 reserved로 지정하고 새 필드는 새 번호를 쓴다",
          "Mark number 4 and the old name as reserved, and give the new field a new number"
        ],
        [
          "번호 4를 재사용해도 이름이 다르니 안전하다",
          "Reusing number 4 is safe because the name differs"
        ],
        [
          "번호 4를 재사용하되 기본값을 지정한다",
          "Reuse number 4 but set a default value"
        ],
        [
          "메시지 전체를 새 이름으로 다시 만든다",
          "Recreate the whole message under a new name"
        ]
      ],
      "explanation": [
        "와이어 형식은 이름이 아니라 번호로 필드를 식별합니다. 번호를 재사용하면 옛 데이터가 새 필드로 잘못 해석되고, 기본값으로는 이를 막지 못합니다.",
        "The wire format identifies fields by number, not name. Reusing a number makes old data decode into the new field, and a default does not prevent that."
      ],
      "concept": "protobuf-reserved-fields",
      "reference": "https://protobuf.dev/programming-guides/proto3/#reserved"
    },
    {
      "prompt": [
        "Schema Registry 호환성이 BACKWARD인 주제에서 기본값 없는 필드 region을 추가한 스키마가 거부됐다. 의도를 유지하는 수정은?",
        "On a Schema Registry subject set to BACKWARD, a schema adding field region with no default is rejected. Which fix keeps the intent?"
      ],
      "choices": [
        [
          "region에 기본값을 지정해 새 스키마가 옛 데이터를 읽을 수 있게 한다",
          "Give region a default so the new schema can read old data"
        ],
        [
          "호환성 모드를 NONE으로 바꾼다",
          "Switch the compatibility mode to NONE"
        ],
        [
          "이전 스키마 버전을 레지스트리에서 삭제한다",
          "Delete earlier schema versions from the registry"
        ],
        [
          "변경할 때마다 새 subject로 게시한다",
          "Publish under a new subject for every change"
        ]
      ],
      "explanation": [
        "BACKWARD는 새 스키마를 쓰는 소비자가 옛 데이터를 읽을 수 있어야 한다는 뜻입니다. 기본값이 있으면 옛 레코드에도 region 값이 채워집니다. NONE으로 바꾸면 검사 자체가 사라집니다.",
        "BACKWARD means consumers on the new schema must read old data. A default fills region for old records. Switching to NONE removes the check altogether."
      ],
      "concept": "schema-registry-backward-default",
      "reference": "https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html"
    },
    {
      "prompt": [
        "status 값 'paid'가 'paid'와 'settled'로 나뉘었다. 자료형은 그대로이지만 status='paid'로 거르는 소비자의 매출이 줄었다. 판단은?",
        "The status value 'paid' was split into 'paid' and 'settled'. The type is unchanged, but consumers filtering status='paid' now undercount. What is the judgement?"
      ],
      "choices": [
        [
          "허용 값 변경도 계약 변경으로 보고 예고·accepted_values 테스트·전환 기간을 둔다",
          "Treat the allowed-value change as a contract change: announce it, add an accepted_values test and give a transition period"
        ],
        [
          "자료형이 같으므로 호환 변경이다",
          "It is compatible because the type is unchanged"
        ],
        [
          "원천에서 settled를 몰래 paid로 영구 매핑한다",
          "Silently and permanently map settled back to paid at the source"
        ],
        [
          "소비자가 대시보드 이상으로 알아채게 둔다",
          "Let consumers notice it through dashboard anomalies"
        ]
      ],
      "explanation": [
        "열거값의 의미 변경은 자료형이 같아도 소비자 로직을 깨뜨립니다. 몰래 매핑하면 새 상태의 의미가 사라지고 계약은 여전히 기록되지 않습니다.",
        "Changing enum meaning breaks consumer logic even when the type is the same. Silent mapping erases the new state's meaning and still leaves the contract undocumented."
      ],
      "concept": "enum-semantic-change",
      "reference": "https://docs.getdbt.com/reference/resource-properties/data-tests"
    },
    {
      "prompt": [
        "이중 실행 중 대조 결과가 'old_sum*100 = 9,812,300 / new_sum = 9,812,000; 차이 3행(old.amount NULL)'이다. 전환 결정은?",
        "During dual-running, reconciliation shows 'old_sum*100 = 9,812,300 / new_sum = 9,812,000; 3 rows differ (old.amount NULL)'. What is the cutover decision?"
      ],
      "choices": [
        [
          "NULL 처리 차이를 설명하고 해결할 때까지 전환을 보류한다",
          "Hold the cutover until the NULL-handling difference is explained and resolved"
        ],
        [
          "99.99% 일치하므로 바로 전환한다",
          "Cut over now because 99.99% matches"
        ],
        [
          "구필드를 먼저 삭제해 차이를 없앤다",
          "Delete the old field first so the difference disappears"
        ],
        [
          "두 합계의 평균을 공식 값으로 쓴다",
          "Use the average of both totals as the official value"
        ]
      ],
      "explanation": [
        "작은 차이도 체계적인 의미 차이를 뜻할 수 있습니다. 이중 실행은 설명되지 않는 차이를 찾으려는 것이므로, 비율만 보고 전환하면 이중 실행의 목적이 사라집니다.",
        "A small gap can signal a systematic semantic difference. Dual-running exists to surface unexplained differences, so cutting over on the match ratio defeats its purpose."
      ],
      "concept": "dual-run-reconciliation",
      "reference": "https://docs.getdbt.com/docs/mesh/govern/model-versions"
    },
    {
      "prompt": [
        "계약에서 customer_id에 not_null 제약을 추가하려 하는데, 과거 데이터에 NULL 1,204행이 있다. 올바른 순서는?",
        "The contract will add not_null to customer_id, but history has 1,204 NULL rows. What is the right sequence?"
      ],
      "choices": [
        [
          "기존 NULL을 원인 확인 후 보정하거나 격리한 다음 제약을 강제한다",
          "Investigate and repair or quarantine the existing NULLs, then enforce the constraint"
        ],
        [
          "제약을 먼저 걸고 실패는 나중에 처리한다",
          "Enforce first and handle failures later"
        ],
        [
          "NULL을 0으로 채워 제약을 통과시킨다",
          "Fill NULLs with 0 so the constraint passes"
        ],
        [
          "customer_id 열을 계약에서 뺀다",
          "Drop customer_id from the contract"
        ]
      ],
      "explanation": [
        "제약을 강화하기 전에 기존 위반부터 해소해야 빌드가 깨지지 않습니다. 0 같은 대체값은 존재하지 않는 고객을 만들어 조인을 오염시킵니다.",
        "Existing violations must be resolved before tightening, or builds break. A sentinel such as 0 invents a nonexistent customer and pollutes joins."
      ],
      "concept": "constraint-tightening-backfill",
      "reference": "https://docs.getdbt.com/reference/resource-properties/constraints"
    },
    {
      "prompt": [
        "fct_orders를 '주문당 1행'에서 '주문 라인당 1행'으로 바꾸려 한다. 열 이름과 자료형은 똑같다. 이 변경의 성격은?",
        "fct_orders will change from one row per order to one row per order line. Column names and types stay identical. What kind of change is this?"
      ],
      "choices": [
        [
          "grain 변경이므로 파괴적 변경이며 새 버전이나 새 모델로 게시한다",
          "A grain change, which is breaking; publish it as a new version or new model"
        ],
        [
          "스키마가 같으므로 호환 변경이다",
          "Compatible, because the schema is identical"
        ],
        [
          "행만 늘어나므로 소비자 영향이 없다",
          "No consumer impact, because only the row count grows"
        ],
        [
          "문서의 설명만 고치면 된다",
          "Only the docs description needs updating"
        ]
      ],
      "explanation": [
        "grain이 바뀌면 같은 SUM과 COUNT가 다른 값을 냅니다. 스키마 비교로는 잡히지 않는, 의미 수준의 파괴적 변경입니다.",
        "With a new grain, the same SUM and COUNT give different results. It is a semantic breaking change that schema comparison does not catch."
      ],
      "concept": "grain-change-breaking",
      "reference": "https://docs.getdbt.com/docs/mesh/govern/model-contracts"
    },
    {
      "prompt": [
        "Delta 테이블에 승인된 새 열 channel을 추가해 append하자 스키마 불일치로 쓰기가 실패했다. 이 쓰기에 맞는 처리는?",
        "Appending to a Delta table with an approved new column, channel, fails on schema mismatch. What fits this write?"
      ],
      "choices": [
        [
          "계약 검토를 마친 이 쓰기에만 mergeSchema로 열 추가를 명시적으로 허용한다",
          "Explicitly allow the column addition with mergeSchema for this reviewed write only"
        ],
        [
          "overwriteSchema로 테이블 스키마 전체를 바꾼다",
          "Replace the whole table schema with overwriteSchema"
        ],
        [
          "쓰기마다 새 테이블을 만든다",
          "Create a new table for every write"
        ],
        [
          "모든 테이블에서 스키마 검사를 전역으로 끈다",
          "Disable schema enforcement globally for all tables"
        ]
      ],
      "explanation": [
        "스키마 강제는 의도하지 않은 변경을 막는 장치이고, 승인된 추가는 쓰기 단위로 명시해 허용합니다. overwriteSchema는 기존 스키마와 데이터 계약을 통째로 바꿉니다.",
        "Schema enforcement blocks unintended changes; an approved addition is allowed explicitly per write. overwriteSchema replaces the existing schema and data contract wholesale."
      ],
      "concept": "delta-schema-merge",
      "reference": "https://docs.delta.io/latest/delta-batch.html#automatic-schema-update"
    },
    {
      "prompt": [
        "fct_revenue v2를 추가하면서 latest_version을 바로 2로 올리자, 버전을 지정하지 않은 ref가 모두 v2로 바뀌었다. 더 안전한 출시 방법은?",
        "When fct_revenue v2 was added, latest_version was set to 2 immediately, and every unpinned ref switched to v2. What is a safer rollout?"
      ],
      "choices": [
        [
          "latest_version을 1로 두고, 소비자가 ref(..., v=2)로 먼저 검증한 뒤 올린다",
          "Keep latest_version at 1; let consumers validate with ref(..., v=2), then raise it"
        ],
        [
          "v1을 즉시 삭제해 모두 v2를 쓰게 한다",
          "Delete v1 immediately so everyone uses v2"
        ],
        [
          "v2를 별도 이름의 모델로 복사한다",
          "Copy v2 into a model with a different name"
        ],
        [
          "모든 소비자의 ref에서 버전 지정을 제거한다",
          "Remove version pins from all consumer refs"
        ]
      ],
      "explanation": [
        "버전을 지정하지 않은 ref는 latest_version을 따릅니다. v2를 미리보기 상태로 두면 소비자가 직접 골라 검증할 수 있습니다. v1을 즉시 삭제하면 검증 기회가 없어집니다.",
        "Unpinned refs follow latest_version. Keeping v2 as a prerelease lets consumers opt in and validate. Deleting v1 immediately removes that chance."
      ],
      "concept": "model-version-prerelease-pinning",
      "reference": "https://docs.getdbt.com/docs/mesh/govern/model-versions"
    },
    {
      "prompt": [
        "이벤트 주제의 Schema Registry 호환성이 FORWARD다. 업그레이드 순서에 대해 이 모드가 허용하는 것은?",
        "An event subject's Schema Registry compatibility is FORWARD. What upgrade order does this mode allow?"
      ],
      "choices": [
        [
          "생산자를 먼저 올릴 수 있다. 옛 스키마의 소비자가 새 데이터를 읽을 수 있다",
          "Producers can upgrade first; consumers on the old schema can read the new data"
        ],
        [
          "소비자를 반드시 먼저 올려야 한다",
          "Consumers must upgrade first"
        ],
        [
          "생산자와 소비자를 동시에 올려야 한다",
          "Producers and consumers must upgrade simultaneously"
        ],
        [
          "어느 모드에서나 순서는 상관없다",
          "Order never matters in any mode"
        ]
      ],
      "explanation": [
        "FORWARD는 이전 스키마로 새 데이터를 읽을 수 있음을 보장하므로 생산자 먼저 배포에 맞습니다. 소비자 먼저 순서는 BACKWARD에 해당합니다.",
        "FORWARD guarantees the previous schema can read new data, which fits producer-first rollout. Consumer-first ordering corresponds to BACKWARD."
      ],
      "concept": "forward-compatibility-order",
      "reference": "https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html"
    }
  ]
} satisfies AuthoredLesson;
