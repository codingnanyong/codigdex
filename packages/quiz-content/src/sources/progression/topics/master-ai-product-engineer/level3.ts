import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "지연·실패·불확실성을 사용자 흐름으로 설계하고 실제 조건에서 검증한다",
    "Design latency, failure and uncertainty into the user flow and verify them under real conditions"
  ],
  "example": "suggest latency  p50=300ms p95=2.8s\ntimeout=3s  timeouts=4%\n503 retries: 6 per request, no delay\ncache key: doc_id",
  "questions": [
    {
      "prompt": [
        "사용자가 문서를 수정하는 동안 이전 요청의 느린 응답이 늦게 도착해 최신 추천을 덮어쓴다. 고칠 방법은?",
        "While the user edits, a slow response from an older request arrives late and overwrites newer suggestions. What fixes it?"
      ],
      "choices": [
        [
          "이전 요청을 취소하거나 최신 요청 ID와 다른 응답은 버린다",
          "Cancel older requests or discard responses that do not match the latest request ID"
        ],
        [
          "타임아웃을 늘려 모든 응답을 기다린다",
          "Raise the timeout to wait for every response"
        ],
        [
          "응답이 도착한 순서대로 모두 적용한다",
          "Apply every response in arrival order"
        ],
        [
          "입력을 잠가 사용자가 편집하지 못하게 한다",
          "Lock the input so the user cannot edit"
        ]
      ],
      "explanation": [
        "응답 도착 순서는 요청 순서와 다를 수 있습니다. 입력 잠금은 지연을 사용자 비용으로 떠넘깁니다.",
        "Responses can arrive out of request order. Locking input pushes latency onto the user."
      ],
      "concept": "ai-product.stale-response-race",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
    },
    {
      "prompt": [
        "추천이 도착하면 사용자가 이미 입력한 태그를 자동으로 덮어쓴다. 바꿀 동작은?",
        "When suggestions arrive, they automatically overwrite tags the user already typed. What behavior should change?"
      ],
      "choices": [
        [
          "사용자 입력은 보존하고 추천은 수락해야 적용되는 제안으로 보여 준다",
          "Preserve user input and show suggestions that apply only on acceptance"
        ],
        [
          "추천이 더 정확하므로 덮어쓰기를 유지한다",
          "Keep overwriting because suggestions are more accurate"
        ],
        [
          "사용자가 입력하면 추천 기능을 영구히 끈다",
          "Permanently disable suggestions once the user types"
        ],
        [
          "덮어쓴 뒤 알림만 띄운다",
          "Overwrite, then show a notice"
        ]
      ],
      "explanation": [
        "모델 출력은 제안이며 사용자의 명시적 입력보다 우선할 근거가 없습니다. 사후 알림은 손실을 막지 못합니다.",
        "Model output is a suggestion and has no claim to override explicit user input. A notice afterward does not prevent the loss."
      ],
      "concept": "ai-product.user-control-over-ai",
      "reference": "https://pair.withgoogle.com/chapter/feedback-controls/"
    },
    {
      "prompt": [
        "추천마다 '0.8734' 같은 원시 점수를 표시한다. 낮은 점수의 추천이 혼란을 준다. 개선은?",
        "Each suggestion shows a raw score like '0.8734', and low-scoring suggestions confuse users. What is the improvement?"
      ],
      "choices": [
        [
          "검증한 임계 아래는 숨기거나 '가능성 있음'처럼 사용자에게 의미 있는 표현으로 바꾼다",
          "Hide suggestions below a validated threshold or use user-meaningful wording such as 'possible'"
        ],
        [
          "소수점 자릿수를 늘려 정밀해 보이게 한다",
          "Add decimal places to look precise"
        ],
        [
          "모든 추천에 '확실함' 배지를 붙인다",
          "Badge every suggestion as 'certain'"
        ],
        [
          "점수를 숨기고 낮은 추천도 동일하게 표시한다",
          "Hide scores but show low suggestions identically"
        ]
      ],
      "explanation": [
        "원시 점수는 사용자 행동에 연결되지 않고, 일괄 '확실함'은 과신을 부릅니다. 불확실성은 행동에 도움이 되는 형태로 전달합니다.",
        "Raw scores do not map to user actions, and blanket 'certain' badges invite overtrust. Communicate uncertainty in an actionable form."
      ],
      "concept": "ai-product.communicate-uncertainty",
      "reference": "https://pair.withgoogle.com/chapter/explainability-trust/"
    },
    {
      "prompt": [
        "예제 로그처럼 503을 받으면 지연 없이 6번 즉시 재시도한다. 장애 중 무엇을 바꿀까?",
        "Per the example log, a 503 triggers six immediate retries with no delay. What should change during outages?"
      ],
      "choices": [
        [
          "재시도 횟수를 제한하고 지수 백오프와 지터를 적용한 뒤 수동 흐름으로 넘긴다",
          "Limit retries with exponential backoff and jitter, then fall back to the manual flow"
        ],
        [
          "재시도를 무제한으로 늘린다",
          "Make retries unlimited"
        ],
        [
          "재시도 간격을 모든 클라이언트에 동일하게 고정한다",
          "Use the same fixed interval for every client"
        ],
        [
          "503을 사용자에게 원문 그대로 보여 준다",
          "Show the raw 503 to the user"
        ]
      ],
      "explanation": [
        "즉시·무제한 재시도는 과부하를 키우고, 고정 간격은 클라이언트들을 같은 순간에 몰리게 합니다.",
        "Immediate or unlimited retries amplify overload, and a fixed interval synchronizes clients into bursts."
      ],
      "concept": "ai-product.retry-backoff-jitter",
      "reference": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
      "includeExample": true
    },
    {
      "prompt": [
        "추천이 도착하면 화면에는 보이지만 스크린 리더 사용자는 로딩 완료나 실패를 알 수 없다. 필요한 구현은?",
        "Suggestions appear visually, but screen-reader users are not told when loading finishes or fails. What is needed?"
      ],
      "choices": [
        [
          "상태 메시지를 aria-live=\"polite\" 영역에 갱신한다",
          "Update status text in an aria-live=\"polite\" region"
        ],
        [
          "로딩 스피너 이미지를 더 크게 만든다",
          "Make the spinner image larger"
        ],
        [
          "추천이 오면 포커스를 강제로 옮긴다",
          "Force focus to the suggestions on arrival"
        ],
        [
          "상태 변화를 색상만으로 표시한다",
          "Indicate state changes by color only"
        ]
      ],
      "explanation": [
        "시각 신호는 스크린 리더에 전달되지 않습니다. 강제 포커스 이동은 입력 흐름을 끊으므로 정중한 라이브 영역이 적합합니다.",
        "Visual cues are not announced. Forcing focus interrupts typing, so a polite live region fits."
      ],
      "concept": "ai-product.accessible-async-status",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-live"
    },
    {
      "prompt": [
        "예제에서 p95가 2.8초, 타임아웃이 3초라 4%가 실패한다. 팀은 타임아웃을 10초로 올리고 저장을 막으려 한다. 더 나은 설계는?",
        "In the example, p95 is 2.8s with a 3s timeout and 4% fail. The team wants a 10s timeout that blocks saving. What is better?"
      ],
      "choices": [
        [
          "수동 흐름을 즉시 쓸 수 있게 두고 추천은 도착하면 비차단으로 덧붙인다",
          "Keep the manual flow usable immediately and add suggestions non-blockingly when they arrive"
        ],
        [
          "10초 동안 저장을 막는다",
          "Block saving for 10 seconds"
        ],
        [
          "타임아웃을 없앤다",
          "Remove the timeout"
        ],
        [
          "실패한 4%는 오류 페이지로 보낸다",
          "Send the failing 4% to an error page"
        ]
      ],
      "explanation": [
        "추천은 과업의 보조이므로 사용자가 기다릴 이유가 없습니다. 타임아웃 증가나 제거는 꼬리 지연을 모두에게 떠넘깁니다.",
        "Suggestions assist the task, so users need not wait. Raising or removing the timeout pushes tail latency onto everyone."
      ],
      "concept": "ai-product.non-blocking-assist",
      "reference": "https://pair.withgoogle.com/chapter/errors-failing/",
      "includeExample": true
    },
    {
      "prompt": [
        "사용자가 추천 태그를 수락한 뒤 잘못된 것을 알았지만 되돌릴 방법이 없다. 추가할 통제는?",
        "Users accept a suggested tag, realize it is wrong, and have no way back. Which control should be added?"
      ],
      "choices": [
        [
          "수락한 추천을 쉽게 취소하거나 이전 상태로 되돌리는 기능",
          "An easy undo that reverts an accepted suggestion"
        ],
        [
          "수락 전 경고 대화상자를 세 번 띄운다",
          "Show three warning dialogs before accepting"
        ],
        [
          "수락을 금지하고 보기만 허용한다",
          "Forbid accepting; allow viewing only"
        ],
        [
          "잘못 수락하면 기능을 끈다",
          "Disable the feature after a wrong acceptance"
        ]
      ],
      "explanation": [
        "반복 경고는 무시되기 쉽고, 수락 금지는 기능 가치를 없앱니다. 되돌리기가 있어야 사용자가 안전하게 시도할 수 있습니다.",
        "Repeated warnings get ignored, and forbidding acceptance removes value. Undo lets users try suggestions safely."
      ],
      "concept": "ai-product.undo-ai-action",
      "reference": "https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/"
    },
    {
      "prompt": [
        "추천 서버가 몇 시간째 다운인데 모든 키 입력마다 호출과 실패 배너가 반복된다. 적용할 패턴은?",
        "The suggestion server has been down for hours, yet every keystroke calls it and shows a failure banner. Which pattern applies?"
      ],
      "choices": [
        [
          "서킷 브레이커로 일정 기간 호출을 멈추고 수동 흐름을 제공하며 주기적으로 복구를 확인한다",
          "Use a circuit breaker to stop calls for a period, serve the manual flow and periodically probe recovery"
        ],
        [
          "키 입력마다 더 빨리 재시도한다",
          "Retry faster on every keystroke"
        ],
        [
          "배너를 더 눈에 띄게 만든다",
          "Make the banner more prominent"
        ],
        [
          "서버가 돌아올 때까지 편집기를 닫는다",
          "Close the editor until the server returns"
        ]
      ],
      "explanation": [
        "실패가 확실한 호출을 반복하면 자원 낭비와 소음만 늘어납니다. 편집기 차단은 핵심 과업까지 막습니다.",
        "Repeating calls that will fail wastes resources and adds noise. Closing the editor blocks the core task."
      ],
      "concept": "ai-product.circuit-breaker",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker"
    },
    {
      "prompt": [
        "예제처럼 추천 캐시 키가 doc_id뿐이다. 문서 수정이나 모델 교체 후에도 옛 추천이 보인다. 키를 어떻게 바꿀까?",
        "As in the example, the suggestion cache key is only doc_id. Old suggestions persist after edits or model changes. How should the key change?"
      ],
      "choices": [
        [
          "내용 해시와 모델 버전을 키에 포함한다",
          "Include a content hash and model version in the key"
        ],
        [
          "캐시 만료를 1년으로 늘린다",
          "Extend cache expiry to one year"
        ],
        [
          "사용자 ID만 키에 추가한다",
          "Add only the user ID to the key"
        ],
        [
          "캐시를 클라이언트 전역 변수로 옮긴다",
          "Move the cache to a client global variable"
        ]
      ],
      "explanation": [
        "결과에 영향을 주는 입력(내용·모델)이 키에 없으면 캐시가 다른 결과를 재사용합니다. 사용자 ID만으로는 내용 변경을 구분하지 못합니다.",
        "If inputs that change results (content, model) are not in the key, the cache reuses wrong results. A user ID alone cannot detect content changes."
      ],
      "concept": "ai-product.cache-key-correctness",
      "reference": "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside",
      "includeExample": true
    },
    {
      "prompt": [
        "첫 사용자들이 추천을 '항상 맞는 자동 분류'로 오해해 검토 없이 저장한다. 첫 사용 경험에서 할 일은?",
        "First-time users assume suggestions are 'always-correct auto-classification' and save without review. What should onboarding do?"
      ],
      "choices": [
        [
          "무엇을 잘하고 어디서 틀릴 수 있는지와 확인 책임을 처음에 알려 준다",
          "Explain up front what it does well, where it can be wrong, and that users confirm"
        ],
        [
          "정확도를 과장해 신뢰를 높인다",
          "Overstate accuracy to build trust"
        ],
        [
          "AI가 쓰였다는 사실을 숨긴다",
          "Hide that AI is involved"
        ],
        [
          "긴 기술 문서 링크만 제공한다",
          "Provide only a link to long technical docs"
        ]
      ],
      "explanation": [
        "능력과 한계를 알려야 적절한 신뢰가 형성됩니다. 과장이나 은폐는 과신을 키우고, 긴 문서는 실제 흐름에서 읽히지 않습니다.",
        "Stating capabilities and limits calibrates trust. Overstating or hiding increases overtrust, and long docs go unread in the flow."
      ],
      "concept": "ai-product.set-expectations",
      "reference": "https://pair.withgoogle.com/chapter/mental-models/"
    }
  ]
} satisfies AuthoredLesson;
