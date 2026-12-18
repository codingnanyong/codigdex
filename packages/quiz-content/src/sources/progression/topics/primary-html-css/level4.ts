import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "브레이크포인트 기사를 넘어서려면, 경계값·겹침·기기 조건에서 미디어 쿼리가 실제로 적용되는지 검증하세요.",
    "To pass Breakpoint Knight, verify whether media queries really apply at boundaries, overlaps and device conditions."
  ],
  "example": "@media (max-width: 767px) { .nav { display: none; } }\n@media (min-width: 768px) { .nav { display: flex; } }\n/* viewport = 767.5px → ? */",
  "questions": [
    {
      "prompt": [
        "(max-width: 767px)와 (min-width: 768px) 두 규칙만 있어요. 확대 때문에 뷰포트가 767.5 CSS px라면?",
        "Only (max-width: 767px) and (min-width: 768px) rules exist. Zoom makes the viewport 767.5 CSS px. What happens?"
      ],
      "choices": [
        [
          "둘 다 적용되지 않는다 — (width < 768px) 범위 문법으로 틈을 없앤다",
          "Neither applies — range syntax such as (width < 768px) closes the gap"
        ],
        [
          "767px 규칙이 적용된다(반올림)",
          "The 767px rule applies (it rounds)"
        ],
        [
          "768px 규칙이 적용된다(올림)",
          "The 768px rule applies (it rounds up)"
        ],
        [
          "둘 다 적용되고 뒤의 규칙이 이긴다",
          "Both apply and the later rule wins"
        ]
      ],
      "explanation": [
        "뷰포트 너비는 소수일 수 있고 미디어 쿼리는 반올림하지 않아요. 767.5는 '767 이하'도 '768 이상'도 아니에요. 범위 문법의 < 와 >=를 쓰면 틈이 생기지 않아요.",
        "Viewport widths can be fractional and media queries don't round. 767.5 is neither ≤767 nor ≥768. Using < and >= in range syntax leaves no gap."
      ],
      "concept": "fractional-breakpoint-gap",
      "reference": "https://www.w3.org/TR/mediaqueries-4/#mq-range-context"
    },
    {
      "prompt": [
        "@media (max-width: 768px) { .col { width: 100% } } 다음 @media (min-width: 768px) { .col { width: 50% } }. 뷰포트가 정확히 768px이면?",
        "@media (max-width: 768px) { .col { width: 100% } } then @media (min-width: 768px) { .col { width: 50% } }. At exactly 768px?"
      ],
      "choices": [
        [
          "둘 다 일치하고 나중 규칙의 50%가 적용된다",
          "Both match, and the later rule's 50% applies"
        ],
        [
          "둘 다 일치하지 않아 기본값이 쓰인다",
          "Neither matches, so the default is used"
        ],
        [
          "max-width가 항상 우선해서 100%가 된다",
          "max-width always takes priority, giving 100%"
        ],
        [
          "먼저 일치한 100%가 적용된다",
          "The first match, 100%, applies"
        ]
      ],
      "explanation": [
        "min-/max-는 경계값을 포함해서 768px에서 둘 다 참이에요. 미디어 쿼리는 명시도를 더하지 않아서 같은 선택자끼리는 나중 선언이 이겨요.",
        "min-/max- are inclusive, so both are true at 768px. Media queries add no specificity, so between equal selectors the later declaration wins."
      ],
      "concept": "inclusive-breakpoint-overlap",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries"
    },
    {
      "prompt": [
        "viewport meta 태그가 없는 페이지를 화면 폭 390px 휴대폰에서 열면 @media (max-width: 600px) 규칙은? (브라우저 기본 레이아웃 폭은 약 980px로 가정)",
        "A page without a viewport meta tag opens on a 390px-wide phone. Does @media (max-width: 600px) apply? (Assume the browser's default layout width is about 980px.)"
      ],
      "choices": [
        [
          "적용되지 않는다 — 레이아웃 뷰포트가 약 980px로 잡힌다",
          "No — the layout viewport is about 980px wide"
        ],
        [
          "적용된다 — 실제 화면이 390px이다",
          "Yes — the physical screen is 390px"
        ],
        [
          "적용된다 — 모바일에서는 max-width가 기기 폭을 본다",
          "Yes — on mobile, max-width checks the device width"
        ],
        [
          "페이지가 열리지 않는다",
          "The page fails to load"
        ]
      ],
      "explanation": [
        "viewport meta가 없으면 모바일 브라우저는 데스크톱처럼 넓은 가상 폭으로 그린 뒤 축소해요. width=device-width를 넣어야 미디어 쿼리가 실제 기기 폭에 반응해요.",
        "Without the viewport meta, mobile browsers lay out at a wide desktop-like width and then shrink it. Adding width=device-width makes media queries react to the real device width."
      ],
      "concept": "viewport-meta-layout-width",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/HTML/Viewport_meta_tag"
    },
    {
      "prompt": [
        "html { font-size: 20px }이고 브라우저 기본 글자 크기는 16px예요. @media (min-width: 40em)은 몇 px부터 적용될까요?",
        "html { font-size: 20px } is set and the browser default font size is 16px. From what width does @media (min-width: 40em) apply?"
      ],
      "choices": [
        [
          "640px",
          "640px"
        ],
        [
          "800px",
          "800px"
        ],
        [
          "400px",
          "400px"
        ],
        [
          "720px",
          "720px"
        ]
      ],
      "explanation": [
        "미디어 쿼리 안의 em은 문서의 html 스타일이 아니라 초기 글자 크기(여기서 브라우저 기본 16px)를 기준으로 해요. 40 × 16 = 640px예요. 800px은 html 값을 쓴 오답이에요.",
        "em inside a media query uses the initial font size (here the 16px browser default), not the html rule. 40 × 16 = 640px; 800px wrongly uses the html value."
      ],
      "concept": "em-units-in-media-queries",
      "reference": "https://www.w3.org/TR/mediaqueries-4/#units"
    },
    {
      "prompt": [
        "@media screen and (min-width: 600px), print { … } — 폭이 400px인 종이 크기로 인쇄하면 이 블록은?",
        "@media screen and (min-width: 600px), print { … } — printing on 400px-wide paper. Does this block apply?"
      ],
      "choices": [
        [
          "적용된다 — 쉼표는 OR라서 print만으로 참이다",
          "Yes — the comma means OR, and print alone is true"
        ],
        [
          "적용되지 않는다 — 폭이 600px보다 작다",
          "No — the width is under 600px"
        ],
        [
          "적용되지 않는다 — screen이 아니다",
          "No — the medium isn't screen"
        ],
        [
          "화면과 인쇄 둘 다일 때만 적용된다",
          "Only when it's both screen and print"
        ]
      ],
      "explanation": [
        "쉼표로 나눈 미디어 쿼리 목록은 하나라도 참이면 적용돼요. min-width 조건은 앞쪽 screen 쿼리에만 붙어 있어서 print 쿼리에는 폭 제한이 없어요.",
        "A comma-separated media query list applies if any query is true. The min-width condition belongs only to the screen query, so the print query has no width limit."
      ],
      "concept": "media-query-list-or",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries"
    },
    {
      "prompt": [
        "애니메이션을 @media (prefers-reduced-motion: no-preference) { … } 안에만 넣었어요. 이 기능을 모르는 오래된 브라우저의 사용자는 어떻게 될까요?",
        "An animation lives only inside @media (prefers-reduced-motion: no-preference) { … }. What does a user on an old browser that doesn't know this feature get?"
      ],
      "choices": [
        [
          "애니메이션 없음 — 알 수 없는 미디어 기능은 거짓으로 평가된다",
          "No animation — an unknown media feature evaluates as false"
        ],
        [
          "애니메이션 있음 — 모르는 조건은 무시된다",
          "Animation — unknown conditions are skipped"
        ],
        [
          "애니메이션이 느리게 재생된다",
          "The animation plays slowly"
        ],
        [
          "스타일시트 전체가 무시된다",
          "The whole stylesheet is ignored"
        ]
      ],
      "explanation": [
        "지원하지 않는 미디어 기능은 일치하지 않아서 블록이 적용되지 않아요. 그래서 이 패턴은 움직임 없는 쪽이 기본값이 되어 안전해요. 다른 규칙들은 그대로 적용돼요.",
        "An unsupported media feature doesn't match, so the block doesn't apply. That makes this pattern default safely to no motion, and the other rules still apply."
      ],
      "concept": "reduced-motion-safe-default",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion"
    },
    {
      "prompt": [
        "뷰포트 1200px에서 @media (min-width: 800px)로 카드를 2열로 만들었는데, 같은 카드가 300px 사이드바 안에서는 깨져요. 알맞은 수정은?",
        "@media (min-width: 800px) makes a card two-column on a 1200px viewport, but the same card breaks inside a 300px sidebar. What's the right fix?"
      ],
      "choices": [
        [
          "부모에 container-type: inline-size를 주고 @container (min-width: 500px)로 바꾼다",
          "Give the parent container-type: inline-size and switch to @container (min-width: 500px)"
        ],
        [
          "브레이크포인트를 1300px로 올린다",
          "Raise the breakpoint to 1300px"
        ],
        [
          "@media (max-width: 300px)를 추가한다",
          "Add @media (max-width: 300px)"
        ],
        [
          "카드에 !important를 붙인다",
          "Add !important to the card rules"
        ]
      ],
      "explanation": [
        "미디어 쿼리는 뷰포트만 보기 때문에 1200px에서는 사이드바 안에서도 참이에요. 컴포넌트가 놓인 영역 크기에 반응하려면 컨테이너 쿼리가 필요해요. 뷰포트 숫자를 바꿔도 해결되지 않아요.",
        "Media queries only see the viewport, so at 1200px the rule is true even inside the sidebar. Reacting to the component's own space needs a container query; changing viewport numbers can't fix it."
      ],
      "concept": "container-vs-media-query",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries"
    },
    {
      "prompt": [
        "@media (min-width: 600px) { .title { font-size: 2rem } }가 파일 위쪽에, .title { font-size: 1rem }이 그 아래에 있어요. 900px 화면에서 글자 크기는?",
        "@media (min-width: 600px) { .title { font-size: 2rem } } sits near the top of the file, with .title { font-size: 1rem } below it. Font size at 900px?"
      ],
      "choices": [
        [
          "1rem — 미디어 쿼리는 명시도를 높이지 않아 뒤의 규칙이 이긴다",
          "1rem — media queries add no specificity, so the later rule wins"
        ],
        [
          "2rem — 조건이 맞는 미디어 쿼리가 우선한다",
          "2rem — a matching media query takes priority"
        ],
        [
          "2rem — 미디어 쿼리 안 규칙은 명시도가 +1이다",
          "2rem — rules in a media query get +1 specificity"
        ],
        [
          "둘의 평균인 1.5rem",
          "1.5rem, the average of the two"
        ]
      ],
      "explanation": [
        "미디어 쿼리는 규칙을 켜고 끄기만 하고 우선순위를 바꾸지 않아요. 같은 .title끼리는 나중 선언이 이겨요. 모바일 우선이라면 미디어 쿼리를 기본 규칙 뒤에 둬야 해요.",
        "A media query only switches rules on or off; it doesn't change priority. Between equal .title rules the later one wins, so mobile-first queries must come after base rules."
      ],
      "concept": "media-query-source-order",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries"
    },
    {
      "prompt": [
        "뷰포트가 가로 700px, 세로 700px인 정사각형이에요. 어떤 orientation 쿼리가 일치할까요?",
        "The viewport is a 700px × 700px square. Which orientation query matches?"
      ],
      "choices": [
        [
          "(orientation: portrait)",
          "(orientation: portrait)"
        ],
        [
          "(orientation: landscape)",
          "(orientation: landscape)"
        ],
        [
          "둘 다 일치한다",
          "Both match"
        ],
        [
          "둘 다 일치하지 않는다",
          "Neither matches"
        ]
      ],
      "explanation": [
        "portrait는 높이가 너비 이상일 때, landscape는 너비가 높이보다 클 때 참이에요. 정사각형은 높이 = 너비이므로 portrait만 일치해요. 기기를 돌렸는지가 아니라 뷰포트 비율이 기준이에요.",
        "portrait is true when height ≥ width, and landscape when width > height. A square has height = width, so only portrait matches. It's the viewport ratio, not device rotation."
      ],
      "concept": "orientation-square-boundary",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/orientation"
    },
    {
      "prompt": [
        "마우스를 올려야 열리는 메뉴를 '주 입력 장치가 호버할 수 있을 때'만 쓰고 싶어요. 알맞은 조건은?",
        "You want a hover-to-open menu only when the primary input can hover. Which condition fits?"
      ],
      "choices": [
        [
          "@media (hover: hover)",
          "@media (hover: hover)"
        ],
        [
          "@media (pointer: coarse)",
          "@media (pointer: coarse)"
        ],
        [
          "@media (any-hover: none)",
          "@media (any-hover: none)"
        ],
        [
          "@media (min-width: 1024px)",
          "@media (min-width: 1024px)"
        ]
      ],
      "explanation": [
        "hover는 주 입력 장치의 호버 능력을 확인해요. pointer: coarse는 터치 같은 부정확한 포인터라 반대 조건이고, any-hover: none은 호버 가능한 입력이 하나도 없을 때예요. 화면 폭은 입력 방식을 알려 주지 않아요.",
        "hover checks the primary input's ability to hover. pointer: coarse targets imprecise pointers like touch, the opposite case, and any-hover: none means no input can hover. Width says nothing about input."
      ],
      "concept": "hover-media-feature",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover"
    }
  ]
} satisfies AuthoredLesson;
