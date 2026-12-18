import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 도메인이 공유하는 데이터에서 grain·소유자·소비 경계를 진단해 올바른 책임 위치를 결정한다",
    "Diagnose grain, ownership and consumption boundaries in data shared across domains, and place responsibility correctly"
  ],
  "example": "product        owner        grain                  freshness\norders.fct     orders-team  1 row per order line   hourly\nfinance.rev    finance      1 row per invoice      daily 06:00\nmkt.cust_kpi   (none)       ?                      ?",
  "questions": [
    {
      "prompt": [
        "마케팅이 주문 라인 단위 테이블을 주문 헤더와 조인한 뒤 order_total을 합산해 매출이 몇 배로 부풀었다. 올바른 수정은?",
        "Marketing joined an order-line table to order headers and summed order_total, inflating revenue several times. What is the correct fix?"
      ],
      "choices": [
        [
          "조인 전에 같은 grain(주문 단위)으로 집계를 맞춘다",
          "Aggregate to a common grain (per order) before joining"
        ],
        [
          "결과에 DISTINCT를 붙여 중복 행을 없앤다",
          "Add DISTINCT to the result to remove duplicate rows"
        ],
        [
          "INNER JOIN을 LEFT JOIN으로 바꾼다",
          "Change the INNER JOIN to a LEFT JOIN"
        ],
        [
          "order_total을 SUM 대신 AVG로 집계한다",
          "Aggregate order_total with AVG instead of SUM"
        ]
      ],
      "explanation": [
        "팬아웃은 grain 불일치 때문입니다. DISTINCT는 값이 같은 정상 주문까지 지울 수 있고, 조인 종류나 평균으로는 grain이 맞춰지지 않습니다.",
        "The fan-out comes from a grain mismatch. DISTINCT can also drop legitimate orders with equal values, and neither join type nor averaging aligns the grain."
      ],
      "concept": "grain-alignment",
      "reference": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
    },
    {
      "prompt": [
        "주문 도메인과 고객지원 도메인이 정의가 다른 'active_customer'를 같은 이름으로 각각 게시한다. 어떻게 정리할까?",
        "The orders and support domains each publish an 'active_customer' with different definitions under the same name. How should this be resolved?"
      ],
      "choices": [
        [
          "의미별로 이름을 구분하고 각 정의의 소유 도메인을 명시한다",
          "Give each meaning a distinct name and record the domain that owns each definition"
        ],
        [
          "두 값의 평균을 전사 표준으로 게시한다",
          "Publish the average of both values as the company standard"
        ],
        [
          "가장 최근에 갱신된 쪽을 자동으로 채택한다",
          "Automatically adopt whichever was refreshed most recently"
        ],
        [
          "이름은 유지하고 대시보드 주석으로 차이를 설명한다",
          "Keep the shared name and explain the difference in dashboard notes"
        ]
      ],
      "explanation": [
        "업무 의미가 다르면 서로 다른 데이터 제품입니다. 같은 이름 아래 주석으로 구분하는 방식은 소비자가 계속 잘못 조인하게 만듭니다.",
        "Different business meanings are different data products. Keeping one name with notes still lets consumers join the wrong one."
      ],
      "concept": "semantic-naming-ownership",
      "reference": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/cloud-scale-analytics/architectures/data-domains"
    },
    {
      "prompt": [
        "재무 팀 모델이 주문 도메인의 내부 staging 모델을 직접 ref해서 주문 팀이 리팩터링할 때마다 깨진다. dbt에서 적절한 구조는?",
        "A finance model refs the orders domain's internal staging model directly and breaks on every orders refactor. Which dbt structure fits?"
      ],
      "choices": [
        [
          "공개(public) 모델을 소비 지점으로 게시하고 내부 모델은 private/protected로 제한한다",
          "Publish a public model as the consumption point and restrict internal models to private/protected access"
        ],
        [
          "staging 모델의 구조를 영구히 고정한다",
          "Freeze the staging model's structure permanently"
        ],
        [
          "재무 팀에 staging 테이블을 매일 복사해 준다",
          "Copy the staging table to finance every day"
        ],
        [
          "재무 팀에 주문 모델 수정 권한을 준다",
          "Give finance write access to the orders models"
        ]
      ],
      "explanation": [
        "model access로 공개 계약과 내부 구현을 분리하면 내부를 자유롭게 바꿀 수 있습니다. 복사본은 같은 결합을 그대로 남기고, 구조 동결은 소유 팀의 개선을 막습니다.",
        "Model access separates the published contract from internals, so internals can change freely. A copy keeps the same coupling, and freezing blocks the owner from improving its models."
      ],
      "concept": "model-access-public-interface",
      "reference": "https://docs.getdbt.com/docs/mesh/govern/model-access"
    },
    {
      "prompt": [
        "공유 고객 테이블의 주소 오류를 소비 팀 세 곳이 각자 사본에서 따로 고치고 있다. 수정은 어디서 해야 할까?",
        "Three consumer teams are each patching the same address errors in their own copies of a shared customer table. Where should the fix happen?"
      ],
      "choices": [
        [
          "소유 도메인의 원천에서 고치고, 소비자는 소유자 채널로 결함을 보고한다",
          "Fix it at the owning domain's source; consumers report defects through the owner's channel"
        ],
        [
          "각 소비 팀이 자기 사본의 패치를 계속 유지한다",
          "Each consumer keeps maintaining its own patch"
        ],
        [
          "중앙 팀이 모든 사본의 값을 직접 덮어쓴다",
          "A central team overwrites the values in every copy"
        ],
        [
          "가장 많이 쓰는 소비 팀의 패치를 원천으로 역복사한다",
          "Back-copy the heaviest consumer's patch into the source"
        ]
      ],
      "explanation": [
        "소유자가 원천을 고쳐야 모든 소비자가 같은 사실을 받습니다. 사본별 패치는 서로 갈라지고, 역복사는 소유자 검증을 건너뜁니다.",
        "Fixing at the owned source gives every consumer the same facts. Per-copy patches drift apart, and back-copying skips the owner's validation."
      ],
      "concept": "fix-at-source-owner",
      "reference": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/cloud-scale-analytics/architectures/what-is-data-product"
    },
    {
      "prompt": [
        "새 데이터 제품에 소유자·grain·신선도는 적혀 있지만 기본 키가 없어 소비자가 중복을 판별하지 못한다. 보완할 것은?",
        "A new data product documents owner, grain and freshness but no key, so consumers cannot detect duplicates. What should be added?"
      ],
      "choices": [
        [
          "grain을 식별하는 키를 선언하고 unique·not_null 테스트를 건다",
          "Declare the key that identifies the grain and add unique and not_null tests"
        ],
        [
          "created_at 열에 인덱스를 추가한다",
          "Add an index on created_at"
        ],
        [
          "샘플 CSV를 문서에 첨부한다",
          "Attach a sample CSV to the docs"
        ],
        [
          "갱신 주기를 더 짧게 바꾼다",
          "Shorten the refresh interval"
        ]
      ],
      "explanation": [
        "키는 grain을 실행 가능한 규칙으로 바꿉니다. 인덱스나 샘플, 갱신 주기로는 중복 여부를 보장할 수 없습니다.",
        "A key turns the grain into an enforceable rule. An index, a sample or a faster refresh cannot guarantee there are no duplicates."
      ],
      "concept": "declared-key-tests",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "마케팅이 고객별 일간 주문 수를 원한다. 주문 도메인은 주문 사실 계약을 게시한다. 이 마케팅 전용 지표는 누가 어디에 만들까?",
        "Marketing needs daily order counts per customer. Orders publishes an order-facts contract. Who builds this marketing-specific metric, and where?"
      ],
      "choices": [
        [
          "마케팅이 게시된 계약 위에 소비자 정렬 제품으로 만들고 소유한다",
          "Marketing builds and owns it as a consumer-aligned product on the published contract"
        ],
        [
          "주문 팀이 원천 사실 테이블에 마케팅 열을 추가한다",
          "Orders adds marketing columns to its source fact table"
        ],
        [
          "마케팅이 주문 운영 DB를 직접 복제한다",
          "Marketing replicates the orders operational database directly"
        ],
        [
          "두 팀이 함께 쓰는 공용 테이블을 만든다",
          "Create a shared table that both teams write"
        ]
      ],
      "explanation": [
        "소비자 고유 지표는 소비 도메인이 계약 위에서 소유합니다. 원천에 특정 소비자 열을 넣으면 원천 정렬 제품이 오염되고, DB 직접 복제는 계약을 우회합니다.",
        "Consumer-specific metrics belong to the consuming domain, built on the contract. Adding them to source facts pollutes the source-aligned product, and replicating the database bypasses the contract."
      ],
      "concept": "consumer-aligned-product",
      "reference": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/cloud-scale-analytics/architectures/data-domains"
    },
    {
      "prompt": [
        "주문 작업과 청구 작업이 모두 customer_status 열을 갱신해 값이 번갈아 바뀐다. 근본적인 설계 수정은?",
        "Both an orders job and a billing job write customer_status, so the value flips back and forth. What is the structural fix?"
      ],
      "choices": [
        [
          "열마다 쓰기 소유자를 하나로 정하고, 다른 쪽은 자기 속성으로 따로 게시한다",
          "Assign one writing owner per column; the other side publishes its own attribute separately"
        ],
        [
          "나중에 쓴 값이 이기도록 타임스탬프를 비교한다",
          "Compare timestamps so the last write wins"
        ],
        [
          "두 작업을 밤에 순서대로 실행한다",
          "Run the two jobs sequentially at night"
        ],
        [
          "충돌하면 재시도 횟수를 늘린다",
          "Increase retries when they conflict"
        ]
      ],
      "explanation": [
        "쓰는 쪽이 둘이면 책임이 정의되지 않습니다. 최종 쓰기 우선이나 실행 순서 조정은 증상만 숨기고, 어느 의미가 맞는지는 여전히 모릅니다.",
        "Two writers mean undefined responsibility. Last-write-wins or job ordering only hides the symptom; nobody knows which meaning is correct."
      ],
      "concept": "single-writer-ownership",
      "reference": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/cloud-scale-analytics/architectures/what-is-data-product"
    },
    {
      "prompt": [
        "문서에는 신선도가 'hourly'로 적혀 있는데, freshness 검사 로그는 'orders: max(loaded_at) 26h ago — ERROR'를 보인다. 소유 팀의 대응은?",
        "Docs say freshness is hourly, but the freshness check logs 'orders: max(loaded_at) 26h ago — ERROR'. How should the owning team respond?"
      ],
      "choices": [
        [
          "게시된 신선도 위반으로 처리해 소비자에게 지연을 알리고 원인을 고친다",
          "Treat it as a breach of the published freshness, notify consumers of the delay and fix the cause"
        ],
        [
          "문서의 신선도를 조용히 daily로 바꾼다",
          "Quietly change the documented freshness to daily"
        ],
        [
          "소비자에게 파이프라인을 직접 재실행하게 한다",
          "Ask consumers to rerun the pipeline themselves"
        ],
        [
          "내일까지 검사를 비활성화한다",
          "Disable the check until tomorrow"
        ]
      ],
      "explanation": [
        "신선도는 소비자와 맺은 약속입니다. 기준을 몰래 낮추거나 검사를 끄면 소비자가 오래된 데이터로 결정하게 됩니다.",
        "Freshness is a promise to consumers. Quietly lowering it or muting the check leaves them making decisions on stale data."
      ],
      "concept": "freshness-breach-response",
      "reference": "https://docs.getdbt.com/docs/deploy/source-freshness"
    },
    {
      "prompt": [
        "국가 코드 같은 참조 데이터를 모든 도메인이 쓰지만 각 팀이 따로 관리해 코드가 서로 다르다. 적절한 소유 구조는?",
        "Every domain uses reference data such as country codes, but each team keeps its own and the codes disagree. Which ownership structure fits?"
      ],
      "choices": [
        [
          "한 팀이 버전 있는 참조 데이터 제품으로 소유하고 다른 도메인은 이를 소비한다",
          "One team owns it as a versioned reference data product; other domains consume it"
        ],
        [
          "각 도메인이 계속 자기 사본을 유지한다",
          "Each domain keeps maintaining its own copy"
        ],
        [
          "가장 많이 쓰는 도메인이 그때그때 덮어쓴다",
          "The heaviest-using domain overwrites it as needed"
        ],
        [
          "인프라 팀이 모든 데이터의 기본 소유자가 된다",
          "The infrastructure team becomes the default owner of all data"
        ]
      ],
      "explanation": [
        "공통 참조 데이터에도 소유자 한 명과 버전 계약이 필요합니다. 인프라 팀이 전부 소유하는 방식은 업무 의미에 대한 책임을 흐립니다.",
        "Shared reference data still needs one owner and a versioned contract. Making the infrastructure team own everything blurs responsibility for business meaning."
      ],
      "concept": "reference-data-ownership",
      "reference": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/cloud-scale-analytics/architectures/data-domains"
    },
    {
      "prompt": [
        "새 분석가가 카탈로그에서 revenue, revenue_v2, revenue_final, rev_tmp를 발견했다. 혼란을 줄이는 결정은?",
        "A new analyst finds revenue, revenue_v2, revenue_final and rev_tmp in the catalog. Which decision reduces the confusion?"
      ],
      "choices": [
        [
          "소유자와 설명이 있는 한 제품을 승인본으로 표시하고 나머지는 대체 경로와 함께 폐기 예고한다",
          "Mark one product, with owner and description, as endorsed; announce deprecation of the rest with a pointer to it"
        ],
        [
          "나머지 세 테이블을 즉시 삭제한다",
          "Delete the other three tables immediately"
        ],
        [
          "모두 revenue_final_v3로 이름을 바꾼다",
          "Rename them all to revenue_final_v3"
        ],
        [
          "행 수가 가장 많은 테이블을 쓰게 한다",
          "Tell analysts to use the table with the most rows"
        ]
      ],
      "explanation": [
        "승인 표시와 폐기 안내가 있어야 소비자가 안전하게 옮길 수 있습니다. 즉시 삭제하면 숨은 소비자가 깨지고, 행 수는 정확성의 근거가 아닙니다.",
        "Endorsement plus a deprecation notice lets consumers move safely. Immediate deletion breaks hidden consumers, and row count says nothing about correctness."
      ],
      "concept": "endorsed-product-deprecation",
      "reference": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/cloud-scale-analytics/architectures/what-is-data-product"
    }
  ]
} satisfies AuthoredLesson;
