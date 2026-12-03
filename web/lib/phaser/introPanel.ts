import type Phaser from "phaser";
import { gameViewport } from "./gameViewport";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import type { homeProgress } from "../learning/homeProgress";

/** The title's existing start action, with native focus and an optional save summary. */
export class IntroPanel {
  private root = document.createElement("section");
  private start = document.createElement("button");
  private hidden = false;
  private paused = false;
  constructor(scene: Phaser.Scene, locale: Locale, progress: ReturnType<typeof homeProgress> | undefined,
    onStart: () => void, onReset: () => void) {
    const ko = locale === "ko", root = this.root;
    root.className = "intro-panel";
    root.setAttribute("aria-label", ko ? "모험 시작" : "Start your adventure");
    root.addEventListener("keydown", event => event.stopPropagation());
    this.start.type = "button";
    this.start.className = "intro-continue";
    this.start.textContent = progress ? (ko ? "이어하기" : "CONTINUE") : (ko ? "모험 시작" : "START ADVENTURE");
    this.start.addEventListener("click", onStart);
    root.append(this.start);
    if (progress) {
      const summary = document.createElement("div");
      summary.className = "intro-progress";
      summary.setAttribute("aria-label", ko ? "현재 진행과 다음 목표" : "Progress and next goal");
      for (const [label, value] of [[ko ? "현재 직업" : "CAREER", progress.job], [ko ? "현재 지역" : "REGION", progress.region],
        [ko ? "저장 지점" : "CHECKPOINT", progress.stage], [ko ? "다음 목표" : "NEXT GOAL", progress.goal]]) {
        const line = document.createElement("p"), title = document.createElement("strong");
        title.textContent = label + " · "; line.append(title, value); summary.append(line);
      }
      if (progress.recovery) { const line = document.createElement("p"); line.textContent = progress.recovery; summary.append(line); }
      root.append(summary);
      const reset = document.createElement("button");
      reset.type = "button"; reset.className = "intro-new-game";
      reset.textContent = ko ? "새 게임" : "NEW GAME";
      reset.addEventListener("click", onReset); root.append(reset);
    }
    const canvas = scene.game.canvas, parent = canvas.parentElement!;
    parent.append(root);
    const position = () => {
      const bounds = canvas.getBoundingClientRect(), host = parent.getBoundingClientRect();
      const view = gameViewport(bounds.width, bounds.height);
      root.style.left = `${bounds.left - host.left + view.x + 180 * view.zoom}px`;
      root.style.top = `${bounds.top - host.top + view.y + 166 * view.zoom}px`;
      root.style.transform = `scale(${view.zoom})`;
    };
    position();
    const observer = new ResizeObserver(position); observer.observe(canvas);
    scene.scale.on("resize", position);
    const pause = () => { this.paused = true; this.syncVisibility(); };
    const resume = () => { this.paused = false; this.syncVisibility(); };
    scene.events.on("pause", pause); scene.events.on("resume", resume);
    const cleanup = () => {
      observer.disconnect(); scene.scale.off("resize", position); root.remove();
      scene.events.off("pause", pause); scene.events.off("resume", resume);
      scene.events.off("shutdown", cleanup); scene.events.off("destroy", cleanup);
    };
    scene.events.once("shutdown", cleanup); scene.events.once("destroy", cleanup);
  }
  private syncVisibility() {
    this.root.hidden = this.hidden || this.paused;
    if (!this.root.hidden) this.start.focus({ preventScroll: true });
  }
  hide(hidden: boolean) { this.hidden = hidden; this.syncVisibility(); }
  disable() { this.root.querySelectorAll("button").forEach(button => { button.disabled = true; }); }
}
