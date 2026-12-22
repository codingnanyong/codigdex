import assert from "node:assert/strict";
import test from "node:test";

import { cycleFilter, projectSlugId } from "./weekly-report/linear.mjs";
import { buildReport } from "./weekly-report/blocks.mjs";
import { findRisks, sprintColor, summarizeSprint } from "./weekly-report/metrics.mjs";
import { parseNarrative } from "./weekly-report/narrative.mjs";
import { currentWeek, kstTimestamp, scheduledWeek } from "./weekly-report/week.mjs";
import { runWeeklyReport } from "./weekly-sprint-report.mjs";

const SUNDAY = new Date("2026-12-27T18:10:00+09:00");
const PROJECT = "https://linear.app/test/project/sample-cb34a927ae9e";
const env = {
  LINEAR_API_KEY: "linear-secret",
  NOTION_API_KEY: "notion-secret",
  CLAUDE_CODE_OAUTH_TOKEN: "claude-secret",
  LINEAR_TEAM_KEY: "COD",
  NOTION_SPRINT_DATA_SOURCE_ID: "sprints",
  NOTION_SPRINT_REPORTS_PAGE_ID: "reports",
  NOTION_SPRINT_REPORT_REGISTRY_PAGE_ID: "registry",
  REPORT_MODE: "publish",
};
const cycle = {
  id: "cycle",
  number: 16,
  startsAt: "2026-12-20T15:00:00Z",
  endsAt: "2026-12-27T15:00:00Z",
};

function issue(number, type, extra = {}) {
  return {
    identifier: `COD-${number}`,
    title: `Title ${number}`,
    url: `https://linear.app/test/issue/COD-${number}`,
    priority: 3,
    dueDate: null,
    createdAt: "2026-12-10T00:00:00Z",
    addedToCycleAt: "2026-12-20T15:00:05Z",
    updatedAt: "2026-12-24T00:00:00Z",
    completedAt: type === "completed" ? "2026-12-23T00:00:00Z" : null,
    state: { type, name: type },
    ...extra,
  };
}

const issues = [
  issue(1, "completed"),
  issue(2, "started"),
  issue(3, "unstarted", { dueDate: "2026-12-24", priority: 1 }),
  issue(4, "canceled"),
  issue(5, "unstarted", { createdAt: "2026-12-23T00:00:00Z", addedToCycleAt: null }),
];

const rich = (value) => [{ plain_text: value }];
const sprintRow = (extra = {}) => ({
  id: "sprint-page",
  properties: {
    "Sprint Name": { title: rich("Sample sprint") },
    Project: { rich_text: rich("Sample") },
    Objective: { rich_text: rich("Goal") },
    Status: { select: { name: "In Progress" } },
    "Start Date": { date: { start: "2026-12-21" } },
    "End Date": { date: { start: "2026-12-27" } },
    "Completion %": { number: 0.25 },
    "Last Synced": { date: { start: "2026-12-27T08:00:00+09:00" } },
    "Linear Cycle": { url: "https://linear.app/test/team/COD/cycle/16" },
    "Linear Project": { url: PROJECT },
    ...extra,
  },
});

const narrative = JSON.stringify({
  is_error: false,
  structured_output: {
    overall: "순조로움",
    risks: ["추가 위험"],
    focus: [
      { identifier: "COD-3", reason: "마감 지남" },
      { identifier: "COD-999", reason: "없는 이슈" },
    ],
    keep: ["유지"],
    problem: ["문제"],
    try: ["시도"],
  },
});

function mockServices(t, options = {}) {
  const calls = [];
  const registry = options.registry ?? { health: "정상", lastCheck: "2026-12-20T18:03:00+09:00" };
  t.mock.method(globalThis, "fetch", async (url, init) => {
    const body = init.body ? JSON.parse(init.body) : undefined;
    const path = url.replace("https://api.notion.com/v1/", "");
    calls.push({ method: init.method, path, body });
    const reply = (value, status = 200) => new Response(JSON.stringify(value), { status });

    if (url.includes("linear.app")) {
      if (options.linearStatus) return reply({ secret: "private body" }, options.linearStatus);
      if (body.query.includes("cycles(")) return reply({ data: { cycles: { nodes: [cycle] } } });
      const second = body.variables.after === "next";
      const pages = [issues.slice(0, 3), issues.slice(3)];
      return reply({
        data: {
          issues: {
            nodes: pages[second ? 1 : 0],
            pageInfo: { hasNextPage: !second, endCursor: "next" },
          },
        },
      });
    }
    if (path === "pages/registry" && init.method === "GET") {
      return reply({
        properties: {
          Health: { select: { name: registry.health } },
          "Last Check": { date: { start: registry.lastCheck } },
        },
      });
    }
    if (path.endsWith("/query")) return reply({ results: options.rows ?? [sprintRow()] });
    if (path.startsWith("blocks/reports/children")) {
      return reply({ results: options.existing ?? [], has_more: false });
    }
    if (path.startsWith("blocks/old-report/children") && init.method === "GET") {
      return reply({ results: [{ id: "old-1" }, { id: "old-2" }], has_more: false });
    }
    if (options.failPublish && path === "pages") return reply({ secret: "private body" }, 400);
    return reply({});
  });
  const writes = () =>
    calls.filter(
      ({ method, path }) =>
        !path.startsWith("http") && method !== "GET" && !path.endsWith("/query"),
    );
  return { calls, writes };
}

