import assert from "node:assert/strict";
import test from "node:test";
import { planInquiryRetention } from "./inquiry-retention-plan.mjs";

const now = Date.parse("2026-12-26T12:00:00+09:00");
const closed = { caseId: "fixture-case", state: "closed", closedAt: "2026-12-01T12:00:00+09:00" };
const plan = row => planInquiryRetention({ version: 1, cases: [row] }, now);
test("closure triggers erasure review immediately rather than a blanket 90-day extension", () => {
  const p = plan(closed);
  assert.equal(p.noMailboxChanges, true);
  assert.equal(p.legalBasisNotCertified, true);
  assert.equal(p.decisions[0].action, "review-erasure");
});
test("open inquiries and genuinely recorded time-limited follow-up remain separate", () => {
  assert.equal(plan({ caseId: "open-case", state: "open" }).decisions[0].action, "keep-open");
  const p = plan({ ...closed, followUpUntil: "2027-01-01T12:00:00+09:00", followUpReason: "fixture necessary follow-up" });
  assert.equal(p.decisions[0].action, "keep-necessary-followup");
  assert.ok(!JSON.stringify(p).includes("fixture necessary follow-up"));
});
test("active holds need human release and overdue reviews are not silently extended", () => {
  const hold = { basisReference: "fixture legal basis requiring review", endCondition: "fixture valid end condition",
    reviewAt: "2026-12-20T12:00:00+09:00" };
  assert.equal(plan({ ...closed, hold }).decisions[0].action, "review-hold");
  assert.equal(plan({ ...closed, hold: { ...hold, reviewAt: "2126-01-01T00:00:00Z" } }).decisions[0].action, "review-hold");
  assert.equal(plan({ caseId: "open-with-hold", state: "open", hold }).decisions[0].action, "review-hold");
  assert.equal(plan({ ...closed, hold: { ...hold, reviewAt: "2027-01-01T00:00:00Z" } }).decisions[0].action, "keep-hold");
  assert.equal(plan({ ...closed, hold: { ...hold, releasedAt: "2026-12-25T12:00:00+09:00" } }).decisions[0].action, "review-erasure");
});
test("expired necessary follow-up returns to erasure review", () => {
  assert.equal(plan({ ...closed, followUpUntil: "2026-12-20T00:00:00Z", followUpReason: "fixture" })
    .decisions[0].action, "review-erasure");
});
test("ambiguous dates, missing purposes, indefinite holds and excessive follow-up fail closed", () => {
  for (const row of [
    { ...closed, closedAt: undefined }, { ...closed, closedAt: "2026-12-01" },
    { ...closed, closedAt: "2026-02-30T12:00:00Z" }, { ...closed, closedAt: "2027-01-01T00:00:00Z" },
    { ...closed, followUpUntil: "2027-01-01T12:00:00+09:00" },
    { ...closed, followUpUntil: "2027-04-01T00:00:00Z", followUpReason: "fixture" },
    { ...closed, hold: { basisReference: "fixture" } },
    { ...closed, subject: "unnecessary-private-content" },
  ]) assert.throws(() => plan(row), /no mailbox action/);
  assert.throws(() => planInquiryRetention({ version: 1, cases: [closed, closed] }, now), /no mailbox action/);
});
