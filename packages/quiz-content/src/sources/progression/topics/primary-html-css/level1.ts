import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "구조 새싹을 넘어서려면, 실제 마크업 상황마다 의미에 맞는 HTML 요소를 구별해 고르세요.",
    "To pass Structure Sprout, pick the HTML element whose meaning fits each concrete markup situation."
  ],
  "example": "<header><h1>Shop</h1><nav>…</nav></header>\n<main>\n  <article><header><h2>Running shoes</h2><time datetime=\"2026-12-18\">Dec 18</time></header>…</article>\n  <aside>Where this design came from…</aside>\n</main>",
  "questions": [
    {
      "prompt": [
        "사이트 상단(로고+메뉴)과 각 글의 도입부(제목+작성일)를 모두 감쌀 수 있는 요소는?",
        "Which element can wrap both the site banner (logo + menu) and each article's intro block (title + date)?"
      ],
      "choices": [
        [
          "<header>",
          "<header>"
        ],
        [
          "<head>",
          "<head>"
        ],
        [
          "<hgroup>",
          "<hgroup>"
        ],
        [
          "<main>",
          "<main>"
        ]
      ],
      "explanation": [
        "<header>는 페이지나 각 섹션의 도입 콘텐츠로 여러 번 쓸 수 있어요. <head>는 문서 메타데이터 전용이고, <hgroup>은 제목 묶음만, <main>은 문서당 하나만 보여야 해요.",
        "<header> marks introductory content for the page or any section and can appear many times. <head> holds document metadata only, <hgroup> groups only headings, and only one <main> may be shown per document."
      ],
      "concept": "header-element",
      "reference": "https://html.spec.whatwg.org/multipage/sections.html#the-header-element"
    },
    {
      "prompt": [
        "레시피 글 옆에 '이 요리의 유래'를 설명하는 상자가 있어요. 본문과 느슨하게만 관련 있다면 어떤 요소가 알맞을까요?",
        "Beside a recipe article sits a box explaining where the dish came from, only loosely related to the main text. Which element fits?"
      ],
      "choices": [
        [
          "<aside>",
          "<aside>"
        ],
        [
          "<section>",
          "<section>"
        ],
        [
          "<nav>",
          "<nav>"
        ],
        [
          "<footer>",
          "<footer>"
        ]
      ],
      "explanation": [
        "<aside>는 주변 콘텐츠와 간접적으로 관련된 내용을 나타내요. <section>은 본문의 주제별 구획, <nav>는 탐색 링크 묶음, <footer>는 섹션의 작성자·저작권 같은 정보예요.",
        "<aside> represents content tangentially related to what surrounds it. <section> is a thematic part of the main flow, <nav> is a block of navigation links, and <footer> holds things like authorship or copyright info."
      ],
      "concept": "aside-element",
      "reference": "https://html.spec.whatwg.org/multipage/sections.html#the-aside-element"
    },
    {
      "prompt": [
        "'업데이트 중 전원을 끄지 마세요' 문구가 특히 중요하다는 의미를 전달하려면?",
        "To convey that 'Do not power off during the update' is especially important, which element fits?"
      ],
      "choices": [
        [
          "<strong>",
          "<strong>"
        ],
        [
          "<b>",
          "<b>"
        ],
        [
          "<em>",
          "<em>"
        ],
        [
          "<mark>",
          "<mark>"
        ]
      ],
      "explanation": [
        "<strong>은 중요성·심각성·긴급성을 나타내요. <b>는 굵게 보이지만 추가 중요성이 없고, <em>은 문장 의미를 바꾸는 강세, <mark>는 현재 맥락에서의 하이라이트예요.",
        "<strong> marks importance, seriousness or urgency. <b> looks bold but adds no importance, <em> is stress emphasis that changes a sentence's meaning, and <mark> highlights relevance in the current context."
      ],
      "concept": "strong-vs-b",
      "reference": "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-strong-element"
    },
    {
      "prompt": [
        "글에 'Dec 18'이라고 보이면서, 기계가 2026-12-18로 읽을 수 있게 하는 마크업은?",
        "Which markup shows 'Dec 18' while letting machines read the date as 2026-12-18?"
      ],
      "choices": [
        [
          "<time datetime=\"2026-12-18\">Dec 18</time>",
          "<time datetime=\"2026-12-18\">Dec 18</time>"
        ],
        [
          "<date value=\"2026-12-18\">Dec 18</date>",
          "<date value=\"2026-12-18\">Dec 18</date>"
        ],
        [
          "<span class=\"date\">Dec 18</span>",
          "<span class=\"date\">Dec 18</span>"
        ],
        [
          "<abbr title=\"2026-12-18\">Dec 18</abbr>",
          "<abbr title=\"2026-12-18\">Dec 18</abbr>"
        ]
      ],
      "explanation": [
        "<time>의 datetime 속성이 기계가 읽는 날짜를 제공해요. <date> 요소는 HTML에 없어요. class는 의미가 없고, <abbr title>은 약어를 풀어 쓰는 용도예요.",
        "The datetime attribute on <time> supplies the machine-readable date. There is no <date> element in HTML, a class carries no meaning, and <abbr title> expands abbreviations."
      ],
      "concept": "time-element",
      "reference": "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-time-element"
    },
    {
      "prompt": [
        "가격표의 첫 행 '상품 | 가격'을 각 열의 제목으로 표시하려면 어떤 셀을 써야 할까요?",
        "A price table's first row reads 'Item | Price'. Which cell markup makes these the column headers?"
      ],
      "choices": [
        [
          "<th scope=\"col\">",
          "<th scope=\"col\">"
        ],
        [
          "<td><strong>…</strong></td>",
          "<td><strong>…</strong></td>"
        ],
        [
          "<caption>",
          "<caption>"
        ],
        [
          "<thead><td>",
          "<thead><td>"
        ]
      ],
      "explanation": [
        "<th scope=\"col\">은 그 열 셀들의 제목임을 알려 줘요. 굵은 <td>는 보기만 제목이에요. <caption>은 표 전체의 제목이고, <thead> 안의 <td>도 여전히 데이터 셀이에요.",
        "<th scope=\"col\"> declares a header for the cells in its column. A bold <td> only looks like a header, <caption> titles the whole table, and a <td> inside <thead> is still a data cell."
      ],
      "concept": "table-header-cells",
      "reference": "https://html.spec.whatwg.org/multipage/tables.html#attr-th-scope"
    },
    {
      "prompt": [
        "주제적 의미 없이, 두 버튼을 flex로 나란히 두기 위해서만 감싸는 요소가 필요해요. 무엇을 쓸까요?",
        "You need a wrapper only to lay two buttons side by side with flex; it has no thematic meaning. Which element?"
      ],
      "choices": [
        [
          "<div>",
          "<div>"
        ],
        [
          "<section>",
          "<section>"
        ],
        [
          "<article>",
          "<article>"
        ],
        [
          "<aside>",
          "<aside>"
        ]
      ],
      "explanation": [
        "스타일링만을 위한 래퍼는 의미가 없는 <div>가 맞아요. <section>은 보통 제목이 있는 주제 구획이에요. <article>은 독립 콘텐츠, <aside>는 부수 콘텐츠라는 의미를 잘못 더해요.",
        "A styling-only wrapper should be the meaningless <div>. <section> is a thematic grouping, usually with a heading, while <article> and <aside> would wrongly add self-contained or tangential meaning."
      ],
      "concept": "div-vs-section",
      "reference": "https://html.spec.whatwg.org/multipage/grouping-content.html#the-div-element"
    },
    {
      "prompt": [
        "본문에서 '목록 3'으로 참조하는 코드 블록에 '목록 3: 설정 파일' 설명을 붙이려면?",
        "A code block is referenced in the text as 'Listing 3'. How do you attach the caption 'Listing 3: config file'?"
      ],
      "choices": [
        [
          "<figure>로 감싸고 <figcaption>을 넣는다",
          "Wrap it in <figure> and add a <figcaption>"
        ],
        [
          "<pre> 안에 <caption>을 넣는다",
          "Put a <caption> inside the <pre>"
        ],
        [
          "<label>로 코드와 연결한다",
          "Associate it with the code using <label>"
        ],
        [
          "<fieldset>과 <legend>로 감싼다",
          "Wrap it in <fieldset> with a <legend>"
        ]
      ],
      "explanation": [
        "<figure>는 본문에서 참조하는 독립 단위(이미지·코드 등)이고, <figcaption>이 그 설명이에요. <caption>은 표 전용, <label>은 폼 컨트롤 전용, <legend>는 fieldset 전용이에요.",
        "<figure> is a self-contained unit referenced from the text (image, code and so on), and <figcaption> is its caption. <caption> is for tables only, <label> for form controls, and <legend> for fieldsets."
      ],
      "concept": "figure-figcaption",
      "reference": "https://html.spec.whatwg.org/multipage/grouping-content.html#the-figure-element"
    },
    {
      "prompt": [
        "'배송 방법' 라디오 버튼 세 개에 묶음 이름을 프로그램적으로 붙이려면 어떤 조합을 써야 할까요?",
        "Three radio buttons choose a 'Shipping method'. Which pair gives the group a programmatic name?"
      ],
      "choices": [
        [
          "<fieldset>과 <legend>",
          "<fieldset> with <legend>"
        ],
        [
          "<optgroup>과 label 속성",
          "<optgroup> with its label attribute"
        ],
        [
          "<section>과 <h3>",
          "<section> with an <h3>"
        ],
        [
          "<figure>와 <figcaption>",
          "<figure> with <figcaption>"
        ]
      ],
      "explanation": [
        "<legend>는 <fieldset> 안 컨트롤 묶음의 이름이 돼요. <optgroup>은 <select> 안의 옵션만 묶어요. 제목이나 figcaption은 라디오 묶음의 이름으로 연결되지 않아요.",
        "<legend> names the group of controls in its <fieldset>. <optgroup> only groups options inside a <select>, and neither a heading nor a figcaption is tied to a radio group as its name."
      ],
      "concept": "fieldset-legend",
      "reference": "https://html.spec.whatwg.org/multipage/form-elements.html#the-fieldset-element"
    },
    {
      "prompt": [
        "누르면 /settings 페이지로 이동하는 컨트롤이에요. 의미에 맞는 마크업은?",
        "A control takes the user to the /settings page. Which markup matches its meaning?"
      ],
      "choices": [
        [
          "<a href=\"/settings\">Settings</a>",
          "<a href=\"/settings\">Settings</a>"
        ],
        [
          "<button onclick=\"location='/settings'\">Settings</button>",
          "<button onclick=\"location='/settings'\">Settings</button>"
        ],
        [
          "<span onclick=\"location='/settings'\">Settings</span>",
          "<span onclick=\"location='/settings'\">Settings</span>"
        ],
        [
          "<input type=\"submit\" value=\"Settings\">",
          "<input type=\"submit\" value=\"Settings\">"
        ]
      ],
      "explanation": [
        "다른 주소로 이동하는 것은 링크라서 href가 있는 <a>가 맞아요. 새 탭 열기, 주소 복사 같은 링크 기능도 따라와요. <button>은 페이지 안 동작용이고, <span>은 포커스되지 않고, submit은 폼 제출이에요.",
        "Going to another URL is a link, so <a href> fits and brings link features such as open-in-new-tab and copy address. <button> is for in-page actions, <span> isn't focusable, and submit sends a form."
      ],
      "concept": "link-vs-button",
      "reference": "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element"
    },
    {
      "prompt": [
        "<h1>쇼핑</h1> 아래에 <h2>신발</h2>이 있어요. '신발' 안의 하위 주제 '러닝화'에는 어떤 제목이 알맞을까요?",
        "Under <h1>Shop</h1> there is <h2>Shoes</h2>. Which heading fits 'Running', a subtopic inside 'Shoes'?"
      ],
      "choices": [
        [
          "<h3>",
          "<h3>"
        ],
        [
          "<h2>",
          "<h2>"
        ],
        [
          "<h4>",
          "<h4>"
        ],
        [
          "<h1>",
          "<h1>"
        ]
      ],
      "explanation": [
        "하위 주제는 한 단계 아래인 <h3>이에요. <h2>는 '신발'과 같은 형제 수준이 되고, <h4>는 단계를 건너뛰어요. 제목 수준은 크기가 아니라 구조를 나타내요.",
        "A subtopic goes one level down, to <h3>. <h2> would make it a sibling of 'Shoes', and <h4> skips a level. Heading levels express structure, not size."
      ],
      "concept": "heading-hierarchy",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements"
    }
  ]
} satisfies AuthoredLesson;
