// @vitest-environment happy-dom
import { act, createElement as el, StrictMode, useEffect, useRef, useState, version } from "react";
import { createRoot } from "react-dom/client";
import { expect, it } from "vitest";
import { loadQuizPack, validateQuizPack } from "@codigdex/quiz-content";
import { monstersForCareerRegion } from "@codigdex/game-content/domain/careerRegionMonsters";
import { advancedReactExplanations, REACT_LV35_AUDIT } from "../../../packages/quiz-content/src/sources/career/reactAdvancedAudit";
import { ReviewStore, questionSignature } from "@/lib/learning/reviewStore";
import { resolveReviewContent } from "@/lib/learning/reviewContent";

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

it("revisions 30 reviewed questions while preserving levels, tags and optional requirements", async () => {
  expect(REACT_LV35_AUDIT.questions).toHaveLength(30);
  expect(version).toBe(REACT_LV35_AUDIT.reactVersion);
  const stages = monstersForCareerRegion("react").slice(2);
  expect(advancedReactExplanations).toHaveLength(stages.length);
  for (const [groupIndex, stage] of stages.entries()) {
    const pack = await loadQuizPack(stage.quizPackId);
    expect(validateQuizPack(pack)).toEqual([]);
    expect(pack.questions).toHaveLength(10);
    const explanations = advancedReactExplanations[groupIndex];
    expect(explanations).toHaveLength(pack.questions.length);
    for (const [index, question] of pack.questions.entries()) {
      expect(question.id).toBe(`${pack.descriptor.id}.q${String(index + 1).padStart(2, "0")}`);
      expect(question.tags).toEqual(["career:react", stage.id]);
      expect(question.difficulty).toBe(stage.level);
      expect(question.required).toBeUndefined();
      expect(question.explanation?.ko).toBeTruthy();
      expect(question.explanation?.en).toBeTruthy();
      expect(question.explanation).toEqual({ ko: explanations[index][0], en: explanations[index][1] });
      expect(REACT_LV35_AUDIT.questions.find(([id, number]) =>
        id === stage.id && number === index + 1)?.[3].length).toBeGreaterThan(0);
    }
  }
});

it("distinguishes local assignment, queued updaters and prop initializers on React 19.2.3", async () => {
  const host = document.createElement("div"), root = createRoot(host);
  let assign = () => {}, increment = () => {};
  function Counter({ initial }: { initial: number }) {
    // Deliberately use let to reproduce the audited question, not const reassignment.
    // eslint-disable-next-line prefer-const -- reproduce the question's exact let destructuring.
    let [count, setCount] = useState(initial);
    assign = () => { count = 99; };
    increment = () => { setCount(c => c + 1); setCount(c => c + 1); setCount(c => c + 1); };
    return el("p", null, count);
  }
  try {
    await act(async () => root.render(el(Counter, { initial: 0 })));
    await act(async () => assign());
    expect(host.textContent).toBe("0");
    await act(async () => root.render(el(Counter, { initial: 40 })));
    expect(host.textContent).toBe("0");
    await act(async () => increment());
    expect(host.textContent).toBe("3");
  } finally { await act(async () => root.unmount()); }
});

it("reproduces Strict Mode setup/cleanup, stable empty deps, remounts and non-rendering refs", async () => {
  const host = document.createElement("div"), root = createRoot(host);
  const lifecycle: string[] = [];
  let changeRef = () => {};
  function Probe() {
    const value = useRef(0);
    changeRef = () => { value.current++; };
    useEffect(() => { lifecycle.push("setup"); return () => { lifecycle.push("cleanup"); }; }, []);
    return el("p", null, value.current);
  }
  try {
    await act(async () => root.render(el(StrictMode, null, el(Probe, { key: "a" }))));
    expect(lifecycle).toEqual(["setup", "cleanup", "setup"]);
    await act(async () => changeRef());
    expect(host.textContent).toBe("0");
    await act(async () => root.render(el(StrictMode, null, el(Probe, { key: "a" }))));
    expect(host.textContent).toBe("1");
    expect(lifecycle).toHaveLength(3);
    await act(async () => root.render(el(StrictMode, null, el(Probe, { key: "b" }))));
    expect(host.textContent).toBe("0");
    expect(lifecycle.filter(item => item === "setup")).toHaveLength(4);
  } finally { await act(async () => root.unmount()); }
  expect(lifecycle.at(-1)).toBe("cleanup");
});

it("keeps state with task IDs while index keys move it to a different task", async () => {
  const host = document.createElement("div"), root = createRoot(host);
  function Row({ id }: { id: string }) {
    const [initialId] = useState(id);
    return el("p", null, `${id}:${initialId}`);
  }
  const list = (ids: string[], indices: boolean) =>
    el("div", null, ids.map((id, i) => el(Row, { key: indices ? i : id, id })));
  try {
    await act(async () => root.render(list(["a", "b"], false)));
    await act(async () => root.render(list(["b", "a"], false)));
    expect(host.textContent).toBe("b:ba:a");
    await act(async () => root.render(list(["a", "b"], true)));
    await act(async () => root.render(list(["b", "a"], true)));
    expect(host.textContent).toBe("b:aa:b");
  } finally { await act(async () => root.unmount()); }
});

it("flags an existing mistake as changed and resolves its reviewed wording without changing the save", async () => {
  const stage = monstersForCareerRegion("react")[2], pack = await loadQuizPack(stage.quizPackId);
  const current = pack.questions[2];
  const original = { ...current, prompt: {
    ko: "상태 값을 직접 대입해 바꾸면?", en: "What happens if you assign to the state variable directly?",
  } };
  const values = new Map([["codigdex:save:v3", "preserve-this-save"]]);
  const store = new ReviewStore({ getItem: key => values.get(key) ?? null, setItem: (key, value) => { values.set(key, value); } });
  store.recordWrong(stage.id, pack.descriptor, original);
  const result = await resolveReviewContent(store.snapshot().entries[0]);
  expect(result.status).toBe("changed");
  expect(questionSignature(current)).not.toBe(questionSignature(original));
  expect(values.get("codigdex:save:v3")).toBe("preserve-this-save");
});
