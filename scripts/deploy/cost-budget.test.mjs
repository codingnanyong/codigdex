import assert from "node:assert/strict";
import test from "node:test";
import { accountCostBudget } from "./cost-budget.mjs";

const input = {
  accountId: "123456789012", email: "owner@example.invalid",
};

test("the whole account is monitored monthly with tax, credits and actual email alerts", () => {
  const request = accountCostBudget(input);
  assert.equal(request.Budget.TimeUnit, "MONTHLY");
  assert.equal(request.Budget.BudgetType, "COST");
  assert.deepEqual(request.Budget.CostFilters, {});
  assert.equal(request.Budget.CostTypes.IncludeTax, true);
  assert.equal(request.Budget.CostTypes.IncludeCredit, true);
  assert.deepEqual(request.NotificationsWithSubscribers, [{
    Notification: {
      NotificationType: "ACTUAL", ComparisonOperator: "GREATER_THAN",
      Threshold: 100, ThresholdType: "PERCENTAGE",
    },
    Subscribers: [{ SubscriptionType: "EMAIL", Address: input.email }],
  }]);
  assert.equal(request.Budget.BudgetLimit.Unit, "USD");
  assert.equal(request.Budget.BudgetLimit.Amount, "40.00");
});

test("invalid destinations cannot generate an AWS notification request", () => {
  for (const override of [
    { accountId: "*" }, { email: "" }, { email: "owner@example.invalid\nother@example.invalid" },
  ]) assert.throws(() => accountCostBudget({ ...input, ...override }));
});
