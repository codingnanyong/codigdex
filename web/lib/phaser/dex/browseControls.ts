import type Phaser from "phaser";
import type { Locale } from "@codigdex/game-core/i18n/locale";
import { gameViewport } from "../gameViewport";
import { orderedSceneFocusButtons } from "../focusTargets";
import { EMPTY_DEX_FILTERS, type DexFilters, type dexBrowseOptions } from "./browse";

/** Native text/select controls keep IME and assistive browser input available. */
export class DexBrowseControls {
  private readonly root = document.createElement("form");
  private readonly status = document.createElement("span");
  private filters = { ...EMPTY_DEX_FILTERS };
  private active = true;

  constructor(scene: Phaser.Scene, bounds: { left: number; top: number; width: number },
    options: ReturnType<typeof dexBrowseOptions>, locale: Locale, onChange: (filters: DexFilters) => void) {
    const ko = locale === "ko";
    this.root.className = "dex-filters";
    this.root.setAttribute("aria-label", ko ? "도감 검색과 필터" : "Codigdex search and filters");
    const search = document.createElement("input");
    search.type = "search";
    search.maxLength = 160;
    search.placeholder = ko ? "이름 · 개념 · 번호 검색" : "Search names, concepts, numbers";
    search.setAttribute("aria-label", ko ? "도감 검색" : "Search Codigdex");
    let composing = false;
    const changed = () => {
      this.filters.query = search.value;
      onChange({ ...this.filters });
    };
    search.addEventListener("compositionstart", () => { composing = true; });
    search.addEventListener("compositionend", () => { composing = false; changed(); });
    search.addEventListener("input", () => { if (!composing) changed(); });
    const reset = document.createElement("button");
    reset.type = "reset";
    reset.textContent = ko ? "초기화" : "Reset";
    this.status.setAttribute("role", "status");
    const top = document.createElement("div");
    top.className = "dex-filter-search";
    top.append(search, reset, this.status);
    const selects = document.createElement("div");
    selects.className = "dex-filter-selects";
    const select = (key: "career" | "region" | "collection", label: string, all: string,
      values: readonly { id: string; label: string }[]) => {
      const control = document.createElement("select");
      control.setAttribute("aria-label", label);
      control.append(new Option(all, key === "collection" ? "all" : ""));
      for (const value of values) control.append(new Option(value.label, value.id));
      control.addEventListener("change", () => {
        this.filters = { ...this.filters, [key]: control.value };
        onChange({ ...this.filters });
      });
      selects.append(control);
    };
    select("career", ko ? "직업 필터" : "Career filter", ko ? "모든 직업" : "All careers", options.careers);
    select("region", ko ? "지역 필터" : "Region filter", ko ? "모든 지역" : "All regions", options.regions);
    select("collection", ko ? "수집 필터" : "Collection filter", ko ? "전체 수집 상태" : "All collection states", [
      { id: "captured", label: ko ? "수집함" : "Collected" },
      { id: "missing", label: ko ? "미수집" : "Not collected" },
    ]);
    const note = document.createElement("small");
    note.textContent = ko ? "미수집 항목은 번호·지역·직업만 검색됩니다." : "Uncollected entries expose only numbers, regions and careers.";
    this.root.append(top, selects, note);
    this.root.addEventListener("reset", () => {
      this.filters = { ...EMPTY_DEX_FILTERS };
      onChange({ ...this.filters });
    });
    this.root.addEventListener("submit", event => event.preventDefault());
    this.root.addEventListener("keydown", event => {
      event.stopPropagation();
      if (event.isComposing || composing || event.keyCode === 229) return;
      if (event.key === "Escape") {
        event.preventDefault();
        scene.events.emit("keyboard-close");
      }
      if (event.key === "Tab" && !event.shiftKey && document.activeElement === selects.lastElementChild) {
        event.preventDefault();
        orderedSceneFocusButtons(scene)[0]?.focus({ preventScroll: true });
      }
    });
    this.root.addEventListener("keyup", event => event.stopPropagation());
    const canvas = scene.game.canvas;
    const parent = canvas.parentElement!;
    parent.append(this.root);
    this.root.style.width = `${bounds.width}px`;
    const position = () => {
      const view = gameViewport(canvas.clientWidth, canvas.clientHeight);
      this.root.style.left = `${canvas.offsetLeft + view.x + bounds.left * view.zoom}px`;
      this.root.style.top = `${canvas.offsetTop + view.y + bounds.top * view.zoom}px`;
      this.root.style.transform = `scale(${view.zoom})`;
      this.root.hidden = !this.active || !scene.sys.isActive();
    };
    const pause = () => { this.root.hidden = true; };
    const observer = new ResizeObserver(position);
    observer.observe(canvas);
    scene.events.on("postupdate", position);
    scene.events.on("pause", pause);
    scene.events.once("shutdown", () => {
      observer.disconnect();
      scene.events.off("postupdate", position);
      scene.events.off("pause", pause);
      this.root.remove();
    });
    position();
  }

  showCount(count: number, total: number, locale: Locale) {
    this.status.textContent = locale === "ko" ? `${count}/${total}건${count ? "" : " · 결과 없음"}`
      : `${count}/${total}${count ? "" : " · No results"}`;
  }

  setActive(active: boolean) {
    this.active = active;
    this.root.hidden = !active;
  }
}
