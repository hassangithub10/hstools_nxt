import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
import { verifyDownloadToken, cleanupJobWorkspace } from "@/lib/storage/temp-storage";
import { env } from "@/lib/env";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");

  if (!token) {
    return new NextResponse("Missing download authorization token.", { status: 400 });
  }

  const { valid, jobId, fileName, error } = verifyDownloadToken(token);

  if (!valid || !jobId || !fileName) {
    return new NextResponse(error || "Invalid or expired download link.", { status: 403 });
  }

  const safeJobId = path.basename(jobId);
  const safeFileName = path.basename(fileName);
  const filePath = path.join(/*turbopackIgnore: true*/ process.cwd(), "storage", "temp", safeJobId, safeFileName);

  try {
    const fileBuffer = await fs.readFile(filePath);
    
    // Set headers preventing script execution or inline HTML rendering
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Disposition": `attachment; filename="${safeFileName}"`,
        "Content-Type": "application/octet-stream",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (err) {
    return new NextResponse("File not found or already deleted.", { status: 404 });
  }
}

export async function DELETE(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");

  if (!token) {
    return NextResponse.json({ success: false, error: "Missing token." }, { status: 400 });
  }

  const { valid, jobId } = verifyDownloadToken(token);

  if (valid && jobId) {
    await cleanupJobWorkspace(jobId);
    return NextResponse.json({ success: true, message: "Workspace wiped." });
  }

  return NextResponse.json({ success: false, error: "Invalid token." }, { status: 403 });
}
