// @vitest-environment happy-dom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { LearningLesson } from "@codigdex/quiz-content/progression";
import { useLearningLesson } from "./useLearningLesson";

const content = vi.hoisted(() => ({ load: vi.fn<(id: string) => Promise<LearningLesson>>() }));
vi.mock("@codigdex/quiz-content/progression", () => ({ loadProgressionLesson: content.load }));

let root: Root;
let host: HTMLDivElement;
const lesson = (label: string): LearningLesson => ({
  goal: { ko: label, en: label }, explanation: { ko: label, en: label },
  example: label, source: "https://example.com", questions: [],
});

function Workshop({ stage }: { stage?: string }) {
  const state = useLearningLesson(stage);
  return <button onClick={state.retry}>
    {state.failed ? "failed" : state.lesson?.goal.en ?? (state.loading ? "loading" : "none")}
  </button>;
}

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  content.load.mockReset();
  host = document.createElement("div");
  root = createRoot(host);
});

afterEach(async () => {
  await act(async () => root.unmount());
  vi.unstubAllGlobals();
});

it("rejects a late lesson after navigation to another level", async () => {
  const resolve = new Map<string, (value: LearningLesson) => void>();
  content.load.mockImplementation(id => new Promise(done => resolve.set(id, done)));
  await act(async () => root.render(<Workshop stage="level1" />));
  await act(async () => root.render(<Workshop stage="level2" />));
  await act(async () => resolve.get("level2")!(lesson("APPLY")));
  await act(async () => resolve.get("level1")!(lesson("RECOGNIZE")));
  expect(host.textContent).toBe("APPLY");
});

it("can retry a failed chunk without keeping the previous error", async () => {
  content.load.mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce(lesson("RECOVERED"));
  await act(async () => root.render(<Workshop stage="level3" />));
  expect(host.textContent).toBe("failed");
  await act(async () => host.querySelector("button")!.click());
  expect(host.textContent).toBe("RECOVERED");
  expect(content.load).toHaveBeenCalledTimes(2);
});

it("does not request progressive material for a screen outside this curriculum", async () => {
  await act(async () => root.render(<Workshop />));
  expect(content.load).not.toHaveBeenCalled();
  expect(host.textContent).toBe("none");
});
