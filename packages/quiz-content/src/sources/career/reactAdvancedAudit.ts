import hookConductorQuiz from "./reactHookBoundaries";
import componentArchitectQuiz from "./reactArchitect";
import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";

function authoredExplanations(questions: readonly QuizQuestion[]) {
  return questions.map(question => {
    if (!question.explanation) throw new Error("Reviewed React scenarios require bilingual explanations");
    return [question.explanation.ko, question.explanation.en] as const;
  });
}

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
    ["hook-conductor", 1, "Extracted timer subscriptions still need symmetric cleanup across remounts.", [learn("reusing-logic-with-custom-hooks"), reference("useEffect")]],
    ["hook-conductor", 2, "Scope to useState/useEffect; the special use API has conditional/loop exceptions.", ["https://react.dev/reference/rules/rules-of-hooks"]],
    ["hook-conductor", 3, "A newly created object dependency causes reconnection; construct it in the Effect and depend on roomId.", [learn("removing-effect-dependencies")]],
    ["hook-conductor", 4, "Effects synchronize external systems after commit, not necessarily after paint.", [reference("useEffect")]],
    ["hook-conductor", 5, "Empty dependencies do not guarantee one lifetime setup: development Strict Mode and remounts repeat setup.", [reference("useEffect")]],
    ["hook-conductor", 6, "Cleanup runs before changed-dependency setup and at unmount, also in development checks.", [reference("useEffect")]],
    ["hook-conductor", 7, "Missing roomId can leave a stale connection; runtime syntax errors are not required.", [reference("useEffect")]],
    ["hook-conductor", 8, "useMemo caches a calculation by dependencies as an optimization, not durable semantic state.", [reference("useMemo")]],
    ["hook-conductor", 9, "Updating ref.current does not request a render.", [reference("useRef")]],
    ["hook-conductor", 10, "Custom Hooks share logic, not a single shared state instance.", [learn("reusing-logic-with-custom-hooks")]],
    ["component-architect", 1, "Plan stable identity and verify draft ownership across list mutations.", [learn("rendering-lists")]],
    ["component-architect", 2, "Preserve UI identity across temporary-to-server ID transitions.", [learn("rendering-lists")]],
    ["component-architect", 3, "Index-keyed editing state can follow positions rather than task identities.", [learn("rendering-lists"), learn("preserving-and-resetting-state")]],
    ["component-architect", 4, "Explicitly different random keys remount items and reset local state.", [learn("rendering-lists")]],
    ["component-architect", 5, "A deliberate key change can reset a form's state.", [learn("preserving-and-resetting-state")]],
    ["component-architect", 6, "The directly mapped sibling owns the key, not its internal child.", [learn("rendering-lists")]],
    ["component-architect", 7, "State preservation depends on type, position, and key; verify a root-type transition.", [learn("preserving-and-resetting-state"), learn("render-and-commit")]],
    ["component-architect", 8, "memo is an optimization, not a render guarantee; state/context still update the child.", [reference("memo")]],
    ["component-architect", 9, "Choose measured optimization within latency and memory budgets.", [reference("memo"), reference("useMemo")]],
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
  authoredExplanations(hookConductorQuiz),
  authoredExplanations(componentArchitectQuiz),
];
