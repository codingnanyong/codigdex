import { text } from "@codigdex/game-core/i18n/locale";
import type { LearningQuestion } from "../lessons/types";

export type Copy = readonly [ko: string, en: string];
export const SIGNALS = "https://opentelemetry.io/docs/concepts/signals/";
export const MONITORING = "https://sre.google/sre-book/monitoring-distributed-systems/";
export const HISTOGRAMS = "https://prometheus.io/docs/practices/histograms/";
export const LABELS = "https://prometheus.io/docs/practices/naming/";
const TRACES = "https://opentelemetry.io/docs/concepts/signals/traces/";
const SAMPLING = "https://opentelemetry.io/docs/concepts/sampling/";
const FUNCTIONS = "https://prometheus.io/docs/prometheus/latest/querying/functions/";

function referenceFor(concept: string): string {
  if (concept === "safe-evidence") return "https://opentelemetry.io/docs/security/handling-sensitive-data/";
  if (["metrics", "logs", "signals"].includes(concept)) return SIGNALS;
  if (["correlation", "spans", "traces", "trace-context"].includes(concept)) return TRACES;
  if (/cardinality/.test(concept) || concept === "bounded-correlation" || concept === "units") return LABELS;
  if (/sampling/.test(concept)) return SAMPLING;
  if (/histogram|bucket|quantile|measurement-design/.test(concept)) return HISTOGRAMS;
  if (/counter-reset|rate/.test(concept)) return FUNCTIONS;
  if (/trace|span|clock/.test(concept)) return TRACES;
  return MONITORING;
}

/** Original bilingual situations; wrong choices express a specific misconception. */
export function q(
  scenario: string,
  concept: string,
  task: NonNullable<LearningQuestion["task"]>,
  prompt: Copy,
  correct: Copy,
  wrong: readonly [Copy, Copy, Copy],
  explanation: Copy,
): LearningQuestion {
  return {
    type: "multipleChoice", scenario: `signal-lighthouse.v1:${scenario}`, concept, task,
    reference: referenceFor(concept),
    prompt: text(...prompt), choices: [correct, ...wrong].map(copy => text(...copy)),
    answerIndex: 0, explanation: text(...explanation),
  };
}