const run = (overrides = {}, now = SUNDAY, runClaude = async () => narrative) =>
  runWeeklyReport({ ...env, ...overrides }, now, { runClaude });
const registryWrite = (writes) =>
  writes().find(({ path }) => path === "pages/registry").body.properties;

test("uses the Korean calendar and ISO week numbers", () => {
  const week = currentWeek(SUNDAY);
  assert.equal(week.label, "2026-W52");
  assert.equal(week.startDate, "2026-12-21");
  assert.equal(week.endDate, "2026-12-27");
  assert.equal(week.reportDueAt.toISOString(), "2026-12-27T09:00:00.000Z");
  // Sunday evening UTC is already Monday in Korea.
  assert.equal(currentWeek(new Date("2026-12-27T15:00:00Z")).label, "2026-W53");
  assert.equal(currentWeek(new Date("2027-01-03T12:00:00+09:00")).label, "2026-W53");
  assert.equal(currentWeek(new Date("2027-01-04T12:00:00+09:00")).label, "2027-W01");
  assert.equal(kstTimestamp(SUNDAY), "2026-12-27T18:10:00+09:00");
});

test("reads every cycle format found in Sprint Tracker", () => {
  const startDate = "2026-12-21";
  const url = "https://linear.app/test/team/ABC/cycle/16";
  const id = "7da4bd9e-9c75-4088-b985-f8d1cd8fde5c";
  assert.deepEqual(cycleFilter({ linearCycle: url }, "COD"), {
    team: { key: { eq: "ABC" } },
    number: { eq: 16 },
  });
  assert.deepEqual(cycleFilter({ linearCycle: id }, "COD"), { id: { eq: id } });
  for (const linearCycle of [null, "Cycle 7"]) {
    const probe = "2026-12-21T03:00:00.000Z";
    assert.deepEqual(cycleFilter({ linearCycle, startDate }, "COD"), {
      team: { key: { eq: "COD" } },
      startsAt: { lte: probe },
      endsAt: { gt: probe },
    });
  }
  assert.equal(cycleFilter({ linearCycle: null, startDate: null }, "COD"), null);
  assert.equal(projectSlugId("https://linear.app/test/project/다스림헤아림-9f69c975aaff"), "9f69c975aaff");
  assert.equal(projectSlugId(null), null);
});

test("sorts issues into the report sections", () => {
  const sprint = { status: "In Progress", endDate: "2026-12-27" };
  const ids = (list) => list.map(({ identifier }) => identifier);
  const week = currentWeek(SUNDAY);
  const result = summarizeSprint({ sprint, linear: { cycle, issues }, week, now: SUNDAY });
  assert.deepEqual([result.completed, result.total, result.progress], [1, 4, 0.25]);
  assert.deepEqual(ids(result.completedThisWeek), ["COD-1"]);
  assert.deepEqual(ids(result.inProgress), ["COD-2"]);
  assert.deepEqual(ids(result.blocked), ["COD-3"]);
  assert.deepEqual(ids(result.addedScope), ["COD-5"]);
  assert.equal(result.color, "red_background");
});

test("treats only blocked states as blocked and separates carry-over from added scope", () => {
  const week = currentWeek(SUNDAY);
  const sprint = { status: "In Progress", endDate: "2026-12-27" };
  const summarize = (list) =>
    summarizeSprint({ sprint, linear: { cycle, issues: list }, week, now: SUNDAY });
  const named = (number, name) => issue(number, "started", { state: { type: "started", name } });

  const states = [named(1, "Blocked"), named(2, "Unblocked"), named(3, "막힘")];
  const { blocked } = summarize(states);
  assert.deepEqual(blocked.map(({ identifier }) => identifier), ["COD-1", "COD-3"]);

  const { addedScope } = summarize([
    issue(1, "started"),
    issue(2, "started", { addedToCycleAt: "2026-12-23T00:00:00Z" }),
  ]);
  assert.deepEqual(addedScope.map(({ identifier }) => identifier), ["COD-2"]);
});

