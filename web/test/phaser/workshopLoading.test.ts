// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { gameQAPresets } from "@codigdex/game-content/domain/qaPresets";
import { evolutionStageId } from "@codigdex/game-content/domain/secondaryEvolutionIds";
import { loadProgressionLesson, type LearningLesson } from "@codigdex/quiz-content/progression";
import { CareerWorkshopScene } from "@/lib/phaser/scenes/CareerWorkshopScene";

vi.mock("phaser", () => ({ default: { Scene: class {} } }));
vi.mock("@codigdex/quiz-content/progression", () => ({ loadProgressionLesson: vi.fn() }));
vi.mock("@/lib/phaser/registryAdapter", () => ({
  snapshotRegistry: () => gameQAPresets("en").find(preset => preset.id === "promotion:platform-engineer")!.save,
  applySaveToRegistry: vi.fn(),
  readLocale: () => "en",
}));

afterEach(() => {
  document.body.replaceChildren();
  vi.resetAllMocks();
});

function workshop() {
  const root = document.createElement("section");
  document.body.append(root);
  const stageId = evolutionStageId("platform-release-ferry", 1);
  const start = vi.fn();
  const scene = Object.assign(new CareerWorkshopScene(), {
    root, jobId: "platform-engineer", monsterId: stageId, evolutionId: stageId,
    registry: { get: () => "en" }, scene: { start },
  });
  return { root, scene, start };
}

it("offers a way back before a lesson chunk resolves and ignores a late result after exit", async () => {
  let resolve!: (lesson: LearningLesson) => void;
  vi.mocked(loadProgressionLesson).mockReturnValue(new Promise(done => { resolve = done; }));
  const { root, scene, start } = workshop();
  const pending = Reflect.get(CareerWorkshopScene.prototype, "show").call(scene);
  expect(root.textContent).toContain("Loading learning material");
  root.querySelector("button")!.click();
  expect(start).toHaveBeenCalledWith("secondary-region", expect.objectContaining({
    jobId: "platform-engineer", regionId: "platform-release-ferry",
  }));
  root.remove();
  resolve({
    goal: { ko: "목표", en: "Goal" }, explanation: { ko: "설명", en: "Explanation" },
    example: "example", source: "https://example.com", questions: [],
  });
  await pending;
  expect(root.querySelector("pre")).toBeNull();
});

it("keeps a failed lesson retryable and retains the way back", async () => {
  vi.mocked(loadProgressionLesson).mockRejectedValueOnce(new Error("offline"));
  const { root, scene } = workshop();
  Reflect.get(CareerWorkshopScene.prototype, "loadWorkshop").call(scene);
  await vi.waitFor(() => expect(root.textContent).toContain("Could not load learning material"));
  expect([...root.querySelectorAll("button")].map(button => button.textContent))
    .toEqual(["RETRY", "BACK TO MISSION MAP"]);
  vi.mocked(loadProgressionLesson).mockReturnValue(new Promise(() => {}));
  root.querySelector("button")!.click();
  expect(loadProgressionLesson).toHaveBeenCalledTimes(2);
  expect(root.textContent).toContain("Loading learning material");
  expect(root.querySelector("button")!.textContent).toBe("BACK TO MISSION MAP");
});
