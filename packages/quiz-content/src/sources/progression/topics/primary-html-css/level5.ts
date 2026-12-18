import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "반응형 레이아웃 성기사를 넘어서려면, 반응형 제약 속에서 접근성을 지키는 계획과 검증 방법을 함께 고르세요.",
    "To pass Responsive Layout Paladin, choose an accessible plan under responsive constraints together with how to verify it."
  ],
  "example": "<button type=\"button\" aria-expanded=\"false\" aria-controls=\"menu\">Menu</button>\n<ul id=\"menu\" hidden>…</ul>\n<!-- verify: Tab order, Enter/Space, accessible name, 320px reflow -->",
  "questions": [
    {
      "prompt": [
        "모달의 닫기 아이콘이 <div class=\"x\" onclick=\"close()\">×</div>예요. 가장 알맞은 수정과 검증은?",
        "A modal's close icon is <div class=\"x\" onclick=\"close()\">×</div>. Which fix and verification are best?"
      ],
      "choices": [
        [
          "<button type=\"button\" aria-label=\"닫기\">로 바꾸고, Tab·Enter·Space와 접근성 트리의 이름을 확인한다",
          "Use <button type=\"button\" aria-label=\"Close\"> and check Tab, Enter, Space and the name in the accessibility tree"
        ],
        [
          "div에 role=\"button\"만 추가한다",
          "Add only role=\"button\" to the div"
        ],
        [
          "div에 tabindex=\"0\"만 추가한다",
          "Add only tabindex=\"0\" to the div"
        ],
        [
          "div에 title=\"닫기\"를 추가한다",
          "Add title=\"Close\" to the div"
        ]
      ],
      "explanation": [
        "<button>은 포커스, Enter/Space 동작, 버튼 역할을 기본으로 줘요. 아이콘만 있으니 이름도 필요해요. role이나 tabindex만 붙이면 키 처리 코드를 따로 짜야 하고, title은 이름으로 믿기 어려워요.",
        "<button> brings focus, Enter/Space activation and the button role for free, and an icon-only control also needs a name. role or tabindex alone still requires custom key handling, and title is an unreliable name."
      ],
      "concept": "accessible-name-native-button",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html"
    },
    {
      "prompt": [
        "1280px 화면을 400% 확대하면(320 CSS px 폭) 8열 데이터 표와 사이드바가 있는 페이지 전체가 가로 스크롤돼요. WCAG 리플로우에 맞는 계획은?",
        "At 400% zoom on a 1280px screen (320 CSS px wide), a page with an 8-column data table and a sidebar scrolls horizontally as a whole. Which plan meets WCAG Reflow?"
      ],
      "choices": [
        [
          "레이아웃은 한 열로 다시 흐르게 하고 표만 자체 컨테이너 안에서 가로 스크롤을 허용한 뒤, 320px 폭에서 확인한다",
          "Reflow the layout into one column, let only the table scroll horizontally in its own container, and check at 320px width"
        ],
        [
          "maximum-scale=1로 확대를 막는다",
          "Block zoom with maximum-scale=1"
        ],
        [
          "표의 8열을 320px 안에 억지로 줄여 글자를 잘라낸다",
          "Squeeze all 8 columns into 320px and truncate the text"
        ],
        [
          "확대 시 페이지 전체 가로 스크롤은 허용되므로 그대로 둔다",
          "Leave it, since whole-page horizontal scrolling is allowed when zoomed"
        ]
      ],
      "explanation": [
        "리플로우는 320 CSS px에서 두 방향 스크롤 없이 읽히기를 요구해요. 단, 데이터 표처럼 2차원 배치가 꼭 필요한 부분은 예외예요. 확대를 막거나 내용을 잘라내면 오히려 다른 기준을 어겨요.",
        "Reflow requires reading at 320 CSS px without two-direction scrolling, with an exception for parts like data tables that need 2D layout. Blocking zoom or truncating content fails other criteria."
      ],
      "concept": "reflow-320-data-table-exception",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"
    },
    {
      "prompt": [
        "흰 배경 위 14px 일반 굵기 캡션 색이 #777777이고, 대비가 4.48:1이에요. WCAG AA를 만족하는 계획은?",
        "A 14px regular-weight caption uses #777777 on white, a 4.48:1 contrast. Which plan meets WCAG AA?"
      ],
      "choices": [
        [
          "#767676(약 4.54:1) 이상으로 진하게 바꾸고 대비 검사 도구로 다시 잰다",
          "Darken it to #767676 (about 4.54:1) or darker, then re-measure with a contrast checker"
        ],
        [
          "4.48은 반올림하면 4.5이므로 그대로 둔다",
          "Keep it, since 4.48 rounds to 4.5"
        ],
        [
          "굵게 만들어 큰 텍스트 기준 3:1을 적용한다",
          "Make it bold so the 3:1 large-text rule applies"
        ],
        [
          "글자에 그림자를 넣어 대비를 보완한다",
          "Add a text shadow to compensate"
        ]
      ],
      "explanation": [
        "일반 텍스트는 최소 4.5:1이고 반올림하지 않아요. 큰 텍스트는 약 24px 이상, 또는 굵게 약 18.66px 이상이라서 14px 굵은 글씨는 해당하지 않아요. 그림자는 측정 기준을 바꾸지 않아요.",
        "Normal text needs at least 4.5:1, with no rounding. Large text means about 24px, or about 18.66px bold, so 14px bold doesn't qualify. A shadow doesn't change the measured ratio."
      ],
      "concept": "contrast-minimum-aa",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
    },
    {
      "prompt": [
        "z-index로 띄운 <div> 모달에서 Tab을 누르면 뒤 페이지로 포커스가 빠져나가요. 가장 알맞은 계획은?",
        "In a <div> modal raised with z-index, Tab moves focus out to the page behind. What's the best plan?"
      ],
      "choices": [
        [
          "<dialog>를 showModal()로 열어 뒤를 비활성화하고, 닫을 때 연 버튼으로 포커스를 돌린 뒤 Tab·Esc로 확인한다",
          "Open a <dialog> with showModal() so the rest is inert, return focus to the trigger on close, and test with Tab and Esc"
        ],
        [
          "모달의 z-index를 더 높인다",
          "Raise the modal's z-index"
        ],
        [
          "모달 안 요소에 tabindex=\"1\"부터 번호를 매긴다",
          "Number elements inside the modal with tabindex starting at 1"
        ],
        [
          "배경을 반투명 검정으로 덮는다",
          "Cover the background with a translucent black overlay"
        ]
      ],
      "explanation": [
        "showModal()은 대화상자 밖을 inert로 만들고 Esc로 닫히게 해요. z-index나 오버레이는 보이는 것만 바꿀 뿐 포커스를 막지 못해요. 양수 tabindex는 탭 순서를 꼬이게 해요.",
        "showModal() makes everything outside the dialog inert and adds Esc to close. z-index or an overlay only change visuals, not focus, and positive tabindex scrambles tab order."
      ],
      "concept": "modal-dialog-focus",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog"
    },
    {
      "prompt": [
        "이메일 입력값이 잘못되면 테두리만 빨갛게 바뀌어요. 스크린 리더와 색각 이상 사용자 모두를 고려한 계획은?",
        "An invalid email field only turns its border red. Which plan works for screen-reader users and users with color vision deficiency?"
      ],
      "choices": [
        [
          "텍스트 오류 메시지를 aria-describedby로 연결하고 aria-invalid=\"true\"를 준 뒤, 스크린 리더로 안내되는지 확인한다",
          "Add a text error linked with aria-describedby, set aria-invalid=\"true\", and confirm a screen reader announces it"
        ],
        [
          "테두리를 더 굵고 진한 빨강으로 바꾼다",
          "Make the border thicker and a deeper red"
        ],
        [
          "placeholder를 오류 문구로 바꾼다",
          "Replace the placeholder with the error text"
        ],
        [
          "2초 동안 오류 토스트를 띄운다",
          "Show an error toast for 2 seconds"
        ]
      ],
      "explanation": [
        "오류는 텍스트로 알려야 하고 입력과 프로그램적으로 연결돼야 해요. 색만 바꾸면 색만으로 정보를 전달하는 셈이에요. placeholder는 값을 입력하면 사라지고, 빨리 사라지는 토스트는 놓치기 쉬워요.",
        "Errors must be described in text and tied to the field programmatically. A color change alone relies on color, a placeholder vanishes once there's a value, and a brief toast is easy to miss."
      ],
      "concept": "error-identification",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html"
    },
    {
      "prompt": [
        "600px 이하에서 메뉴가 햄버거 버튼으로 접혀요. 닫힌 메뉴는 transform으로 화면 밖에 있는데 Tab으로 보이지 않는 링크에 포커스가 가요. 계획은?",
        "Below 600px the menu collapses behind a hamburger. Closed, it's moved off-screen with transform, yet Tab reaches the invisible links. What's the plan?"
      ],
      "choices": [
        [
          "닫힐 때 hidden(또는 display: none)으로 숨기고 버튼의 aria-expanded를 갱신한 뒤, 닫힌 상태에서 Tab이 메뉴를 건너뛰는지 확인한다",
          "Hide it with hidden (or display: none) when closed, update the button's aria-expanded, and check Tab skips the closed menu"
        ],
        [
          "메뉴를 opacity: 0으로 만든다",
          "Set the menu to opacity: 0"
        ],
        [
          "링크마다 aria-hidden=\"true\"만 붙인다",
          "Add only aria-hidden=\"true\" to each link"
        ],
        [
          "transform 거리를 더 멀리 보낸다",
          "Move it further off-screen with transform"
        ]
      ],
      "explanation": [
        "transform이나 opacity는 보이게만 숨겨서 링크가 계속 포커스를 받아요. aria-hidden은 포커스를 막지 못해 '보이지 않는데 포커스되는' 상태가 돼요. hidden과 aria-expanded가 상태를 함께 맞춰요.",
        "transform and opacity only hide visually, so the links stay focusable. aria-hidden doesn't stop focus, creating focusable-but-hidden links. hidden plus aria-expanded keep the state in sync."
      ],
      "concept": "collapsed-nav-disclosure",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-expanded"
    },
    {
      "prompt": [
        "히어로 캐러셀이 5초마다 자동으로 넘어가고 계속 반복돼요. 접근성과 움직임 줄이기 설정을 모두 고려한 계획은?",
        "A hero carousel auto-advances every 5 seconds and loops forever. Which plan covers both accessibility and the reduced-motion setting?"
      ],
      "choices": [
        [
          "모든 사용자에게 보이는 일시정지 버튼을 두고, prefers-reduced-motion: reduce면 자동 재생을 끈 뒤 두 경우를 확인한다",
          "Give everyone a visible pause control and disable autoplay under prefers-reduced-motion: reduce, then test both"
        ],
        [
          "prefers-reduced-motion: reduce일 때만 자동 재생을 끈다",
          "Only disable autoplay when prefers-reduced-motion: reduce"
        ],
        [
          "전환 애니메이션 속도만 느리게 한다",
          "Only slow down the transition animation"
        ],
        [
          "캐러셀에 aria-live=\"assertive\"를 붙인다",
          "Add aria-live=\"assertive\" to the carousel"
        ]
      ],
      "explanation": [
        "5초가 넘게 자동으로 움직이는 내용은 설정과 상관없이 멈출 방법이 있어야 해요. 움직임 설정은 그 위에 더하는 보호예요. assertive 알림은 슬라이드마다 읽기를 끊어서 더 방해돼요.",
        "Content that moves on its own for over 5 seconds needs a way to pause regardless of settings; the reduced-motion preference is extra protection on top. Assertive announcements interrupt reading on every slide."
      ],
      "concept": "pause-stop-hide",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html"
    },
    {
      "prompt": [
        "데스크톱에서 CSS Grid로 DOM 마지막의 '구매' 버튼을 시각적으로 맨 앞에 배치했어요. 키보드 사용자는 구매 버튼에 마지막에 닿아요. 계획은?",
        "On desktop, CSS Grid places the 'Buy' button visually first, though it's last in the DOM. Keyboard users reach it last. What's the plan?"
      ],
      "choices": [
        [
          "의미 있는 순서에 맞게 DOM 순서를 바꾸고, 각 브레이크포인트에서 Tab 순서가 시각 순서와 같은지 확인한다",
          "Reorder the DOM to the meaningful order and check that Tab order matches the visual order at each breakpoint"
        ],
        [
          "구매 버튼에 tabindex=\"1\"을 준다",
          "Give the Buy button tabindex=\"1\""
        ],
        [
          "Grid는 포커스 순서도 바꾸므로 그대로 둔다",
          "Leave it, since Grid also changes focus order"
        ],
        [
          "버튼에 aria-flowto를 추가한다",
          "Add aria-flowto to the button"
        ]
      ],
      "explanation": [
        "Grid 배치와 order는 보이는 위치만 바꾸고 탭·읽기 순서는 DOM을 따라요. 양수 tabindex는 페이지 전체 순서를 망가뜨리고, aria-flowto는 지원이 고르지 않아 해결책이 될 수 없어요.",
        "Grid placement and order change only the visual position; tab and reading order follow the DOM. Positive tabindex breaks page-wide order, and aria-flowto's patchy support makes it no fix."
      ],
      "concept": "focus-order-visual-order",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html"
    },
    {
      "prompt": [
        "모바일 툴바의 아이콘 버튼 클릭 영역이 각각 16×16 CSS px이고 서로 붙어 있어요. WCAG 2.2 AA 기준의 계획은?",
        "Mobile toolbar icon buttons have 16×16 CSS px hit areas each, placed edge to edge. Which plan meets WCAG 2.2 AA?"
      ],
      "choices": [
        [
          "padding으로 각 클릭 영역을 24×24 CSS px 이상으로 넓히고 개발자 도구로 박스 크기를 잰다",
          "Use padding to grow each hit area to at least 24×24 CSS px, then measure the boxes in DevTools"
        ],
        [
          "사용자가 확대하면 되므로 그대로 둔다",
          "Leave it, since users can zoom"
        ],
        [
          "아이콘 이미지만 24px로 키우고 버튼 크기는 유지한다",
          "Enlarge only the icon image to 24px, keeping the button size"
        ],
        [
          "AA 기준은 44×44px이므로 그 외에는 상관없다",
          "AA requires 44×44px, so nothing smaller matters"
        ]
      ],
      "explanation": [
        "2.5.8 Target Size(Minimum, AA)는 24×24 CSS px 이상이거나 충분한 간격을 요구해요. 44×44는 AAA 기준(2.5.5)이에요. 클릭 영역이 아니라 그림만 키우면 실제 대상은 그대로예요.",
        "2.5.8 Target Size (Minimum, AA) needs at least 24×24 CSS px or enough spacing; 44×44 is the AAA criterion (2.5.5). Enlarging only the image leaves the actual target unchanged."
      ],
      "concept": "target-size-minimum",
      "reference": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html"
    },
    {
      "prompt": [
        "검색어를 입력하면 결과 개수('12개 결과')가 포커스 이동 없이 바뀌어요. 스크린 리더가 바뀐 개수를 알려 주게 하려면?",
        "As the user types, a result count ('12 results') updates without moving focus. How do you make screen readers announce it?"
      ],
      "choices": [
        [
          "처음부터 DOM에 있는 aria-live=\"polite\" 영역의 텍스트만 갱신하고 스크린 리더로 확인한다",
          "Update the text of an aria-live=\"polite\" region that exists in the DOM from the start, and confirm with a screen reader"
        ],
        [
          "결과가 나올 때 live 영역을 새로 만들어 함께 삽입한다",
          "Create and insert the live region together with the results"
        ],
        [
          "입력할 때마다 포커스를 결과 목록으로 옮긴다",
          "Move focus to the results list on every keystroke"
        ],
        [
          "aria-live=\"assertive\"로 매 글자마다 알린다",
          "Announce every keystroke with aria-live=\"assertive\""
        ]
      ],
      "explanation": [
        "live 영역은 미리 있어야 변화를 감지해요. 내용과 동시에 넣으면 안내되지 않을 수 있어요. 포커스를 옮기면 입력이 끊기고, assertive는 입력 중 계속 끼어들어요.",
        "A live region must already exist to detect changes; inserting it with the content may not be announced. Moving focus interrupts typing, and assertive keeps cutting in while the user types."
      ],
      "concept": "aria-live-polite-region",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions"
    }
  ]
} satisfies AuthoredLesson;
