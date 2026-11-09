import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_PATHS = ["/api/auth", "/api/health"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) return NextResponse.next();
  if (!request.cookies.has("session")) return NextResponse.redirect(new URL("/api/auth/login", request.url));
  return NextResponse.next();
}
