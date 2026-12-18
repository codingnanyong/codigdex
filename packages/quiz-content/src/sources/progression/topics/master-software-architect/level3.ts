import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "계약 변경의 호환성을 판정하고, 소비자를 깨지 않는 확장·전환·제거 절차를 설계합니다.",
    "Judge the compatibility of contract changes and design expand, migrate and contract steps that never break consumers."
  ],
  "example": "- currency?: string     // v2 request: optional\n+ currency: string      // proposed: required\nstatus: PAID | REFUNDED (+ CHARGEBACK)\nSunset: Sat, 01 May 2027 00:00:00 GMT",
  "questions": [
    {
      "prompt": [
        "변경: 요청 필드 `currency?: string`이 `currency: string`(필수)이 되고, 서버는 이 필드가 없는 요청을 거부합니다. 이 변경의 분류는?",
        "Diff: request field `currency?: string` becomes `currency: string` (required), and the server will reject requests without it. How should this change be classified?"
      ],
      "choices": [
        [
          "기존에 생략하던 클라이언트가 거부되므로 파괴적 변경이다",
          "Breaking: clients that omitted it will now be rejected"
        ],
        [
          "필드가 이미 있었으므로 호환되는 변경이다",
          "Compatible, since the field already existed"
        ],
        [
          "릴리스 노트에 적으면 호환되는 변경이다",
          "Compatible once documented in release notes"
        ],
        [
          "응답이 아닌 요청 변경이라서 호환된다",
          "Compatible because it affects requests, not responses"
        ]
      ],
      "explanation": [
        "기준은 필드의 존재가 아니라 기존 요청이 계속 받아들여지는지입니다. 요청 제약을 강화하면 생략하던 클라이언트가 깨지므로 기본값을 두거나 새 버전으로 내야 합니다.",
        "The test is whether existing requests are still accepted, not whether the field existed. Tightening a request constraint breaks clients that omitted it, so default it or ship a new version."
      ],
      "concept": "request-constraint-tightening",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design"
    },
    {
      "prompt": [
        "응답 필드 `status: PAID | REFUNDED`에 `CHARGEBACK`을 추가하려 합니다. 일부 클라이언트는 모든 값을 열거하는 switch를 씁니다. 새 버전 없이 추가해도 안전한 조건은?",
        "Response field `status: PAID | REFUNDED` will gain `CHARGEBACK`. Some clients use exhaustive switches. When is adding this value safe without a new version?"
      ],
      "choices": [
        [
          "계약이 클라이언트에게 모르는 값을 허용하도록 이미 요구했을 때",
          "When the contract already required clients to tolerate unknown values"
        ],
        [
          "값 추가는 항상 확장이므로 언제나",
          "Always, since adding a value is purely additive"
        ],
        [
          "서버가 새 값을 보낼 때마다 경고 로그를 남길 때",
          "When the server logs a warning each time it sends the value"
        ],
        [
          "새 값이 기존 값보다 드물게 발생할 때",
          "When the new value occurs less often than existing ones"
        ]
      ],
      "explanation": [
        "필드 추가와 달리 응답 값 추가는 기존 클라이언트의 분기 로직을 깨뜨릴 수 있습니다. 미지 값 허용이 계약에 없었다면 파괴적 변경으로 다뤄야 합니다.",
        "Unlike adding a field, adding a response value can break existing client branching. Unless tolerating unknown values was in the contract, treat it as breaking."
      ],
      "concept": "enum-extension-compatibility",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design"
    },
    {
      "prompt": [
        "protobuf 메시지에서 지난 릴리스에 `string coupon = 3;` 필드를 제거했습니다. 새 필드에 번호가 필요합니다. 번호 3은 어떻게 다뤄야 할까요?",
        "In a protobuf message, field `string coupon = 3;` was removed last release. A new field needs a number. What must happen to number 3?"
      ],
      "choices": [
        [
          "reserved로 선언하고 다시 사용하지 않는다",
          "Declare it reserved and never reuse it"
        ],
        [
          "한 릴리스가 지났으니 새 필드에 재사용한다",
          "Reuse it for the new field since one release has passed"
        ],
        [
          "전체 필드 번호를 다시 매겨 빈칸을 없앤다",
          "Renumber all fields to close the gap"
        ],
        [
          "새 필드도 string이면 재사용한다",
          "Reuse it if the new field is also a string"
        ]
      ],
      "explanation": [
        "옛 번호로 직렬화된 데이터와 구버전 클라이언트는 계속 남아 있어 재사용하면 값을 잘못 해석합니다. 필드 번호는 와이어 형식의 정체성이므로 예약해 둡니다.",
        "Old serialized data and clients persist, so reuse makes them misinterpret values. Field numbers identify data on the wire; reserve them."
      ],
      "concept": "reserved-field-numbers",
      "reference": "https://protobuf.dev/programming-guides/proto3/"
    },
    {
      "prompt": [
        "제공자가 선택 응답 필드 `discount`를 추가했고, 소비자가 `UnrecognizedPropertyException: discount`로 중단됐습니다. 어느 쪽을 어떻게 바꿔야 할까요?",
        "The provider added optional response field `discount`. The consumer crashed with `UnrecognizedPropertyException: discount`. Which side should change, and how?"
      ],
      "choices": [
        [
          "소비자가 모르는 필드를 무시하는 관대한 읽기로 바꾼다",
          "Consumer: switch to a tolerant reader that ignores unknown fields"
        ],
        [
          "제공자가 앞으로 필드를 절대 추가하지 않는다",
          "Provider: never add fields again"
        ],
        [
          "제공자가 필드를 추가할 때마다 새 URL 버전을 낸다",
          "Provider: publish a new URL version for every added field"
        ],
        [
          "소비자가 스키마 스냅숏을 고정하고 차이가 있으면 실패한다",
          "Consumer: pin a schema snapshot and fail on any difference"
        ]
      ],
      "explanation": [
        "선택 필드 추가는 일반적으로 호환 변경으로 다룹니다. 추가마다 버전을 올리면 계약 진화가 멈추므로, 소비자가 필요한 필드만 읽어야 합니다.",
        "Adding an optional field is normally treated as compatible. Versioning every addition stalls evolution; consumers should read only the fields they need."
      ],
      "concept": "tolerant-reader",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design"
    },
    {
      "prompt": [
        "계약 매트릭스에서 `mobile 5.2 (production) expects total`이 `orders-api build 91`에 대해 ✗입니다. 빌드 91은 `total`을 `grandTotal`로 바꿨습니다. 파이프라인은 어떻게 해야 할까요?",
        "Contract matrix: `mobile 5.2 (production) expects total` is ✗ against `orders-api build 91`. Build 91 renames `total` to `grandTotal`. What should the pipeline do?"
      ],
      "choices": [
        [
          "운영 중인 소비자 계약 검증이 실패했으므로 빌드 91 배포를 막는다",
          "Block build 91: a consumer in production fails verification"
        ],
        [
          "제공자 자체 단위 테스트가 통과했으면 배포한다",
          "Deploy if the provider's own unit tests pass"
        ],
        [
          "배포한 뒤 mobile 팀에 수정을 요청한다",
          "Deploy, then ask the mobile team to update"
        ],
        [
          "실패한 계약을 브로커에서 삭제하고 배포한다",
          "Delete the failing pact from the broker and deploy"
        ]
      ],
      "explanation": [
        "제공자 자체 테스트는 소비자의 기대를 알지 못합니다. 운영 중인 소비자의 계약이 실패하면 배포 순간 그 앱이 깨지므로 배포 전에 막아야 합니다.",
        "Provider unit tests don't know what consumers expect. If a production consumer's contract fails, that app breaks at deploy, so block before release."
      ],
      "concept": "deploy-gate-on-consumer-contracts",
      "reference": "https://docs.pact.io/pact_broker/can_i_deploy"
    },
    {
      "prompt": [
        "`amt` 컬럼을 `amount`로 바꿔야 합니다. 롤링 배포 중에는 구버전과 신버전 앱이 함께 실행됩니다. 오류를 피하는 순서는?",
        "Column `amt` must become `amount`. Old and new app versions run side by side during a rolling deploy. Which sequence avoids errors?"
      ],
      "choices": [
        [
          "새 컬럼 추가→양쪽 기록→기존 데이터 채우기→새 컬럼 읽기→구 컬럼 기록 중지→삭제",
          "Add new column → dual-write → backfill → read new → stop old writes → drop"
        ],
        [
          "배포 전에 마이그레이션 하나로 컬럼 이름을 바꾼다",
          "Rename the column in one migration before deploying"
        ],
        [
          "앱을 모두 배포한 뒤 컬럼 이름을 바꾼다",
          "Deploy the app everywhere first, then rename the column"
        ],
        [
          "컬럼 이름을 바꾸고 모든 인스턴스를 동시에 재시작한다",
          "Rename the column and restart all instances simultaneously"
        ]
      ],
      "explanation": [
        "어느 시점에 이름을 바꿔도 실행 중인 한쪽 버전은 없는 컬럼을 찾습니다. 두 버전이 공존하는 동안 둘 다 동작하도록 확장한 뒤 수축해야 합니다.",
        "Whenever the rename happens, one running version looks for a missing column. Expand so both versions work while they coexist, then contract."
      ],
      "concept": "expand-contract-schema",
      "reference": "https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments"
    },
    {
      "prompt": [
        "클라이언트가 `/v1/orders`의 응답 중단 예정 시각을 프로그램으로 감지할 수 있어야 합니다. 그 예정 시각을 알리는 응답 헤더는?",
        "Clients must be able to detect programmatically when `/v1/orders` is expected to stop responding. Which response header communicates that planned time?"
      ],
      "choices": [
        [
          "Sunset",
          "Sunset"
        ],
        [
          "Retry-After",
          "Retry-After"
        ],
        [
          "Expires",
          "Expires"
        ],
        [
          "Cache-Control: max-age",
          "Cache-Control: max-age"
        ]
      ],
      "explanation": [
        "Retry-After는 일시적인 재시도 시점, Expires는 캐시된 응답의 만료를 뜻합니다. 리소스가 응답을 멈출 예정 시각은 Sunset 헤더(RFC 8594)로 알립니다.",
        "Retry-After gives a temporary retry time and Expires concerns cached response freshness. The Sunset header (RFC 8594) signals when a resource is expected to stop responding."
      ],
      "concept": "sunset-signaling",
      "reference": "https://www.rfc-editor.org/rfc/rfc8594"
    },
    {
      "prompt": [
        "`total` 필드는 현재 세금을 제외합니다. 제품팀은 세금 포함을 원하며 타입은 `number` 그대로입니다. 기존 소비자를 정확하게 유지하는 릴리스는?",
        "Field `total` excludes tax today. Product wants totals to include tax; the type stays `number`. Which release keeps existing consumers correct?"
      ],
      "choices": [
        [
          "total의 의미를 유지하고 세금 포함 값을 새 필드로 추가한다",
          "Keep `total`'s meaning and add the tax-inclusive value as a new field"
        ],
        [
          "타입이 같으니 total의 의미만 바꾼다",
          "Change `total`'s meaning, since the type is unchanged"
        ],
        [
          "의미를 바꾸고 마이너 버전으로 표시한다",
          "Change the meaning and label it a minor version"
        ],
        [
          "의미를 바꾸고 기존 동작은 헤더로 다시 선택하게 한다",
          "Change the meaning and let clients opt back via a header"
        ]
      ],
      "explanation": [
        "타입 검사는 통과해도 기존 소비자는 조용히 틀린 금액을 계산합니다. 기본 동작을 바꾸고 옛 동작을 선택하게 하는 것도 모르는 소비자를 깨므로 새 필드로 확장해야 합니다.",
        "Type checks pass while existing consumers silently compute wrong amounts. Changing the default with an opt-back header still breaks unaware consumers; extend with a new field."
      ],
      "concept": "semantic-breaking-change",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design"
    },
    {
      "prompt": [
        "클라이언트가 시간 초과 후 `POST /payments`를 재시도해 중복 결제가 생깁니다. 구버전 클라이언트는 빨리 업데이트할 수 없습니다. 호환되는 계약 변경은?",
        "Clients retry `POST /payments` after timeouts, causing duplicate charges. Old clients cannot be updated quickly. Which compatible contract change fits?"
      ],
      "choices": [
        [
          "선택적 멱등 키 헤더를 받아 같은 키면 최초 결과를 돌려준다",
          "Accept an optional idempotency-key header and return the original result for repeats"
        ],
        [
          "결제 요청을 재시도하지 말라고 문서화한다",
          "Document that clients must never retry payments"
        ],
        [
          "멱등 키를 즉시 필수로 만든다",
          "Make the idempotency key required immediately"
        ],
        [
          "같은 금액이 1분 안에 다시 오면 중복으로 보고 거부한다",
          "Reject same-amount payments within one minute as duplicates"
        ]
      ],
      "explanation": [
        "키를 바로 필수로 만들면 구버전이 깨지고, 금액 기반 추정은 정당한 반복 결제를 거부합니다. 선택적 키로 확장하면 기존 클라이언트를 유지하며 새 클라이언트를 보호합니다.",
        "Making the key required breaks old clients, and amount-based guessing rejects legitimate repeat payments. An optional key extends the contract while protecting new clients."
      ],
      "concept": "idempotency-key-extension",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design"
    },
    {
      "prompt": [
        "이벤트는 1년간 보관됩니다. `OrderPlaced v2`가 `name`을 `firstName`/`lastName`으로 나눴고, 새 프로젝션이 처음부터 재구축해야 합니다. 핸들러가 해야 할 일은?",
        "Events are retained for a year. `OrderPlaced v2` splits `name` into `firstName`/`lastName`, and a new projection must rebuild from the start. What must its handler do?"
      ],
      "choices": [
        [
          "보관된 v1과 v2를 모두 읽고 v1을 현재 형태로 변환해 처리한다",
          "Read both retained v1 and v2 events, upcasting v1 to the current shape"
        ],
        [
          "저장된 v1 이벤트를 v2 형식으로 직접 고쳐 쓴다",
          "Rewrite stored v1 events in place into v2 format"
        ],
        [
          "v1 이벤트는 건너뛰고 v2만 처리한다",
          "Skip v1 events and process only v2"
        ],
        [
          "v2 도입 시점부터만 재구축한다",
          "Rebuild only from the date v2 was introduced"
        ]
      ],
      "explanation": [
        "저장된 이벤트를 고쳐 쓰면 불변 기록이라는 전제가 깨지고, 건너뛰면 1년 치 주문이 빠집니다. 재생하는 소비자는 보관 중인 모든 버전을 해석할 수 있어야 합니다.",
        "Rewriting stored events breaks their immutability, and skipping drops a year of orders. A replaying consumer must interpret every retained version."
      ],
      "concept": "event-version-upcasting",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing"
    }
  ]
} satisfies AuthoredLesson;
