import { parseArgs } from "node:util";
import { pathToFileURL } from "node:url";

export const COST_BUDGET_NAME = "codigdex-account-monthly-40usd";
export const MONTHLY_LIMIT_USD = 40;

/** Monitor the whole account with native monthly actual-cost email alerts. */
export function accountCostBudget({ accountId, email }) {
  if (!/^\d{12}$/.test(accountId ?? "")) throw new Error("Invalid AWS account");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email ?? "") || email.length > 254) {
    throw new Error("Invalid notification email");
  }
  return {
    AccountId: accountId,
    Budget: {
      BudgetName: COST_BUDGET_NAME,
      BudgetType: "COST",
      TimeUnit: "MONTHLY",
      BudgetLimit: { Amount: MONTHLY_LIMIT_USD.toFixed(2), Unit: "USD" },
      CostFilters: {},
      CostTypes: {
        IncludeTax: true, IncludeCredit: true, IncludeRefund: true, IncludeDiscount: true,
        IncludeSubscription: true, IncludeOtherSubscription: true, IncludeSupport: true,
        IncludeUpfront: true, IncludeRecurring: true, UseBlended: false, UseAmortized: false,
      },
    },
    NotificationsWithSubscribers: [{
      Notification: {
        NotificationType: "ACTUAL", ComparisonOperator: "GREATER_THAN",
        Threshold: 100, ThresholdType: "PERCENTAGE",
      },
      Subscribers: [{ SubscriptionType: "EMAIL", Address: email }],
    }],
    ResourceTags: [
      { Key: "Project", Value: "codigdex" },
      { Key: "TargetCurrency", Value: "USD" },
      { Key: "TargetAmount", Value: String(MONTHLY_LIMIT_USD) },
    ],
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { values } = parseArgs({ options: {
    "account-id": { type: "string" }, email: { type: "string" },
  } });
  console.log(JSON.stringify(accountCostBudget({
    accountId: values["account-id"], email: values.email,
  })));
}
