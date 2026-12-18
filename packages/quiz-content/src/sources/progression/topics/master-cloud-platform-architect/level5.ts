import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "플랫폼을 제품으로 운영하는지 사용 지표·카탈로그·가드레일 근거로 진단하고 다음 투자를 정한다",
    "Diagnose from usage metrics, catalog data and guardrail evidence whether the platform runs as a product, and choose the next investment"
  ],
  "example": "catalog payments-api: owner=team-pay slo=99.9% runbook=MISSING\ngolden path adoption: 4/18 teams\ntime-to-first-deploy p50: 9 days (target 1 day)\nsupport tickets: 61% \"how do I get a database?\"",
  "questions": [
    {
      "prompt": [
        "예시: 첫 배포까지 중앙값 9일, 지원 티켓의 61%가 'DB를 어떻게 받나?'다. 다음 분기 플랫폼 투자로 가장 근거 있는 것은?",
        "Example: median time to first deploy is 9 days, and 61% of tickets ask 'how do I get a database?' Which platform investment next quarter is best supported?"
      ],
      "choices": [
        [
          "가드레일이 포함된 셀프서비스 DB 프로비저닝을 골든 패스에 추가한다",
          "Add self-service database provisioning with guardrails to the golden path"
        ],
        [
          "모든 팀에 현재 골든 패스 사용을 의무화한다",
          "Mandate the current golden path for every team"
        ],
        [
          "지원 인력을 늘려 티켓을 더 빨리 처리한다",
          "Hire more support staff to close tickets faster"
        ],
        [
          "새 플랫폼 대시보드 UI를 만든다",
          "Build a new platform dashboard UI"
        ]
      ],
      "explanation": [
        "지표가 가리키는 가장 큰 마찰은 DB 확보입니다. 의무화는 마찰을 없애지 않고, 인력 증원은 수작업 요청을 유지하며, 대시보드는 병목과 무관합니다.",
        "The data points to database provisioning as the largest friction. Mandates don't remove it, more staff keeps the manual request path, and a dashboard misses the bottleneck."
      ],
      "concept": "evidence-driven-platform-roadmap",
      "reference": "https://tag-app-delivery.cncf.io/whitepapers/platforms/"
    },
    {
      "prompt": [
        "18팀 중 4팀만 골든 패스를 쓴다. 경영진은 다음 달부터 강제하자고 한다. 플랫폼 팀이 먼저 할 일은?",
        "Only 4 of 18 teams use the golden path. Leadership wants to mandate it next month. What should the platform team do first?"
      ],
      "choices": [
        [
          "사용하지 않는 팀을 인터뷰해 이유를 찾고 막는 공백을 고친다",
          "Interview non-adopting teams to learn why, and fix the blocking gaps"
        ],
        [
          "즉시 강제하고 예외 요청은 거부한다",
          "Mandate immediately and reject all exception requests"
        ],
        [
          "사용 팀에만 보상을 주는 순위표를 만든다",
          "Publish a leaderboard rewarding only adopters"
        ],
        [
          "사용하지 않는 팀의 배포 권한을 회수한다",
          "Revoke deploy rights from non-adopting teams"
        ]
      ],
      "explanation": [
        "플랫폼을 제품으로 보면 낮은 채택은 사용자 요구를 놓쳤다는 신호입니다. 원인을 모른 채 강제하면 우회와 불만만 늘고, 막는 공백은 그대로 남습니다.",
        "Treating the platform as a product, low adoption signals unmet user needs. Mandating without knowing why breeds workarounds while the blocking gaps remain."
      ],
      "concept": "platform-adoption-research",
      "reference": "https://tag-app-delivery.cncf.io/whitepapers/platforms/"
    },
    {
      "prompt": [
        "예시: payments-api 카탈로그 항목에 runbook이 없다. 장애 때 대응자가 절차를 찾지 못했다. 반복을 막는 플랫폼 장치는?",
        "Example: the payments-api catalog entry has no runbook, and responders couldn't find procedures during an incident. Which platform mechanism prevents a repeat?"
      ],
      "choices": [
        [
          "owner·SLO·runbook을 필수 메타데이터로 두고 운영 승격 전에 자동 검사한다",
          "Make owner, SLO and runbook required metadata, checked automatically before production promotion"
        ],
        [
          "카탈로그 페이지 상단에 runbook 작성 권장 문구를 둔다",
          "Add a banner on catalog pages encouraging runbooks"
        ],
        [
          "장애 후 회고 때마다 runbook을 요청한다",
          "Request runbooks at every post-incident review"
        ],
        [
          "플랫폼 팀이 모든 서비스의 runbook을 대신 쓴다",
          "Have the platform team write every service's runbook"
        ]
      ],
      "explanation": [
        "권장과 사후 요청은 누락을 막지 못하고, 플랫폼 팀이 대신 쓰면 서비스 소유권이 흐려집니다. 승격 조건으로 검사해야 빈 항목이 운영에 오지 않습니다.",
        "Encouragement and after-the-fact requests don't prevent gaps, and the platform team writing them blurs service ownership. Gating promotion keeps empty entries out of production."
      ],
      "concept": "catalog-readiness-gate",
      "reference": "https://backstage.io/docs/features/software-catalog/descriptor-format/"
    },
    {
      "prompt": [
        "보안팀이 모든 배포에 수동 검토 티켓을 요구해 평균 3일이 지연된다. 검토 항목의 90%는 '권한 있는 컨테이너 금지' 같은 반복 규칙이다. 개선은?",
        "Security requires a manual review ticket for every deploy, adding 3 days on average; 90% of checks are repeatable rules like 'no privileged containers'. Improvement?"
      ],
      "choices": [
        [
          "반복 규칙을 자동 승인 정책으로 코드화하고 수동 검토는 예외 사례에만 남긴다",
          "Encode repeatable rules as automated admission policy and keep manual review for exceptions only"
        ],
        [
          "검토 티켓을 없애고 규칙도 함께 폐지한다",
          "Drop the tickets and the rules together"
        ],
        [
          "검토자를 늘려 3일을 2일로 줄인다",
          "Add reviewers to cut 3 days to 2"
        ],
        [
          "배포를 주 1회로 묶어 검토 횟수를 줄인다",
          "Batch deploys weekly to reduce review count"
        ]
      ],
      "explanation": [
        "가드레일은 규칙을 유지하면서 대기 없이 즉시 적용됩니다. 규칙 폐지는 보안을 잃고, 인력 증원과 배포 묶기는 지연과 변경 위험을 남깁니다.",
        "Guardrails keep the rules and apply them instantly without waiting. Dropping rules loses security, and more reviewers or batching keeps delay and bigger, riskier changes."
      ],
      "concept": "policy-as-guardrail",
      "reference": "https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/"
    },
    {
      "prompt": [
        "템플릿 v1로 만든 30개 서비스가 v2의 보안 수정을 받지 못했다. 템플릿은 생성 시 한 번 복사되는 방식이다. 구조적 해결은?",
        "Thirty services scaffolded from template v1 never received v2's security fix, because templates are copied once at creation. Structural fix?"
      ],
      "choices": [
        [
          "공통 부분을 버전 있는 모듈·라이브러리·기반 이미지로 제공하고 서비스별 사용 버전을 추적한다",
          "Deliver shared parts as versioned modules, libraries or base images and track which version each service uses"
        ],
        [
          "v2 템플릿으로 30개 서비스를 새로 생성한다",
          "Re-scaffold all 30 services from the v2 template"
        ],
        [
          "각 팀에 v2 변경 내용을 메일로 안내한다",
          "Email each team the v2 changes"
        ],
        [
          "템플릿 업데이트를 중단해 혼란을 줄인다",
          "Stop updating templates to reduce confusion"
        ]
      ],
      "explanation": [
        "일회성 복사는 생성 이후 변경을 전파할 길이 없습니다. 재생성은 서비스의 기존 변경을 잃고, 메일은 적용을 보장하지 못합니다. 버전 추적이 있어야 미적용 서비스를 찾을 수 있습니다.",
        "A one-time copy has no path to propagate later changes. Re-scaffolding loses service changes, and email doesn't ensure uptake. Version tracking finds services still behind."
      ],
      "concept": "upgradable-golden-path",
      "reference": "https://tag-app-delivery.cncf.io/whitepapers/platforms/"
    },
    {
      "prompt": [
        "플랫폼 팀 분기 보고서의 핵심 지표가 '생성된 템플릿 수 42개'다. 플랫폼이 개발 성과를 높였는지 보여 주려면 무엇을 측정해야 하나?",
        "The platform team's quarterly headline metric is '42 templates created'. What should be measured to show the platform improved delivery?"
      ],
      "choices": [
        [
          "사용 팀의 리드 타임·배포 빈도·변경 실패율·복구 시간과 개발자 만족도",
          "User teams' lead time, deploy frequency, change failure rate, recovery time and developer satisfaction"
        ],
        [
          "플랫폼 저장소의 커밋 수",
          "Commit count in the platform repository"
        ],
        [
          "카탈로그에 등록된 템플릿 종류 수",
          "Number of template types in the catalog"
        ],
        [
          "플랫폼 팀 회의 참석률",
          "Attendance at platform team meetings"
        ]
      ],
      "explanation": [
        "산출물 개수는 사용자가 더 빨리, 안전하게 전달하는지를 보여 주지 않습니다. 사용 팀의 전달 성과와 경험 지표가 플랫폼 효과의 근거입니다.",
        "Output counts don't show whether users deliver faster or more safely. Delivery outcomes and experience metrics of user teams are the evidence of platform impact."
      ],
      "concept": "platform-outcome-metrics",
      "reference": "https://dora.dev/"
    },
    {
      "prompt": [
        "공용 CI 러너가 4시간 멈춰 모든 팀 배포가 막혔다. 플랫폼에는 해당 기능의 목표나 당직이 없었다. 운영 모델의 공백은?",
        "The shared CI runners were down for 4 hours, blocking every team's deploys; the platform had no target or on-call for that capability. Operating-model gap?"
      ],
      "choices": [
        [
          "플랫폼 기능에도 SLO와 당직·장애 대응 절차를 두어 제품처럼 운영한다",
          "Give platform capabilities their own SLOs plus on-call and incident procedures, run like a product"
        ],
        [
          "각 팀이 자체 CI 러너를 따로 운영하게 한다",
          "Have each team run its own CI runners"
        ],
        [
          "CI 장애는 앱 팀의 SLO 위반으로 기록한다",
          "Record the CI outage as app teams' SLO violations"
        ],
        [
          "러너 수를 늘리면 목표 설정은 필요 없다",
          "More runners make targets unnecessary"
        ]
      ],
      "explanation": [
        "사용 팀이 의존하는 플랫폼 기능은 그 자체로 신뢰성 목표와 대응 책임이 필요합니다. 팀별 러너는 중복과 편차를 키우고, 용량 증가는 장애 대응을 대신하지 못합니다.",
        "Capabilities user teams depend on need their own reliability targets and response ownership. Per-team runners add duplication and drift, and capacity doesn't replace incident response."
      ],
      "concept": "platform-capability-slo",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "checkout 서비스가 이번 달 오류 예산을 모두 소진했다. 팀과 플랫폼이 합의한 오류 예산 정책이 있다. 다음 기능 출시 요청은 어떻게 다루나?",
        "The checkout service has exhausted this month's error budget, and the team and platform agreed an error budget policy. How is the next feature release request handled?"
      ],
      "choices": [
        [
          "정책대로 신뢰성 개선을 우선하고 기능 출시는 예산이 회복될 때까지 보류한다",
          "Follow the policy: prioritize reliability work and hold feature releases until the budget recovers"
        ],
        [
          "사업 요청이니 정책과 무관하게 출시한다",
          "Ship it anyway because the business requested it"
        ],
        [
          "SLO를 99.9%에서 99%로 낮춰 예산을 늘린다",
          "Lower the SLO from 99.9% to 99% to create budget"
        ],
        [
          "다음 달 예산을 미리 끌어다 쓴다",
          "Borrow next month's budget early"
        ]
      ],
      "explanation": [
        "오류 예산 정책은 소진 시 행동을 미리 합의해 다툼을 줄입니다. 예산을 맞추려고 SLO를 즉석에서 낮추거나 미래 예산을 당겨 쓰면 목표가 의미를 잃습니다.",
        "An error budget policy pre-agrees actions on exhaustion to avoid disputes. Lowering the SLO on the spot or borrowing future budget makes the target meaningless."
      ],
      "concept": "error-budget-policy",
      "reference": "https://sre.google/workbook/error-budget-policy/"
    },
    {
      "prompt": [
        "한 팀이 골든 패스에 없는 GPU 노드가 필요하다. 지금은 플랫폼을 포크해 따로 운영하려 한다. 더 나은 대응은?",
        "A team needs GPU nodes the golden path doesn't offer and is about to fork the platform to run its own. Better response?"
      ],
      "choices": [
        [
          "필수 가드레일을 유지하는 문서화된 확장 경로를 제공하고, 수요가 반복되면 정식 기능으로 편입한다",
          "Offer a documented extension path that keeps required guardrails, and productize it if demand recurs"
        ],
        [
          "골든 패스 밖 요청은 모두 거절한다",
          "Reject every request outside the golden path"
        ],
        [
          "포크를 허용하고 이후 지원은 하지 않는다",
          "Allow the fork and provide no further support"
        ],
        [
          "GPU 요청 팀에 전역 관리자 권한을 준다",
          "Grant the GPU team global admin"
        ]
      ],
      "explanation": [
        "거절하면 그림자 인프라가 생기고 포크는 가드레일과 업데이트를 잃습니다. 관리자 권한은 경계를 깨뜨립니다. 통제된 확장 경로가 유연성과 안전을 함께 지킵니다.",
        "Rejection breeds shadow infrastructure, forks lose guardrails and updates, and admin rights break boundaries. A controlled extension path keeps both flexibility and safety."
      ],
      "concept": "guarded-extension-path",
      "reference": "https://tag-app-delivery.cncf.io/whitepapers/platforms/"
    },
    {
      "prompt": [
        "구형 배포 시스템을 폐기하려 한다. 카탈로그상 7개 서비스가 아직 사용 중이다. 폐기 절차로 맞는 것은?",
        "You plan to retire the old deploy system; the catalog shows 7 services still use it. Which retirement process fits?"
      ],
      "choices": [
        [
          "일정과 이전 가이드를 공지하고 남은 사용자를 카탈로그로 추적하며 이전을 지원한 뒤 종료한다",
          "Announce a timeline and migration guide, track remaining users via the catalog, support migration, then shut down"
        ],
        [
          "공지 없이 다음 주에 종료해 이전을 강제한다",
          "Shut it down next week without notice to force migration"
        ],
        [
          "7개 서비스가 이전할 때까지 무기한 두 시스템을 모두 운영한다",
          "Run both systems indefinitely until the 7 services move on their own"
        ],
        [
          "구형 시스템의 문서를 먼저 삭제한다",
          "Delete the old system's documentation first"
        ]
      ],
      "explanation": [
        "무공지 종료는 운영 장애를 만들고, 기한 없는 병행 운영은 비용과 위험을 끝없이 남깁니다. 공지·추적·지원이 있는 계획된 폐기가 사용자 경로를 지킵니다.",
        "Unannounced shutdown causes outages, and open-ended dual running keeps cost and risk forever. A planned retirement with notice, tracking and support protects user journeys."
      ],
      "concept": "capability-deprecation",
      "reference": "https://backstage.io/docs/features/software-catalog/"
    }
  ]
} satisfies AuthoredLesson;
