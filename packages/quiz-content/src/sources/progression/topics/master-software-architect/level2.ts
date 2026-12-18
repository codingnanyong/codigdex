import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "응집도와 공개 계약을 기준으로 변경 영향을 진단하고, 그 영향을 줄이는 모듈 구조를 결정합니다.",
    "Diagnose change impact and choose module structures that reduce it, using cohesion and published contracts."
  ],
  "example": "co-change (last 20 commits)\ncart ↔ pricing   18\ncart ↔ catalog    1\nexports(catalog) 120 · used by consumers 9",
  "questions": [
    {
      "prompt": [
        "최근 커밋 20개 중 `cart`와 `pricing`은 18번 함께 바뀌었고, `cart`와 `catalog`는 1번이었습니다. 둘은 별도 모듈입니다. 가장 가능성 높은 해석은?",
        "Over 20 commits, `cart` and `pricing` changed together 18 times; `cart` and `catalog` once. They are separate modules. What does this most likely indicate?"
      ],
      "choices": [
        [
          "cart와 pricing 사이에 숨은 결합이 있어 책임 배치를 재검토해야 한다",
          "Hidden coupling between cart and pricing; responsibility placement needs review"
        ],
        [
          "cart를 더 작은 모듈로 쪼개야 한다",
          "cart should be split into smaller modules"
        ],
        [
          "catalog가 고립되어 있어 문제가 있다",
          "catalog is the problem because it is isolated"
        ],
        [
          "함께 바뀌는 것은 테스트 범위가 좋다는 증거다",
          "Changing together proves that test coverage is good"
        ]
      ],
      "explanation": [
        "경계를 넘어 늘 함께 바뀐다면 한 변경 이유가 두 모듈에 흩어진 것입니다. 더 잘게 쪼개면 함께 바뀌어야 하는 범위가 오히려 늘어납니다.",
        "Modules that always change together across a boundary split one reason to change. Splitting further only enlarges the co-change set."
      ],
      "concept": "co-change-coupling",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries"
    },
    {
      "prompt": [
        "안정적인 `catalog-core`가 실험용 `pricing-lab` 모듈을 가져와서, 가격 실험마다 코어를 다시 빌드하고 배포합니다. 맞는 변경은?",
        "Stable `catalog-core` imports the experimental `pricing-lab` module, so every pricing experiment forces a core rebuild and release. Which change fits?"
      ],
      "choices": [
        [
          "코어가 가격 인터페이스를 정의하고 실험 모듈이 이를 구현하도록 뒤집는다",
          "Invert it: core defines a pricing interface and the experiment module implements it"
        ],
        [
          "실험 코드를 코어 안으로 복사한다",
          "Copy the experiment code into core"
        ],
        [
          "실험이 끝날 때까지 pricing-lab 변경을 동결한다",
          "Freeze pricing-lab changes until experiments finish"
        ],
        [
          "코어에 실험마다 기능 플래그 분기를 추가한다",
          "Add a feature-flag branch in core for each experiment"
        ]
      ],
      "explanation": [
        "플래그 분기는 실험이 늘 때마다 코어를 다시 바꾸게 합니다. 자주 바뀌는 쪽이 안정된 추상에 의존하도록 의존 방향을 뒤집어야 합니다.",
        "Flag branches still require core changes per experiment. Invert the dependency so volatile code depends on a stable abstraction."
      ],
      "concept": "stable-dependency-direction",
      "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles"
    },
    {
      "prompt": [
        "팀이 api-, logic-, data- 서비스로 나눈 30개 서비스를 운영합니다. 할인 규칙 하나를 추가하는 데 6개 서비스를 고치고 순서대로 배포했습니다. 맞는 진단은?",
        "A team runs 30 services split into api-, logic- and data- services. Adding one discount rule touched 6 services and needed an ordered deploy. Best diagnosis?"
      ],
      "choices": [
        [
          "기술 계층으로 나눠 업무 기능이 흩어졌으므로 기능 단위로 경계를 다시 묶는다",
          "Splitting by technical layer scattered the capability; regroup boundaries by business capability"
        ],
        [
          "배포 순서를 관리할 조정 서비스를 추가한다",
          "Add an orchestration service to manage deploy order"
        ],
        [
          "배포 파이프라인의 병렬도를 높인다",
          "Increase deployment pipeline parallelism"
        ],
        [
          "변경 단위를 줄이려고 서비스를 더 잘게 나눈다",
          "Split services further so each change is smaller"
        ]
      ],
      "explanation": [
        "조정 서비스나 병렬 배포는 한 변경이 여러 경계를 건너는 비용을 숨길 뿐입니다. 함께 바뀌는 업무 기능을 한 경계에 모아야 변경이 국소화됩니다.",
        "Orchestration or parallel deploys hide the cost of one change crossing many boundaries. Grouping a business capability into one boundary localizes change."
      ],
      "concept": "capability-aligned-boundaries",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/microservices/model/microservice-boundaries"
    },
    {
      "prompt": [
        "`catalog`는 심볼 120개를 내보내지만 소비자는 9개만 씁니다. SemVer 기준으로 내부 이름만 바꿔도 메이저 버전이 됩니다. 무엇을 바꿔야 할까요?",
        "`catalog` exports 120 symbols, but consumers use only 9. Under SemVer, every internal rename has become a major release. What should change?"
      ],
      "choices": [
        [
          "지원할 공개 API를 명시해 노출을 줄이고, 나머지는 폐기 예고 후 내부로 돌린다",
          "Declare the supported public API, shrink exports, and internalize the rest after deprecation"
        ],
        [
          "모든 릴리스를 메이저 버전으로 올린다",
          "Make every release a major version"
        ],
        [
          "120개 심볼 모두를 안정 API로 문서화한다",
          "Document all 120 symbols as stable API"
        ],
        [
          "심볼마다 별도 패키지로 나눈다",
          "Split each symbol into its own package"
        ]
      ],
      "explanation": [
        "SemVer는 공개 API 선언을 전제로 하므로 노출된 모든 것이 계약이 됩니다. 120개를 모두 안정 API로 문서화하면 변경 비용이 고정되므로 노출 면을 줄여야 합니다.",
        "SemVer assumes a declared public API, so everything exposed becomes contract. Documenting all 120 as stable locks in the cost; shrink the surface instead."
      ],
      "concept": "minimal-public-surface",
      "reference": "https://semver.org/"
    },
    {
      "prompt": [
        "라이브러리가 2.4.1입니다. 변경 내역: 폐기 예고된 `getPrice(id)` 제거, `getPrice(id, currency)` 추가. SemVer상 다음 버전은?",
        "The library is at 2.4.1. Changelog: removed deprecated `getPrice(id)`; added `getPrice(id, currency)`. Under SemVer, what is the next version?"
      ],
      "choices": [
        [
          "3.0.0",
          "3.0.0"
        ],
        [
          "2.5.0 — 이미 폐기 예고를 했으므로",
          "2.5.0, since the removal was announced earlier"
        ],
        [
          "2.4.2 — 호출부 수정이 쉬우므로",
          "2.4.2, since callers can migrate easily"
        ],
        [
          "4.0.0 — 제거와 추가가 각각 메이저이므로",
          "4.0.0, since the removal and addition are each major"
        ]
      ],
      "explanation": [
        "폐기 예고는 이전 마이너 릴리스의 일이고, 실제 제거는 하위 호환을 깨므로 메이저를 올립니다. 한 릴리스의 변경들은 합쳐서 버전을 한 번만 올립니다.",
        "Deprecation belongs in an earlier minor release; the actual removal breaks compatibility and bumps major. Changes in one release bump the version once."
      ],
      "concept": "semver-major-bump",
      "reference": "https://semver.org/"
    },
    {
      "prompt": [
        "기프트 카드 기능 추가로 controllers/, services/, repositories/, dtos/에 걸친 14개 파일을 고쳤고, 각 폴더는 모든 기능이 공유합니다. 변경 비용을 줄이는 구조는?",
        "Adding gift cards touched 14 files across controllers/, services/, repositories/ and dtos/, each folder shared by every feature. Which structure reduces this change cost?"
      ],
      "choices": [
        [
          "기능 단위 폴더로 묶어 한 기능의 계층을 함께 둔다",
          "Organize by feature so each feature's layers sit together"
        ],
        [
          "기프트 카드 전용 새 계층을 추가한다",
          "Add a new layer dedicated to gift cards"
        ],
        [
          "계층 간 가져오기 규칙을 더 엄격히 한다",
          "Enforce stricter import rules between layers"
        ],
        [
          "모든 DTO를 공용 폴더 하나로 옮긴다",
          "Move all DTOs into one shared folder"
        ]
      ],
      "explanation": [
        "계층 규칙을 강화해도 한 기능의 변경이 여러 폴더에 흩어지는 것은 같습니다. 같은 이유로 바뀌는 코드를 기능별로 모아야 변경이 한 곳에 머뭅니다.",
        "Stricter layer rules still scatter one feature's change across folders. Grouping code that changes together by feature keeps the change in one place."
      ],
      "concept": "feature-oriented-structure",
      "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles"
    },
    {
      "prompt": [
        "`StoreService`에 메서드가 40개 있고 모바일 모듈은 3개만 씁니다. 테스트용 가짜 객체가 40개를 모두 구현해야 해서 무관한 변경에도 모바일 빌드가 깨집니다. 맞는 변경은?",
        "`StoreService` has 40 methods; the mobile module calls 3. Its test fakes must implement all 40, so unrelated method changes break mobile builds. Which change fits?"
      ],
      "choices": [
        [
          "사용 역할별로 작은 인터페이스를 나누고 모바일은 필요한 것에만 의존한다",
          "Split role-specific interfaces; mobile depends only on the one it uses"
        ],
        [
          "가짜 객체를 자동 생성하는 도구를 도입한다",
          "Adopt a tool that auto-generates fakes"
        ],
        [
          "모바일이 쓰지 않는 메서드에 폐기 표시를 한다",
          "Mark the methods mobile does not use as deprecated"
        ],
        [
          "모바일이 쓰는 메서드 3개를 문서에 표시한다",
          "Document which 3 methods mobile uses"
        ]
      ],
      "explanation": [
        "자동 생성은 빌드 실패를 줄여도 모바일이 40개 메서드의 변경 이유에 묶인 상태는 그대로입니다. 소비자가 쓰는 만큼만 의존하도록 인터페이스를 나눠야 합니다.",
        "Generated fakes reduce failures but mobile stays bound to all 40 methods' reasons to change. Split interfaces so consumers depend only on what they use."
      ],
      "concept": "interface-segregation",
      "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles"
    },
    {
      "prompt": [
        "`ShippingCalculator`가 메서드 안에서 전역 설정 싱글턴과 `process.env.REGION`을 읽습니다. 테스트는 단독 실행 시 통과하지만 병렬 실행 시 실패합니다. 설계를 고치는 방법은?",
        "`ShippingCalculator` reads a global config singleton and `process.env.REGION` inside its methods. Tests pass alone but fail when run in parallel. Which fix addresses the design?"
      ],
      "choices": [
        [
          "설정과 지역 값을 생성자로 명시적으로 주입한다",
          "Inject config and region explicitly through the constructor"
        ],
        [
          "테스트를 직렬로 실행한다",
          "Run the tests serially"
        ],
        [
          "각 테스트 종료 때 전역 값을 초기화한다",
          "Reset the globals in each test's teardown"
        ],
        [
          "모듈 로드 시점에 환경 변수를 캐시한다",
          "Cache the environment variable at module load"
        ]
      ],
      "explanation": [
        "직렬 실행이나 정리 코드는 숨은 공유 상태를 그대로 둡니다. 의존성을 명시적으로 받으면 호출자마다 독립된 값을 쓰고 영향 범위가 드러납니다.",
        "Serial runs or teardown leave the hidden shared state in place. Explicit dependencies give each caller its own values and make the impact visible."
      ],
      "concept": "explicit-dependencies",
      "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles"
    },
    {
      "prompt": [
        "레거시 `billing` 모듈을 교체해야 합니다. 계획은 12개 기능을 주말 하루에 한꺼번에 전환하는 것입니다. 변경 위험을 줄이는 접근은?",
        "The legacy `billing` module must be replaced. The plan is a single weekend cutover of all 12 capabilities. Which approach limits change risk?"
      ],
      "choices": [
        [
          "앞단 파사드로 기능을 하나씩 새 모듈로 라우팅해 점진적으로 전환한다",
          "Route capabilities one at a time to the new module behind a façade"
        ],
        [
          "레거시를 동결하고 새 모듈을 완성한 뒤 한 번에 전환한다",
          "Freeze legacy, finish the new module, then switch at once"
        ],
        [
          "두 모듈이 라우팅 없이 같은 테이블에 동시에 쓰게 한다",
          "Let both modules write the same tables concurrently without routing"
        ],
        [
          "레거시 코드를 새 저장소에 복사한 뒤 리팩터링한다",
          "Copy legacy code into a new repo and refactor it there"
        ]
      ],
      "explanation": [
        "완성 후 일괄 전환은 모든 위험을 한 시점에 몰아 실패 시 되돌리기 어렵습니다. 파사드 뒤에서 기능별로 옮기면 각 단계를 검증하고 되돌릴 수 있습니다.",
        "A finish-then-switch cutover concentrates all risk at one moment and is hard to roll back. Migrating per capability behind a façade lets each step be verified and reversed."
      ],
      "concept": "strangler-fig-migration",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig"
    },
    {
      "prompt": [
        "`shared-utils`가 바뀌면 패키지 200개가 다시 빌드됩니다. 이 모듈에는 문자열 도우미와 매달 바뀌는 결제 반올림 규칙이 섞여 있습니다. 비용을 줄이는 변경은?",
        "A change to `shared-utils` rebuilds 200 packages. It mixes string helpers with payment rounding rules that change monthly. Which change cuts the cost?"
      ],
      "choices": [
        [
          "결제 반올림 규칙을 결제 모듈로 옮겨 변경 이유별로 분리한다",
          "Move payment rounding into the payment module, separating by reason to change"
        ],
        [
          "빌드 캐시를 늘려 재빌드를 빠르게 한다",
          "Expand the build cache to speed up rebuilds"
        ],
        [
          "shared-utils 변경을 분기마다 모아 한 번에 배포한다",
          "Batch shared-utils changes into one quarterly release"
        ],
        [
          "각 패키지에 shared-utils를 복사해 둔다",
          "Copy shared-utils into every package"
        ]
      ],
      "explanation": [
        "빌드 캐시는 시간을 줄여도 200개 패키지가 결제 규칙 변경에 의존하는 구조는 남습니다. 자주 바뀌는 규칙을 소유 모듈로 옮겨야 영향 범위 자체가 줄어듭니다.",
        "A cache speeds rebuilds but 200 packages still depend on payment-rule changes. Moving the volatile rule to its owning module shrinks the impact itself."
      ],
      "concept": "grab-bag-module-split",
      "reference": "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles"
    }
  ]
} satisfies AuthoredLesson;
