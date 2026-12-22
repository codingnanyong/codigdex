import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

import { buildReport, reportTitle } from "./weekly-report/blocks.mjs";
import { requireValue } from "./weekly-report/http.mjs";
import { fetchSprintIssues } from "./weekly-report/linear.mjs";
import { findRisks, summarizeSprint, totals } from "./weekly-report/metrics.mjs";
import { writeNarrative } from "./weekly-report/narrative.mjs";
import { createNotion } from "./weekly-report/notion.mjs";
import { currentWeek, scheduledWeek, shortDate } from "./weekly-report/week.mjs";

const statusIs = (name) => ({ property: "Status", select: { equals: name } });

function readConfig(env) {
  const names = [
    "LINEAR_API_KEY",
    "NOTION_API_KEY",
    "LINEAR_TEAM_KEY",
    "NOTION_SPRINT_DATA_SOURCE_ID",
    "NOTION_SPRINT_REPORTS_PAGE_ID",
    "NOTION_SPRINT_REPORT_REGISTRY_PAGE_ID",
  ];
  return Object.fromEntries(names.map((name) => [name, requireValue(env[name], name)]));
}

// GitHub delays and drops scheduled runs, so the workflow tries several times.
// The registry row tells later attempts that this week's report is done.
function alreadyReported({ health, lastCheck }, week) {
  return health === "정상" && lastCheck !== null && new Date(lastCheck) >= week.reportDueAt;
}

async function collectSprints({ config, notion, week, now }) {
  const sprints = await notion.findSprints(config.NOTION_SPRINT_DATA_SOURCE_ID, {
    or: [
      statusIs("In Progress"),
      {
        and: [
          { property: "End Date", date: { on_or_after: week.startDate } },
          { property: "End Date", date: { on_or_before: week.endDate } },
        ],
      },
    ],
  });
  const summaries = [];
  for (const sprint of sprints) {
    // On a late run, next week's sprint can already be in progress.
    if (sprint.startDate && sprint.startDate > week.endDate) continue;
    let linear = null;
    try {
      linear = await fetchSprintIssues({
        apiKey: config.LINEAR_API_KEY,
        teamKey: config.LINEAR_TEAM_KEY,
        sprint,
      });
    } catch (error) {
      console.warn(`::warning::${error.message}`);
    }
    summaries.push(summarizeSprint({ sprint, linear, week, now }));
  }
  return summaries;
}

export async function runWeeklyReport(env = process.env, now = new Date(), options = {}) {
  const config = readConfig(env);
  const mode = env.REPORT_MODE || "preview";
  if (!["preview", "scheduled", "publish"].includes(mode)) {
    throw new Error("REPORT_MODE must be preview, scheduled, or publish");
  }
  const week = mode === "scheduled" ? scheduledWeek(now) : currentWeek(now);
  const notion = createNotion(config.NOTION_API_KEY);
  const registryId = config.NOTION_SPRINT_REPORT_REGISTRY_PAGE_ID;

  const registry = await notion.readRegistry(registryId);
  if (mode === "scheduled" && (now < week.reportDueAt || alreadyReported(registry, week))) {
    return { week: week.label, result: "skipped" };
  }

  try {
    const sprints = await collectSprints({ config, notion, week, now });
    const risks = findRisks(sprints, now);
    const narrative = await writeNarrative({ env, sprints, risks, week, run: options.runClaude });
    const count = totals(sprints);
    const planned =
      count.active === 0
        ? await notion.findSprints(config.NOTION_SPRINT_DATA_SOURCE_ID, statusIs("Planned"))
        : [];
    const blocks = buildReport({ sprints, planned, risks, narrative, week, now });
    const outcome = { week: week.label, ...count, narrative: narrative ? "written" : "missing" };
    if (mode === "preview") return { ...outcome, result: "preview" };

    const result = await notion.publishReport({
      parentId: config.NOTION_SPRINT_REPORTS_PAGE_ID,
      weekLabel: week.label,
      title: reportTitle(week),
      blocks,
    });
    const complete = count.linearMissing === 0 && (narrative !== null || count.sprints === 0);
    const missing = [
      count.linearMissing ? `Linear 조회 실패 ${count.linearMissing}` : "",
      complete || narrative ? "" : "총평·회고 없음",
    ].filter(Boolean);
    await notion.updateRegistry(registryId, {
      health: complete ? "정상" : "경고",
      note: [
        `${shortDate(week.today)} 스프린트 ${count.sprints}개`,
        `완료 ${count.completed}`,
        `막힘 ${count.blocked}`,
        ...missing,
      ].join(" · "),
      now,
    });
    return { ...outcome, result };
  } catch (error) {
    if (mode !== "preview") {
      await notion
        .updateRegistry(registryId, {
          health: "실패",
          note: `${shortDate(week.today)} 리포트 작성 실패: ${error.message}`,
          now,
        })
        .catch(() => console.warn("::warning::Could not record the failure in Notion"));
    }
    throw error;
  }
}

function writeSummary(path, values) {
  if (!path) return;
  const rows = Object.entries(values).map(([key, value]) => `- ${key}: ${value}`);
  appendFileSync(path, `## Weekly sprint report\n${rows.join("\n")}\n`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runWeeklyReport()
    .then((result) => {
      console.log(JSON.stringify(result));
      writeSummary(process.env.GITHUB_STEP_SUMMARY, result);
    })
    .catch((error) => {
      console.error(`::error::${error instanceof Error ? error.message : "Unknown error"}`);
      process.exitCode = 1;
    });
}
