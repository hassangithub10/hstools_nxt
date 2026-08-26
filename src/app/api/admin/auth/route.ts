import { NextRequest, NextResponse } from "next/server";
import { signAdminToken, ADMIN_COOKIE_NAME } from "@/lib/auth/session";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password, action } = body;

    // Handle Logout
    if (action === "logout") {
      const response = NextResponse.json({ success: true, message: "Logged out successfully" });
      response.cookies.set(ADMIN_COOKIE_NAME, "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
      });
      return response;
    }

    // Default Admin Credentials from ENV (Fallback for development bootstrap)
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@hstools.com";
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123456";

    // Strict validation
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Please provide both email and password." },
        { status: 400 }
      );
    }

    if (email.toLowerCase() !== ADMIN_EMAIL.toLowerCase() || password !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { success: false, error: "Invalid admin email or password." },
        { status: 401 }
      );
    }

    // Sign JWT Token (24 Hours validity)
    const token = await signAdminToken({
      email: ADMIN_EMAIL,
      role: "superadmin",
    });

    const response = NextResponse.json({
      success: true,
      message: "Admin authentication successful.",
      user: { email: ADMIN_EMAIL, role: "superadmin" },
    });

    // Set Secure HTTP-Only Cookie
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 hours
    });

    return response;
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Authentication failed." },
      { status: 500 }
    );
  }
}
