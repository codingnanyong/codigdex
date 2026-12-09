/** COD-510: verified against React 19.2.3; live react.dev may describe later 19.x.
 * Stable q01–q10 order, tags, difficulty and grading contracts are unchanged.
 * Original prompts: git show c9c788e:packages/quiz-content/src/sources/career/react.ts
 */
const learn = (path: string) => `https://react.dev/learn/${path}`;
const reference = (path: string) => `https://react.dev/reference/react/${path}`;

export const REACT_LV35_AUDIT = {
  baseCommit: "c9c788e7f53e3bb3ac133ceb767a577d356767fd",
  reactVersion: "19.2.3",
  verifiedOn: "2026-12-08",
  scope: "30 logical bilingual questions; state, Hooks and keys. memo without Compiler; useState/useEffect rules exclude the special use API.",
  questions: [
    ["component-weaver", 1, "State persists between renders; setters request renders and identical values may bail out.", [reference("useState")]],
    ["component-weaver", 2, "useState is the state declaration among the four choices.", [reference("useState")]],
    ["component-weaver", 3, "Explicit let binding distinguishes local reassignment from const assignment errors and setter requests.", [learn("state-as-a-snapshot")]],
    ["component-weaver", 4, "Queued updater functions each receive the preceding pending state.", [learn("queueing-a-series-of-state-updates")]],
    ["component-weaver", 5, "Batching groups updates; this does not promise a delayed update in every API context.", [learn("queueing-a-series-of-state-updates")]],
    ["component-weaver", 6, "Replace array state rather than mutating its existing array.", [learn("updating-arrays-in-state")]],
    ["component-weaver", 7, "A derivable full name avoids redundant state and synchronization.", [learn("choosing-the-state-structure")]],
    ["component-weaver", 8, "Sibling coordination uses their nearest common parent in this screen.", [learn("sharing-state-between-components")]],
    ["component-weaver", 9, "Initializer is ignored on later renders of the same instance; intentional uncontrolled initial props remain valid.", [reference("useState"), learn("choosing-the-state-structure")]],
    ["component-weaver", 10, "A reducer centralizes complex state transitions without making it mandatory.", [reference("useReducer")]],
    ["hook-conductor", 1, "Hooks expose React features and reusable stateful logic.", [learn("reusing-logic-with-custom-hooks")]],
    ["hook-conductor", 2, "Scope to useState/useEffect; the special use API has conditional/loop exceptions.", ["https://react.dev/reference/rules/rules-of-hooks"]],
    ["hook-conductor", 3, "Conditional useState changes call ordering, not JavaScript syntax.", ["https://react.dev/reference/rules/rules-of-hooks"]],
    ["hook-conductor", 4, "Effects synchronize external systems after commit, not necessarily after paint.", [reference("useEffect")]],
    ["hook-conductor", 5, "Empty dependencies do not guarantee one lifetime setup: development Strict Mode and remounts repeat setup.", [reference("useEffect")]],
    ["hook-conductor", 6, "Cleanup runs before changed-dependency setup and at unmount, also in development checks.", [reference("useEffect")]],
    ["hook-conductor", 7, "Missing roomId can leave a stale connection; runtime syntax errors are not required.", [reference("useEffect")]],
    ["hook-conductor", 8, "useMemo caches a calculation by dependencies as an optimization, not durable semantic state.", [reference("useMemo")]],
    ["hook-conductor", 9, "Updating ref.current does not request a render.", [reference("useRef")]],
    ["hook-conductor", 10, "Custom Hooks share logic, not a single shared state instance.", [learn("reusing-logic-with-custom-hooks")]],
    ["component-architect", 1, "Keys identify siblings across insert/delete/reorder operations.", [learn("rendering-lists")]],
    ["component-architect", 2, "Reorderable tasks with duplicate names require stable IDs unique among siblings.", [learn("rendering-lists")]],
    ["component-architect", 3, "Index-keyed editing state can follow positions rather than task identities.", [learn("rendering-lists"), learn("preserving-and-resetting-state")]],
    ["component-architect", 4, "Explicitly different random keys remount items and reset local state.", [learn("rendering-lists")]],
    ["component-architect", 5, "A deliberate key change can reset a form's state.", [learn("preserving-and-resetting-state")]],
    ["component-architect", 6, "The directly mapped sibling owns the key, not its internal child.", [learn("rendering-lists")]],
    ["component-architect", 7, "Reconciliation names tree matching; rendering need not cause DOM writes.", [learn("preserving-and-resetting-state"), learn("render-and-commit")]],
    ["component-architect", 8, "memo is an optimization, not a render guarantee; state/context still update the child.", [reference("memo")]],
    ["component-architect", 9, "Memoization comparison and maintenance have costs; measure benefits.", [reference("memo"), reference("useMemo")]],
    ["component-architect", 10, "Profile to locate costly rendering before optimizing.", [reference("Profiler")]],
  ] as const,
};

