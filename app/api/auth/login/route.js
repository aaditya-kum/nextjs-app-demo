import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { createSession } from "@/lib/auth";
import User from "@/models/User";
import { loginSchema } from "@/lib/validations/auth";
import { handle } from "@/lib/api";

export const POST = handle(async (req) => {
  const result = loginSchema.safeParse(await req.json().catch(() => null));
  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }
  const { email, password } = result.data;

  await connectDB();
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return Response.json({ error: "Wrong email or password" }, { status: 401 });
  }

  await createSession(user._id.toString());
  return Response.json({ email: user.email });
});
