import { headers } from "next/headers";

/*
  Fixed-window rate limit for the inquiry form.

  Uses Upstash Redis when UPSTASH_REDIS_REST_URL / _TOKEN are set (the only way
  this works across serverless instances). Without them it falls back to an
  in-memory window, which is per-instance and therefore best-effort only.
*/
const WINDOW_SECONDS = 60 * 60;
const MAX_PER_WINDOW = 5;

const memory = new Map<string, { count: number; resetAt: number }>();

export async function clientKey() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  return `inquiry:${ip}`;
}

export async function rateLimit(key: string): Promise<{ ok: boolean }> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (url && token) {
    try {
      const res = await fetch(`${url}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, String(WINDOW_SECONDS), "NX"],
        ]),
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`Upstash ${res.status}`);
      const [incr] = (await res.json()) as { result: number }[];
      return { ok: Number(incr.result) <= MAX_PER_WINDOW };
    } catch (err) {
      // Never block a real inquiry because the limiter is down.
      console.error("[rate-limit] Upstash unavailable, allowing request", err);
      return { ok: true };
    }
  }

  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || now > entry.resetAt) {
    memory.set(key, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 });
    return { ok: true };
  }
  entry.count += 1;
  return { ok: entry.count <= MAX_PER_WINDOW };
}