export const advancedReactExplanations: readonly (readonly (readonly [string, string])[])[] = [
  [
    ["state는 렌더 사이에 유지됩니다. setter는 다음 렌더를 요청하지만 같은 값이면 React가 렌더를 생략할 수도 있습니다.", "State persists between renders. Its setter requests the next render, but React can skip rendering when the value is unchanged."],
    ["useState는 현재 상태와 setter를 반환합니다. useEffect는 외부 동기화, useRef는 렌더를 요청하지 않는 저장소, useMemo는 계산 캐시에 쓰입니다.", "useState returns the current state and a setter. useEffect synchronizes external systems, useRef stores without requesting renders, and useMemo caches calculations."],
    ["let 변수 대입은 지역 바인딩만 바꾸며 React 상태나 화면 갱신을 요청하지 않습니다. const로 선언했다면 재대입 오류가 나므로 선언 조건이 중요합니다.", "Assignment to a let variable only changes its local binding, without requesting a React state or screen update. Reassigning a const would throw, so the declaration matters."],
    ["setCount(c => c + 1)을 세 번 큐에 넣으면 각 함수가 앞선 결과를 받습니다. 같은 렌더의 count + 1을 세 번 전달하는 것과 다릅니다.", "Queueing setCount(c => c + 1) three times passes each updater the preceding result. This differs from passing count + 1 from the same render three times."],
    ["배칭은 여러 갱신을 묶어 처리하는 것입니다. 현재 핸들러가 읽는 상태는 그 렌더의 스냅샷이며 setter가 그 지역 값을 즉시 바꾸지는 않습니다.", "Batching processes multiple updates together. The current handler reads that render's snapshot; a setter does not immediately rewrite its local value."],
    ["setItems([...items, next])처럼 새 배열을 전달합니다. push나 인덱스 대입으로 기존 배열을 바꾸면 이전 렌더의 스냅샷까지 변경할 수 있습니다.", "Pass a new array, such as setItems([...items, next]). Mutating the existing array with push or index assignment can change snapshots used by earlier renders."],
    ["fullName을 렌더 중 계산하면 두 이름과 항상 일치합니다. 중복 상태는 어느 한쪽 갱신을 빠뜨릴 때 서로 어긋날 수 있습니다.", "Calculating fullName during render keeps it consistent with both names. Redundant state can diverge when one update is missed."],
    ["공통 부모가 하나의 상태를 소유하고 값과 콜백을 두 입력에 전달할 수 있습니다. 각 입력에 별도 복사하면 값이 어긋날 수 있습니다.", "A common parent can own one state and pass the value and callbacks to both inputs. Separate copies can drift apart."],
    ["useState의 초기 인수는 첫 렌더에 사용됩니다. 같은 인스턴스에서 prop이 바뀌어도 상태를 자동 재설정하지 않습니다. 초기값만 받고 독립적으로 편집하려는 설계라면 의도된 동작일 수 있습니다.", "The initial argument is used on the first render. A prop change on the same instance does not automatically reset state. This may be intentional for independently editable initial values."],
    ["useReducer는 action을 받아 다음 상태를 계산하는 reducer로 복잡한 전이를 모읍니다. 작은 상태에 반드시 사용해야 하는 것은 아닙니다.", "useReducer centralizes complex transitions in a reducer that computes state from actions. It is not mandatory for small state."],
  ],
  [
    ["훅은 함수 컴포넌트와 커스텀 훅에서 React 기능을 사용하고 재사용 가능한 로직을 구성하게 합니다. CSS 생성이나 서버 실행 자체를 뜻하지 않습니다.", "Hooks let function components and custom Hooks use React features and compose reusable logic. They do not mean CSS generation or server execution."],
    ["useState와 useEffect는 컴포넌트나 커스텀 훅의 최상위에서 호출합니다. 별도 API인 use에는 조건문·반복문 예외가 있어 모든 use 이름을 같은 규칙으로 설명하지 않습니다.", "Call useState and useEffect at the top level of components or custom Hooks. The separate use API has conditional and loop exceptions, so the rule is not applied indiscriminately."],
    ["React는 같은 컴포넌트의 훅 호출 순서로 상태를 연결합니다. 조건에 따라 useState 호출을 건너뛰면 이 순서가 달라집니다.", "React associates state with a component's Hook call order. Conditionally skipping useState changes that order."],
    ["useEffect는 커밋 후 연결이나 구독 같은 외부 시스템과 동기화합니다. 항상 브라우저가 화면을 그린 뒤 실행된다고 보장하지는 않습니다.", "useEffect synchronizes connections or subscriptions after commit. It is not guaranteed always to run after the browser paints."],
    ["빈 의존성 배열이면 보통 재렌더에서 setup을 반복하지 않습니다. 개발 Strict Mode는 setup→cleanup→setup을 점검하고, 실제 재마운트도 새 setup을 실행합니다.", "Empty dependencies avoid repeating setup on ordinary re-renders. Development Strict Mode checks setup→cleanup→setup, and an actual remount also runs a new setup."],
    ["cleanup은 구독 해제 등 setup을 되돌립니다. 의존성이 바뀌면 다음 setup 전에, 그리고 언마운트 때 실행되며 개발 점검에서도 호출될 수 있습니다.", "Cleanup undoes setup, such as unsubscribing. It runs before setup for changed dependencies and at unmount, and can also run during development checks."],
    ["읽는 roomId를 빠뜨리면 roomId만 바뀔 때 Effect가 다시 연결되지 않을 수 있습니다. 필요한 반응형 의존성을 포함하거나 로직을 재구성해야 합니다.", "Omitting roomId can prevent reconnection when only roomId changes. Include the required reactive dependency or restructure the logic."],
    ["useMemo는 의존성이 같을 때 계산 결과를 재사용하는 최적화입니다. React가 캐시를 버릴 수 있으므로 앱의 정확성을 캐시 유지에 의존시키지 않습니다.", "useMemo is an optimization that reuses a calculation when dependencies match. React may discard its cache, so correctness must not depend on retaining it."],
    ["ref.current를 바꿔도 React가 렌더를 요청하지 않습니다. 화면에 즉시 반영할 값은 상태로 관리하고, 렌더 중 ref를 읽고 쓰는 것은 피합니다.", "Changing ref.current does not request a render. Use state for values that must update the screen, and avoid reading or writing refs during render."],
    ["커스텀 훅은 use로 시작하는 이름으로 상태 로직을 재사용합니다. 두 컴포넌트에서 같은 훅을 호출해도 각각의 상태는 독립적입니다.", "Custom Hooks reuse stateful logic with names starting with use. Two components calling the same Hook still have independent state."],
  ],
  [
    ["key는 형제 사이에서 항목을 식별합니다. 목록의 삽입·삭제·재정렬에서 이전 항목과 연결하며, key 자체가 정렬이나 스타일을 수행하지는 않습니다.", "A key identifies an item among siblings across insertion, deletion and reordering. It does not itself sort or style the list."],
    ["항목의 안정적인 ID는 순서나 표시 이름이 바뀌어도 같은 항목을 가리킵니다. key는 형제 사이에서 고유하면 되며 앱 전체에서 고유할 필요는 없습니다.", "A stable item ID keeps identifying the item when order or display names change. Keys must be unique among siblings, not throughout the app."],
    ["인덱스 key는 항목 대신 위치를 식별합니다. 재정렬하면 편집 상태가 원래 작업이 아닌 같은 위치의 다른 작업에 연결될 수 있습니다.", "An index key identifies a position rather than an item. After reordering, editing state can attach to the different task now at that position."],
    ["이전과 다른 key면 React는 다른 항목으로 취급합니다. 매번 새로 마운트되어 내부 상태와 입력을 잃을 수 있습니다.", "A different key tells React this is a different item. Remounting can lose its local state and input."],
    ["폼이나 대화 상대가 바뀔 때 key를 바꾸면 이전 인스턴스의 상태를 버리고 새 상태로 시작할 수 있습니다. 단순 스타일 변경에는 필요하지 않습니다.", "Changing a key can discard the old instance's state, such as when switching forms or chat recipients. It is unnecessary for a simple style change."],
    ["map이 직접 반환하는 최상위 형제 요소에 key를 둡니다. 그 요소 안의 자식에만 key를 주어도 바깥 형제를 구분하지 못합니다.", "Put the key on the outer sibling directly returned by map. A key only on its internal child does not identify the outer siblings."],
    ["리컨실리에이션은 이전과 다음 트리의 정체성을 맞추는 과정입니다. 하이드레이션은 서버 HTML에 연결하는 과정이고 배칭은 상태 갱신을 묶는 것입니다.", "Reconciliation matches identities in the previous and next trees. Hydration attaches to server HTML; batching groups state updates."],
    ["memo는 props 비교로 재렌더 생략을 시도하는 최적화입니다. 자식 자신의 상태나 읽는 context가 바뀌면 렌더될 수 있으며 절대적인 생략 보장은 아닙니다.", "memo attempts to skip rendering by comparing props. The child's own state or consumed context can still trigger renders; skipping is not guaranteed."],
    ["메모이제이션에는 비교·캐시·코드 관리 비용이 있습니다. 계산이 저렴하거나 props가 매번 달라지면 이득이 작을 수 있으므로 측정합니다.", "Memoization costs comparison, caching and code maintenance. Cheap work or always-changing props may offer little benefit, so measure first."],
    ["React DevTools나 Profiler로 느린 렌더를 확인하고 원인을 개선합니다. 실제 사용자 동작을 측정하지 않고 모든 곳에 memo를 붙이지 않습니다.", "Use React DevTools or Profiler to locate slow rendering and address its cause. Do not apply memo everywhere without measuring actual interactions."],
  ],
];
