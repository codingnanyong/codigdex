import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "실행 순서, 한 번만 정해지는 상태, 조합 메서드의 경계 동작을 검증해 프로미스 예언자의 시험을 통과하세요.",
    "Pass the Promise Seer's trial by verifying execution order, settle-once state, and the boundary behavior of combinators."
  ],
  "example": "console.log(1);\nsetTimeout(() => console.log(2));\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);\n// 1 4 3 2",
  "questions": [
    {
      "prompt": [
        "`console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4);` 의 출력 순서는?",
        "In what order does `console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4);` log?"
      ],
      "choices": [
        [
          "1 4 3 2",
          "1 4 3 2"
        ],
        [
          "1 2 3 4",
          "1 2 3 4"
        ],
        [
          "1 4 2 3",
          "1 4 2 3"
        ],
        [
          "1 3 4 2",
          "1 3 4 2"
        ]
      ],
      "explanation": [
        "동기 코드(1, 4)가 먼저 끝납니다. 그다음 마이크로태스크인 then(3)이, 그 뒤 태스크인 setTimeout(2)이 실행됩니다. 지연 0의 타이머가 then보다 먼저라고 생각하면 1 4 2 3을 고르게 됩니다.",
        "Synchronous code (1, 4) finishes first. Then the microtask then(3) runs, and only after that the setTimeout task (2). Choosing 1 4 2 3 assumes a zero-delay timer beats a then."
      ],
      "concept": "microtask-order",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide"
    },
    {
      "prompt": [
        "`new Promise(r => { console.log(\"A\"); r(); }); console.log(\"B\");` 의 출력 순서는?",
        "In what order does `new Promise(r => { console.log(\"A\"); r(); }); console.log(\"B\");` log?"
      ],
      "choices": [
        [
          "A B",
          "A B"
        ],
        [
          "B A",
          "B A"
        ],
        [
          "B만 출력된다",
          "Only B is logged"
        ],
        [
          "A만 출력된다",
          "Only A is logged"
        ]
      ],
      "explanation": [
        "Promise 생성자에 넘긴 executor 함수는 생성 즉시 동기적으로 실행됩니다. 나중에 실행되는 것은 then 콜백뿐입니다.",
        "The executor passed to the Promise constructor runs synchronously, immediately. Only then callbacks are deferred."
      ],
      "concept": "executor-sync",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise"
    },
    {
      "prompt": [
        "`new Promise((res, rej) => { res(1); rej(new Error(\"x\")); res(2); }).then(v => console.log(v), () => console.log(\"err\"));` 의 출력은?",
        "What does `new Promise((res, rej) => { res(1); rej(new Error(\"x\")); res(2); }).then(v => console.log(v), () => console.log(\"err\"));` log?"
      ],
      "choices": [
        [
          "1",
          "1"
        ],
        [
          "2",
          "2"
        ],
        [
          "err",
          "err"
        ],
        [
          "1 다음 err",
          "1, then err"
        ]
      ],
      "explanation": [
        "Promise는 한 번만 확정됩니다. 첫 res(1) 이후의 rej와 res 호출은 무시되므로 마지막 호출이 이긴다고 보면 틀립니다.",
        "A Promise settles only once. Calls to rej and res after the first res(1) are ignored, so assuming the last call wins is wrong."
      ],
      "concept": "settle-once",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise"
    },
    {
      "prompt": [
        "Promise.all에 A(100ms 후 \"a\"로 이행), B(50ms 후 거부), C(200ms 후 \"c\")를 넘기면 어떻게 되나요?",
        "Promise.all gets A (fulfills \"a\" at 100ms), B (rejects at 50ms), and C (fulfills \"c\" at 200ms). What happens?"
      ],
      "choices": [
        [
          "약 50ms에 B의 오류로 거부되고, A와 C의 작업은 취소되지 않고 계속된다",
          "It rejects at about 50ms with B's error; A and C keep running, not cancelled"
        ],
        [
          "200ms에 [\"a\", undefined, \"c\"]로 이행된다",
          "It fulfills at 200ms with [\"a\", undefined, \"c\"]"
        ],
        [
          "모두 끝나는 200ms에 거부된다",
          "It rejects at 200ms, after everything settles"
        ],
        [
          "50ms에 거부되며 A와 C의 작업도 중단된다",
          "It rejects at 50ms and also stops A and C"
        ]
      ],
      "explanation": [
        "Promise.all은 첫 거부에서 바로 거부합니다. 하지만 Promise에는 취소 기능이 없어 나머지 작업은 계속 실행됩니다. 중단하려면 AbortController 같은 별도 수단이 필요합니다.",
        "Promise.all rejects on the first rejection, but Promises have no cancellation, so the other work keeps running. Stopping it needs a separate mechanism such as AbortController."
      ],
      "concept": "promise-all-fail-fast",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all"
    },
    {
      "prompt": [
        "`Promise.any([Promise.reject(1), Promise.reject(2)])` 의 결과는?",
        "What is the result of `Promise.any([Promise.reject(1), Promise.reject(2)])`?"
      ],
      "choices": [
        [
          "errors가 [1, 2]인 AggregateError로 거부된다",
          "It rejects with an AggregateError whose errors are [1, 2]"
        ],
        [
          "1로 거부된다",
          "It rejects with 1"
        ],
        [
          "undefined로 이행된다",
          "It fulfills with undefined"
        ],
        [
          "2로 거부된다",
          "It rejects with 2"
        ]
      ],
      "explanation": [
        "any는 하나라도 이행되면 그 값으로 이행되고, 모두 거부되면 모든 이유를 담은 AggregateError로 거부합니다. 첫 거부 값 하나로 거부하는 것은 race나 all의 동작입니다.",
        "any fulfills with the first fulfillment; if every input rejects, it rejects with an AggregateError holding all the reasons. Rejecting with the first reason alone is how race or all behave."
      ],
      "concept": "promise-any-aggregate",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any"
    },
    {
      "prompt": [
        "`Promise.race([])` 로 만든 Promise는 어떤 상태가 되나요?",
        "What state does the Promise from `Promise.race([])` end up in?"
      ],
      "choices": [
        [
          "영원히 pending으로 남는다",
          "It stays pending forever"
        ],
        [
          "즉시 undefined로 이행된다",
          "It fulfills immediately with undefined"
        ],
        [
          "즉시 거부된다",
          "It rejects immediately"
        ],
        [
          "즉시 []로 이행된다",
          "It fulfills immediately with []"
        ]
      ],
      "explanation": [
        "race는 입력 중 처음 확정된 것을 따르는데, 빈 배열에는 확정될 입력이 없습니다. 빈 배열에 []로 즉시 이행되는 것은 Promise.all입니다.",
        "race follows the first input to settle, and an empty array has nothing to settle. Immediately fulfilling with [] is what Promise.all does with an empty array."
      ],
      "concept": "race-empty-boundary",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race"
    },
    {
      "prompt": [
        "`Promise.reject(new Error(\"x\")).catch(() => \"fallback\").then(v => console.log(v));` 의 출력은?",
        "What does `Promise.reject(new Error(\"x\")).catch(() => \"fallback\").then(v => console.log(v));` log?"
      ],
      "choices": [
        [
          "\"fallback\"",
          "\"fallback\""
        ],
        [
          "Error: x",
          "Error: x"
        ],
        [
          "아무것도 출력되지 않는다",
          "Nothing is logged"
        ],
        [
          "undefined",
          "undefined"
        ]
      ],
      "explanation": [
        "catch가 값을 반환하면 체인은 그 값으로 이행되어 다음 then이 실행됩니다. catch 이후 체인이 끝나거나 거부 상태로 남는다고 생각하면 틀립니다.",
        "When catch returns a value, the chain fulfills with it and the next then runs. Assuming the chain stops or stays rejected after catch is wrong."
      ],
      "concept": "catch-recovery",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises"
    },
    {
      "prompt": [
        "save(u)는 Promise를 반환합니다. `getUser().then(u => { save(u); }).then(r => console.log(r));` 에서 마지막 출력과 타이밍은?",
        "save(u) returns a Promise. In `getUser().then(u => { save(u); }).then(r => console.log(r));`, what is logged, and when?"
      ],
      "choices": [
        [
          "undefined가 출력되며 save 완료를 기다리지 않는다",
          "undefined, logged without waiting for save to finish"
        ],
        [
          "save의 결과가 save 완료 후 출력된다",
          "save's result, after save finishes"
        ],
        [
          "Promise 객체가 출력된다",
          "The Promise object itself"
        ],
        [
          "save가 끝날 때까지 체인이 오류로 멈춘다",
          "The chain errors out until save finishes"
        ]
      ],
      "explanation": [
        "중괄호 본문에 return이 없어 then이 undefined를 반환합니다. 그래서 다음 then은 save를 기다리지 않습니다. return save(u)로 써야 체인이 기다리고 결과를 받습니다.",
        "The braced body has no return, so the then returns undefined and the next then does not wait for save. Writing return save(u) makes the chain wait and receive the result."
      ],
      "concept": "then-missing-return",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises"
    },
    {
      "prompt": [
        "`Promise.resolve(1).then(() => { throw new Error(\"bad\"); }).then(() => console.log(\"A\")).catch(e => console.log(e.message)).then(() => console.log(\"B\"));` 의 출력은?",
        "What does `Promise.resolve(1).then(() => { throw new Error(\"bad\"); }).then(() => console.log(\"A\")).catch(e => console.log(e.message)).then(() => console.log(\"B\"));` log?"
      ],
      "choices": [
        [
          "bad 다음 B",
          "bad, then B"
        ],
        [
          "A 다음 bad",
          "A, then bad"
        ],
        [
          "bad만 출력",
          "Only bad"
        ],
        [
          "A, bad, B",
          "A, bad, B"
        ]
      ],
      "explanation": [
        "then 안에서 던진 오류는 체인을 거부 상태로 만들어, 이행 처리기만 있는 다음 then(A)을 건너뛰고 catch로 갑니다. catch가 오류를 처리하면 체인이 다시 이행되어 B가 실행됩니다.",
        "A throw inside then rejects the chain, so the next then (A), which only handles fulfillment, is skipped and control reaches catch. After catch handles it, the chain fulfills again and B runs."
      ],
      "concept": "rejection-skip",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch"
    },
    {
      "prompt": [
        "`Promise.resolve(5).finally(() => 10).then(v => console.log(v));` 의 출력은?",
        "What does `Promise.resolve(5).finally(() => 10).then(v => console.log(v));` log?"
      ],
      "choices": [
        [
          "5",
          "5"
        ],
        [
          "10",
          "10"
        ],
        [
          "undefined",
          "undefined"
        ],
        [
          "[5, 10]",
          "[5, 10]"
        ]
      ],
      "explanation": [
        "finally 콜백의 반환값은 무시되고 원래 결과(5)가 그대로 전달됩니다. 예외는 finally가 오류를 던지거나 거부되는 Promise를 반환할 때로, 그러면 체인이 거부됩니다.",
        "finally ignores its callback's return value and passes the original result (5) through. The exception is when finally throws or returns a rejected Promise; then the chain rejects."
      ],
      "concept": "finally-passthrough",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally"
    }
  ]
} satisfies AuthoredLesson;
