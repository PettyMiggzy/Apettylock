// Tiny in-memory limiter so a bot can't burn through the AI budget.
// Good enough for one server instance; swap for a shared store if traffic grows.
const hits = new Map<string, number[]>();

export function limited(req: Request, max: number, windowMs: number) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}
