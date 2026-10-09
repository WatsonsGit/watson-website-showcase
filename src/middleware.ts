import { NextResponse, type NextRequest } from "next/server";

/**
 * Host-aware routing for two domains served by the same Next.js project.
 *
 * imwatson.io (canonical):
 *   /             → Watson personal home (LPM brand)
 *   /edenville    → Edenville Labs consulting page
 *   /garden       → Garden of Edenville Labs (apps)
 *   all other pages render normally
 *
 * edenvillelabs.com (Edenville-only surface):
 *   /             → REWRITES to /edenville content; address bar stays edenvillelabs.com
 *   /apps         → REWRITES to /garden content; address bar stays edenvillelabs.com/apps
 *   /edenville    → renders as-is (mirror of the rewritten root, kept working)
 *   /garden       → renders as-is (mirror of /apps, kept working)
 *   anything else → 308 redirects to imwatson.io/<same path>
 *
 * Why rewrites instead of 301s: Watson wants edenvillelabs.com to remain
 * visible in the address bar when typed. A rewrite serves the inner route
 * without changing the URL the user sees.
 */

const EDENVILLE_HOSTS = new Set([
  "edenvillelabs.com",
  "www.edenvillelabs.com",
]);

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  if (!EDENVILLE_HOSTS.has(host)) return NextResponse.next();

  const path = req.nextUrl.pathname;

  // Root → serve /edenville, URL stays /
  if (path === "/" || path === "") {
    return NextResponse.rewrite(new URL("/edenville", req.url));
  }

  // /apps → serve /garden, URL stays /apps
  if (path === "/apps" || path === "/apps/") {
    return NextResponse.rewrite(new URL("/garden", req.url));
  }

  // /edenville and /garden are valid on edenvillelabs.com too
  if (path === "/edenville" || path === "/garden") {
    return NextResponse.next();
  }

  // Anything else → 308 to imwatson.io (Watson personal pages don't belong
  // on the Edenville Labs surface).
  const target = new URL(path + req.nextUrl.search, "https://imwatson.io");
  return NextResponse.redirect(target, 308);
}

export const config = {
  matcher: [
    // Run on all paths except static assets, _next, API, and files with extensions.
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.).*)",
  ],
};
