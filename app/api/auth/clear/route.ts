import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function GET(): Promise<never> {
  (await cookies()).delete("session");
  redirect("/login");
}
