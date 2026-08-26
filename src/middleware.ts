import { NextRequest, NextResponse } from "next/server";
import { verifyAdminToken, ADMIN_COOKIE_NAME } from "@/lib/auth/session";

// Suspicious URL injection patterns (SQLi, path traversal, shell injection, XSS vectors)
const SUSPICIOUS_PATTERNS = [
  /(\.\.\/|\.\.\\)/i, // Path traversal
  /(<script|javascript:|data:text\/html)/i, // XSS injection
  /(union(\s+)select|select(\s+).+from|information_schema|benchmark\(|pg_sleep)/i, // SQL injection
  /(etc\/passwd|windows\/win\.ini|cmd\.exe|\/bin\/sh)/i, // System file exposure
  /(\%00|\0)/i, // Null byte injection
];

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const fullUri = `${pathname}${search}`;

  // 1. URL Injection & Malicious Pattern Deep Scan
  for (const pattern of SUSPICIOUS_PATTERNS) {
    if (pattern.test(fullUri)) {
      console.warn(`[SECURITY ALERT] Malicious URL injection detected & blocked: ${fullUri} from IP: ${req.headers.get("x-forwarded-for") || "unknown"}`);
      return new NextResponse(
        JSON.stringify({ success: false, error: "Suspicious request rejected by security firewall." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
  }

  // 2. Admin Route Protection
  if (pathname.startsWith("/admin")) {
    // Exclude the login page itself
    if (pathname === "/admin/login") {
      const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
      if (token) {
        const verified = await verifyAdminToken(token);
        if (verified) {
          return NextResponse.redirect(new URL("/admin", req.url));
        }
      }
      return NextResponse.next();
    }

    // Protect all other /admin routes
    const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) {
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    const verified = await verifyAdminToken(token);
    if (!verified) {
      const response = NextResponse.redirect(new URL("/admin/login", req.url));
      response.cookies.delete(ADMIN_COOKIE_NAME);
      return response;
    }
  }

  // 3. Prevent 404 Cascades on Invalid Static / API Requests
  const response = NextResponse.next();

  // Security Headers
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt
     */
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
