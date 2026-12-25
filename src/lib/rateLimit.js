// In-memory, per server instance. It slows down casual abuse; on serverless
// hosts each instance counts separately, so use a shared store for strict limits.
const hits = new Map();

export function isRateLimited(request, scope, limit, windowMs) {
  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown";
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) return true;

  if (hits.size > 5000) hits.clear();
  hits.set(key, [...recent, now]);
  return false;
}
