import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const day = 86400_000;
const invalid = () => { throw new Error("Invalid inquiry retention metadata; no mailbox action is permitted"); };
function object(value, keys) {
  if (!value || typeof value !== "object" || Array.isArray(value) ||
      Object.keys(value).some(key => !keys.includes(key))) invalid();
}
function timestamp(value) {
  if (typeof value !== "string") invalid();
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,3}))?(Z|[+-]\d{2}:\d{2})$/.exec(value);
  if (!match) invalid();
  const [, y, m, d, h, minute, second, fraction, zone] = match;
  const fields = [Number(y), Number(m) - 1, Number(d), Number(h), Number(minute), Number(second)];
  const local = new Date(Date.UTC(...fields, Number((fraction ?? "").padEnd(3, "0"))));
  if ([local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate(), local.getUTCHours(),
    local.getUTCMinutes(), local.getUTCSeconds()].some((v, i) => v !== fields[i])) invalid();
  if (zone !== "Z" && (Number(zone.slice(1, 3)) > 14 || Number(zone.slice(4)) > 59 ||
      (Number(zone.slice(1, 3)) === 14 && Number(zone.slice(4)) !== 0))) invalid();
  const result = Date.parse(value);
  if (!Number.isFinite(result)) invalid();
  return result;
}
function text(value) { if (typeof value !== "string" || !value.trim() || value.length > 256) invalid(); }

/** Recommended operating policy, not a legal determination or Gmail erasure tool. */
export function planInquiryRetention(register, now = Date.now()) {
  object(register, ["version", "cases"]);
  if (register.version !== 1 || !Array.isArray(register.cases) || !Number.isSafeInteger(now)) invalid();
  const ids = new Set();
  const decisions = register.cases.map(row => {
    object(row, ["caseId", "state", "closedAt", "followUpUntil", "followUpReason", "hold"]);
    if (typeof row.caseId !== "string" || !/^[a-zA-Z0-9_-]{1,64}$/.test(row.caseId) || ids.has(row.caseId) ||
        !["open", "closed"].includes(row.state)) invalid();
    ids.add(row.caseId);
    const closed = row.closedAt === undefined ? undefined : timestamp(row.closedAt);
    const until = row.followUpUntil === undefined ? undefined : timestamp(row.followUpUntil);
    if (row.state === "closed" && (closed === undefined || closed > now)) invalid();
    if (row.state === "open" && (closed !== undefined || until !== undefined || row.followUpReason !== undefined)) invalid();
    if (until !== undefined) {
      text(row.followUpReason);
      if (closed === undefined || until < closed || until > closed + 90 * day) invalid();
    } else if (row.followUpReason !== undefined) invalid();
    let held = false;
    let reviewDue = false;
    if (row.hold !== undefined) {
      object(row.hold, ["basisReference", "endCondition", "reviewAt", "releasedAt"]);
      text(row.hold.basisReference); text(row.hold.endCondition);
      const reviewAt = timestamp(row.hold.reviewAt);
      if (row.hold.releasedAt !== undefined) {
        if (timestamp(row.hold.releasedAt) > now) invalid();
      } else {
        held = true;
        // Monthly review cannot be evaded by setting a century-away date.
        reviewDue = reviewAt <= now || reviewAt > now + 30 * day;
      }
    }
    if (held) return { caseId: row.caseId, action: reviewDue ? "review-hold" : "keep-hold" };
    if (row.state === "open") return { caseId: row.caseId, action: "keep-open" };
    if (until !== undefined && until > now) {
      return { caseId: row.caseId, action: "keep-necessary-followup", dueAt: new Date(until).toISOString() };
    }
    // Closure does not automatically grant 90 days. An ended hold is explicitly released.
    return { caseId: row.caseId, action: "review-erasure", dueAt: new Date(until ?? closed).toISOString() };
  });
  return { noMailboxChanges: true, legalBasisNotCertified: true, decisions };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const args = process.argv.slice(2);
    const index = args.indexOf("--input");
    const clock = args.indexOf("--now");
    if (index < 0 || !args[index + 1] || (clock >= 0 && !args[clock + 1]) ||
        args.some(value => value.startsWith("--") && !["--input", "--now"].includes(value))) {
      throw new Error("Use --input <private-register.json> [--now <ISO timestamp with timezone>]");
    }
    const now = clock < 0 ? Date.now() : timestamp(args[clock + 1]);
    const register = JSON.parse(await readFile(args[index + 1], "utf8"));
    process.stdout.write(JSON.stringify(planInquiryRetention(register, now), null, 2) + "\n");
  } catch {
    process.stderr.write("Inquiry retention planning failed; check metadata privately. No mailbox changes were made.\n");
    process.exitCode = 1;
  }
}