test("keeps the saved completion rate once a cycle has ended", () => {
  const now = new Date("2026-12-28T09:00:00+09:00");
  const week = currentWeek(now);
  const summarize = (storedProgress) =>
    summarizeSprint({
      sprint: {
        name: "Ended", pageId: "p", startDate: "2026-12-21", endDate: "2026-12-27",
        lastSynced: now.toISOString(), storedProgress,
      },
      // Linear has already moved the unfinished issues away.
      linear: { cycle, issues: [issues[0]] },
      week,
      now,
    });

  const half = summarize(0.5);
  assert.equal(half.progress, 0.5);
  assert.equal(half.total, null);
  assert.equal(half.color, "red_background");
  assert.match(findRisks([half], now).join(), /완료율 50%로 종료/);
  const body = JSON.stringify(
    buildReport({ sprints: [half], planned: [], risks: [], narrative: null, week, now }),
  );
  assert.ok(body.includes("종료 시점 완료율 50%"));
  assert.ok(!body.includes("1/1"));

  const missing = summarize(null);
  assert.equal(missing.color, "gray_background");
  assert.match(findRisks([missing], now).join(), /완료율이 Sprint Tracker에 없음/);
  assert.deepEqual(findRisks([summarize(1)], now), []);
});

test("a late run leaves the new week's events out of a multi-week sprint", () => {
  const now = new Date("2026-12-28T10:00:00+09:00");
  const week = scheduledWeek(now);
  const longCycle = { ...cycle, startsAt: "2026-12-13T15:00:00Z", endsAt: "2027-01-03T15:00:00Z" };
  const lastMoment = "2026-12-27T23:59:59+09:00";
  const nextWeek = "2026-12-28T00:00:00+09:00";
  const linear = {
    cycle: longCycle,
    issues: [
      issue(1, "completed", { completedAt: lastMoment }),
      issue(2, "completed", { completedAt: nextWeek }),
      issue(3, "unstarted", { createdAt: lastMoment, addedToCycleAt: null }),
      issue(4, "unstarted", { createdAt: nextWeek, addedToCycleAt: null }),
      issue(5, "unstarted", { addedToCycleAt: nextWeek }),
    ],
  };
  const summary = summarizeSprint({ sprint: { name: "Long" }, linear, week, now });
  const ids = (list) => list.map(({ identifier }) => identifier);

  assert.equal(week.label, "2026-W52");
  assert.deepEqual(ids(summary.completedThisWeek), ["COD-1"]);
  assert.ok(ids(summary.addedScope).includes("COD-3"));
  assert.ok(!ids(summary.addedScope).includes("COD-4"));
  assert.ok(!ids(summary.addedScope).includes("COD-5"));
});

test("colors a sprint by progress against elapsed time", () => {
  const base = { expected: 0.6, daysLeft: 3, blocked: 0 };
  assert.equal(sprintColor({ ...base, progress: 0.7 }), "green_background");
  assert.equal(sprintColor({ ...base, progress: 0.5 }), "yellow_background");
  assert.equal(sprintColor({ ...base, progress: 0.2, daysLeft: 2 }), "red_background");
  assert.equal(sprintColor({ ...base, progress: 0.9, blocked: 1 }), "red_background");
});

test("publishes a new report and records it as healthy", async (t) => {
  const { writes } = mockServices(t);
  const result = await run();
  assert.equal(result.result, "created");
  const page = writes().find(({ path }) => path === "pages").body;
  assert.equal(page.parent.page_id, "reports");
  assert.equal(
    page.properties.title.title[0].text.content,
    "2026-W52 주간 스프린트 리포트 (12/21~12/27)",
  );
  assert.equal(page.children.length, 5);
  const body = JSON.stringify(page.children);
  assert.ok(body.includes("COD-3"));
  assert.ok(!body.includes("COD-999"));
  const row = registryWrite(writes);
  assert.equal(row.Health.select.name, "정상");
  assert.equal(row["Last Check"].date.start, "2026-12-27T18:10:00+09:00");
  assert.equal(row["Health Note"].rich_text[0].text.content, "12/27 스프린트 1개 · 완료 1 · 막힘 1");
});

test("replaces this week's report only after the new body is stored", async (t) => {
  const { writes } = mockServices(t, {
    existing: [
      { id: "last-week", type: "child_page", child_page: { title: "2026-W51 주간 스프린트 리포트" } },
      { id: "old-report", type: "child_page", child_page: { title: "2026-W52 주간 스프린트 리포트" } },
    ],
  });
  assert.equal((await run()).result, "replaced");
  assert.deepEqual(
    writes().map(({ method, path }) => `${method} ${path}`),
    [
      "PATCH blocks/old-report/children",
      "DELETE blocks/old-1",
      "DELETE blocks/old-2",
      "PATCH pages/registry",
    ],
  );
});

