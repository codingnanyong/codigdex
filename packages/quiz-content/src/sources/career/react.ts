import hookConductorQuiz from "./reactHookBoundaries";
import componentArchitectQuiz from "./reactArchitect";
import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";
import { text } from "@codigdex/game-core/i18n/locale";
import { advancedReactExplanations } from "./reactAdvancedAudit";

/** LV.1 state-sprout — Component */
const stateSproutQuiz: readonly QuizQuestion[] = [
  question(
    ["여러 페이지에서 프로필 카드 UI를 재사용하려 한다. 컴포넌트로 나누는 핵심 목적은?", "You want to reuse a profile-card UI on several pages. What is the main purpose of extracting a component?"],
    [["UI를 독립적이고 재사용 가능한 단위로 나눈다", "It splits the UI into independent, reusable units"], ["데이터베이스를 조회한다", "It queries the database"], ["서버를 실행한다", "It runs the server"], ["CSS 파일을 생성한다", "It generates CSS files"]]
  ),
  question(
    ["React 19의 동기 함수 컴포넌트 Label이 문자열 '준비 완료'를 반환한다. 올바른 설명은?", "A synchronous React 19 function component Label returns the string 'Ready'. Which statement is correct?"],
    [["문자열도 렌더링 가능한 반환값이다", "A string is also a renderable return value"], ["반드시 JSX 요소만 반환해야 하므로 오류다", "It must return only JSX elements, so this is an error"], ["모든 함수 컴포넌트는 Promise를 반환해야 한다", "Every function component must return a Promise"], ["문자열은 CSS 속성으로만 쓸 수 있다", "Strings can only be used as CSS properties"]]
  ),
  question(
    ["profile 함수를 만들고 JSX에 <profile />를 썼다. Profile과 <Profile />로 바꿔야 하는 이유는?", "You defined a profile function and wrote <profile /> in JSX. Why change them to Profile and <Profile />?"],
    [["소문자 JSX 이름은 함수 참조가 아닌 DOM 태그 이름으로 처리된다", "A lowercase JSX name is treated as a DOM tag name, not a function reference"], ["가독성 때문일 뿐이다", "It is purely a readability convention"], ["파일 이름과 반드시 같아야 한다", "It must match the file name"], ["컴포넌트는 함수일 수 없다", "A component cannot be a function"]]
  ),
  question(
    ["JSX에서 class 대신 쓰는 속성 이름은?", "Which attribute replaces class in JSX?"],
    ["className", "class", "cssClass", "styleName"]
  ),
  question(
    ["JSX에서 여러 요소를 감쌀 때 불필요한 div를 피하는 방법은?", "How do you wrap sibling elements in JSX without an extra div?"],
    [["프래그먼트를 쓴다", "Use a Fragment"], ["span으로 감싼다", "Wrap them in a span"], ["배열 문자열로 만든다", "Join them into a string"], ["감쌀 필요가 없다", "No wrapper is ever needed"]]
  ),
  question(
    ["컴포넌트를 작게 나누면 좋은 이유는?", "Why split components into smaller pieces?"],
    [["역할이 분명해져 재사용과 테스트가 쉬워진다", "Responsibilities stay clear, so reuse and testing get easier"], ["렌더링이 항상 빨라진다", "Rendering always gets faster"], ["번들 크기가 줄어든다", "The bundle always shrinks"], ["상태가 필요 없어진다", "State becomes unnecessary"]]
  ),
  question(
    ["const value = '안녕'일 때 <p> 안에 이 문자열만 표시할 JSX 문법은?", "Given const value = 'Hello', which JSX syntax displays just this string inside a <p>?"],
    ["{value}", "${value}", "<%= value %>", "{{value}}"]
  ),
  question(
    ["숨긴 컴포넌트가 아무 내용도 표시하지 않게 하려 한다. 다음 반환값 중 알맞은 것은?", "A hidden component should display no content. Which of these return values fits?"],
    ["null", "0", "{ hidden: true }", "'<hidden />'"]
  ),
  question(
    ["부모 상태가 바뀌어 <h1>{name}</h1>을 다시 렌더링했지만 name은 같다. 이 h1의 텍스트 DOM은?", "A parent state change re-renders <h1>{name}</h1>, but name is unchanged. What about this h1's text DOM?"],
    [["출력이 같으면 해당 텍스트 DOM을 바꾸지 않을 수 있다", "The text DOM can remain unchanged when the output is the same"], ["항상 전체 DOM을 삭제한다", "React always deletes the entire DOM"], ["컴포넌트 함수는 절대로 다시 호출되지 않는다", "The component function can never be called again"], ["React는 CSS만 변경한다", "React only changes CSS"]]
  ),
  question(
    ["컴포넌트를 순수하게 유지한다는 말의 뜻은?", "What does keeping a component pure mean?"],
    [["같은 입력이면 렌더 중 같은 결과를 내고 부수 효과를 만들지 않는다", "The same input renders the same output, with no side effects during render"], ["항상 상태를 사용하지 않는다", "It never uses state at all"], ["항상 클래스여야 한다", "It must always be a class"], ["항상 비동기여야 한다", "It must always be asynchronous"]]
  ),
];

