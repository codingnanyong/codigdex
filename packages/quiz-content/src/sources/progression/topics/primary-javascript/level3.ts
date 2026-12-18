import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "이벤트 처리기 코드와 콘솔 증거를 근거로 버그 원인을 진단해 이벤트 불꽃을 진정시키세요.",
    "Settle the Event Spark by diagnosing listener bugs from the code and the console evidence."
  ],
  "example": "list.addEventListener(\"click\", (e) => {\n  console.log(e.target.tagName, e.currentTarget.tagName);\n});\n// click on <span> inside <li>  →  \"SPAN\" \"UL\"",
  "questions": [
    {
      "prompt": [
        "`btn.addEventListener(\"click\", save());` 를 쓰자 로그에 \"saved\"가 페이지 로드 때 한 번 찍히고, 클릭하면 아무 일도 없습니다. 원인은?",
        "With `btn.addEventListener(\"click\", save());`, the log shows \"saved\" once on page load and nothing on clicks. What is the cause?"
      ],
      "choices": [
        [
          "save()가 등록 시 즉시 호출되고 그 반환값이 처리기로 넘어갔다",
          "save() runs at registration, and its return value is passed as the handler"
        ],
        [
          "click 이벤트가 버블링되지 않았다",
          "The click event did not bubble"
        ],
        [
          "버튼에 preventDefault가 걸려 있다",
          "preventDefault is set on the button"
        ],
        [
          "처리기가 캡처 단계로 등록되었다",
          "The handler was registered for the capture phase"
        ]
      ],
      "explanation": [
        "괄호를 붙이면 등록하는 순간 함수가 실행됩니다. 넘겨야 하는 것은 save라는 함수 참조입니다. 로드 시 한 번 찍힌 로그가 그 증거입니다.",
        "The parentheses call the function at registration time; the listener should be the reference save. The single log line on page load is the evidence."
      ],
      "concept": "listener-reference",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
    },
    {
      "prompt": [
        "`btn.addEventListener(\"click\", () => log());` 후 `btn.removeEventListener(\"click\", () => log());` 를 호출했는데 클릭 시 여전히 log가 실행됩니다. 원인은?",
        "After `btn.addEventListener(\"click\", () => log());`, calling `btn.removeEventListener(\"click\", () => log());` still leaves log running on click. Why?"
      ],
      "choices": [
        [
          "두 화살표 함수는 서로 다른 함수 객체라 일치하는 리스너가 없다",
          "The two arrow functions are different function objects, so no listener matches"
        ],
        [
          "removeEventListener는 페이지가 다시 로드되어야 적용된다",
          "removeEventListener only takes effect after a reload"
        ],
        [
          "화살표 함수는 제거할 수 없는 리스너다",
          "Arrow-function listeners can never be removed"
        ],
        [
          "이벤트 이름은 \"onclick\"으로 써야 한다",
          "The event name must be written as \"onclick\""
        ]
      ],
      "explanation": [
        "제거는 같은 함수 참조(와 같은 capture 옵션)로만 됩니다. 화살표 함수를 변수에 담아 두면 정상적으로 제거할 수 있으므로, 화살표 함수 자체가 문제는 아닙니다.",
        "Removal only matches the same function reference (and the same capture option). An arrow function stored in a variable can be removed normally, so arrows themselves are not the problem."
      ],
      "concept": "remove-listener-identity",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener"
    },
    {
      "prompt": [
        "위임 처리기 `if (e.target.matches(\"li\")) select(e.target);` 가 `<li><span>이름</span></li>` 의 글자 부분을 클릭하면 동작하지 않습니다. 로그에는 target이 SPAN으로 찍힙니다. 올바른 수정은?",
        "A delegated handler `if (e.target.matches(\"li\")) select(e.target);` ignores clicks on the text of `<li><span>Name</span></li>`. The log shows the target is SPAN. What is the right fix?"
      ],
      "choices": [
        [
          "e.target.closest(\"li\")로 가장 가까운 li를 찾아 사용한다",
          "Use e.target.closest(\"li\") to find the nearest li"
        ],
        [
          "모든 span에 stopPropagation을 건다",
          "Call stopPropagation on every span"
        ],
        [
          "e.currentTarget.matches(\"li\")로 바꾼다",
          "Switch to e.currentTarget.matches(\"li\")"
        ],
        [
          "리스너를 캡처 단계로 바꾼다",
          "Move the listener to the capture phase"
        ]
      ],
      "explanation": [
        "target은 실제로 클릭된 가장 안쪽 요소(span)입니다. closest로 위쪽의 li를 찾아야 합니다. currentTarget은 리스너가 달린 ul이라 matches(\"li\")가 항상 거짓이 되고, 캡처 단계로 바꿔도 target은 여전히 span입니다.",
        "target is the innermost element actually clicked (the span), so walk up with closest to find the li. currentTarget is the ul that owns the listener, so matches(\"li\") would always be false, and switching to capture leaves target as the span."
      ],
      "concept": "delegation-closest",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Element/closest"
    },
    {
      "prompt": [
        "ul에 단 위임 처리기에서 `e.currentTarget.dataset.id` 가 항상 undefined입니다. id는 각 li에 data-id로 있습니다. 원인은?",
        "In a delegated handler on a ul, `e.currentTarget.dataset.id` is always undefined. Each li has a data-id. What is the cause?"
      ],
      "choices": [
        [
          "currentTarget은 리스너가 달린 ul이라 data-id가 없다",
          "currentTarget is the ul that owns the listener, which has no data-id"
        ],
        [
          "dataset은 클릭 이벤트에서 지원되지 않는다",
          "dataset is not available during click events"
        ],
        [
          "data-id는 숫자라 dataset에 안 들어간다",
          "data-id is numeric, so it is excluded from dataset"
        ],
        [
          "이벤트가 이미 버블링을 마쳐 속성이 지워졌다",
          "Bubbling has finished, so the attributes were cleared"
        ]
      ],
      "explanation": [
        "currentTarget은 처리기가 등록된 요소입니다. 클릭된 li를 얻으려면 target(또는 target.closest(\"li\"))을 써야 합니다. dataset은 모든 data-* 속성을 문자열로 제공합니다.",
        "currentTarget is the element the handler is registered on. To reach the clicked li, use target (or target.closest(\"li\")). dataset exposes every data-* attribute as a string."
      ],
      "concept": "target-vs-currentTarget",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Event/currentTarget"
    },
    {
      "prompt": [
        "submit 처리기에서 `e.stopPropagation()` 을 호출했는데도 폼을 제출하면 페이지가 새로고침됩니다. 원인은?",
        "A submit handler calls `e.stopPropagation()`, yet submitting still reloads the page. What is the cause?"
      ],
      "choices": [
        [
          "전파 중단은 기본 동작(제출)을 취소하지 않으며 preventDefault가 필요하다",
          "Stopping propagation does not cancel the default action; preventDefault is required"
        ],
        [
          "submit 이벤트는 처리기를 무시한다",
          "submit events ignore handlers"
        ],
        [
          "stopPropagation은 버튼에서만 동작한다",
          "stopPropagation only works on buttons"
        ],
        [
          "처리기가 async가 아니라서다",
          "The handler is not async"
        ]
      ],
      "explanation": [
        "전파 중단과 기본 동작 취소는 별개입니다. 새로고침은 기본 동작이므로 e.preventDefault()로 막아야 합니다.",
        "Stopping propagation and cancelling the default action are separate. The reload is the default action, so it must be cancelled with e.preventDefault()."
      ],
      "concept": "default-vs-propagation",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault"
    },
    {
      "prompt": [
        "`el.addEventListener(\"touchstart\", h, { passive: true })` 안에서 preventDefault를 불렀는데 스크롤이 막히지 않고, 콘솔에 무시되었다는 경고가 뜹니다. 원인은?",
        "Inside `el.addEventListener(\"touchstart\", h, { passive: true })`, preventDefault is called, but scrolling continues and the console warns it was ignored. Why?"
      ],
      "choices": [
        [
          "passive 리스너는 기본 동작을 취소할 수 없다",
          "A passive listener cannot cancel the default action"
        ],
        [
          "touchstart는 취소할 수 없는 이벤트다",
          "touchstart events can never be cancelled"
        ],
        [
          "preventDefault는 캡처 단계에서만 동작한다",
          "preventDefault only works in the capture phase"
        ],
        [
          "h가 화살표 함수라서 무시되었다",
          "It was ignored because h is an arrow function"
        ]
      ],
      "explanation": [
        "passive: true는 preventDefault를 호출하지 않겠다는 약속이라 브라우저가 그 호출을 무시합니다. 같은 이벤트도 passive: false로 등록하면 취소할 수 있으므로, 이벤트 종류 자체의 문제가 아닙니다.",
        "passive: true promises not to call preventDefault, so the browser ignores the call. The same event registered with passive: false can be cancelled, so the event type is not the problem."
      ],
      "concept": "passive-listener",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
    },
    {
      "prompt": [
        "<head>의 defer 없는 `<script>` 에서 `document.querySelector(\"#save\").addEventListener(...)` 가 \"TypeError … null\"을 냅니다. #save는 body에 있습니다. 원인은?",
        "A non-deferred `<script>` in <head> runs `document.querySelector(\"#save\").addEventListener(...)` and gets \"TypeError … null\". #save is in the body. What is the cause?"
      ],
      "choices": [
        [
          "스크립트 실행 시점에 #save가 아직 파싱되지 않아 null이 반환되었다",
          "#save was not parsed yet when the script ran, so null was returned"
        ],
        [
          "addEventListener는 head에서 쓸 수 없다",
          "addEventListener cannot be used from the head"
        ],
        [
          "id 선택자는 querySelector에서 지원되지 않는다",
          "querySelector does not support id selectors"
        ],
        [
          "click 이벤트는 load 전에는 존재하지 않는다",
          "click events do not exist before load"
        ]
      ],
      "explanation": [
        "defer나 async가 없는 스크립트는 만나자마자 실행되어 HTML 파싱을 멈춥니다. 그때는 아래 요소가 없어 null이 되고, null에서 메서드를 호출해 TypeError가 납니다. defer를 쓰거나 DOMContentLoaded 이후에 실행하면 됩니다.",
        "A script without defer or async runs as soon as it is reached and pauses parsing, so later elements do not exist yet. The lookup returns null, and calling a method on null throws. Use defer or run after DOMContentLoaded."
      ],
      "concept": "script-timing-dom",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script"
    },
    {
      "prompt": [
        "init()이 화면을 다시 그릴 때마다 호출되며 `btn.addEventListener(\"click\", () => save())` 를 실행합니다. init이 두 번 돌고 나면 클릭 한 번에 \"saved\"가 두 번 찍힙니다. 원인은?",
        "init() runs on every re-render and calls `btn.addEventListener(\"click\", () => save())`. After init runs twice, one click logs \"saved\" twice. What is the cause?"
      ],
      "choices": [
        [
          "호출마다 새 화살표 함수가 만들어져 서로 다른 리스너 두 개가 쌓였다",
          "Each call creates a new arrow function, so two distinct listeners pile up"
        ],
        [
          "click 이벤트가 항상 두 번 발생한다",
          "Click events always fire twice"
        ],
        [
          "버블링 때문에 같은 리스너가 두 번 실행된다",
          "Bubbling runs the same listener twice"
        ],
        [
          "save가 내부적으로 재시도한다",
          "save retries internally"
        ]
      ],
      "explanation": [
        "같은 함수 참조와 같은 옵션으로 다시 등록하면 중복이 무시됩니다. 하지만 매번 새 화살표 함수는 서로 다른 리스너라 계속 쌓입니다. 리스너를 한 번만 등록하거나 고정된 참조를 쓰세요.",
        "Registering the same function reference with the same options again is ignored as a duplicate, but each new arrow function is a distinct listener, so they accumulate. Register once, or use a stable reference."
      ],
      "concept": "duplicate-listeners",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
    },
    {
      "prompt": [
        "안쪽 버튼을 클릭하면 로그가 \"outer\" 다음 \"inner\" 순서로 찍힙니다. 바깥 div는 `outer.addEventListener(\"click\", f, true)` 로 등록되었습니다. 원인은?",
        "Clicking an inner button logs \"outer\" before \"inner\". The outer div uses `outer.addEventListener(\"click\", f, true)`. What is the cause?"
      ],
      "choices": [
        [
          "세 번째 인자 true가 캡처 단계 등록이라 대상보다 먼저 실행된다",
          "The third argument true registers for capture, which runs before the target"
        ],
        [
          "바깥 요소의 리스너가 먼저 등록되었기 때문이다",
          "The outer listener was registered first"
        ],
        [
          "버튼에 stopPropagation이 걸려 있다",
          "stopPropagation is set on the button"
        ],
        [
          "click은 항상 조상부터 실행된다",
          "Click always runs ancestors first"
        ]
      ],
      "explanation": [
        "캡처 리스너는 이벤트가 위에서 대상으로 내려가는 단계에서 실행되어 대상 리스너보다 앞섭니다. 기본(버블링) 등록이었다면 inner가 먼저 찍혔을 것입니다.",
        "A capture listener runs while the event travels down toward the target, so it precedes the target's listener. With default (bubbling) registration, inner would log first."
      ],
      "concept": "capture-phase",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
    },
    {
      "prompt": [
        "자식 요소가 `child.dispatchEvent(new CustomEvent(\"saved\"))` 를 보내는데, 부모의 \"saved\" 리스너가 실행되지 않습니다. 자식 자신의 리스너는 실행됩니다. 원인은?",
        "A child calls `child.dispatchEvent(new CustomEvent(\"saved\"))`. The parent's \"saved\" listener never runs, though a listener on the child does. What is the cause?"
      ],
      "choices": [
        [
          "생성자 기본값이 bubbles: false라 이벤트가 부모로 올라가지 않는다",
          "The constructor defaults to bubbles: false, so the event never reaches the parent"
        ],
        [
          "CustomEvent는 부모에서 들을 수 없다",
          "CustomEvent can never be heard on a parent"
        ],
        [
          "이벤트 이름에 \"on\" 접두사가 없어서다",
          "The event name lacks an \"on\" prefix"
        ],
        [
          "dispatchEvent는 비동기라 부모가 놓쳤다",
          "dispatchEvent is asynchronous, so the parent missed it"
        ]
      ],
      "explanation": [
        "직접 만든 이벤트는 기본적으로 버블링하지 않습니다. { bubbles: true }를 넘기면 부모까지 전달됩니다. dispatchEvent는 리스너를 동기적으로 호출하므로 타이밍 문제가 아닙니다.",
        "Events you construct do not bubble by default; pass { bubbles: true } to reach the parent. dispatchEvent invokes listeners synchronously, so this is not a timing problem."
      ],
      "concept": "custom-event-bubbles",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Event/Event"
    }
  ]
} satisfies AuthoredLesson;
