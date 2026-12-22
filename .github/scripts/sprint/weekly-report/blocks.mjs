import { kstTimestamp, shortDate } from "./week.mjs";
import { rankFocus, totals } from "./metrics.mjs";

// Notion allows 100 rich-text items per block; each issue uses up to three.
const MAX_ISSUES = 25;

const text = (content, { bold = false, link } = {}) => ({
  type: "text",
  text: { content: content.slice(0, 2000), ...(link ? { link: { url: link } } : {}) },
  ...(bold ? { annotations: { bold: true } } : {}),
});

const bullet = (...parts) => ({
  type: "bulleted_list_item",
  bulleted_list_item: {
    rich_text: parts.flat().map((part) => (typeof part === "string" ? text(part) : part)),
  },
});

const callout = (emoji, color, title, children) => ({
  type: "callout",
  callout: { icon: { type: "emoji", emoji }, color, rich_text: title, children },
});

const percent = (value) => `${Math.round(value * 1000) / 10}%`;

function issueLine(label, issues, detail) {
  if (issues.length === 0) return bullet(`${label}: 없음`);
  const shown = issues.slice(0, MAX_ISSUES).flatMap((issue, index) => [
    ...(index ? [text(" · ")] : []),
    text(issue.identifier, { link: issue.url }),
    text(` ${issue.title}${detail ? ` (${detail(issue)})` : ""}`),
  ]);
  const rest = issues.length - MAX_ISSUES;
  return bullet(`${label} ${issues.length}건: `, shown, rest > 0 ? [text(` 외 ${rest}건`)] : []);
}

function sprintBlock(sprint) {
  const title = [
    {
      type: "mention",
      mention: { type: "page", page: { id: sprint.pageId } },
      annotations: { bold: true },
    },
  ];
  const range = [sprint.startDate, sprint.endDate].map((date) => (date ? shortDate(date) : "?"));
  const left =
    sprint.daysLeft === null
      ? "마감일 없음"
      : sprint.daysLeft < 0
        ? "마감 지남"
        : `남은 ${sprint.daysLeft}일`;
  const stored =
    typeof sprint.storedProgress === "number" ? percent(sprint.storedProgress) : "값 없음";
  const period = `기간 ${range.join("~")} · ${left}`;

  if (!sprint.linearAvailable) {
    return callout("⚪", sprint.color, title, [
      bullet(`${period} · Sprint Tracker ${stored}`),
      bullet("Linear 조회 실패"),
    ]);
  }
  const emoji = { gray_background: "⚪", green_background: "🟢", yellow_background: "🟡", red_background: "🔴" };
  const rate = sprint.total === 0 ? "이슈 없음" : percent(sprint.progress);
  const result = sprint.ended
    ? `종료 시점 완료율 ${stored}`
    : `Linear ${sprint.completed}/${sprint.total} = ${rate} · Sprint Tracker ${stored}`;
  return callout(emoji[sprint.color], sprint.color, title, [
    bullet(`${period} · ${result}`),
    issueLine("이번 주 완료", sprint.completedThisWeek),
    issueLine("진행 중", sprint.inProgress, ({ state }) => state.name),
    issueLine("막힘·지연", sprint.blocked, ({ reason }) => reason),
    issueLine("추가 범위", sprint.addedScope),
  ]);
}

export function reportTitle(week) {
  const range = `${shortDate(week.startDate)}~${shortDate(week.endDate)}`;
  return `${week.label} 주간 스프린트 리포트 (${range})`;
}

export function buildReport({ sprints, planned, risks, narrative, week, now }) {
  const count = totals(sprints);
  const stamp = kstTimestamp(now);
  const heading = (value) => [text(value, { bold: true })];
  const summary = [
    bullet(`진행 중 스프린트 ${count.active}개 · 리포트 대상 ${count.sprints}개`),
    bullet(`이번 주 완료 이슈 ${count.completed}건 · 진행 중 ${count.inProgress}건`),
    bullet(`막힘·지연 ${count.blocked}건`),
  ];
  if (narrative) summary.push(bullet(`총평: ${narrative.overall}`));
  if (count.active === 0) {
    summary.push(bullet("진행 중 스프린트 없음"));
    summary.push(...planned.map(({ name, startDate }) => bullet(`예정: ${name} (${startDate ?? "시작일 없음"})`)));
  }

  const blocks = [
    callout("📌", "gray_background", [
      ...heading("이번 주 요약"),
      text(` (${shortDate(week.today)} ${stamp.slice(11, 16)} KST 기준)`),
    ], summary),
    ...sprints.map(sprintBlock),
  ];
  if (sprints.length === 0) return blocks;

  const allRisks = [...risks, ...(narrative?.risks ?? [])];
  blocks.push(
    callout(
      "⚠️",
      "orange_background",
      heading("위험·확인 필요"),
      (allRisks.length ? allRisks : ["없음"]).map((line) => bullet(line)),
    ),
  );

  const focus = narrative?.focus.length ? narrative.focus : rankFocus(sprints);
  blocks.push(
    callout(
      "🎯",
      "blue_background",
      heading("다음 주 초점"),
      focus.length
        ? focus.map((issue) =>
            bullet(
              text(issue.identifier, { link: issue.url }),
              ` ${issue.title} — ${issue.reason ?? "우선순위·마감일 순"}`,
            ),
          )
        : [bullet("남은 이슈 없음")],
    ),
  );

  const retro = narrative
    ? [["Keep", narrative.keep], ["Problem", narrative.problem], ["Try", narrative.try]].flatMap(
        ([label, items]) => items.map((item) => bullet(`${label}: ${item}`)),
      )
    : [];
  blocks.push(
    callout(
      "📝",
      "purple_background",
      [...heading("회고 초안"), text(" — 초안 — 스프린트 완료 처리 때 확정")],
      retro.length ? retro : [bullet("이번 실행에서는 회고 초안을 만들지 못함")],
    ),
  );
  return blocks;
}
