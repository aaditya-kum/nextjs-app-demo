import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { createSession } from "@/lib/auth";
import User from "@/models/User";

export async function POST(req) {
  const { email, password } = (await req.json().catch(() => null)) ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 72
  ) {
    return Response.json(
      { error: "Email and 8-72 character password required" },
      { status: 400 },
    );
  }
  await connectDB();
  try {
    const user = await User.create({
      email,
      password: await bcrypt.hash(password, 10),
    });
    await createSession(user._id.toString());
    return Response.json({ email: user.email }, { status: 201 });
  } catch (e) {
    if (e.code === 11000) {
      return Response.json(
        { error: "Email already registered" },
        { status: 409 },
      );
    }
    throw e;
  }
}