/** LV.2 prop-pair — Props */
const propPairQuiz: readonly QuizQuestion[] = [
  question(
    ["props가 하는 일은?", "What do props do?"],
    [["부모가 자식에게 읽기 전용 값을 전달한다", "They pass read-only values from a parent to a child"], ["자식이 부모의 값을 직접 수정한다", "They let a child edit the parent's values directly"], ["전역 상태를 저장한다", "They store global state"], ["서버와 통신한다", "They talk to the server"]]
  ),
  question(
    ["자식 컴포넌트가 받은 props 객체의 값을 직접 바꾸려 한다. 올바른 판단은?", "A child tries to change a value directly on its received props object. Which judgement is correct?"],
    [["props는 읽기 전용이므로 자식이 직접 바꾸면 안 된다", "Props are read-only, so the child must not do this"], ["부모의 상태가 자동으로 바뀐다", "The parent's state updates automatically"], ["다음 렌더에 반영된다", "It applies on the next render"], ["아무 문제가 없다", "Nothing is wrong with it"]]
  ),
  question(
    ["자식에서 부모로 변화를 알리는 일반적인 방법은?", "How does a child usually tell its parent something changed?"],
    [["부모가 내려준 콜백 함수를 호출한다", "It calls a callback function the parent passed down"], ["부모의 변수를 직접 바꾼다", "It edits the parent's variable directly"], ["전역 변수를 수정한다", "It mutates a global variable"], ["페이지를 새로고침한다", "It reloads the page"]]
  ),
  question(
    ["여는 태그와 닫는 태그 사이의 내용을 받는 특별한 prop은?", "Which special prop receives the content between the tags?"],
    ["children", "content", "slot", "inner"]
  ),
  question(
    ["prop을 여러 단계 아래로 계속 내려보내는 문제를 부르는 말은?", "What is passing a prop down through many layers called?"],
    [["프롭 드릴링", "Prop drilling"], ["리프팅", "Lifting"], ["메모이제이션", "Memoization"], ["하이드레이션", "Hydration"]]
  ),
  question(
    ["여러 자식이 같은 값을 써야 할 때 권장되는 방법은?", "What is recommended when several children need the same value?"],
    [["공통 부모로 상태를 끌어올린다", "Lift the state up to their common parent"], ["각자 복사해서 따로 관리한다", "Copy it into each child separately"], ["전역 변수에 넣는다", "Put it in a global variable"], ["DOM에서 읽는다", "Read it from the DOM"]]
  ),
  question(
    ["prop이 전달되지 않았을 때 쓸 값을 정하는 방법은?", "How do you define a value used when a prop is not passed?"],
    [["구조 분해에서 기본값을 지정한다", "Give it a default in the destructuring"], ["컴포넌트 밖에서 전역으로 정한다", "Define it globally outside the component"], ["렌더 중에 상태로 저장한다", "Store it in state during render"], ["기본값은 지정할 수 없다", "Defaults are not possible"]]
  ),
  question(
    ["Compiler 없이 React.memo의 기본 비교를 쓴다. 다른 props는 같은데 매번 새 onClick 함수를 전달하면 렌더 생략에 어떤 영향이 있을까?", "Without React Compiler, a child uses React.memo's default comparison. Other props are unchanged, but onClick is a new function each render. How can this affect skipping renders?"],
    [["함수 참조가 달라 props가 변경된 것으로 비교된다", "The different function reference makes that prop compare as changed"], ["함수는 prop으로 전달할 수 없다", "Functions cannot be passed as props"], ["함수가 자동으로 비동기가 된다", "The function automatically becomes asynchronous"], ["자식이 부모 함수를 수정한다", "The child rewrites the parent's function"]]
  ),
  question(
    ["TypeScript 프로젝트에서 컴포넌트의 props 형태를 명시하고 타입 검사하려면?", "In a TypeScript project, how can you specify and type-check a component's props shape?"],
    [["타입 정의로 props 인터페이스를 선언한다", "Declare a typed props interface"], ["주석만 남긴다", "Leave only a comment"], ["변수 이름을 길게 짓는다", "Use very long variable names"], ["문서화하지 않는다", "Do not document it"]]
  ),
  question(
    ["props가 너무 많아졌을 때 고려할 것은?", "What should you consider when a component takes too many props?"],
    [["컴포넌트를 나누거나 관련 값을 객체로 묶는다", "Split the component, or group related values into one object"], ["props를 전역 변수로 바꾼다", "Convert the props into globals"], ["모두 선택적으로 만든다", "Make them all optional"], ["순서를 알파벳으로 정렬한다", "Sort them alphabetically"]]
  ),
];

