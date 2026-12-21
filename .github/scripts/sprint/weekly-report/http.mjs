// This repository's Actions logs are public. Errors therefore carry only the
// service name and status code, never a URL, request body, or response body.
export function requireValue(value, name) {
  if (!value) throw new Error(`${name} is required`);
  return value;
}

const RETRYABLE = new Set([429, 500, 502, 503, 504, 529]);

export async function requestJson(service, url, options, { retries = 3, wait = sleep } = {}) {
  // A write that failed midway may still have been applied, so only an explicit
  // "slow down" response is retried for anything but reads.
  const canRetry = (status) => status === 429 || (options.safeToRetry && RETRYABLE.has(status));
  const { safeToRetry, ...init } = options;

  for (let attempt = 0; ; attempt += 1) {
    let response;
    try {
      response = await fetch(url, { ...init, signal: AbortSignal.timeout(30_000) });
    } catch {
      if (safeToRetry && attempt < retries) {
        await wait(2 ** attempt * 1000);
        continue;
      }
      throw new Error(`${service}: connection failed`);
    }
    if (response.ok) {
      try {
        return await response.json();
      } catch {
        throw new Error(`${service}: invalid JSON response`);
      }
    }
    if (!canRetry(response.status) || attempt >= retries) {
      throw new Error(`${service}: HTTP ${response.status}`);
    }
    const retryAfter = Number(response.headers.get("retry-after"));
    await wait(Math.min(retryAfter > 0 ? retryAfter : 2 ** attempt, 60) * 1000);
  }
}

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
