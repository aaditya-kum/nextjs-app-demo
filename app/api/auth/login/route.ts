import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { createSession } from "@/lib/auth";
import User from "@/models/User";
import {
  loginSchema,
  type LoginInput,
} from "@/lib/validations/auth";
import { handle } from "@/lib/api";
import { getIp, rateLimit, resetLimit } from "@/lib/rateLimit";

export const POST = handle(async (req) => {
  const result = loginSchema.safeParse(await req.json().catch(() => null));
  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }
  const data: LoginInput = result.data;
  const { email, password } = data;

  await connectDB();
  const ip = getIp(req);
  const ipLimit = await rateLimit(`login:ip:${ip}`, 20, 15 * 60 * 1000);
  if (ipLimit) return ipLimit;
  const emailLimit = await rateLimit(
    `login:email:${ip}:${email}`,
    3,
    15 * 60 * 1000,
  );
  if (emailLimit) return emailLimit;

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return Response.json({ error: "Wrong email or password" }, { status: 401 });
  }

  await createSession(user._id.toString());
  await resetLimit(`login:email:${ip}:${email}`, 15 * 60 * 1000);
  return Response.json({ email: user.email });
});
