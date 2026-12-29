import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const protectedRoutes = [
  "/dashboard",
  "/products",
  "/categories",
  "/orders",
  "/customers",
];
const authRoutes = ["/login", "/register"];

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
    "/products/:path*",
    "/categories/:path*",
    "/orders/:path*",
    "/customers/:path*",
    "/login",
    "/register",
  ],
};