/** LV.3 component-weaver — State */
const componentWeaverQuiz: readonly QuizQuestion[] = [
  question(
    ["state를 가장 잘 설명한 것은?", "Which best describes state?"],
    [["컴포넌트가 기억하며 바뀌면 다시 렌더링되는 값", "Data a component remembers that re-renders it when changed"], ["부모가 내려주는 읽기 전용 값", "A read-only value passed by the parent"], ["CSS 클래스 이름", "A CSS class name"], ["서버의 응답 코드", "The server's status code"]]
  ),
  question(
    ["함수 컴포넌트에서 상태를 선언하는 훅은?", "Which hook declares state in a function component?"],
    ["useState", "useEffect", "useRef", "useMemo"]
  ),
  question(
    ["let [count, setCount] = useState(0)인 렌더의 클릭 핸들러에서 count = 1만 실행했다. 다른 갱신은 없을 때 결과는?", "A render declares let [count, setCount] = useState(0). Its click handler only runs count = 1, with no other updates. What happens?"],
    [["지역 변수만 바뀌며 React 상태 갱신을 요청하지 않는다", "Only the local binding changes; no React state update is requested"], ["setter 없이도 화면이 즉시 갱신된다", "The screen updates immediately without a setter"], ["let 변수에 대입했으므로 반드시 예외가 발생한다", "Assigning to a let binding must throw"], ["다음 렌더의 상태가 자동으로 1이 된다", "The next render's state automatically becomes 1"]]
  ),
  question(
    ["한 클릭에서 증가를 세 번 큐에 넣어 모두 누적하려 한다. 이전 상태를 기준으로 갱신하는 방법은?", "One click queues three increments that must all accumulate. How should each update use the previous state?"],
    [["갱신 함수를 전달한다", "Pass an updater function"], ["현재 변수를 직접 더한다", "Add to the current variable directly"], ["setTimeout으로 지연시킨다", "Delay it with setTimeout"], ["상태를 두 개로 나눈다", "Split it into two states"]]
  ),
  question(
    ["한 클릭 핸들러의 여러 상태 갱신을 처리한 뒤 화면을 갱신하는 묶음 처리는?", "What is grouping several state updates from one click handler before updating the screen called?"],
    [["배칭", "Batching"], ["하이드레이션", "Hydration"], ["리컨실리에이션", "Reconciliation"], ["서스펜스", "Suspense"]]
  ),
  question(
    ["배열 상태에 항목을 추가하는 올바른 방법은?", "What is the correct way to add an item to array state?"],
    [["새 배열을 만들어 설정한다", "Create a new array and set it"], ["push로 기존 배열을 바꾼다", "Mutate the existing array with push"], ["index로 직접 대입한다", "Assign by index directly"], ["length를 늘린다", "Increase its length"]]
  ),
  question(
    ["firstName과 lastName으로 fullName을 계산할 수 있다. 별도 fullName 상태를 매번 맞추는 대신 권장할 방식은?", "fullName can be computed from firstName and lastName. What is recommended instead of keeping a separate fullName state in sync?"],
    [["두 값이 어긋날 수 있어 렌더 중 계산하는 편이 낫다", "The two can fall out of sync; computing during render is safer"], ["렌더가 빨라진다", "Rendering gets faster"], ["코드가 짧아진다", "The code gets shorter"], ["문제가 없다", "Nothing is wrong"]]
  ),
  question(
    ["두 형제 입력이 항상 같은 값을 보여야 한다. 이 화면 안에서 상태를 함께 관리할 위치는?", "Two sibling inputs must always show the same value. Where should their shared state live within this screen?"],
    [["가장 가까운 공통 부모", "In their nearest common parent"], ["각 컴포넌트 안에 복사", "Copied inside each component"], ["항상 전역 저장소", "Always in a global store"], ["DOM 속성", "In a DOM attribute"]]
  ),
  question(
    ["useState(colorProp)만 사용하고 동기화 코드는 없다. 같은 컴포넌트의 colorProp이 나중에 바뀌면?", "A component only uses useState(colorProp), with no synchronization code. Later colorProp changes on the same component instance. What happens?"],
    [["새 prop이 초기 상태를 자동으로 다시 설정하지 않는다", "The new prop does not automatically reset the initial state"], ["모든 렌더가 멈춘다", "All rendering stops"], ["상태의 타입이 자동으로 바뀐다", "The state's type automatically changes"], ["prop이 바뀔 때마다 useState가 상태를 초기화한다", "useState initializes state again on every prop change"]]
  ),
  question(
    ["상태가 복잡한 전이 규칙을 가질 때 알맞은 훅은?", "Which hook fits state with complex transition rules?"],
    ["useReducer", "useRef", "useId", "useContext"]
  ),
];

