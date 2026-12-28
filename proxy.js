import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request) {
  const token = request.cookies.get("session")?.value;
  let loggedIn = false;

  if (token) {
    try {
      const key = new TextEncoder().encode(process.env.JWT_SECRET);
      await jwtVerify(token, key, { algorithms: ["HS256"] });
      loggedIn = true;
    } catch {}
  }

  const { pathname } = request.nextUrl;

  if (!loggedIn && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (loggedIn && (pathname === "/login" || pathname === "/register")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};
