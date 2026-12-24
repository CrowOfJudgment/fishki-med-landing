import { NextResponse, type NextRequest } from "next/server";
import { indexedPaths, localeFromPath, localizedPath, preferredLocale, unlocalizedPath } from "@/lib/site";

const callbackPaths = new Set(["/auth/confirmed", "/preorder/thank-you"]);
const landingPaths = new Set<string>([...indexedPaths, "/preorder-terms", ...callbackPaths]);

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const path = unlocalizedPath(pathname);
  if (!landingPaths.has(path)) return NextResponse.next();
  const explicitLocale = localeFromPath(pathname);
  const locale = explicitLocale ?? preferredLocale(request.headers.get("accept-language"));
  const destination = request.nextUrl.clone();

  if (!explicitLocale && !callbackPaths.has(path)) {
    destination.pathname = localizedPath(path, locale);
    return NextResponse.redirect(destination, {
      status: 307,
      headers: { Vary: "Accept-Language", "Cache-Control": "private, no-store" },
    });
  }

  const headers = new Headers(request.headers);
  headers.set("x-fishki-path", path);
  headers.set("x-fishki-locale", locale);
  destination.pathname = path;
  return explicitLocale
    ? NextResponse.rewrite(destination, { request: { headers } })
    : NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/", "/plans", "/privacy", "/terms", "/premium-terms", "/preorder-terms", "/delete-account", "/safety", "/community-rules", "/auth/confirmed", "/preorder/thank-you", "/en/:path*", "/pl/:path*"],
};
