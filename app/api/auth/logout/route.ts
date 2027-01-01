import { cookies } from "next/headers";

export async function POST(): Promise<Response> {
  (await cookies()).delete("session");
  return Response.json({ ok: true });
}
