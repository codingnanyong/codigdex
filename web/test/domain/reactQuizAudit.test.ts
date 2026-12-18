// @vitest-environment happy-dom
import { act, createElement as el, Fragment, memo, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { loadQuizPack, validateQuizPack } from "@codigdex/quiz-content";
import { monstersForCareerRegion } from "@codigdex/game-content/domain/careerRegionMonsters";
import { REACT_LV12_AUDIT } from "../../../packages/quiz-content/src/sources/career/reactAudit";

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
it("revisions 20 reviewed questions while preserving counts, levels and required/tag contracts", async () => {
  const stages = monstersForCareerRegion("react").slice(0, 2);
  expect(REACT_LV12_AUDIT.questions).toHaveLength(20);
  for (const stage of stages) {
    const pack = await loadQuizPack(stage.quizPackId);
    expect(validateQuizPack(pack)).toEqual([]);
    expect(pack.descriptor.version).toBe(2);
    expect(pack.descriptor.stageId).toBe(stage.id);
    expect(pack.questions.map(question => question.id)).toEqual(Array.from({ length: 10 }, (_, index) => `${pack.descriptor.id}.q${String(index + 1).padStart(2, "0")}`));
    for (const [index, question] of pack.questions.entries()) {
      expect(question.required).toBeUndefined();
      expect(question.tags).toEqual(["career:react", stage.id]);
      expect(question.difficulty).toBe(stage.level);
      expect(question.explanation?.ko.trim()).toBeTruthy(); expect(question.explanation?.en.trim()).toBeTruthy();
      expect(REACT_LV12_AUDIT.questions.find(([id, number]) => id === stage.id && number === index + 1)?.[3].every(url => url.startsWith("https://react.dev/"))).toBe(true);
    }
  }
});
it("reproduces renderable string/zero and empty null/false/string returns", () => {
  const literal = (value: ReactNode) => renderToStaticMarkup(el(() => value));
  expect(literal("Ready")).toBe("Ready"); expect(literal(0)).toBe("0");
  expect(literal(null)).toBe(""); expect(literal(false)).toBe(""); expect(literal("")).toBe("");
  expect(literal("<hidden />")).toBe("&lt;hidden /&gt;");
  expect(() => literal({ hidden: true } as unknown as ReactNode)).toThrow(/Objects are not valid/);
  expect(renderToStaticMarkup(el(Fragment, null, el("h1", null, "A"), el("p", null, "B")))).toBe("<h1>A</h1><p>B</p>");
});
it("distinguishes intrinsic JSX names and absent/undefined defaults from null/zero", () => {
  let calls = 0;
  function Profile() { calls++; return el("p", null, "profile"); }
  expect(renderToStaticMarkup(el("profile"))).toBe("<profile></profile>"); expect(calls).toBe(0);
  expect(renderToStaticMarkup(el(Profile))).toBe("<p>profile</p>"); expect(calls).toBe(1);
  function Badge({ size = 20 }: { size?: number | null }) { return el("span", null, String(size)); }
  expect(renderToStaticMarkup(el(Badge, {}))).toBe("<span>20</span>");
  expect(renderToStaticMarkup(el(Badge, { size: undefined }))).toBe("<span>20</span>");
  expect(renderToStaticMarkup(el(Badge, { size: null }))).toBe("<span>null</span>");
  expect(renderToStaticMarkup(el(Badge, { size: 0 }))).toBe("<span>0</span>");
});
it("rerenders a function without rewriting its unchanged text DOM", async () => {
  const host = document.createElement("div"), root = createRoot(host); let calls = 0;
  function Heading({ name }: { name: string }) { calls++; return el("h1", null, name); }
  try {
    await act(async () => root.render(el(Heading, { name: "Nari" })));
    const heading = host.firstChild;
    const observer = new MutationObserver(() => {}); observer.observe(host, { childList: true, subtree: true, characterData: true });
    await act(async () => root.render(el(Heading, { name: "Nari" })));
    expect(calls).toBe(2); expect(host.firstChild).toBe(heading); expect(observer.takeRecords()).toEqual([]);
    observer.disconnect();
  } finally { await act(async () => root.unmount()); }
});
it("uses function reference equality in default memo comparison without Compiler", async () => {
  const host = document.createElement("div"), root = createRoot(host); let calls = 0;
  const Button = memo(function Button({ onClick }: { onClick: () => void }) { calls++; return el("button", { onClick }, "Save"); });
  const stable = () => {};
  try {
    await act(async () => root.render(el(Button, { onClick: stable })));
    await act(async () => root.render(el(Button, { onClick: stable })));
    expect(calls).toBe(1);
    await act(async () => root.render(el(Button, { onClick: () => {} })));
    expect(calls).toBe(2);
  } finally { await act(async () => root.unmount()); }
});
