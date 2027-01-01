import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";

const protectedRoutes = ["/dashboard", "/profile"];
const authRoutes = ["/login", "/register"];

export async function proxy(request: NextRequest): Promise<NextResponse> {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is required");

  const token = request.cookies.get("session")?.value;
  let loggedIn = false;

  if (token) {
    const key = new TextEncoder().encode(secret);
    try {
      const { payload } = await jwtVerify(token, key, {
        algorithms: ["HS256"],
      });
      loggedIn = typeof payload.userId === "string";
    } catch (error: unknown) {
      if (!(error instanceof Error)) throw error;
    }
  }

  const { pathname } = request.nextUrl;
  const isProtected = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (!loggedIn && isProtected) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (loggedIn && authRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/profile/:path*",
    "/login",
    "/register",
  ],
};
