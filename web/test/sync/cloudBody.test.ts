import { describe, expect, it, vi } from "vitest";
import {
  AccountBodyTooLarge,
  MAX_ACCOUNT_REQUEST_BYTES,
  readAccountBody,
} from "@/lib/account/requestBody";

function streamed(chunks: Uint8Array[], length?: string) {
  const cancel = vi.fn();
  let index = 0;
  const body = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (index < chunks.length) controller.enqueue(chunks[index++]);
      else controller.close();
    },
    cancel,
  }, { highWaterMark: 0 });
  const request = new Request("https://example.invalid", {
    method: "PUT", body,
    ...(length ? { headers: { "content-length": length } } : {}),
    duplex: "half",
  } as RequestInit);
  return { request, cancel };
}

describe("bounded account request reader", () => {
  it("rejects an oversized Content-Length without reading and cancels the body", async () => {
    const { request, cancel } = streamed([], String(MAX_ACCOUNT_REQUEST_BYTES + 1));
    await expect(readAccountBody(request)).rejects.toBeInstanceOf(AccountBodyTooLarge);
    expect(cancel).toHaveBeenCalledOnce();
  });

  it.each([undefined, "1", "invalid"])("bounds actual streamed bytes despite length %s", async length => {
    const { request, cancel } = streamed([
      new Uint8Array(MAX_ACCOUNT_REQUEST_BYTES), new Uint8Array(1), new Uint8Array(100),
    ], length);
    await expect(readAccountBody(request)).rejects.toBeInstanceOf(AccountBodyTooLarge);
    expect(cancel).toHaveBeenCalledOnce();
    expect(request.body?.locked).toBe(false);
  });

  it("preserves multibyte text split across chunks and accepts the exact limit", async () => {
    const encoded = new TextEncoder().encode('{"text":"한글"}');
    const { request } = streamed([encoded.slice(0, 10), encoded.slice(10)]);
    expect(await readAccountBody(request)).toBe('{"text":"한글"}');
    const exact = streamed([new TextEncoder().encode("a".repeat(MAX_ACCOUNT_REQUEST_BYTES))]);
    expect((await readAccountBody(exact.request)).length).toBe(MAX_ACCOUNT_REQUEST_BYTES);
  });

  it("propagates read failures and releases the stream lock", async () => {
    const request = new Request("https://example.invalid", {
      method: "PUT",
      body: new ReadableStream({ start(controller) { controller.error(new Error("offline")); } }),
      duplex: "half",
    } as RequestInit);
    await expect(readAccountBody(request)).rejects.toThrow("offline");
    expect(request.body?.locked).toBe(false);
  });
});
