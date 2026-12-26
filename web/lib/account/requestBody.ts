import { MAX_CLOUD_SLOT_BYTES } from "@codigdex/game-core/save/cloud";

export const MAX_ACCOUNT_REQUEST_BYTES = MAX_CLOUD_SLOT_BYTES + 1024;

export class AccountBodyTooLarge extends Error {
  constructor() {
    super("payload_too_large");
  }
}

/** Bound bytes while reading, including chunked requests without Content-Length. */
export async function readAccountBody(request: Request, maxBytes = MAX_ACCOUNT_REQUEST_BYTES): Promise<string> {
  const length = request.headers.get("content-length");
  if (length && /^\d+$/.test(length) && Number(length) > maxBytes) {
    await request.body?.cancel().catch(() => undefined);
    throw new AccountBodyTooLarge();
  }
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  const parts: string[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel().catch(() => undefined);
        throw new AccountBodyTooLarge();
      }
      parts.push(decoder.decode(value, { stream: true }));
    }
    parts.push(decoder.decode());
    return parts.join("");
  } finally {
    reader.releaseLock();
  }
}
