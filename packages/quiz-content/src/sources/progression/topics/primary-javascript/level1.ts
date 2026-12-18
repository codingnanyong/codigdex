import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "변수 선언(const/let/var), 값과 참조, 타입 변환의 기본 동작을 구별해 스크립트 불꽃을 잠재우세요.",
    "Calm the Script Spark by telling apart how const/let/var, values vs references, and type coercion behave."
  ],
  "example": "let count = 1;\nconst user = { name: \"Ada\" };\nuser.name = \"Bo\";   // allowed: the binding is const, the object is not\nconsole.log(typeof count, user.name); // \"number\" \"Bo\"",
  "questions": [
    {
      "prompt": [
        "`const limit = 5; limit = 6;` 를 실행하면 어떻게 되나요?",
        "What happens when `const limit = 5; limit = 6;` runs?"
      ],
      "choices": [
        [
          "실행 시점에 TypeError가 발생하고 limit은 5로 남는다",
          "A TypeError is thrown at runtime and limit stays 5"
        ],
        [
          "limit이 6으로 바뀐다",
          "limit becomes 6"
        ],
        [
          "오류 없이 조용히 무시되고 5로 남는다",
          "It is silently ignored and stays 5"
        ],
        [
          "limit이 undefined가 된다",
          "limit becomes undefined"
        ]
      ],
      "explanation": [
        "const 바인딩에 재할당하면 strict 모드든 아니든 항상 TypeError가 납니다. 조용히 무시되는 것은 frozen 객체의 속성을 sloppy 모드에서 바꿀 때의 동작과 헷갈린 것입니다.",
        "Reassigning a const binding always throws a TypeError, in strict and sloppy mode alike. 'Silently ignored' is how writes to a frozen object's property behave in sloppy mode, which is a different case."
      ],
      "concept": "const-reassignment",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const"
    },
    {
      "prompt": [
        "`if (true) { let x = 1; } console.log(x);` 의 결과는? (x는 다른 곳에 선언되지 않았다고 가정)",
        "What does `if (true) { let x = 1; } console.log(x);` do? (Assume x is not declared anywhere else.)"
      ],
      "choices": [
        [
          "ReferenceError: x가 정의되지 않음",
          "ReferenceError: x is not defined"
        ],
        [
          "1을 출력한다",
          "It logs 1"
        ],
        [
          "undefined를 출력한다",
          "It logs undefined"
        ],
        [
          "null을 출력한다",
          "It logs null"
        ]
      ],
      "explanation": [
        "let은 블록 범위라서 블록 밖에서는 x가 존재하지 않습니다. 1이 출력되는 것은 함수 범위인 var를 썼을 때의 동작입니다.",
        "let is block-scoped, so x does not exist outside the block. Logging 1 is what would happen with var, which is function-scoped."
      ],
      "concept": "block-scope",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let"
    },
    {
      "prompt": [
        "`console.log(a); var a = 3;` 은 무엇을 출력하나요?",
        "What does `console.log(a); var a = 3;` log?"
      ],
      "choices": [
        [
          "undefined",
          "undefined"
        ],
        [
          "3",
          "3"
        ],
        [
          "ReferenceError가 발생한다",
          "It throws a ReferenceError"
        ],
        [
          "null",
          "null"
        ]
      ],
      "explanation": [
        "var 선언은 호이스팅되며 undefined로 초기화되고, 할당(= 3)은 그 줄에 도달해야 일어납니다. ReferenceError는 let/const의 일시적 사각지대에서 생깁니다.",
        "A var declaration is hoisted and initialized to undefined; the assignment (= 3) only happens when that line runs. A ReferenceError is what let/const give in their temporal dead zone."
      ],
      "concept": "var-hoisting",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var"
    },
    {
      "prompt": [
        "`typeof [1, 2]` 의 결과와, 배열인지 정확히 확인하는 방법으로 맞는 것은?",
        "What does `typeof [1, 2]` return, and what reliably checks for an array?"
      ],
      "choices": [
        [
          "\"object\" / Array.isArray(v)",
          "\"object\" / Array.isArray(v)"
        ],
        [
          "\"array\" / typeof v === \"array\"",
          "\"array\" / typeof v === \"array\""
        ],
        [
          "\"list\" / v instanceof List",
          "\"list\" / v instanceof List"
        ],
        [
          "\"object\" / typeof v === \"object\"",
          "\"object\" / typeof v === \"object\""
        ]
      ],
      "explanation": [
        "배열의 typeof는 \"object\"라서 일반 객체나 null과 구분되지 않습니다. typeof === \"object\" 검사는 {}와 null도 통과시키므로 Array.isArray를 써야 합니다.",
        "An array's typeof is \"object\", the same as plain objects and null. A typeof === \"object\" check also passes {} and null, so use Array.isArray instead."
      ],
      "concept": "typeof-array",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray"
    },
    {
      "prompt": [
        "`const a = [1]; const b = a; b.push(2); console.log(a.length);` 의 출력은?",
        "What does `const a = [1]; const b = a; b.push(2); console.log(a.length);` log?"
      ],
      "choices": [
        [
          "2",
          "2"
        ],
        [
          "1",
          "1"
        ],
        [
          "0",
          "0"
        ],
        [
          "b가 const라서 TypeError",
          "TypeError, because b is const"
        ]
      ],
      "explanation": [
        "b = a는 배열을 복사하지 않고 같은 객체를 가리키는 참조를 복사합니다. const는 재할당만 막을 뿐 push 같은 내용 변경은 막지 않습니다.",
        "b = a copies the reference, not the array, so both names point to the same object. const only prevents reassignment; it does not stop mutation such as push."
      ],
      "concept": "reference-copy",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures"
    },
    {
      "prompt": [
        "`let s = \"hi\"; let t = s; t = \"yo\"; console.log(s);` 의 출력은?",
        "What does `let s = \"hi\"; let t = s; t = \"yo\"; console.log(s);` log?"
      ],
      "choices": [
        [
          "\"hi\"",
          "\"hi\""
        ],
        [
          "\"yo\"",
          "\"yo\""
        ],
        [
          "undefined",
          "undefined"
        ],
        [
          "ReferenceError",
          "ReferenceError"
        ]
      ],
      "explanation": [
        "문자열은 원시값이라 t = s는 값을 복사합니다. t에 새 값을 넣어도 s는 그대로입니다. 배열을 공유하던 앞 예시와 헷갈리면 \"yo\"를 고르게 됩니다.",
        "Strings are primitives, so t = s copies the value, and assigning a new value to t leaves s unchanged. Choosing \"yo\" confuses this with shared object references."
      ],
      "concept": "primitive-copy",
      "reference": "https://developer.mozilla.org/en-US/docs/Glossary/Primitive"
    },
    {
      "prompt": [
        "`console.log(0 == \"\", 0 === \"\");` 의 출력은?",
        "What does `console.log(0 == \"\", 0 === \"\");` log?"
      ],
      "choices": [
        [
          "true false",
          "true false"
        ],
        [
          "false false",
          "false false"
        ],
        [
          "true true",
          "true true"
        ],
        [
          "false true",
          "false true"
        ]
      ],
      "explanation": [
        "==는 \"\"를 숫자 0으로 변환해 같다고 보지만, ===는 타입(number와 string)이 달라 바로 false입니다.",
        "== coerces \"\" to the number 0, so they compare equal. === sees different types (number vs string) and returns false."
      ],
      "concept": "loose-vs-strict-equality",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness"
    },
    {
      "prompt": [
        "`const v = Number(\"12px\"); console.log(v, typeof v);` 의 출력은?",
        "What does `const v = Number(\"12px\"); console.log(v, typeof v);` log?"
      ],
      "choices": [
        [
          "NaN \"number\"",
          "NaN \"number\""
        ],
        [
          "12 \"number\"",
          "12 \"number\""
        ],
        [
          "undefined \"undefined\"",
          "undefined \"undefined\""
        ],
        [
          "NaN \"NaN\"",
          "NaN \"NaN\""
        ]
      ],
      "explanation": [
        "Number()는 문자열 전체가 숫자여야 하므로 \"12px\"는 NaN이 됩니다. 12를 얻는 것은 앞부분만 읽는 parseInt입니다. NaN의 타입은 \"number\"입니다.",
        "Number() requires the whole string to be numeric, so \"12px\" becomes NaN. Getting 12 is parseInt's behavior, which reads only the leading digits. NaN's type is \"number\"."
      ],
      "concept": "number-conversion-nan",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number"
    },
    {
      "prompt": [
        "`const n = 2;` 일 때 `` `n+1=${n + 1}` `` 와 `\"n+1=${n + 1}\"` 를 각각 출력하면?",
        "Given `const n = 2;`, what do `` `n+1=${n + 1}` `` and `\"n+1=${n + 1}\"` each print?"
      ],
      "choices": [
        [
          "n+1=3 / n+1=${n + 1}",
          "n+1=3 / n+1=${n + 1}"
        ],
        [
          "n+1=3 / n+1=3",
          "n+1=3 / n+1=3"
        ],
        [
          "n+1=${n + 1} / n+1=3",
          "n+1=${n + 1} / n+1=3"
        ],
        [
          "n+1=21 / n+1=${n + 1}",
          "n+1=21 / n+1=${n + 1}"
        ]
      ],
      "explanation": [
        "${} 치환은 백틱 템플릿 리터럴에서만 일어나고, 큰따옴표 문자열은 글자 그대로 둡니다. ${} 안은 숫자 덧셈이라 3이 되며 \"21\"이 되지 않습니다.",
        "${} interpolation only happens inside backtick template literals; a double-quoted string keeps the text as-is. The expression inside ${} is numeric addition, so it is 3, not \"21\"."
      ],
      "concept": "template-literal",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals"
    },
    {
      "prompt": [
        "`console.log(\"5\" + 1, \"5\" - 1);` 의 출력은?",
        "What does `console.log(\"5\" + 1, \"5\" - 1);` log?"
      ],
      "choices": [
        [
          "\"51\" 4",
          "\"51\" 4"
        ],
        [
          "6 4",
          "6 4"
        ],
        [
          "\"51\" \"51\"",
          "\"51\" \"51\""
        ],
        [
          "6 6",
          "6 6"
        ]
      ],
      "explanation": [
        "+는 한쪽이 문자열이면 문자열 연결을 합니다. -는 숫자 연산만 있어 \"5\"를 숫자로 바꿉니다. 두 연산자가 같은 규칙을 쓴다고 생각하면 틀립니다.",
        "+ concatenates when either operand is a string, while - only does arithmetic and converts \"5\" to a number. Assuming both operators follow the same rule leads to the wrong answers."
      ],
      "concept": "operator-coercion",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition"
    }
  ]
} satisfies AuthoredLesson;
