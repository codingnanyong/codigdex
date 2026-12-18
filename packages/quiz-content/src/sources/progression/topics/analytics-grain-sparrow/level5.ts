import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 단위·시간·이력 제약을 함께 따져 모델링 계획과 검증 방법을 고른다.",
    "Weigh multiple grain, time and history constraints to choose a modeling plan and its verification."
  ],
  "example": "models:\n  - name: fct_order_items\n    description: One row per order line (order_id, line_no)\n    columns:\n      - name: order_line_key\n        data_tests: [unique, not_null]",
  "questions": [
    {
      "prompt": [
        "광고비는 (campaign_id, 날짜) 단위, 주문은 주문 단위에 campaign_id가 있다. 캠페인·일별 ROAS를 만들 계획은?",
        "Ad spend is at (campaign_id, date) grain; orders are at order grain with campaign_id. What is the plan for campaign-day ROAS?"
      ],
      "choices": [
        [
          "주문을 캠페인·일로 먼저 집계하고, 양쪽 (campaign_id, date) 유일성을 테스트한 뒤 조인",
          "Aggregate orders to campaign-day, test (campaign_id, date) uniqueness on both sides, then join"
        ],
        [
          "주문 행에 광고비를 조인해 둘 다 합산",
          "Join spend onto order rows and sum both"
        ],
        [
          "광고비를 주문 수로 나눠 각 주문에 저장",
          "Divide spend by order count and store it on each order"
        ],
        [
          "광고비는 월 단위로만 합쳐 일별 주문과 비교",
          "Sum spend monthly and compare with daily orders"
        ]
      ],
      "explanation": [
        "주문 행에 광고비를 붙이면 주문 수만큼 복제됩니다. 같은 단위로 맞추고 키를 검증해야 합니다.",
        "Joining spend onto orders copies it per order; align both to one grain and test the key."
      ],
      "concept": "conform-grain-before-join",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "재무가 상품별 배송비를 원한다. 배송비는 주문 단위다. 합리적 배분 계획과 검증은?",
        "Finance wants shipping cost by product, but the fee is at order grain. Which allocation plan and verification fit?"
      ],
      "choices": [
        [
          "항목 금액 비례로 배분하고, 주문별 배분 합이 원래 배송비와 같은지 검사",
          "Allocate by line amount share and check each order's allocated sum equals its fee"
        ],
        [
          "주문 배송비 전액을 각 항목에 복사",
          "Copy the full order fee onto every line"
        ],
        [
          "전체 SKU 종류 수로 배송비를 균등 분할",
          "Split fees evenly by total number of distinct SKUs"
        ],
        [
          "비례 배분하되 대조 검사는 생략",
          "Allocate proportionally but skip reconciliation"
        ]
      ],
      "explanation": [
        "복사는 합을 부풀리고 SKU 종류 분할은 주문과 무관합니다. 배분은 원래 합계 대조로 검증해야 합니다.",
        "Copying inflates totals and SKU-count splits ignore orders; any allocation needs reconciliation to the original total."
      ],
      "concept": "allocation-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "'활성 고객'을 한 팀은 계정 수로, 다른 팀은 사람 수로 센다. 같은 이름의 지표가 대시보드마다 다르다. 계획은?",
        "One team counts 'active customers' by account, another by person; the same metric name differs across dashboards. What is the plan?"
      ],
      "choices": [
        [
          "세는 개체를 합의하고 지표 이름을 구분해 단위를 문서화·키 테스트",
          "Agree on the counted entity, name metrics distinctly, document grain and test keys"
        ],
        [
          "더 큰 숫자를 공식 값으로 채택",
          "Adopt the larger number as official"
        ],
        [
          "두 값의 평균을 보고",
          "Report the average of both"
        ],
        [
          "이름은 그대로 두고 대시보드별 각주만 추가",
          "Keep one name and add per-dashboard footnotes"
        ]
      ],
      "explanation": [
        "둘 다 유효할 수 있지만 같은 이름으로 다른 단위를 쓰면 비교가 깨집니다. 정의와 이름을 분리해야 합니다.",
        "Both may be valid, but one name over two grains breaks comparison; separate definitions and names."
      ],
      "concept": "metric-entity-definition",
      "reference": "https://docs.getdbt.com/docs/build/documentation"
    },
    {
      "prompt": [
        "이벤트 20억 행, 최대 48시간 지연, 배치 안에도 event_id 중복이 있다. 비용을 지키는 증분 계획은?",
        "2 billion events, up to 48h late, with duplicate event_ids even within a batch. Which cost-aware incremental plan fits?"
      ],
      "choices": [
        [
          "3일 재처리 + 배치 내 ROW_NUMBER 중복 제거 + unique_key 병합 + 원천 대비 건수 대조",
          "3-day lookback, in-batch ROW_NUMBER dedup, unique_key merge, and row-count reconciliation to source"
        ],
        [
          "매시간 전체 재구축",
          "Full rebuild every hour"
        ],
        [
          "unique_key 없이 append만",
          "Append-only without unique_key"
        ],
        [
          "3일 재처리 + unique_key 병합, 배치 내 중복 제거는 생략",
          "3-day lookback with unique_key merge but no in-batch dedup"
        ]
      ],
      "explanation": [
        "같은 키가 원천 배치에 여러 번 있으면 병합이 실패하거나 결과가 비결정적입니다. 전체 재구축은 비용이 큽니다.",
        "Merging a batch with repeated keys can error or be nondeterministic; hourly full rebuilds are costly."
      ],
      "concept": "incremental-dedup-plan",
      "reference": "https://www.postgresql.org/docs/current/sql-merge.html"
    },
    {
      "prompt": [
        "고객 지역이 바뀐다. 보고서는 '주문 당시 지역별' 매출과 '현재 지역별' 매출이 둘 다 필요하다. 계획은?",
        "Customer regions change. Reports need revenue by region at order time and by current region. What is the plan?"
      ],
      "choices": [
        [
          "이력 스냅숏을 두고 과거용은 유효 기간 조인, 현재용은 현재 버전 조인, 지표명을 구분",
          "Keep a history snapshot: validity-range join for historical, current-version join for current, with distinct metric names"
        ],
        [
          "지역을 덮어써 최신값만 유지",
          "Overwrite region and keep only the latest value"
        ],
        [
          "이력은 두되 항상 최신 버전만 조인",
          "Keep history but always join the latest version"
        ],
        [
          "버전마다 사실 행을 복제",
          "Duplicate fact rows per dimension version"
        ]
      ],
      "explanation": [
        "덮어쓰기와 최신 버전만 쓰는 방식은 당시 지역을 잃습니다. 사실 복제는 매출을 부풀립니다.",
        "Overwriting or latest-only loses the at-the-time region; duplicating facts inflates revenue."
      ],
      "concept": "scd-reporting-plan",
      "reference": "https://docs.getdbt.com/docs/build/snapshots"
    },
    {
      "prompt": [
        "서울과 뉴욕 매장이 있다. 매장 현지 영업일 매출과 전사 UTC 일 매출이 모두 필요하다. 계획은?",
        "Stores are in Seoul and New York. You need sales by local store day and by global UTC day. What is the plan?"
      ],
      "choices": [
        [
          "UTC timestamptz로 저장하고 매장 시간대로 local_date를 파생, 지표별 날짜 기준 문서화·경계 테스트",
          "Store UTC timestamptz, derive local_date by store timezone, document each metric's date basis, test boundaries"
        ],
        [
          "모든 시각을 서울 시간으로 변환",
          "Convert every timestamp to Seoul time"
        ],
        [
          "시간대 없는 현지 시각만 저장",
          "Store naive local times without a zone"
        ],
        [
          "DB 서버 시간대로 날짜를 자름",
          "Truncate dates in the database server's timezone"
        ]
      ],
      "explanation": [
        "하나의 고정 시간대나 서버 설정은 한쪽 영업일을 틀리게 합니다. 시간대 없는 값은 UTC로 되돌릴 수 없습니다.",
        "A single fixed or server timezone misdates one store; zoneless local times cannot be mapped back to UTC."
      ],
      "concept": "multi-timezone-modeling",
      "reference": "https://www.postgresql.org/docs/current/datatype-datetime.html"
    },
    {
      "prompt": [
        "fct_orders의 단위를 주문에서 주문 항목으로 바꾸려 한다. 하위 대시보드는 행 수를 주문 수로 쓴다. 계획은?",
        "You want to change fct_orders from order grain to order-line grain. Downstream dashboards count rows as orders. Plan?"
      ],
      "choices": [
        [
          "새 fct_order_lines를 만들고 기존 모델은 유지, 하위를 옮긴 뒤 전환 전후 건수를 대조",
          "Add a new fct_order_lines, keep the old model, migrate consumers, and compare counts before switching"
        ],
        [
          "fct_orders 단위를 조용히 그대로 변경",
          "Change fct_orders' grain in place silently"
        ],
        [
          "변경 후 모든 하위에 DISTINCT를 일괄 추가",
          "Change it, then add DISTINCT to every consumer"
        ],
        [
          "기존 모델을 즉시 삭제",
          "Delete the old model immediately"
        ]
      ],
      "explanation": [
        "같은 이름의 단위 변경은 조용히 수치를 부풀립니다. 병행 운영과 대조로 안전하게 옮겨야 합니다.",
        "Changing grain under the same name silently inflates numbers; run in parallel and reconcile."
      ],
      "concept": "grain-change-migration",
      "reference": "https://docs.getdbt.com/docs/build/documentation"
    },
    {
      "prompt": [
        "계정 하나에 영업 담당자가 여러 명일 수 있고 매출은 계정 단위다. 담당자별 매출 계획은?",
        "An account can have several sales reps, and revenue is at account grain. What is the plan for revenue by rep?"
      ],
      "choices": [
        [
          "(계정, 담당자) 가중치 브리지를 두고 계정별 가중치 합=1과 배분 총액=원래 총액을 검사",
          "Use an (account, rep) weight bridge; test weights sum to 1 per account and allocated total equals revenue"
        ],
        [
          "계정을 담당자에 바로 조인해 합산",
          "Join accounts to reps directly and sum"
        ],
        [
          "ORDER BY 없이 LIMIT 1로 담당자 하나만 선택",
          "Pick one rep with LIMIT 1 and no ORDER BY"
        ],
        [
          "담당자 수만큼 매출을 곱해 보고",
          "Multiply revenue by rep count"
        ]
      ],
      "explanation": [
        "직접 조인은 매출을 중복 계산하고, ORDER BY 없는 LIMIT은 실행마다 결과가 달라질 수 있습니다.",
        "Direct joins double count, and LIMIT without ORDER BY can pick a different rep on each run."
      ],
      "concept": "bridge-table-allocation",
      "reference": "https://www.postgresql.org/docs/current/sql-select.html"
    },
    {
      "prompt": [
        "사실 모델 빌드에서 팬아웃, 고아 키, 행 누락을 최소한의 검사로 모두 잡으려 한다. 어떤 조합인가?",
        "A fact build must catch fan-out, orphan keys and dropped rows with minimal checks. Which set covers all three?"
      ],
      "choices": [
        [
          "사실 단위 키 unique/not_null + 차원 relationships + 스테이징 대비 행 수 대조",
          "unique/not_null on the fact grain key, relationships to dimensions, and a row-count comparison to staging"
        ],
        [
          "모든 열에 not_null",
          "not_null on every column"
        ],
        [
          "범주 열에 accepted_values만",
          "accepted_values on category columns only"
        ],
        [
          "차원 키에만 unique",
          "unique on dimension keys only"
        ]
      ],
      "explanation": [
        "키 테스트는 팬아웃, relationships는 고아 키, 행 수 대조는 누락을 잡습니다. 나머지는 하나 이상을 놓칩니다.",
        "Key tests catch fan-out, relationships catch orphans, and row-count comparison catches drops; others miss at least one."
      ],
      "concept": "grain-test-coverage",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "계좌 잔액은 일별 스냅숏, 입출금은 거래 단위다. 월 보고서에 월말 잔액과 월 입금액이 필요하다. 계획은?",
        "Balances are a daily snapshot; deposits and withdrawals are transaction grain. A monthly report needs month-end balance and deposits. Plan?"
      ],
      "choices": [
        [
          "입금은 거래에서 합산, 잔액은 월말 스냅숏 값, '전월 잔액+입금−출금=월말 잔액'으로 대조",
          "Sum deposits from transactions, take the month-end snapshot balance, and reconcile prior balance + deposits − withdrawals"
        ],
        [
          "일별 잔액을 월간 합산",
          "Sum daily balances across the month"
        ],
        [
          "월 중 최대 잔액을 사용",
          "Use the month's maximum balance"
        ],
        [
          "입금액을 일별 잔액 스냅숏에서 평균",
          "Average deposits from the daily balance snapshot"
        ]
      ],
      "explanation": [
        "잔액은 시간 축으로 더할 수 없는 반가산 값입니다. 서로 다른 단위의 두 사실은 대조식으로 검증합니다.",
        "Balances are semi-additive over time; reconcile the two facts of different grain with a balance equation."
      ],
      "concept": "semi-additive-reconciliation",
      "reference": "https://www.postgresql.org/docs/current/functions-aggregate.html"
    }
  ]
} satisfies AuthoredLesson;
