import RateLimit from "@/models/RateLimit";

export function getIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export async function rateLimit(
  name: string,
  limit: number,
  windowMs: number,
): Promise<Response | null> {
  const now = Date.now();
  const window = Math.floor(now / windowMs);
  const expiresAt = new Date((window + 1) * windowMs);
  const record = await RateLimit.findOneAndUpdate(
    { key: `${name}:${window}` },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt } },
    { upsert: true, returnDocument: "after" },
  );

  if (!record) throw new Error("Failed to update rate limit");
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

export async function resetLimit(
  name: string,
  windowMs: number,
): Promise<unknown> {
  const window = Math.floor(Date.now() / windowMs);
  return RateLimit.deleteOne({ key: `${name}:${window}` });
}
