import { describe, expect, it, vi } from "vitest";
import { DeleteCommand, PutCommand, QueryCommand, TransactWriteCommand, UpdateCommand,
  type DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { createDynamoRecovery, recoverAccounts, type RecoveryJob } from "@codigdex/game-cloud/recovery";

const now = 10_000_000;
const job: RecoveryJob = { userId: "fixture-player", kind: "delete", phase: "pending", dueAt: now - 1 };
function worker(jobs: RecoveryJob[] = [job]) {
  return {
    queue: { due: vi.fn().mockResolvedValue(jobs), claim: vi.fn().mockResolvedValue(true),
      complete: vi.fn().mockResolvedValue(undefined), begin: vi.fn(), provision: vi.fn(), abortSignup: vi.fn() },
    profile: vi.fn().mockResolvedValue({ state: "active" }), signupReady: vi.fn().mockResolvedValue(true),
    deleteGame: vi.fn().mockResolvedValue(undefined), deleteAuth: vi.fn().mockResolvedValue(undefined),
    finalize: vi.fn().mockResolvedValue(undefined),
  };
}

describe("durable account recovery", () => {
  it("finishes deletion without needing a surviving user session", async () => {
    const deps = worker();
    expect(await recoverAccounts(deps, now)).toEqual({ completed: 1, failed: 0 });
    expect(deps.deleteGame).toHaveBeenCalledWith(job.userId);
    expect(deps.deleteAuth).toHaveBeenCalledWith(job.userId);
    expect(deps.finalize).toHaveBeenCalledWith(job.userId);
    expect(deps.queue.complete).toHaveBeenCalledWith("delete", job.userId);
    expect(deps.deleteGame.mock.invocationCallOrder[0]).toBeLessThan(deps.deleteAuth.mock.invocationCallOrder[0]);
    expect(deps.deleteAuth.mock.invocationCallOrder[0]).toBeLessThan(deps.finalize.mock.invocationCallOrder[0]);
  });

  it.each(["deleteGame", "deleteAuth", "finalize", "complete"] as const)("retains failed %s work for retry", async step => {
    const deps = worker();
    (step === "complete" ? deps.queue.complete : deps[step]).mockRejectedValueOnce(new Error("private-error"));
    expect(await recoverAccounts(deps, now)).toEqual({ completed: 0, failed: 1 });
    if (step !== "complete") expect(deps.queue.complete).not.toHaveBeenCalled();
    expect(await recoverAccounts(deps, now + 3600_000)).toEqual({ completed: 1, failed: 0 });
  });

  it("preserves fully committed accounts and cleans up incomplete signups", async () => {
    for (const phase of ["pending", "committed", "recovering"] as const) {
      const deps = worker([{ ...job, kind: "signup", phase }]);
      await recoverAccounts(deps, now);
      expect(deps.deleteAuth.mock.calls.length).toBe(phase === "committed" ? 0 : 1);
    }
    const incomplete = worker([{ ...job, kind: "signup", phase: "committed" }]);
    incomplete.signupReady.mockResolvedValue(false);
    expect(await recoverAccounts(incomplete, now)).toEqual({ completed: 0, failed: 1 });
    expect(incomplete.deleteAuth).not.toHaveBeenCalled();
    expect(incomplete.queue.complete).not.toHaveBeenCalled();
  });

  it("does no destructive work when another worker owns the claim", async () => {
    const deps = worker();
    deps.queue.claim.mockResolvedValue(false);
    expect(await recoverAccounts(deps, now)).toEqual({ completed: 0, failed: 0 });
    expect(deps.deleteGame).not.toHaveBeenCalled();
  });

  it("reports a fixed failure stage while excluding ids and private errors", async () => {
    const deps = { ...worker(), onFailure: vi.fn() };
    deps.deleteAuth.mockRejectedValueOnce(new Error("private-user-email-and-provider-token"));
    expect(await recoverAccounts(deps, now)).toEqual({ completed: 0, failed: 1 });
    expect(deps.onFailure).toHaveBeenCalledExactlyOnceWith({ kind: "delete", phase: "pending", step: "delete-auth" });
    expect(JSON.stringify(deps.onFailure.mock.calls)).not.toContain(job.userId);
    expect(JSON.stringify(deps.onFailure.mock.calls)).not.toContain("private-user-email");
    deps.deleteGame.mockRejectedValueOnce(new Error("private-token"));
    deps.onFailure.mockImplementationOnce(() => { throw new Error("diagnostic-sink-failed"); });
    expect(await recoverAccounts(deps, now + 3600_000)).toEqual({ completed: 0, failed: 1 });
  });

  it("writes id-only recovery records without TTL and fences late signup commits atomically", async () => {
    const send = vi.fn().mockResolvedValue({});
    const queue = createDynamoRecovery({ send } as unknown as DynamoDBDocumentClient, "fixture");
    await queue.begin("signup", job.userId, now);
    const begin = send.mock.calls[0][0] as PutCommand;
    expect(begin).toBeInstanceOf(PutCommand);
    expect(begin.input.Item).toEqual({ pk: "ACCOUNT#RECOVERY", sk: "signup#fixture-player",
      kind: "signup", userId: job.userId, phase: "pending", dueAt: now + 3600_000 });
    expect(JSON.stringify(begin.input)).not.toContain("expiresAt");
    await queue.provision(job.userId, { terms: "v1", privacy: "v1" }, new Date(now).toISOString());
    const commit = send.mock.calls[1][0] as TransactWriteCommand;
    expect(commit).toBeInstanceOf(TransactWriteCommand);
    expect(commit.input.TransactItems?.[1].Update).toMatchObject({ ConditionExpression: "phase = :pending" });
    await queue.claim(job, now);
    const claim = send.mock.calls[2][0] as UpdateCommand;
    expect(claim.input.ConditionExpression).toBe("dueAt = :due AND dueAt <= :now AND phase = :phase");
    expect(claim.input.ExpressionAttributeValues![":claimed"]).toBe("recovering");
    await queue.complete("delete", job.userId);
    expect(send.mock.calls[3][0]).toBeInstanceOf(DeleteCommand);
  });

  it("continues filtered query pages so a page of recent work does not hide overdue work", async () => {
    const send = vi.fn().mockResolvedValueOnce({})
      .mockResolvedValueOnce({ Items: [], LastEvaluatedKey: { pk: "ACCOUNT#RECOVERY", sk: "cursor" } })
      .mockResolvedValueOnce({ Items: [job] });
    const queue = createDynamoRecovery({ send } as unknown as DynamoDBDocumentClient, "fixture");
    expect(await queue.due(now)).toEqual([job]);
    expect(send.mock.calls[1][0]).toBeInstanceOf(QueryCommand);
    expect(send.mock.calls[2][0].input.ExclusiveStartKey).toEqual({ pk: "ACCOUNT#RECOVERY", sk: "cursor" });
  });

  it("bounds empty filtered pages and saves a cursor for the next operator run", async () => {
    const cursor = { pk: "ACCOUNT#RECOVERY", sk: "cursor" };
    const send = vi.fn().mockResolvedValue({ Items: [], LastEvaluatedKey: cursor }).mockResolvedValueOnce({});
    const queue = createDynamoRecovery({ send } as unknown as DynamoDBDocumentClient, "fixture");
    expect(await queue.due(now)).toEqual([]);
    expect(send.mock.calls.filter(([command]) => command instanceof QueryCommand)).toHaveLength(10);
    expect(send.mock.calls.at(-1)?.[0].input.Item).toMatchObject({ cursor });
  });
});
