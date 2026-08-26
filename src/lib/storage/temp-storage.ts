import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { env } from "../env";

const BASE_TEMP_DIR = path.join(process.cwd(), "storage", "temp");

// Ensure base temp directory exists
async function ensureBaseDir() {
  try {
    await fs.mkdir(BASE_TEMP_DIR, { recursive: true });
  } catch {}
}
ensureBaseDir();

export interface TempFileRef {
  jobId: string;
  filePath: string;
  fileName: string;
  downloadToken: string;
  expiresAt: number;
}

/**
 * Creates a dedicated isolated temporary directory for a specific processing job
 */
export async function createJobWorkspace(): Promise<{ jobId: string; dirPath: string }> {
  const jobId = crypto.randomUUID();
  const dirPath = path.join(BASE_TEMP_DIR, jobId);
  await fs.mkdir(dirPath, { recursive: true });
  return { jobId, dirPath };
}

/**
 * Generates an HMAC signed download token for a generated temporary file
 */
export function generateDownloadToken(jobId: string, fileName: string, ttlMinutes = 60): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + ttlMinutes * 60 * 1000;
  const payload = `${jobId}:${fileName}:${expiresAt}`;
  const signature = crypto
    .createHmac("sha256", env.TEMP_DOWNLOAD_SECRET)
    .update(payload)
    .digest("hex");
  
  const token = Buffer.from(JSON.stringify({ jobId, fileName, expiresAt, signature })).toString("base64url");
  return { token, expiresAt };
}

/**
 * Validates a signed download token and returns the file path if valid and not expired
 */
export function verifyDownloadToken(token: string): { valid: boolean; jobId?: string; fileName?: string; error?: string } {
  try {
    const raw = Buffer.from(token, "base64url").toString("utf-8");
    const { jobId, fileName, expiresAt, signature } = JSON.parse(raw);

    if (Date.now() > expiresAt) {
      return { valid: false, error: "Download link has expired." };
    }

    const payload = `${jobId}:${fileName}:${expiresAt}`;
    const expectedSignature = crypto
      .createHmac("sha256", env.TEMP_DOWNLOAD_SECRET)
      .update(payload)
      .digest("hex");

    if (crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
      return { valid: true, jobId, fileName };
    }

    return { valid: false, error: "Invalid download signature." };
  } catch {
    return { valid: false, error: "Malformed download token." };
  }
}

/**
 * Permanently purges a job's isolated temporary directory
 */
export async function cleanupJobWorkspace(jobId: string): Promise<void> {
  // Prevent directory traversal attacks
  const safeJobId = path.basename(jobId);
  const dirPath = path.join(BASE_TEMP_DIR, safeJobId);
  try {
    await fs.rm(dirPath, { recursive: true, force: true });
  } catch (err) {
    // Redacted server log
  }
}

/**
 * Scheduled garbage collection reaper for expired temporary files
 */
export async function purgeStaleTempFiles(maxAgeMinutes = 60): Promise<void> {
  try {
    const entries = await fs.readdir(BASE_TEMP_DIR, { withFileTypes: true });
    const now = Date.now();
    const maxAgeMs = maxAgeMinutes * 60 * 1000;

    for (const entry of entries) {
      if (entry.isDirectory()) {
        const itemPath = path.join(BASE_TEMP_DIR, entry.name);
        try {
          const stats = await fs.stat(itemPath);
          if (now - stats.mtimeMs > maxAgeMs) {
            await fs.rm(itemPath, { recursive: true, force: true });
          }
        } catch {}
      }
    }
  } catch {}
}
