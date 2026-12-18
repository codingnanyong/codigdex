import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "캐스케이드 위버를 넘어서려면, 개발자 도구 증거로 어떤 규칙이 왜 이겼는지 진단하세요.",
    "To pass Cascade Weaver, use DevTools evidence to diagnose which rule won and why."
  ],
  "example": "/* DevTools: color */\n#app button { color: black; }   ← applied\n.btn { color: white; }          ← struck through",
  "questions": [
    {
      "prompt": [
        "개발자 도구에서 .btn { color: white }에 취소선이 있고 #app button { color: black }이 적용돼요. 가장 직접적인 이유는?",
        "DevTools shows .btn { color: white } struck through and #app button { color: black } applied. What is the most direct reason?"
      ],
      "choices": [
        [
          "#app button의 명시도 (1,0,1)이 .btn의 (0,1,0)보다 높다",
          "#app button has specificity (1,0,1), higher than .btn's (0,1,0)"
        ],
        [
          "#app button 규칙이 파일에서 더 뒤에 있다",
          "#app button appears later in the file"
        ],
        [
          ".btn의 색이 #app에서 상속된 값에 덮였다",
          ".btn's color was overridden by a value inherited from #app"
        ],
        [
          ".btn 규칙의 문법이 잘못되어 무시되었다",
          "The .btn rule has a syntax error and was ignored"
        ]
      ],
      "explanation": [
        "선언 순서는 명시도가 같을 때만 따져요. id 하나가 class보다 높아요. 상속값은 직접 매칭된 규칙을 이기지 못하고, 취소선은 문법 오류가 아니라 '졌다'는 표시예요.",
        "Source order matters only when specificity ties, and one id outranks a class. Inherited values never beat a directly matched rule, and a strikethrough means 'overridden', not invalid."
      ],
      "concept": "specificity-id-vs-class",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity"
    },
    {
      "prompt": [
        ".card { padding: 16px; colr: red; margin: 8px; } 적용 후 padding과 margin은 보이는데 글자가 빨갛지 않아요. 왜일까요?",
        ".card { padding: 16px; colr: red; margin: 8px; } padding and margin apply, but the text isn't red. Why?"
      ],
      "choices": [
        [
          "알 수 없는 속성 선언 하나만 버려지고 나머지는 적용된다",
          "Only the declaration with the unknown property is dropped; the rest apply"
        ],
        [
          "규칙 전체가 무시되었다",
          "The whole rule was ignored"
        ],
        [
          "그 뒤의 스타일시트 전체가 멈췄다",
          "The rest of the stylesheet stopped parsing"
        ],
        [
          "color는 부모에게서만 상속된다",
          "color can only come from the parent by inheritance"
        ]
      ],
      "explanation": [
        "CSS 파서는 잘못된 선언(오타 colr)만 건너뛰고 같은 블록의 다른 선언은 계속 적용해요. padding이 적용된 것이 규칙 전체가 버려지지 않았다는 증거예요.",
        "The CSS parser skips only the invalid declaration (the typo colr) and keeps the others in the block. padding applying is the evidence that the rule wasn't discarded."
      ],
      "concept": "invalid-declaration-recovery",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_syntax/Error_handling"
    },
    {
      "prompt": [
        ".a, .b:hoverr { color: red } — .a 요소조차 빨갛지 않아요. 원인은?",
        ".a, .b:hoverr { color: red } — even .a elements aren't red. What is the cause?"
      ],
      "choices": [
        [
          "목록 중 하나의 선택자가 잘못되면 규칙 전체가 무효가 된다",
          "One invalid selector in the list invalidates the whole rule"
        ],
        [
          ".a의 명시도가 너무 낮다",
          ".a's specificity is too low"
        ],
        [
          "쉼표로 나눈 선택자는 마지막 것만 쓰인다",
          "Only the last selector in a comma list is used"
        ],
        [
          ":hoverr는 마우스를 올릴 때만 평가된다",
          ":hoverr is evaluated only on mouse hover"
        ]
      ],
      "explanation": [
        "일반 선택자 목록에서는 하나라도 잘못되면(:hoverr 오타) 규칙 전체가 버려져요. 선언 하나만 버리는 것과 달라요. :is()나 :where() 안에서만 관대하게 처리돼요.",
        "In a plain selector list, one invalid selector (the :hoverr typo) drops the entire rule, unlike a single bad declaration. Only :is() and :where() parse forgivingly."
      ],
      "concept": "selector-list-invalidation",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/Selector_list"
    },
    {
      "prompt": [
        "<div class=\"dark\" style=\"color: white\"> 안의 <a href> 링크가 여전히 파랗게 보여요. 다른 작성자 규칙은 없어요. 이유는?",
        "A <a href> inside <div class=\"dark\" style=\"color: white\"> still looks blue. There are no other author rules. Why?"
      ],
      "choices": [
        [
          "브라우저 기본 스타일이 링크에 직접 색을 지정해 상속값보다 우선한다",
          "The browser's default style sets the link color directly, which beats any inherited value"
        ],
        [
          "color 속성은 상속되지 않는다",
          "color is not an inherited property"
        ],
        [
          "인라인 스타일은 자식에게 전달되지 않는다",
          "Inline styles are never passed to children"
        ],
        [
          ".dark 클래스의 명시도가 a보다 낮다",
          ".dark has lower specificity than a"
        ]
      ],
      "explanation": [
        "상속값은 요소에 직접 매칭된 선언이 하나도 없을 때만 쓰여요. 사용자 에이전트 스타일의 a:link 규칙이 직접 매칭돼요. 명시도는 같은 요소를 겨냥한 규칙끼리만 비교해요.",
        "Inherited values are used only when no declaration matches the element itself, and the user-agent a:link rule matches directly. Specificity only compares rules that target the same element."
      ],
      "concept": "inheritance-vs-direct-match",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/Inheritance"
    },
    {
      "prompt": [
        "요소에 style=\"color: red\"가 있는데 스타일시트의 .x { color: blue !important }가 이겨서 파랗게 보여요. 왜일까요?",
        "An element has style=\"color: red\", yet the stylesheet's .x { color: blue !important } wins and it's blue. Why?"
      ],
      "choices": [
        [
          "작성자의 !important 선언이 일반 인라인 선언보다 캐스케이드에서 앞선다",
          "An author !important declaration sorts ahead of a normal inline declaration in the cascade"
        ],
        [
          "클래스 선택자가 인라인 스타일보다 명시도가 높다",
          "A class selector has higher specificity than an inline style"
        ],
        [
          "외부 스타일시트가 항상 인라인보다 나중에 적용된다",
          "External stylesheets always apply after inline styles"
        ],
        [
          "red는 인라인에서 쓸 수 없는 값이다",
          "red is not a valid value inline"
        ]
      ],
      "explanation": [
        "캐스케이드는 명시도보다 먼저 출처와 중요도를 비교해요. 중요도가 같을 때만 인라인 스타일이 이겨요. 인라인을 이기려면 인라인에도 !important가 필요해요.",
        "The cascade compares origin and importance before specificity, so inline styles win only when importance ties. Beating it would need !important inline too."
      ],
      "concept": "important-vs-inline",
      "reference": "https://www.w3.org/TR/css-cascade-5/#cascade-sort"
    },
    {
      "prompt": [
        "@layer base, components;\n@layer components { .btn { color: blue } }\n@layer base { #app .btn { color: red } }\n명시도가 낮은 파란색이 이기는 이유는?",
        "@layer base, components;\n@layer components { .btn { color: blue } }\n@layer base { #app .btn { color: red } }\nWhy does the lower-specificity blue win?"
      ],
      "choices": [
        [
          "일반 선언에서는 나중에 선언된 레이어가 명시도와 상관없이 이긴다",
          "For normal declarations, the later-declared layer wins regardless of specificity"
        ],
        [
          "@layer 안에서는 명시도가 반대로 계산된다",
          "Specificity is reversed inside @layer"
        ],
        [
          "base 블록이 파일에서 더 뒤에 있어서 진다",
          "The base block appears later in the file, so it loses"
        ],
        [
          "id 선택자는 레이어 안에서 무시된다",
          "id selectors are ignored inside layers"
        ]
      ],
      "explanation": [
        "레이어 순서는 첫 @layer 문에서 정해져요(base → components). 레이어 비교가 명시도보다 먼저라서 components가 이겨요. 블록의 위치는 순서를 바꾸지 않아요.",
        "Layer order is fixed by the first @layer statement (base → components). Layers are compared before specificity, so components wins. Where each block sits doesn't change the order."
      ],
      "concept": "cascade-layers-order",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/@layer"
    },
    {
      "prompt": [
        ":where(#nav) a { color: gray }를 먼저, 그 뒤에 a { color: green }을 선언했어요. #nav 안의 링크 색은?",
        "First :where(#nav) a { color: gray }, then later a { color: green }. What color are links inside #nav?"
      ],
      "choices": [
        [
          "green — :where()의 명시도가 0이라 같은 명시도에서 뒤의 규칙이 이긴다",
          "Green — :where() adds zero specificity, so the later rule wins the tie"
        ],
        [
          "gray — #nav의 id 명시도가 적용된다",
          "Gray — the #nav id specificity applies"
        ],
        [
          "gray — 먼저 선언한 규칙이 우선한다",
          "Gray — the earlier rule takes priority"
        ],
        [
          "상속된 부모 색이 쓰인다",
          "The inherited parent color is used"
        ]
      ],
      "explanation": [
        ":where() 안의 선택자는 명시도를 더하지 않아서 두 규칙 모두 (0,0,1)이에요. 같으면 나중 선언이 이겨요. 같은 모양의 :is(#nav)였다면 id 명시도가 붙어요.",
        "Selectors inside :where() add no specificity, so both rules are (0,0,1) and the later one wins. With :is(#nav) the id's specificity would count."
      ],
      "concept": "where-zero-specificity",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/:where"
    },
    {
      "prompt": [
        ".btn { background-color: blue } 뒤에 .btn { background: url(icon.png) no-repeat }을 추가하자 파란 배경이 사라졌어요. 원인은?",
        "After .btn { background-color: blue }, adding .btn { background: url(icon.png) no-repeat } makes the blue disappear. Why?"
      ],
      "choices": [
        [
          "단축 속성이 생략한 하위 속성을 초깃값(transparent)으로 재설정했다",
          "The shorthand reset its omitted longhands, including background-color, to their initial value (transparent)"
        ],
        [
          "이미지가 있으면 배경색은 그려지지 않는다",
          "Background colors never paint when an image is set"
        ],
        [
          "url() 값이 잘못되어 규칙 전체가 무시되었다",
          "The url() is invalid, so the whole rule was ignored"
        ],
        [
          "background-color가 명시도에서 졌다",
          "background-color lost on specificity"
        ]
      ],
      "explanation": [
        "background 같은 단축 속성은 적지 않은 하위 속성을 초깃값으로 설정해요. 그래서 뒤의 규칙이 background-color: transparent를 넣은 셈이에요. 명시도는 같고 순서로 이겼어요.",
        "A shorthand like background sets every omitted longhand to its initial value, so the later rule effectively adds background-color: transparent. Specificity is equal; it wins on order."
      ],
      "concept": "shorthand-resets-longhands",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/Shorthand_properties"
    },
    {
      "prompt": [
        "<link href=\"theme.css\"> 다음 <link href=\"reset.css\">를 불러요. theme은 button { color: navy }, reset은 button { color: inherit }예요. 버튼이 navy가 아닌 이유는?",
        "<link href=\"theme.css\"> loads, then <link href=\"reset.css\">. theme has button { color: navy }; reset has button { color: inherit }. Why isn't the button navy?"
      ],
      "choices": [
        [
          "명시도가 같아서 나중에 불러온 reset.css가 이긴다",
          "Specificity ties, so the later-loaded reset.css wins"
        ],
        [
          "inherit 키워드는 항상 다른 값보다 우선한다",
          "The inherit keyword always beats other values"
        ],
        [
          "reset 파일은 브라우저가 우선 적용한다",
          "Browsers give files named reset priority"
        ],
        [
          "navy는 버튼에 쓸 수 없는 색이다",
          "navy can't be used on buttons"
        ]
      ],
      "explanation": [
        "두 규칙 모두 (0,0,1)이고 출처도 같아서, 문서에서 나중에 나오는 시트의 선언이 이겨요. inherit은 특별한 우선순위가 없는 일반 값이에요. reset을 먼저 불러오면 해결돼요.",
        "Both rules are (0,0,1) from the same origin, so the declaration in the sheet that comes later wins. inherit has no special priority. Loading reset first fixes it."
      ],
      "concept": "stylesheet-source-order",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/Cascade"
    },
    {
      "prompt": [
        ".list { font-size: 1.5em }를 중첩 목록에 썼더니 깊어질수록 글자가 계속 커져요(20px → 30px → 45px). 원인은?",
        ".list { font-size: 1.5em } is used on nested lists, and text grows with each level (20px → 30px → 45px). What is the cause?"
      ],
      "choices": [
        [
          "font-size의 em은 부모의 계산된 글자 크기 기준이라 단계마다 곱해진다",
          "em in font-size is relative to the parent's computed font size, so it multiplies at each level"
        ],
        [
          "em은 루트(html) 글자 크기 기준이다",
          "em is always relative to the root (html) font size"
        ],
        [
          "font-size는 상속되지 않아 기본값이 반복된다",
          "font-size isn't inherited, so the default repeats"
        ],
        [
          "중첩된 같은 클래스는 명시도가 누적된다",
          "Nested elements with the same class stack specificity"
        ]
      ],
      "explanation": [
        "각 단계가 부모의 계산된 값(20 → 30 → 45)을 상속받아 다시 1.5배 해요. 루트 기준으로 고정하려면 rem을 써야 해요. 명시도는 요소마다 따로 계산돼 누적되지 않아요.",
        "Each level inherits the parent's computed size (20 → 30 → 45) and multiplies it by 1.5 again. Use rem to anchor to the root. Specificity is per rule and never stacks."
      ],
      "concept": "em-compounding-inheritance",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/font-size"
    }
  ]
} satisfies AuthoredLesson;