// COD-497: React 19 synchronous components. Official references are mapped per
// stable question number in reactAudit.ts; later levels retain their own scope.
const componentExplanations: readonly (readonly [string, string])[] = [
  ["컴포넌트는 UI의 역할을 나누고 여러 곳에서 조합해 쓰는 단위입니다. 데이터 조회나 서버 실행 자체를 뜻하지 않습니다.", "A component is a composable unit of UI responsibility. Querying data or running a server does not define the concept."],
  ["문자열과 숫자도 렌더링 가능한 React 값입니다. 반환값이 JSX 요소와 null로만 제한되지는 않습니다. 이 문항은 동기 함수 컴포넌트를 다룹니다.", "Strings and numbers are also renderable React values; returns are not limited to JSX elements and null. This question concerns synchronous function components."],
  ["JSX에서 Profile은 자바스크립트의 컴포넌트 참조이고 profile은 태그 이름입니다. 함수 선언만으로 소문자 태그가 그 함수를 호출하지는 않습니다.", "In JSX, Profile refers to a JavaScript component while profile names a tag. Declaring a function does not make the lowercase tag call it."],
  ["React DOM의 JSX에서는 CSS 클래스에 className을 사용합니다. 문자열 값은 HTML의 class에 해당하는 역할을 합니다.", "React DOM JSX uses className for CSS classes. Its string value serves the role of HTML's class attribute."],
  ["Fragment는 형제 요소를 묶으면서 추가 DOM 요소를 만들지 않습니다. span은 DOM 요소를 하나 더 만들고, 문자열로 합치면 요소 구조가 사라집니다.", "A Fragment groups sibling elements without adding a DOM element. A span adds an element, and joining strings loses the element structure."],
  ["역할을 나누면 재사용과 독립적인 이해가 쉬워집니다. 컴포넌트를 나누는 것만으로 렌더 속도나 번들 크기가 항상 개선되는 것은 아닙니다.", "Separating responsibilities helps reuse and independent understanding. Splitting components alone does not guarantee faster rendering or a smaller bundle."],
  ["JSX의 중괄호는 자바스크립트 식을 평가한 값을 삽입합니다. {value}는 문자열 보간 문법이나 템플릿 엔진 표기와 구분합니다.", "JSX braces insert the evaluated value of a JavaScript expression. {value} differs from string interpolation and template-engine syntax."],
  ["null은 아무 내용도 렌더링하지 않습니다. 0은 숫자 0으로 표시되고, 일반 객체는 유효한 자식이 아니며, '<hidden />' 문자열은 글자로 표시됩니다. 빈 문자열이나 false도 아무 내용을 표시하지 않아 이 문항의 오답으로 쓰지 않았습니다.", "null renders no content. 0 displays the number, a plain object is not a valid child, and the '<hidden />' string displays text. An empty string or false also displays no content, so neither is used as a distractor here."],
  ["렌더 단계는 다음 UI를 계산하고, 커밋 단계는 필요한 DOM 변경을 적용합니다. 컴포넌트가 다시 실행됐다는 사실만으로 동일한 텍스트 DOM을 다시 써야 하는 것은 아닙니다.", "Rendering calculates the next UI; committing applies necessary DOM changes. Running a component again does not require rewriting an unchanged text DOM node."],
  ["렌더 중에는 입력을 읽어 결과를 계산하고 기존 외부 값을 바꾸지 않습니다. 순수한 렌더는 상태나 이벤트 처리의 사용 자체를 금지하지 않습니다.", "During render, read inputs and calculate output without mutating existing external values. Pure rendering does not prohibit state or event handlers themselves."],
];
const propExplanations: readonly (readonly [string, string])[] = [
  ["부모는 자식에게 props로 값을 전달합니다. 자식은 이를 현재 렌더의 입력으로 읽고 직접 변경하지 않습니다.", "Parents pass values to children through props. Children read them as inputs for the current render and do not mutate them."],
  ["읽기 전용은 props를 직접 변경하지 말아야 한다는 규칙입니다. 모든 객체가 항상 런타임에서 동결된다는 뜻은 아니며, 변경이 필요하면 새 props를 전달하도록 설계합니다.", "Read-only is the rule against mutating props. It does not mean every object is always frozen at runtime; design changes by passing new props."],
  ["부모가 내려준 콜백을 호출하면 부모가 소유한 상태를 부모 쪽에서 갱신할 수 있습니다. 자식이 부모 변수를 직접 바꾸는 방식과 구분합니다.", "Calling a supplied callback lets the parent update the state it owns. This differs from a child directly mutating a parent's variable."],
  ["중첩된 JSX는 바깥 컴포넌트의 children prop으로 전달됩니다. 자식 컴포넌트는 이를 원하는 위치에 렌더링할 수 있습니다.", "Nested JSX is passed as the enclosing component's children prop. The component can render it where needed."],
  ["중간 컴포넌트가 직접 쓰지 않는 값까지 깊은 자식에게 계속 전달하는 상황을 prop drilling이라고 부릅니다.", "Passing values through intermediate components to deeper children, even when the intermediates do not use them, is called prop drilling."],
  ["여러 자식이 같은 상태를 함께 바꿔야 하면 공통 부모가 상태를 소유하고 값과 콜백을 전달할 수 있습니다. 각각 독립적으로 복사하면 값이 어긋날 수 있습니다.", "When children must coordinate the same state, a common parent can own it and pass values and callbacks. Independent copies can diverge."],
  ["함수 매개변수의 구조 분해 기본값은 prop이 없거나 undefined일 때 적용됩니다. null이나 0이 명시적으로 전달되면 그 값을 그대로 받습니다.", "A destructured parameter default applies when a prop is absent or undefined. Explicit null or 0 is retained."],
  ["memo의 기본 비교는 각 prop에 Object.is를 사용합니다. 새 함수 객체는 참조가 달라 비교 결과가 다릅니다. memo는 최적화 수단이며 모든 렌더를 막는 보장은 아닙니다.", "memo's default comparison uses Object.is for each prop. A new function object has a different reference. memo is an optimization, not a guarantee against every render."],
  ["TypeScript의 interface나 type으로 props의 구조를 선언하면 정적 타입 검사와 입력 형태 문서화에 활용할 수 있습니다. 주석만으로 타입 검사가 생기지는 않습니다.", "A TypeScript interface or type can describe props for static checking and documentation. Comments alone do not provide type checking."],
  ["여러 책임이 한 컴포넌트에 섞였는지 확인하고, 의미상 관련된 입력을 묶거나 역할을 나누는 방안을 고려합니다. props 개수만으로 모든 값을 전역으로 옮기지는 않습니다.", "Check whether one component mixes responsibilities, and consider grouping related inputs or separating roles. A prop count alone is not a reason to move everything into globals."],
];
const reactQuiz: readonly (readonly QuizQuestion[])[] = [
  stateSproutQuiz.map((question, index) => ({ ...question, explanation: text(...componentExplanations[index]) })),
  propPairQuiz.map((question, index) => ({ ...question, explanation: text(...propExplanations[index]) })),
  componentWeaverQuiz.map((question, index) => ({ ...question, explanation: text(...advancedReactExplanations[0][index]) })),
  hookConductorQuiz.map((question, index) => ({ ...question, explanation: text(...advancedReactExplanations[1][index]) })),
  componentArchitectQuiz.map((question, index) => ({ ...question, explanation: text(...advancedReactExplanations[2][index]) })),
];

export default reactQuiz;
