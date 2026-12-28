import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { createSession } from "@/lib/auth";
import User from "@/models/User";

export async function POST(req) {
  const { email, password } = (await req.json().catch(() => null)) ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return Response.json({ error: "Invalid input" }, { status: 400 });
  }
  await connectDB();
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return Response.json({ error: "Wrong email or password" }, { status: 401 });
  }
  await createSession(user._id.toString());
  return Response.json({ email: user.email });
}
