import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "스타일 셸을 넘어서려면, 박스 모델 값을 직접 계산해 실제 크기와 간격을 예측하세요.",
    "To pass Style Shell, calculate box-model values and predict the actual sizes and gaps."
  ],
  "example": ".card { box-sizing: border-box; width: 300px; padding: 20px; border: 2px solid; }\n/* content width = 300 - 2*20 - 2*2 = 256px */",
  "questions": [
    {
      "prompt": [
        ".card { box-sizing: border-box; width: 300px; padding: 20px; border: 2px solid; } 콘텐츠 영역의 너비는?",
        ".card { box-sizing: border-box; width: 300px; padding: 20px; border: 2px solid; } What is the content-area width?"
      ],
      "choices": [
        [
          "256px",
          "256px"
        ],
        [
          "260px",
          "260px"
        ],
        [
          "300px",
          "300px"
        ],
        [
          "344px",
          "344px"
        ]
      ],
      "explanation": [
        "border-box면 width가 테두리까지 포함하므로 300 - 40 - 4 = 256px이에요. 260px은 테두리를 빼먹은 값이고, 344px은 content-box로 계산한 전체 너비예요.",
        "With border-box the width includes the border, so 300 - 40 - 4 = 256px. 260px forgets the border, and 344px is the total width computed as if content-box."
      ],
      "concept": "border-box-content-width",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing"
    },
    {
      "prompt": [
        "일반 블록 흐름에서 형제 A는 margin-bottom: 30px, 바로 아래 B는 margin-top: 20px이에요. 둘 사이 간격은?",
        "In normal block flow, sibling A has margin-bottom: 30px and the next sibling B has margin-top: 20px. What is the gap between them?"
      ],
      "choices": [
        [
          "30px",
          "30px"
        ],
        [
          "50px",
          "50px"
        ],
        [
          "20px",
          "20px"
        ],
        [
          "10px",
          "10px"
        ]
      ],
      "explanation": [
        "인접한 블록의 세로 마진은 상쇄되어 둘 중 큰 값 30px만 남아요. 50px로 더하는 것이 흔한 실수예요.",
        "Adjacent vertical block margins collapse to the larger one, 30px. Adding them to 50px is the common mistake."
      ],
      "concept": "margin-collapse-siblings",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Mastering_margin_collapsing"
    },
    {
      "prompt": [
        "같은 A(margin-bottom: 30px)와 B(margin-top: 20px)를 display: flex; flex-direction: column 컨테이너 안에 두면 간격은?",
        "Put the same A (margin-bottom: 30px) and B (margin-top: 20px) inside a display: flex; flex-direction: column container. What is the gap?"
      ],
      "choices": [
        [
          "50px",
          "50px"
        ],
        [
          "30px",
          "30px"
        ],
        [
          "20px",
          "20px"
        ],
        [
          "0px",
          "0px"
        ]
      ],
      "explanation": [
        "플렉스 아이템끼리의 마진은 상쇄되지 않아서 30 + 20 = 50px이에요. 30px은 일반 블록 흐름에서만 맞는 답이에요.",
        "Margins between flex items never collapse, so 30 + 20 = 50px. 30px is only right in normal block flow."
      ],
      "concept": "flex-margins-no-collapse",
      "reference": "https://www.w3.org/TR/css-flexbox-1/#item-margins"
    },
    {
      "prompt": [
        "부모 콘텐츠 영역이 가로 400px, 세로 200px이에요. 자식에 padding-top: 10%를 주면 실제 위쪽 패딩은?",
        "A parent's content area is 400px wide and 200px tall. A child gets padding-top: 10%. What is the actual top padding?"
      ],
      "choices": [
        [
          "40px",
          "40px"
        ],
        [
          "20px",
          "20px"
        ],
        [
          "10px",
          "10px"
        ],
        [
          "0px",
          "0px"
        ]
      ],
      "explanation": [
        "padding의 퍼센트 값은 위·아래도 포함해 컨테이닝 블록의 너비(인라인 크기)를 기준으로 계산해요. 그래서 400px × 10% = 40px이에요. 높이 기준으로 20px이라고 생각하기 쉬워요.",
        "Percentage padding, including top and bottom, is computed from the containing block's width (inline size), so 400px × 10% = 40px. Using the height to get 20px is the trap."
      ],
      "concept": "percentage-padding",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/padding"
    },
    {
      "prompt": [
        "문단 속 <span style=\"margin-top: 20px\">(기본 display: inline)이 있어요. 줄 배치는 어떻게 될까요?",
        "A paragraph contains <span style=\"margin-top: 20px\"> (default display: inline). What happens to the line layout?"
      ],
      "choices": [
        [
          "줄 위치가 바뀌지 않는다",
          "The line's position does not change"
        ],
        [
          "그 줄이 20px 아래로 내려간다",
          "That line moves down by 20px"
        ],
        [
          "span의 글자만 20px 내려간다",
          "Only the span's text shifts down 20px"
        ],
        [
          "문단 전체 높이가 20px 늘어난다",
          "The paragraph grows 20px taller"
        ]
      ],
      "explanation": [
        "대체되지 않는 인라인 요소의 세로 마진은 줄 배치에 영향을 주지 않아요. 세로 간격이 필요하면 inline-block이나 block으로 바꿔야 해요.",
        "Vertical margins have no effect on non-replaced inline elements. To get vertical spacing, switch to inline-block or block."
      ],
      "concept": "inline-vertical-margin",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/margin"
    },
    {
      "prompt": [
        "content-box 요소: width 100px, padding 5px, border 1px, margin 10px. 가로로 차지하는 전체 공간(마진 포함)은?",
        "A content-box element has width 100px, padding 5px, border 1px, margin 10px. How much horizontal space does it occupy, margins included?"
      ],
      "choices": [
        [
          "132px",
          "132px"
        ],
        [
          "112px",
          "112px"
        ],
        [
          "122px",
          "122px"
        ],
        [
          "100px",
          "100px"
        ]
      ],
      "explanation": [
        "100 + 5×2 + 1×2 + 10×2 = 132px예요. 112px은 마진을 빼먹었고, 122px은 한쪽 값만 더한 결과예요.",
        "100 + 5×2 + 1×2 + 10×2 = 132px. 112px leaves out the margins, and 122px adds only one side of each."
      ],
      "concept": "margin-box-total",
      "reference": "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model"
    },
    {
      "prompt": [
        "height: 100px; overflow: visible인 상자에 내용이 150px이에요. 바로 다음 블록 형제는 상자 위쪽에서 어디서 시작할까요?",
        "A box with height: 100px; overflow: visible holds 150px of content. Where does the next block sibling start, measured from the box's top?"
      ],
      "choices": [
        [
          "100px 지점에서 시작하고 넘친 내용과 겹친다",
          "At 100px; the overflowing content overlaps it"
        ],
        [
          "150px 지점에서 시작한다",
          "At 150px"
        ],
        [
          "상자가 스크롤되어 100px에서 시작한다",
          "At 100px, because the box becomes scrollable"
        ],
        [
          "넘친 내용이 잘려서 100px에서 시작한다",
          "At 100px, because the excess is clipped"
        ]
      ],
      "explanation": [
        "visible은 넘친 내용을 그대로 그리지만 레이아웃 크기는 여전히 100px이에요. 그래서 다음 형제와 겹쳐요. 스크롤은 auto/scroll일 때, 잘림은 hidden/clip일 때 생겨요.",
        "visible paints the overflow, but the box's layout size stays 100px, so it overlaps the next sibling. Scrolling happens with auto/scroll, and clipping with hidden/clip."
      ],
      "concept": "overflow-visible-layout",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/overflow"
    },
    {
      "prompt": [
        "부모 너비가 1000px이고, 자식은 width: 50%; max-width: 400px이에요. 자식의 최종 너비는?",
        "The parent is 1000px wide. A child has width: 50%; max-width: 400px. What is the child's final width?"
      ],
      "choices": [
        [
          "400px",
          "400px"
        ],
        [
          "500px",
          "500px"
        ],
        [
          "450px",
          "450px"
        ],
        [
          "1000px",
          "1000px"
        ]
      ],
      "explanation": [
        "width로 계산한 500px이 max-width 400px보다 크므로 400px로 제한돼요. max-width는 width보다 우선해요.",
        "width resolves to 500px, which exceeds max-width, so it is clamped to 400px. max-width overrides width."
      ],
      "concept": "max-width-clamp",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/max-width"
    },
    {
      "prompt": [
        "width를 지정하지 않은 일반 블록 요소에 margin: 0 auto를 줬는데 가운데로 보이지 않아요. 무엇이 일어난 걸까요?",
        "A normal block element with no width set gets margin: 0 auto, but it doesn't look centered. What happened?"
      ],
      "choices": [
        [
          "너비가 부모를 꽉 채워 auto 마진이 0이 되었다",
          "It fills the parent's width, so the auto margins resolve to 0"
        ],
        [
          "auto 마진은 블록 요소에서 무시된다",
          "Auto margins are ignored on block elements"
        ],
        [
          "요소가 내용 너비로 줄어들었다",
          "It shrank to its content width"
        ],
        [
          "좌우 마진이 각각 50%가 되었다",
          "Each side margin became 50%"
        ]
      ],
      "explanation": [
        "너비가 auto면 블록은 남는 공간을 전부 너비로 가져가서 auto 마진에 남는 값이 0이에요. 가운데 정렬하려면 부모보다 좁은 width나 max-width가 필요해요.",
        "With auto width, a block takes all available space as its width, leaving 0 for the auto margins. Centering needs a width or max-width narrower than the parent."
      ],
      "concept": "auto-margin-centering",
      "reference": "https://www.w3.org/TR/CSS2/visudet.html#blockwidth"
    },
    {
      "prompt": [
        "버튼 한 줄에서 :hover에 강조선을 그리면 옆 버튼들이 밀려요. 레이아웃을 바꾸지 않는 규칙은?",
        "In a row of buttons, drawing a highlight on :hover pushes the neighbors. Which rule doesn't change layout?"
      ],
      "choices": [
        [
          "outline: 2px solid",
          "outline: 2px solid"
        ],
        [
          "border: 2px solid",
          "border: 2px solid"
        ],
        [
          "padding: 2px 를 추가한다",
          "Adding padding: 2px"
        ],
        [
          "width를 4px 늘린다",
          "Increasing width by 4px"
        ]
      ],
      "explanation": [
        "outline은 박스 크기에 포함되지 않아 이웃을 밀지 않아요. border, padding, width는 모두 박스 크기를 키워서 줄 전체가 움직여요.",
        "outline isn't part of the box's size, so it doesn't push neighbors. border, padding and width all grow the box and shift the row."
      ],
      "concept": "outline-no-layout-shift",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/CSS/outline"
    }
  ]
} satisfies AuthoredLesson;
