/**
 * Small, dependency-free helpers for calling things that can fail (the email API, mostly):
 * a hard timeout, retries with exponential backoff and jitter, and a best-effort per-visitor rate
 * limit. The rate limiter lives in memory, so on serverless it is per warm instance: enough to stop a
 * script hammering the form, not a substitute for a shared store if the site ever needs one.
 */

export class TimeoutError extends Error {
  constructor(ms: number) {
    super(`Timed out after ${ms} ms`);
    this.name = "TimeoutError";
  }
}

/** Rejects if `work` takes longer than `ms`. The underlying request is not cancelled, only abandoned. */
export function withTimeout<T>(work: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const clock = new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new TimeoutError(ms)), ms); });
  return Promise.race([work, clock]).finally(() => clearTimeout(timer));
}

/** Errors worth retrying: timeouts, network errors, 429 and 5xx. A 400 or 422 means our request is wrong, so retrying cannot help. */
export function isRetryable(err: unknown): boolean {
  if (err instanceof TimeoutError) return true;
  const status = (err as { statusCode?: number; status?: number })?.statusCode ?? (err as { status?: number })?.status;
  if (typeof status === "number") return status === 429 || status >= 500;
  return true; // no status means a network-level failure
}

/** Runs `work` up to `tries` times, waiting baseMs, 2x, 4x… (plus jitter) between attempts. */
export async function retry<T>(work: () => Promise<T>, { tries = 3, baseMs = 400 }: { tries?: number; baseMs?: number } = {}): Promise<T> {
  let last: unknown;
  for (let attempt = 0; attempt < tries; attempt++) {
    try {
      return await work();
    } catch (err) {
      last = err;
      if (attempt === tries - 1 || !isRetryable(err)) break;
      const wait = baseMs * 2 ** attempt + Math.random() * baseMs;
      await new Promise((r) => setTimeout(r, wait));
    }
  }
  throw last;
}

const hits = new Map<string, number[]>();

/** True if `key` has made `limit` or more calls in the last `windowMs`; otherwise records this call. */
export function isRateLimited(key: string, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) { hits.set(key, recent); return true; }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return false;
}
