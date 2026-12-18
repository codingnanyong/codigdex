import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 함수 예제를 실행해 보듯 반환값, 클로저, 콜백 인자를 예측해 콜백 여우를 따라잡으세요.",
    "Catch the Callback Fox by predicting return values, closures, and callback arguments in small function examples."
  ],
  "example": "function makeCounter() {\n  let c = 0;\n  return () => ++c;\n}\nconst next = makeCounter();\nnext(); next();\nconsole.log(next()); // 3",
  "questions": [
    {
      "prompt": [
        "`function f(x = 1) { return x; } console.log(f(undefined), f(null));` 의 출력은?",
        "What does `function f(x = 1) { return x; } console.log(f(undefined), f(null));` log?"
      ],
      "choices": [
        [
          "1 null",
          "1 null"
        ],
        [
          "1 1",
          "1 1"
        ],
        [
          "undefined null",
          "undefined null"
        ],
        [
          "null null",
          "null null"
        ]
      ],
      "explanation": [
        "기본값은 인자가 undefined일 때만 쓰입니다. null은 명시적으로 전달된 값이라 그대로 반환됩니다.",
        "A default parameter is used only when the argument is undefined. null is an explicitly passed value, so it is returned as-is."
      ],
      "concept": "default-parameters",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters"
    },
    {
      "prompt": [
        "`function make(){ let c = 0; return () => ++c; } const a = make(), b = make(); a(); a(); console.log(b());` 의 출력은?",
        "What does `function make(){ let c = 0; return () => ++c; } const a = make(), b = make(); a(); a(); console.log(b());` log?"
      ],
      "choices": [
        [
          "1",
          "1"
        ],
        [
          "3",
          "3"
        ],
        [
          "0",
          "0"
        ],
        [
          "2",
          "2"
        ]
      ],
      "explanation": [
        "make()를 호출할 때마다 새 c를 가진 클로저가 만들어집니다. a의 호출은 b의 c에 영향을 주지 않으므로, 카운터가 공유된다고 생각하면 3을 고르게 됩니다.",
        "Each make() call creates a closure with its own c. Calls to a do not touch b's c; choosing 3 assumes the counter is shared."
      ],
      "concept": "closure-instance",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures"
    },
    {
      "prompt": [
        "`const fns = []; for (let i = 0; i < 3; i++) fns.push(() => i); console.log(fns.map(f => f()));` 의 출력은?",
        "What does `const fns = []; for (let i = 0; i < 3; i++) fns.push(() => i); console.log(fns.map(f => f()));` log?"
      ],
      "choices": [
        [
          "[0, 1, 2]",
          "[0, 1, 2]"
        ],
        [
          "[3, 3, 3]",
          "[3, 3, 3]"
        ],
        [
          "[2, 2, 2]",
          "[2, 2, 2]"
        ],
        [
          "[undefined, undefined, undefined]",
          "[undefined, undefined, undefined]"
        ]
      ],
      "explanation": [
        "for 문의 let은 반복마다 새 i 바인딩을 만들어 각 화살표 함수가 자기 i를 기억합니다. [3, 3, 3]은 하나의 i를 공유하는 var를 썼을 때의 결과입니다.",
        "With let in a for loop, each iteration gets a fresh i binding, so each arrow function remembers its own i. [3, 3, 3] is the result with var, where one i is shared."
      ],
      "concept": "loop-closure-let",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for"
    },
    {
      "prompt": [
        "`console.log([\"1\", \"2\", \"3\"].map(parseInt));` 의 출력은?",
        "What does `console.log([\"1\", \"2\", \"3\"].map(parseInt));` log?"
      ],
      "choices": [
        [
          "[1, NaN, NaN]",
          "[1, NaN, NaN]"
        ],
        [
          "[1, 2, 3]",
          "[1, 2, 3]"
        ],
        [
          "[NaN, NaN, NaN]",
          "[NaN, NaN, NaN]"
        ],
        [
          "[\"1\", \"2\", \"3\"]",
          "[\"1\", \"2\", \"3\"]"
        ]
      ],
      "explanation": [
        "map은 콜백에 (값, 인덱스, 배열)을 넘기므로 parseInt(\"2\", 1), parseInt(\"3\", 2)가 호출됩니다. 진법 1은 유효하지 않고, 2진법에는 숫자 3이 없어 NaN이 됩니다. 콜백이 인자를 하나만 받는다고 가정하면 [1, 2, 3]을 고르게 됩니다.",
        "map passes (value, index, array), so the calls are parseInt(\"2\", 1) and parseInt(\"3\", 2). Radix 1 is invalid and \"3\" is not a base-2 digit, so both give NaN. Choosing [1, 2, 3] assumes the callback receives only one argument."
      ],
      "concept": "callback-arguments",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map"
    },
    {
      "prompt": [
        "`const r = [1, 2, 3].map(n => { n * 2 }); console.log(r);` 의 출력은?",
        "What does `const r = [1, 2, 3].map(n => { n * 2 }); console.log(r);` log?"
      ],
      "choices": [
        [
          "[undefined, undefined, undefined]",
          "[undefined, undefined, undefined]"
        ],
        [
          "[2, 4, 6]",
          "[2, 4, 6]"
        ],
        [
          "[1, 2, 3]",
          "[1, 2, 3]"
        ],
        [
          "SyntaxError",
          "SyntaxError"
        ]
      ],
      "explanation": [
        "중괄호 본문을 쓴 화살표 함수는 return이 있어야 값을 돌려줍니다. 여기서는 식을 계산만 하고 버려서 undefined가 됩니다. 문법은 맞으므로 SyntaxError는 나지 않습니다.",
        "An arrow function with a braced body needs an explicit return. Here the expression is computed and discarded, so each result is undefined. The syntax is valid, so there is no SyntaxError."
      ],
      "concept": "arrow-implicit-return",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions"
    },
    {
      "prompt": [
        "`[1, 2, 3, 4].reduce((sum, n) => n % 2 ? sum + n : sum, 0)` 의 결과는?",
        "What does `[1, 2, 3, 4].reduce((sum, n) => n % 2 ? sum + n : sum, 0)` return?"
      ],
      "choices": [
        [
          "4",
          "4"
        ],
        [
          "6",
          "6"
        ],
        [
          "10",
          "10"
        ],
        [
          "0",
          "0"
        ]
      ],
      "explanation": [
        "n % 2는 홀수일 때 1(참)이므로 1과 3만 더해져 4가 됩니다. 6은 짝수를 더한 값이고, 10은 조건을 무시하고 모두 더한 값입니다.",
        "n % 2 is 1 (truthy) for odd numbers, so only 1 and 3 are added, giving 4. 6 would be the even sum, and 10 ignores the condition entirely."
      ],
      "concept": "reduce-accumulator",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce"
    },
    {
      "prompt": [
        "`[5, 12, 8, 130].filter(n => n > 10).map(n => n / 2)` 의 결과는?",
        "What does `[5, 12, 8, 130].filter(n => n > 10).map(n => n / 2)` return?"
      ],
      "choices": [
        [
          "[6, 65]",
          "[6, 65]"
        ],
        [
          "[2.5, 6, 4, 65]",
          "[2.5, 6, 4, 65]"
        ],
        [
          "[true, true]",
          "[true, true]"
        ],
        [
          "[12, 130]",
          "[12, 130]"
        ]
      ],
      "explanation": [
        "filter는 조건이 참인 요소(12, 130)만 남기고, map이 그것을 반으로 나눕니다. [true, true]는 filter 콜백의 결과가 요소를 대신한다고 오해한 것입니다.",
        "filter keeps the elements whose callback is truthy (12 and 130), then map halves them. [true, true] wrongly assumes filter's callback result replaces each element."
      ],
      "concept": "filter-map-chain",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter"
    },
    {
      "prompt": [
        "`const a = [10, 9, 1];` 일 때 `[...a].sort().join()` 과 `[...a].sort((x, y) => x - y).join()` 의 결과는?",
        "Given `const a = [10, 9, 1];`, what are `[...a].sort().join()` and `[...a].sort((x, y) => x - y).join()`?"
      ],
      "choices": [
        [
          "\"1,10,9\" / \"1,9,10\"",
          "\"1,10,9\" / \"1,9,10\""
        ],
        [
          "\"1,9,10\" / \"1,9,10\"",
          "\"1,9,10\" / \"1,9,10\""
        ],
        [
          "\"10,9,1\" / \"1,9,10\"",
          "\"10,9,1\" / \"1,9,10\""
        ],
        [
          "\"1,10,9\" / \"10,9,1\"",
          "\"1,10,9\" / \"10,9,1\""
        ]
      ],
      "explanation": [
        "비교 함수가 없으면 sort는 요소를 문자열로 바꿔 비교하므로 \"10\"이 \"9\"보다 앞섭니다. 숫자 순서로 정렬하려면 x - y 같은 비교 콜백을 넘겨야 합니다.",
        "Without a compare function, sort compares elements as strings, so \"10\" comes before \"9\". Numeric order needs a compare callback such as x - y."
      ],
      "concept": "sort-comparator",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort"
    },
    {
      "prompt": [
        "`const o = { n: 1, get() { return this.n; } }; const g = o.get.bind({ n: 5 }); console.log(o.get(), g());` 의 출력은?",
        "What does `const o = { n: 1, get() { return this.n; } }; const g = o.get.bind({ n: 5 }); console.log(o.get(), g());` log?"
      ],
      "choices": [
        [
          "1 5",
          "1 5"
        ],
        [
          "1 1",
          "1 1"
        ],
        [
          "5 5",
          "5 5"
        ],
        [
          "1 undefined",
          "1 undefined"
        ]
      ],
      "explanation": [
        "o.get()은 o를 this로 호출됩니다. bind는 원래 함수를 바꾸지 않고 this가 {n: 5}로 고정된 새 함수를 만듭니다. 그래서 o.get()은 1, g()는 5입니다.",
        "o.get() is called with o as this. bind does not change the original function; it returns a new function with this fixed to {n: 5}. So o.get() gives 1 and g() gives 5."
      ],
      "concept": "this-binding",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind"
    },
    {
      "prompt": [
        "`function run(cb) { cb(); console.log(\"B\"); } run(() => console.log(\"A\")); console.log(\"C\");` 의 출력 순서는?",
        "In what order does `function run(cb) { cb(); console.log(\"B\"); } run(() => console.log(\"A\")); console.log(\"C\");` log?"
      ],
      "choices": [
        [
          "A B C",
          "A B C"
        ],
        [
          "B C A",
          "B C A"
        ],
        [
          "C A B",
          "C A B"
        ],
        [
          "B A C",
          "B A C"
        ]
      ],
      "explanation": [
        "콜백이라고 해서 자동으로 나중에 실행되지는 않습니다. run이 cb()를 바로 부르므로 동기 순서대로 출력됩니다. 비동기 API에 넘긴 콜백만 나중에 실행됩니다.",
        "A callback is not automatically deferred. run calls cb() immediately, so the output follows synchronous order. Only callbacks handed to asynchronous APIs run later."
      ],
      "concept": "sync-callback-order",
      "reference": "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function"
    }
  ]
} satisfies AuthoredLesson;
