export async function incrView(key: string): Promise<number> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    // Graceful fallback: do nothing and return 0 in dev
    return 0;
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      // Upstash REST pipeline
      body: JSON.stringify({
        commands: [["INCR", key]],
      }),
      cache: "no-store",
    });
    const data = await res.json();
    // data = [{ result: number }]
    const n = Array.isArray(data) && data[0] && typeof data[0].result === "number"
      ? data[0].result : 0;
    return n;
  } catch {
    return 0;
  }
}

export async function getViews(key: string): Promise<number> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return 0;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        commands: [["GET", key]],
      }),
      cache: "no-store",
    });
    const data = await res.json();
    const raw = Array.isArray(data) && data[0] ? data[0].result : null;
    const n = raw ? Number(raw) : 0;
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}
