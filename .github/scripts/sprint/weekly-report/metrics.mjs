import { calculateCycleProgress } from "../sync-linear-notion-sprint.mjs";
import { daysBetween } from "./week.mjs";

const DAY = 86_400_000;
const STALE_DAYS = 7;
// Matches "Blocked" and "On hold / blocked", but not "Unblocked".
const BLOCKED_STATE = /\bblocked\b|막힘|차단/i;

function blockedReason(issue, today, now) {
  if (BLOCKED_STATE.test(issue.state.name)) return issue.state.name;
  if (issue.dueDate && issue.dueDate < today) return `마감 ${issue.dueDate} 지남`;
  if (now - new Date(issue.updatedAt) > STALE_DAYS * DAY) return `${STALE_DAYS}일 넘게 변화 없음`;
  return null;
}

export function sprintColor({ progress, expected, daysLeft, blocked }) {
  if (progress === null) return "gray_background";
  if (blocked > 0) return "red_background";
  if (progress >= 0.7 || progress >= expected) return "green_background";
  if (daysLeft <= 2 && expected - progress > 0.3) return "red_background";
  return "yellow_background";
}

// Linear moves unfinished issues to the next cycle when one ends. Counting only
// the issues left behind would turn a 5/10 sprint into 5/5, so an ended sprint
// uses the completion rate that the sync saved in Sprint Tracker.
function sprintProgress(issues, storedProgress, ended) {
  if (!ended) return calculateCycleProgress(issues);
  const valid = Number.isFinite(storedProgress) && storedProgress >= 0 && storedProgress <= 1;
  return { completed: null, total: null, progress: valid ? storedProgress : null };
}

// A late run reads live data, which can already hold next week's events.
const inWeek = (time, week) => time >= week.startsAt.getTime() && time < week.endsAt.getTime();

export function summarizeSprint({ sprint, linear, week, now }) {
  const daysLeft = sprint.endDate ? daysBetween(week.today, sprint.endDate) : null;
  if (!linear) return { ...sprint, daysLeft, linearAvailable: false, color: "gray_background" };

  const { cycle } = linear;
  const issues = linear.issues.filter(({ state }) => state.type !== "canceled");
  const ended = Date.parse(cycle.endsAt) <= now.getTime();
  const { completed, total, progress } = sprintProgress(issues, sprint.storedProgress, ended);
  const open = issues.filter(({ state }) => state.type !== "completed");
  const blocked = open.flatMap((issue) => {
    const reason = blockedReason(issue, week.today, now);
    return reason ? [{ ...issue, reason }] : [];
  });
  const blockedIds = new Set(blocked.map(({ identifier }) => identifier));

  // Issues carried over from the last cycle are attached as the new one opens,
  // so an existing issue counts as added scope only from the second day on.
  // Example for a Monday start: created Tuesday -> added; an older issue attached
  // Monday -> carried over; an older issue attached Wednesday -> added.
  const cycleStart = Date.parse(cycle.startsAt);
  const addedScope = issues.filter(({ createdAt, addedToCycleAt }) => {
    const created = Date.parse(createdAt);
    const added = addedToCycleAt ? Date.parse(addedToCycleAt) : created;
    const joined = created > cycleStart ? Math.max(created, added) : added;
    return inWeek(joined, week) && (created > cycleStart || joined > cycleStart + DAY);
  });

  const length = Date.parse(cycle.endsAt) - cycleStart;
  const expected = Math.min(1, Math.max(0, (now.getTime() - cycleStart) / length));

  return {
    ...sprint,
    daysLeft,
    linearAvailable: true,
    ended,
    completed,
    total,
    progress,
    completedThisWeek: issues.filter(
      ({ state, completedAt }) =>
        state.type === "completed" && completedAt && inWeek(Date.parse(completedAt), week),
    ),
    inProgress: open.filter(
      ({ identifier, state }) => state.type === "started" && !blockedIds.has(identifier),
    ),
    blocked,
    addedScope,
    open,
    color: sprintColor({
      progress,
      expected,
      daysLeft: daysLeft ?? Infinity,
      blocked: blocked.length,
    }),
  };
}

export function totals(sprints) {
  const sum = (key) => sprints.reduce((count, sprint) => count + (sprint[key]?.length ?? 0), 0);
  return {
    sprints: sprints.length,
    active: sprints.filter(({ status }) => status === "In Progress").length,
    completed: sum("completedThisWeek"),
    inProgress: sum("inProgress"),
    blocked: sum("blocked"),
    linearMissing: sprints.filter(({ linearAvailable }) => !linearAvailable).length,
  };
}

export function findRisks(sprints, now) {
  return sprints.flatMap((sprint) => {
    const risks = [];
    if (!sprint.linearAvailable) {
      return [`${sprint.name}: Linear 조회 실패 — 사이클·프로젝트 연결 확인 필요`];
    }
    if (sprint.open.length > 0 && sprint.daysLeft !== null && sprint.daysLeft <= 2) {
      const left = sprint.daysLeft < 0 ? "마감 지남" : `남은 ${sprint.daysLeft}일`;
      risks.push(`${sprint.name}: ${left}, 미완료 ${sprint.open.length}건`);
    }
    if (sprint.ended && sprint.progress === null) {
      risks.push(`${sprint.name}: 종료 시점 완료율이 Sprint Tracker에 없음`);
    } else if (sprint.ended && sprint.progress < 1) {
      const rate = Math.round(sprint.progress * 1000) / 10;
      risks.push(`${sprint.name}: 완료율 ${rate}%로 종료, 다음 사이클로 넘어간 이슈 확인 필요`);
    }
    if (!sprint.lastSynced || now - new Date(sprint.lastSynced) > DAY) {
      risks.push(`${sprint.name}: Sprint Tracker 동기화가 24시간 넘게 지남`);
    }
    const stored = sprint.storedProgress;
    if (!sprint.ended && typeof stored === "number" && Math.abs(stored - sprint.progress) > 0.1) {
      risks.push(`${sprint.name}: 완료율이 Sprint Tracker와 Linear에서 10%p 넘게 다름`);
    }
    return risks;
  });
}

// Linear priority: 1 urgent ... 4 low, 0 none.
export function rankFocus(sprints, limit = 5) {
  return sprints
    .flatMap(({ open = [] }) => open)
    .sort(
      (a, b) =>
        (a.priority || 5) - (b.priority || 5) ||
        (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999"),
    )
    .slice(0, limit);
}
