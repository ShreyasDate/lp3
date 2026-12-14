import { NextResponse, type NextRequest } from "next/server";
import { findPractical } from "@/data/practicals";

const TERMINAL = /curl|wget|httpie|powershell|xh\/|libfetch|aria2/i;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const ua = request.headers.get("user-agent") ?? "";

  if (TERMINAL.test(ua)) {
    const url = request.nextUrl.clone();
    url.pathname = `/cli${pathname === "/" ? "" : pathname.replace(/\/+$/, "")}`;
    return NextResponse.rewrite(url);
  }

  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "ps" && parts.length === 1) return NextResponse.redirect(new URL("/", request.url));
  if (parts[0] === "data" && parts.length === 1) return NextResponse.redirect(new URL("/#datasets", request.url));
  const p = parts[0] ? findPractical(parts[0]) : undefined;
  if (p && (parts[0] !== p.slug || parts.length > 1)) {
    const hash = parts[1]?.toLowerCase() === "viva" ? "#viva" : "";
    return NextResponse.redirect(new URL(`/${p.slug}${hash}`, request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|cli|favicon.ico|.*\\.[a-z0-9]+$).*)"],
};
