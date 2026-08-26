import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { env } from "../env";

const secret = new TextEncoder().encode(env.ADMIN_JWT_SECRET);

export interface AdminTokenPayload {
  userId: string;
  email: string;
  role: "super_admin" | "editor";
}

export async function hashPassword(plainText: string): Promise<string> {
  return await bcrypt.hash(plainText, 12);
}

export async function comparePassword(plainText: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(plainText, hash);
}

export async function signAdminToken(payload: AdminTokenPayload): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h") // 8-hour token duration
    .sign(secret);
}

export async function verifyAdminToken(token: string): Promise<AdminTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });
    return payload as unknown as AdminTokenPayload;
  } catch {
    return null;
  }
}
