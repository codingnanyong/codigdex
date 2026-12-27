import { DeleteCommand, GetCommand, PutCommand, QueryCommand, TransactWriteCommand, UpdateCommand,
  type DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import type { ConsentVersions } from "@codigdex/game-core/save/cloud";

export type RecoveryKind = "signup" | "delete";
export type RecoveryFailureStage = "claim" | "profile" | "signup-readiness" | "delete-game" |
  "delete-auth" | "finalize" | "complete" | "failure-record";
export interface RecoveryJob {
  userId: string;
  kind: RecoveryKind;
  phase: "pending" | "committed" | "recovering";
  dueAt: number;
  createdAt?: number;
  attempts?: number;
  lastAttemptAt?: number;
  lastFailedAt?: number;
  lastFailureStage?: RecoveryFailureStage;
  requiresReview?: boolean;
}
const failureStages: RecoveryFailureStage[] = ["claim", "profile", "signup-readiness", "delete-game",
  "delete-auth", "finalize", "complete", "failure-record"];
const conditional = (error: unknown) => !!error && typeof error === "object" &&
  "name" in error && error.name === "ConditionalCheckFailedException";

/** Durable work contains internal ids only; it must not expire before cleanup. */
export function createDynamoRecovery(db: DynamoDBDocumentClient, table: string, qaRunId?: string) {
  if (qaRunId !== undefined && !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(qaRunId)) {
    throw new Error("Invalid QA recovery namespace");
  }
  // Only operator-created QA code supplies this UUID; no HTTP request can select it.
  const suffix = qaRunId ? "#QA#" + qaRunId : "";
  const partition = "ACCOUNT#RECOVERY" + suffix;
  const cursorKey = { pk: "ACCOUNT#MAINTENANCE" + suffix, sk: "RECOVERY_CURSOR" };
  const key = (kind: RecoveryKind, userId: string) => ({ pk: partition, sk: kind + "#" + userId });
  return {
    async begin(kind: RecoveryKind, userId: string, now: number) {
      try {
        await db.send(new PutCommand({ TableName: table,
          Item: { ...key(kind, userId), kind, userId, phase: "pending", dueAt: now + 3600_000,
            createdAt: now, attempts: 0 },
          ConditionExpression: "attribute_not_exists(pk)",
        }));
      } catch (error) { if (!conditional(error)) throw error; }
    },
    async provision(userId: string, consent: ConsentVersions, now: string) {
      // A recovery claim fences off a delayed signup. The profile and commit
      // marker change together, including when the acknowledgement is lost.
      await db.send(new TransactWriteCommand({ TransactItems: [
        { Put: { TableName: table,
          Item: { pk: "USER#" + userId, sk: "PROFILE", state: "active", consent,
            consentedAt: now, minimumAge: 14 },
          ConditionExpression: "attribute_not_exists(pk)",
        } },
        { Update: { TableName: table, Key: key("signup", userId),
          UpdateExpression: "SET phase = :committed",
          ConditionExpression: "phase = :pending",
          ExpressionAttributeValues: { ":pending": "pending", ":committed": "committed" },
        } },
      ] }));
    },
    async complete(kind: RecoveryKind, userId: string) {
      await db.send(new DeleteCommand({ TableName: table, Key: key(kind, userId) }));
    },
    async abortSignup(userId: string) {
      await db.send(new UpdateCommand({ TableName: table, Key: key("signup", userId),
        UpdateExpression: "SET phase = :rollback",
        ConditionExpression: "attribute_exists(pk)",
        ExpressionAttributeValues: { ":rollback": "recovering" },
      }));
    },
    async due(now: number, limit = 5): Promise<RecoveryJob[]> {
      if (!Number.isSafeInteger(limit) || limit < 1 || limit > 20) throw new Error("Invalid recovery batch size");
      // Bound reads as well as destructive work. A persistent cursor prevents
      // recent or repeatedly failing jobs from starving the rest of the queue.
      const jobs: RecoveryJob[] = [];
      const saved = await db.send(new GetCommand({ TableName: table, Key: cursorKey, ConsistentRead: true }));
      let cursor: Record<string, unknown> | undefined = saved.Item?.cursor;
      const resumeAt = saved.Item?.resumeAt;
      if (resumeAt !== undefined && (typeof resumeAt !== "string" ||
          !/^(signup|delete)#[a-zA-Z0-9_-]{1,128}$/.test(resumeAt))) {
        throw new Error("Invalid account recovery cursor");
      }
      let pages = 0;
      do {
        const result = await db.send(new QueryCommand({ TableName: table,
          KeyConditionExpression: resumeAt ? "pk = :pk AND sk >= :resume" : "pk = :pk",
          FilterExpression: "dueAt <= :now",
          ExpressionAttributeValues: { ":pk": partition, ":now": now,
            ...(resumeAt ? { ":resume": resumeAt } : {}) },
          ConsistentRead: true, Limit: limit - jobs.length, ExclusiveStartKey: cursor,
        }));
        for (const row of result.Items ?? []) {
          if (typeof row.userId !== "string" || !/^[a-zA-Z0-9_-]{1,128}$/.test(row.userId) ||
              !["signup", "delete"].includes(row.kind) ||
              !["pending", "committed", "recovering"].includes(row.phase) ||
              !Number.isSafeInteger(row.dueAt) ||
              ["createdAt", "attempts", "lastAttemptAt", "lastFailedAt"].some(field =>
                row[field] !== undefined && (!Number.isSafeInteger(row[field]) || row[field] < 0)) ||
              (row.lastFailureStage !== undefined && !failureStages.includes(row.lastFailureStage)) ||
              (row.requiresReview !== undefined && typeof row.requiresReview !== "boolean")) {
            throw new Error("Invalid account recovery record");
          }
          jobs.push(row as unknown as RecoveryJob);
        }
        cursor = result.LastEvaluatedKey;
        pages++;
      } while (cursor && jobs.length < limit && pages < 10);
      if (cursor) await db.send(new PutCommand({ TableName: table, Item: { ...cursorKey, cursor } }));
      else if (saved.Item) await db.send(new DeleteCommand({ TableName: table, Key: cursorKey }));
      return jobs;
    },
    async defer(job: RecoveryJob) {
      // Inclusive key condition on the next read: ExclusiveStartKey would skip
      // the very job that exhausted this run's budget.
      await db.send(new PutCommand({ TableName: table,
        Item: { ...cursorKey, resumeAt: job.kind + "#" + job.userId },
      }));
    },
    async claim(job: RecoveryJob, now: number) {
      try {
        await db.send(new UpdateCommand({ TableName: table, Key: key(job.kind, job.userId),
          // Keep committed signups distinguishable on subsequent retries.
          UpdateExpression: "SET dueAt = :retry, phase = :claimed, lastAttemptAt = :now ADD attempts :one",
          ConditionExpression: "dueAt = :due AND dueAt <= :now AND phase = :phase",
          ExpressionAttributeValues: { ":due": job.dueAt, ":now": now, ":retry": now + 3600_000,
            ":phase": job.phase, ":claimed": job.phase === "committed" ? "committed" : "recovering", ":one": 1 },
        }));
        return true;
      } catch (error) { if (conditional(error)) return false; throw error; }
    },
    async recordFailure(job: RecoveryJob, attemptAt: number, observedAt: number,
      stage: RecoveryFailureStage, requiresReview: boolean) {
      try {
        await db.send(new UpdateCommand({ TableName: table, Key: key(job.kind, job.userId),
          UpdateExpression: "SET lastFailedAt = :observed, lastFailureStage = :stage" +
            (requiresReview ? ", requiresReview = :review" : ""),
          ConditionExpression: "dueAt = :lease AND phase = :claimed AND lastAttemptAt = :attempt",
          ExpressionAttributeValues: { ":observed": observedAt, ":stage": stage,
            ...(requiresReview ? { ":review": true } : {}),
            ":lease": attemptAt + 3600_000, ":attempt": attemptAt,
            ":claimed": job.phase === "committed" ? "committed" : "recovering" },
        }));
        return true;
      } catch (error) { if (conditional(error)) return false; throw error; }
    },
  };
}

interface RecoveryDependencies {
  queue: ReturnType<typeof createDynamoRecovery>;
  profile(userId: string): Promise<{ state: string } | null>;
  signupReady(userId: string): Promise<boolean>;
  deleteAuth(userId: string): Promise<void>;
  deleteGame(userId: string): Promise<void>;
  finalize(userId: string): Promise<void>;
  onFailure?(failure: { kind: RecoveryKind; phase: RecoveryJob["phase"]; step: RecoveryFailureStage }): void;
}

/** Only durable, server-created work may authorize destruction without a session. */
export async function recoverAccounts(deps: RecoveryDependencies, now: number, limit = 5,
  options: { canStartJob?(): boolean; clock?(): number } = {}) {
  let completed = 0;
  let failed = 0;
  const jobs = await deps.queue.due(now, limit);
  for (let index = 0; index < jobs.length; index++) {
    if (options.canStartJob && !options.canStartJob()) {
      await deps.queue.defer(jobs[index]);
      return { completed, failed, deferred: jobs.length - index };
    }
    const job = jobs[index];
    const attemptAt = options.clock?.() ?? now;
    let step: RecoveryFailureStage = "claim";
    let claimed = false;
    const report = (stage: RecoveryFailureStage) => {
      try { deps.onFailure?.({ kind: job.kind, phase: job.phase, step: stage }); } catch { /* Durable work remains. */ }
    };
    try {
      if (!await deps.queue.claim(job, attemptAt)) continue;
      claimed = true;
      step = "profile";
      if (job.kind === "signup" && job.phase === "committed" &&
          (await deps.profile(job.userId))?.state === "active") {
        // A missing indexed identity may be transient, or an ambiguous signup.
        // Neither is sufficient authority to destroy an active account.
        step = "signup-readiness";
        if (!await deps.signupReady(job.userId)) throw new Error("Signup needs operator review");
        step = "complete";
        await deps.queue.complete(job.kind, job.userId);
        completed++;
        continue;
      }
      // Block writes first. Auth deletion purges sessions and linked tokens even
      // if a previous attempt already removed the auth user itself.
      step = "delete-game";
      await deps.deleteGame(job.userId);
      step = "delete-auth";
      await deps.deleteAuth(job.userId);
      step = "finalize";
      await deps.finalize(job.userId);
      step = "complete";
      if (job.kind === "delete") await deps.queue.complete("signup", job.userId);
      await deps.queue.complete(job.kind, job.userId);
      completed++;
    } catch {
      failed++;
      if (claimed) {
        try {
          await deps.queue.recordFailure(job, attemptAt, options.clock?.() ?? attemptAt, step,
            step === "signup-readiness" || (job.attempts ?? 0) + 1 >= 3);
        } catch { report("failure-record"); }
      }
      report(step);
    }
  }
  return { completed, failed };
}
