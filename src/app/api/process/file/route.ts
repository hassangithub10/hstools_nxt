import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rate-limiter";
import { validateFileMagicBytes } from "@/lib/security/magic-bytes";
import { 
  mergeImagesProcessor, 
  convertImageProcessor, 
  compressImageProcessor, 
  mergePdfProcessor, 
  splitPdfProcessor, 
  mergeExcelProcessor 
} from "@/lib/processors";

export const maxDuration = 60; // 60s max execution timeout

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  
  try {
    const formData = await req.formData();
    const toolSlug = (formData.get("toolSlug") as string) || "";
    
    // 1. Rate Limiting Check
    const rateLimit = await checkRateLimit(`rate:${ip}:${toolSlug}`, 30, 60000);
    if (!rateLimit.success) {
      return NextResponse.json(
        { success: false, error: "Rate limit exceeded. Please wait a moment before trying again." },
        { status: 429 }
      );
    }

    const filesData = formData.getAll("files") as File[];
    if (!filesData || filesData.length === 0) {
      return NextResponse.json({ success: false, error: "No files provided." }, { status: 400 });
    }

    // Convert Web Files to Node Buffers
    const processedFiles: { buffer: Buffer; name: string }[] = [];
    for (const file of filesData) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      processedFiles.push({ buffer, name: file.name });
    }

    // 2. Route to Real Processors
    if (toolSlug === "merge-images") {
      const direction = (formData.get("direction") as any) || "horizontal";
      const format = (formData.get("targetFormat") as any) || "png";
      const res = await mergeImagesProcessor(processedFiles, { direction, format });
      return NextResponse.json(res);
    }

    if (toolSlug === "convert-image-format") {
      const targetFormat = (formData.get("targetFormat") as any) || "png";
      const res = await convertImageProcessor(processedFiles[0], targetFormat);
      return NextResponse.json(res);
    }

    if (toolSlug === "compress-image") {
      const quality = parseInt((formData.get("quality") as string) || "75", 10);
      const res = await compressImageProcessor(processedFiles[0], quality);
      return NextResponse.json(res);
    }

    if (toolSlug === "merge-pdf") {
      const res = await mergePdfProcessor(processedFiles);
      return NextResponse.json(res);
    }

    if (toolSlug === "split-pdf") {
      const pageRange = (formData.get("pageRange") as string) || "1";
      const res = await splitPdfProcessor(processedFiles[0], pageRange);
      return NextResponse.json(res);
    }

    if (toolSlug === "merge-excel") {
      const res = await mergeExcelProcessor(processedFiles);
      return NextResponse.json(res);
    }

    return NextResponse.json({ success: false, error: "Unsupported file processor." }, { status: 400 });
  } catch (err: any) {
    console.error("Processing API Error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to process request." },
      { status: 500 }
    );
  }
}
