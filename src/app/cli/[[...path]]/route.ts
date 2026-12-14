import type { NextRequest } from "next/server";
import { resolve } from "@/lib/terminal";

export async function GET(request: NextRequest, ctx: RouteContext<"/cli/[[...path]]">) {
  const { path = [] } = await ctx.params;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "site";
  const { status, body } = resolve(path, host);
  return new Response(body, {
    status,
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
  });
}
