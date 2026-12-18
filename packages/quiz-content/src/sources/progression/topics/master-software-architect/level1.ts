import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "주문·결제 시스템에서 경계 누수를 진단하고 책임별 데이터 소유권과 통합 방식을 결정합니다.",
    "Diagnose boundary leaks in an order/payment system and decide data ownership and integration style per responsibility."
  ],
  "example": "orders/domain/Order.ts\n  import { StripeClient } from \"payments/internal/stripe\"  // leak\ncheckout → Orders.place() → OrderPlaced → Payments",
  "questions": [
    {
      "prompt": [
        "Orders와 Payments 서비스가 모두 `payments` 테이블에 직접 씁니다. Payments의 스키마 변경이 Orders를 깨뜨렸습니다. 독립된 경계를 되찾는 변경은?",
        "Orders and Payments services both write the `payments` table. A Payments schema change just broke Orders. Which change restores an independent boundary?"
      ],
      "choices": [
        [
          "Payments만 테이블을 소유하고 Orders는 Payments의 API나 이벤트로 상태를 받는다",
          "Make Payments the sole table owner; Orders gets status through Payments' API or events"
        ],
        [
          "Orders에 읽기 전용 권한만 주어 데이터 손상을 막는다",
          "Give Orders read-only table access so it cannot corrupt data"
        ],
        [
          "두 팀이 합의할 때까지 payments 스키마 변경을 동결한다",
          "Freeze the payments schema until both teams agree on each change"
        ],
        [
          "두 서비스의 테이블을 플랫폼 팀이 관리하는 공유 스키마로 합친다",
          "Merge both services' tables into a shared schema run by a platform team"
        ]
      ],
      "explanation": [
        "읽기 전용 접근도 스키마에 직접 의존하므로 변경이 여전히 Orders를 깨뜨립니다. 소유자를 하나로 두고 공개 계약으로만 노출해야 경계가 독립됩니다.",
        "Read-only access still couples Orders to the schema, so changes keep breaking it. One owner exposing data only through a published contract makes the boundary independent."
      ],
      "concept": "single-data-owner",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/microservices/design/data-considerations"
    },
    {
      "prompt": [
        "레거시 결제 업체가 `ST=07` 같은 코드를 돌려주고, 이 코드가 Order 도메인의 상태 열거형과 규칙에 퍼졌습니다. 번역은 어디서 해야 할까요?",
        "A legacy provider returns codes like `ST=07`. These codes now appear in the Order domain's status enum and rules. Where should translation happen?"
      ],
      "choices": [
        [
          "결제 어댑터의 부패 방지 계층에서 도메인 용어로 변환한다",
          "In an anti-corruption layer in the payment adapter, mapping to domain terms"
        ],
        [
          "Order 열거형에 업체 코드를 추가하고 주석으로 의미를 적는다",
          "Add provider codes to the Order enum with comments explaining them"
        ],
        [
          "원본 응답을 주문에 저장하고 조회 시점에 해석한다",
          "Store the raw response on the order and interpret it at read time"
        ],
        [
          "번역 비용을 피하려고 Order가 업체를 직접 호출한다",
          "Have Order call the provider directly to avoid translation overhead"
        ]
      ],
      "explanation": [
        "주석을 달아도 업체 코드가 도메인 모델에 남아 업체를 바꾸면 주문 규칙도 바뀝니다. 경계의 어댑터에서 번역해야 외부 모델이 내부로 새지 않습니다.",
        "Comments still leave provider codes in the domain, so switching providers changes order rules. Translating at the boundary adapter keeps the external model out."
      ],
      "concept": "anti-corruption-layer",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer"
    },
    {
      "prompt": [
        "주문 확정은 재고 예약(Inventory DB)과 결제 승인(Payments DB)을 모두 해야 하며 분산 트랜잭션은 쓸 수 없습니다. 일관성을 지키는 설계는?",
        "Confirming an order must reserve stock (Inventory DB) and capture payment (Payments DB). No distributed transaction is available. Which design keeps both consistent?"
      ],
      "choices": [
        [
          "단계별 로컬 트랜잭션과 실패 시 보상 작업(예약 해제·환불)을 둔다",
          "Use local steps with compensating actions (release stock, refund) on failure"
        ],
        [
          "한 연결로 두 서비스의 DB를 함께 열어 하나의 트랜잭션으로 묶는다",
          "Open both services' databases on one connection and wrap them in one transaction"
        ],
        [
          "모든 단계가 성공할 때까지 전체 흐름을 보상 없이 반복한다",
          "Repeat the whole flow without compensation until every step succeeds"
        ],
        [
          "결제를 먼저 승인하고 재고 실패는 나중에 수동으로 정리한다",
          "Capture payment first and clean up stock failures manually later"
        ]
      ],
      "explanation": [
        "다른 서비스 DB를 직접 여는 것은 소유권 경계를 깨고, 보상 없는 반복은 이미 끝난 단계를 되돌리지 못합니다. 각 단계에 되돌림 작업을 정의해야 합니다.",
        "Opening another service's database breaks ownership, and repeating without compensation cannot undo completed steps. Each step needs a defined compensating action."
      ],
      "concept": "compensating-transaction",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction"
    },
    {
      "prompt": [
        "`PricingService`가 결제 업체 SDK를 직접 생성해서, 주문 가격 단위 테스트에 실제 업체 자격 증명이 필요합니다. 의존 방향을 바로잡는 방법은?",
        "Order pricing unit tests need live provider credentials because `PricingService` constructs the provider SDK itself. What fixes the dependency direction?"
      ],
      "choices": [
        [
          "도메인에 포트 인터페이스를 두고 업체 SDK는 바깥 어댑터에서 구현한다",
          "Define a port in the domain and implement it with the SDK in an outer adapter"
        ],
        [
          "CI에 업체 샌드박스 자격 증명을 추가한다",
          "Add provider sandbox credentials to CI"
        ],
        [
          "HTTP 라이브러리를 전역으로 모킹한다",
          "Mock the HTTP library globally"
        ],
        [
          "가격 테스트를 종단 간 테스트 묶음으로 옮긴다",
          "Move pricing tests into the end-to-end suite"
        ]
      ],
      "explanation": [
        "자격 증명이나 전역 모킹은 증상만 숨기고 도메인이 인프라에 의존하는 구조는 그대로입니다. 의존성을 역전해 도메인이 추상에만 의존하게 해야 합니다.",
        "Credentials or global mocks hide the symptom while the domain still depends on infrastructure. Dependency inversion makes the domain depend only on an abstraction."
      ],
      "concept": "ports-and-adapters",
      "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/common-web-application-architectures"
    },
    {
      "prompt": [
        "장바구니 화면 하나를 그릴 때 품목마다 수수료를 조회해 Payments를 동기 호출 40번 합니다. 화면 p95는 2.1초입니다. 원인을 다루는 경계 변경은?",
        "Rendering one cart triggers 40 synchronous calls to Payments, one fee lookup per line item. p95 page time is 2.1s. Which boundary change addresses the cause?"
      ],
      "choices": [
        [
          "품목 목록을 한 번에 받는 굵은 단위의 수수료 계산 연산을 제공한다",
          "Offer a coarse-grained fee operation that accepts the whole item list"
        ],
        [
          "품목별 수수료 호출 결과를 각각 캐시한다",
          "Cache each per-item fee call"
        ],
        [
          "Payments 호출의 시간 제한을 늘린다",
          "Increase the timeout for Payments calls"
        ],
        [
          "Payments 코드를 checkout 프로세스 안에 복사한다",
          "Copy Payments code into the checkout process"
        ]
      ],
      "explanation": [
        "캐시는 첫 조회와 장바구니 변경 때 여전히 40번 왕복합니다. 수다스러운 인터페이스를 묶음 연산으로 바꿔야 왕복 수 자체가 줄어듭니다.",
        "Caching still makes 40 round trips on first load and on cart changes. Replacing the chatty interface with a batch operation removes the round trips."
      ],
      "concept": "chatty-interface",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/antipatterns/chatty-io/"
    },
    {
      "prompt": [
        "체크아웃이 영수증 메일을 보내려고 Notifications를 동기 호출하고, Notifications 장애로 결제까지 실패합니다. 영수증은 몇 분 늦어도 됩니다. 맞는 통합 방식은?",
        "Checkout synchronously calls Notifications to send the receipt email, so a Notifications outage now fails checkout. Receipts may arrive minutes later. Which integration fits?"
      ],
      "choices": [
        [
          "주문 완료 이벤트를 발행하고 Notifications가 비동기로 처리한다",
          "Publish an order-completed event that Notifications handles asynchronously"
        ],
        [
          "체크아웃 안에서 Notifications 호출을 성공할 때까지 재시도한다",
          "Retry the Notifications call inside checkout until it succeeds"
        ],
        [
          "Notifications를 체크아웃과 같은 프로세스에 배포한다",
          "Deploy Notifications in the same process as checkout"
        ],
        [
          "Notifications 복제본 수만 늘린다",
          "Only add more Notifications replicas"
        ]
      ],
      "explanation": [
        "체크아웃 안의 재시도는 지연을 늘리고 장애를 그대로 전파합니다. 늦어도 되는 부수 작업은 이벤트로 분리해야 핵심 경로가 그 가용성에 묶이지 않습니다.",
        "Retrying inside checkout adds latency and still propagates the outage. Side work that tolerates delay should be decoupled via events so the critical path does not share its availability."
      ],
      "concept": "async-side-effects",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven"
    },
    {
      "prompt": [
        "로그: `order 812 committed` 다음 `publish OrderPlaced failed: broker timeout`. Payments는 주문 812를 영영 모릅니다. 이벤트 유실을 막는 설계는?",
        "Log: `order 812 committed` then `publish OrderPlaced failed: broker timeout`. Payments never hears about order 812. Which design prevents this lost event?"
      ],
      "choices": [
        [
          "같은 DB 트랜잭션에 아웃박스 행을 쓰고 별도 중계기가 발행한다",
          "Write an outbox row in the same DB transaction and let a relay publish it"
        ],
        [
          "주문을 커밋하기 전에 이벤트를 먼저 발행한다",
          "Publish the event before committing the order"
        ],
        [
          "발행 실패 시 try/catch로 세 번 재시도한다",
          "Retry publishing three times in a try/catch"
        ],
        [
          "Payments가 orders 테이블을 직접 폴링한다",
          "Have Payments poll the orders table directly"
        ]
      ],
      "explanation": [
        "재시도 중 프로세스가 죽으면 이벤트는 사라지고, 커밋 전 발행은 롤백된 주문까지 알립니다. 상태 변경과 이벤트를 한 트랜잭션에 기록해야 둘이 함께 남습니다.",
        "Retries vanish if the process dies meanwhile, and publishing before commit announces rolled-back orders. Recording the state change and the event in one transaction keeps them together."
      ],
      "concept": "transactional-outbox",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-outbox-cosmos"
    },
    {
      "prompt": [
        "모든 서비스가 Order와 Payment 클래스 전체를 담은 `common-models`를 가져옵니다. 필드 하나만 바뀌어도 전 서비스를 함께 재배포해야 합니다. 근본 문제는?",
        "All services import `common-models` containing the full Order and Payment classes. Any field change forces a coordinated redeploy of every service. What is the underlying problem?"
      ],
      "choices": [
        [
          "경계마다 자기 모델을 소유하지 않고 내부 도메인 모델을 공유한다",
          "Boundaries share an internal domain model instead of each owning its own"
        ],
        [
          "공유 라이브러리에 SemVer 버전 고정이 없다",
          "The shared library lacks SemVer version pinning"
        ],
        [
          "공유 라이브러리가 별도 저장소에 있다",
          "The shared library lives in a separate repository"
        ],
        [
          "공유 라이브러리의 단위 테스트가 부족하다",
          "The shared library has too few unit tests"
        ]
      ],
      "explanation": [
        "버전 고정은 재배포 시점을 미룰 뿐 서비스들이 같은 내부 의미에 묶인 구조는 남습니다. 각 경계가 모델을 소유하고 경계 사이에는 계약만 공유해야 합니다.",
        "Pinning only delays redeploys; services remain bound to the same internal semantics. Each boundary should own its model and share only contracts."
      ],
      "concept": "shared-domain-model",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis"
    },
    {
      "prompt": [
        "'Customer'가 Payments에서는 청구 계정, Fulfillment에서는 배송 수령인을 뜻합니다. 통합 Customer 엔터티에 선택 필드가 60개가 되었습니다. 맞는 모델은?",
        "'Customer' means a billing account in Payments and a delivery recipient in Fulfillment. The unified Customer entity now has 60 optional fields. Which model fits?"
      ],
      "choices": [
        [
          "컨텍스트별로 별도 모델을 두고 공통 식별자로 연결한다",
          "Use a separate model per context, linked by a shared identifier"
        ],
        [
          "통합 엔터티에 용도를 나타내는 type 필드를 추가한다",
          "Add a type field to the unified entity indicating its use"
        ],
        [
          "위원회가 검토하는 전사 표준 Customer 모델을 만든다",
          "Create an enterprise canonical Customer model reviewed by a committee"
        ],
        [
          "각 서비스가 필요한 필드를 통합 엔터티에 계속 추가한다",
          "Let each service keep adding the fields it needs"
        ]
      ],
      "explanation": [
        "type 필드는 서로 다른 의미를 한 엔터티에 묶어 둔 채 분기만 늘립니다. 의미가 다르면 경계된 컨텍스트마다 모델을 나누고 ID로만 연결해야 합니다.",
        "A type field keeps different meanings in one entity and just adds branching. Differing meanings call for a model per bounded context, linked only by ID."
      ],
      "concept": "bounded-context-models",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/microservices/model/domain-analysis"
    },
    {
      "prompt": [
        "모바일은 간단한 주문 요약이, 웹은 상세 정보가 필요합니다. 팀들이 Orders 서비스 안에 `if (client == mobile)` 분기를 넣고 있습니다. 맞는 경계는?",
        "Mobile needs a compact order summary; web needs full detail. Teams are adding `if (client == mobile)` branches inside the Orders service. Which boundary fits?"
      ],
      "choices": [
        [
          "클라이언트별 백엔드(BFF)가 응답을 조합하고 Orders는 범용 계약을 유지한다",
          "Per-client backends (BFF) compose responses while Orders keeps a general contract"
        ],
        [
          "Orders 안의 클라이언트별 분기를 더 체계적으로 정리한다",
          "Organize the client branches inside Orders more systematically"
        ],
        [
          "모바일이 각 서비스를 직접 호출해 결과를 조합한다",
          "Let mobile call each service directly and compose the results"
        ],
        [
          "모든 클라이언트 규칙을 담은 단일 공용 게이트웨이를 만든다",
          "Build one shared gateway holding every client's rules"
        ]
      ],
      "explanation": [
        "분기를 정리해도 화면 요구가 도메인 서비스의 변경 이유가 됩니다. 단일 공용 게이트웨이는 문제를 옮길 뿐이며, 클라이언트별 백엔드가 표현 요구를 분리합니다.",
        "Tidier branches still make UI needs a reason for the domain service to change, and one shared gateway merely relocates the problem. Per-client backends isolate presentation needs."
      ],
      "concept": "backends-for-frontends",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends"
    }
  ]
} satisfies AuthoredLesson;