test("preview reads but never writes", async (t) => {
  const { writes } = mockServices(t);
  assert.equal((await run({ REPORT_MODE: "preview" })).result, "preview");
  assert.equal(writes().length, 0);
});

test("later scheduled attempts skip a finished week and repair a partial one", async (t) => {
  const done = { health: "정상", lastCheck: "2026-12-27T18:03:00+09:00" };
  const first = mockServices(t, { registry: done });
  assert.equal((await run({ REPORT_MODE: "scheduled" })).result, "skipped");
  assert.equal(first.writes().length, 0);

  t.mock.restoreAll();
  mockServices(t, { registry: { ...done, health: "경고" } });
  assert.equal((await run({ REPORT_MODE: "scheduled" })).result, "created");
});

test("a healthy run before Sunday evening does not replace the scheduled report", async (t) => {
  mockServices(t, { registry: { health: "정상", lastCheck: "2026-12-25T17:03:00+09:00" } });
  const early = new Date("2026-12-27T17:59:00+09:00");
  assert.equal((await run({ REPORT_MODE: "scheduled" }, early)).result, "skipped");
  assert.equal((await run({ REPORT_MODE: "scheduled" })).result, "created");
});

test("a run delayed past midnight still reports the week that ended", async (t) => {
  const nextSprint = {
    ...sprintRow({ "Start Date": { date: { start: "2026-12-28" } } }),
    id: "next-sprint",
  };
  const late = mockServices(t, { rows: [sprintRow(), nextSprint] });
  const night = new Date("2026-12-28T01:00:00+09:00");
  const result = await run({ REPORT_MODE: "scheduled" }, night);
  assert.equal(result.result, "created");
  assert.equal(result.week, "2026-W52");
  assert.equal(result.sprints, 1);
  const page = JSON.stringify(late.writes().find(({ path }) => path === "pages").body);
  assert.ok(page.includes("12/28 01:00 KST"));
  assert.ok(page.includes("종료 시점 완료율 25%"));

  t.mock.restoreAll();
  mockServices(t, { registry: { health: "정상", lastCheck: "2026-12-27T21:00:00+09:00" } });
  assert.equal((await run({ REPORT_MODE: "scheduled" }, night)).result, "skipped");
});

test("a run delayed past Monday noon does not start the new week's report", async (t) => {
  const { writes } = mockServices(t);
  const noon = new Date("2026-12-28T12:00:00+09:00");
  assert.equal((await run({ REPORT_MODE: "scheduled" }, noon)).result, "skipped");
  assert.equal(writes().length, 0);
});

test("still publishes the facts, marked as a warning, when Claude fails", async (t) => {
  const { writes } = mockServices(t);
  const result = await run({}, SUNDAY, async () => {
    throw new Error("private issue text");
  });
  assert.equal(result.narrative, "missing");
  assert.equal(registryWrite(writes).Health.select.name, "경고");
});

test("reports Linear failures without inventing numbers", async (t) => {
  const { writes } = mockServices(t, { linearStatus: 401 });
  const result = await run();
  assert.equal(result.linearMissing, 1);
  assert.equal(registryWrite(writes).Health.select.name, "경고");
  assert.ok(JSON.stringify(writes()).includes("Linear 조회 실패"));
});

test("records a failure without leaking response bodies", async (t) => {
  const { writes } = mockServices(t, { failPublish: true });
  await assert.rejects(run(), { message: "Notion: HTTP 400" });
  const row = registryWrite(writes);
  assert.equal(row.Health.select.name, "실패");
  assert.ok(!JSON.stringify(row).includes("private body"));
});

test("lists planned sprints when nothing is in progress", async (t) => {
  mockServices(t, { rows: [] });
  const result = await run();
  assert.equal(result.sprints, 0);
  assert.equal(result.result, "created");
});

test("keeps every block within Notion's size limits", async (t) => {
  const { calls } = mockServices(t);
  const original = issues.length;
  for (let number = 100; number < 160; number += 1) issues.push(issue(number, "completed"));
  t.after(() => issues.splice(original));
  await run();
  const { children } = calls.find(({ method, path }) => method === "POST" && path === "pages").body;
  for (const { callout } of children) {
    assert.ok(callout.children.length <= 100);
    for (const { bulleted_list_item: item } of callout.children) {
      assert.ok(item.rich_text.length <= 100);
    }
  }
});

test("rejects an unusable Claude response", () => {
  assert.throws(() => parseNarrative("not json", []));
  assert.throws(() => parseNarrative(JSON.stringify({ is_error: true }), []));
});
