import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { createSession } from "@/lib/auth";
import User from "@/models/User";
import {
  registerSchema,
  type RegisterInput,
} from "@/lib/validations/auth";
import { handle } from "@/lib/api";
import { getIp, rateLimit } from "@/lib/rateLimit";

export const POST = handle(async (req) => {
  const result = registerSchema.safeParse(await req.json().catch(() => null));
  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }
  const data: RegisterInput = result.data;
  const { name, email, password } = data;

  await connectDB();
  const ipLimit = await rateLimit(
    `register:ip:${getIp(req)}`,
    3,
    60 * 60 * 1000,
  );
  if (ipLimit) return ipLimit;

  try {
    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
    });
    await createSession(user._id.toString());
    return Response.json({ email: user.email }, { status: 201 });
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return Response.json(
        { error: "Email already registered" },
        { status: 409 },
      );
    }
    throw error;
  }
});
