import { NextResponse } from "next/server";

const PRODUCTION_HOSTS = new Set(["sumsmart.ca", "www.sumsmart.ca"]);

export function middleware(request) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";

  if (PRODUCTION_HOSTS.has(host)) {
    return NextResponse.next();
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|assets/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?|ttf)$).*)",
  ],
};
