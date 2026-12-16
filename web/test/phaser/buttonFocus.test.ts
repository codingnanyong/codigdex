// @vitest-environment happy-dom
import { expect, it } from "vitest";
import { restoreFocusTarget } from "@/lib/phaser/buttonFocus";

it("restores the opener after React removes its temporary disabled state", async () => {
  const opener = document.createElement("button"), fallback = document.createElement("div");
  fallback.tabIndex = 0; opener.disabled = true;
  document.body.append(opener, fallback);
  restoreFocusTarget(opener, fallback);
  opener.disabled = false;
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(document.activeElement).toBe(opener);
  opener.remove(); fallback.remove();
});

it("returns to the game if the opener was removed by a scene rebuild", () => {
  const opener = document.createElement("button"), fallback = document.createElement("div");
  fallback.tabIndex = 0; document.body.append(fallback);
  restoreFocusTarget(opener, fallback);
  expect(document.activeElement).toBe(fallback);
  fallback.remove();
});
