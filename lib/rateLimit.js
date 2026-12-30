import RateLimit from "@/models/RateLimit";

export function getIp(req) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export async function rateLimit(name, limit, windowMs) {
  const now = Date.now();
  const window = Math.floor(now / windowMs);
  const expiresAt = new Date((window + 1) * windowMs);
  const record = await RateLimit.findOneAndUpdate(
    { key: `${name}:${window}` },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt } },
    { upsert: true, returnDocument: "after" },
  );

  if (record.count <= limit) return null;

  const retryAfter = Math.max(
    1,
    Math.ceil((record.expiresAt.getTime() - Date.now()) / 1000),
  );
  const retryMinutes = Math.max(
    1,
    Math.ceil((record.expiresAt.getTime() - Date.now()) / 60000),
  );
  return Response.json(
    { error: `Too many attempts. Try again in ${retryMinutes} minutes.` },
    { status: 429, headers: { "Retry-After": String(retryAfter) } },
  );
}

export async function resetLimit(name, windowMs) {
  const window = Math.floor(Date.now() / windowMs);
  return RateLimit.deleteOne({ key: `${name}:${window}` });
}
