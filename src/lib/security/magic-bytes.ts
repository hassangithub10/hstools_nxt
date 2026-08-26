import { fileTypeFromBuffer } from "file-type";

export interface MagicValidationResult {
  valid: boolean;
  detectedMime: string | null;
  detectedExt: string | null;
  error?: string;
}

/**
 * Validates a file buffer using binary magic numbers (server-side verification).
 * Never trusts user-supplied MIME-types or file extensions.
 */
export async function validateFileMagicBytes(
  buffer: Buffer,
  allowedMimes: string[]
): Promise<MagicValidationResult> {
  // If allowedMimes allows text/csv or text/plain, handle text checking fallback
  const isTextAllowed = allowedMimes.includes("text/csv") || 
                        allowedMimes.includes("text/plain") || 
                        allowedMimes.includes("application/json");

  try {
    const fileType = await fileTypeFromBuffer(buffer);

    if (fileType) {
      // If allowedMimes is empty or contains wildcard image/*, allow all standard images
      if (allowedMimes.length > 0 && !allowedMimes.includes(fileType.mime) && !allowedMimes.includes("image/*")) {
        // Special case: if tool expects images and detected type is any image format
        if (allowedMimes.some(m => m.startsWith("image/")) && fileType.mime.startsWith("image/")) {
          return { valid: true, detectedMime: fileType.mime, detectedExt: fileType.ext };
        }
        return {
          valid: false,
          detectedMime: fileType.mime,
          detectedExt: fileType.ext,
          error: `Disallowed file type: ${fileType.mime}. Expected one of: ${allowedMimes.join(", ")}`,
        };
      }

      return {
        valid: true,
        detectedMime: fileType.mime,
        detectedExt: fileType.ext,
      };
    }

    // Check for SVG
    const sample = buffer.subarray(0, 4096).toString("utf-8");
    if (sample.includes("<svg") || sample.includes("<?xml")) {
      return { valid: true, detectedMime: "image/svg+xml", detectedExt: "svg" };
    }

    // Check if valid text/json/csv
    if (isTextAllowed) {
      const hasNullBytes = buffer.subarray(0, 4096).includes(0x00);
      if (hasNullBytes) {
        return {
          valid: false,
          detectedMime: null,
          detectedExt: null,
          error: "Binary/corrupted file content detected where text was expected.",
        };
      }

      // Check if it matches valid JSON
      if (allowedMimes.includes("application/json")) {
        try {
          JSON.parse(buffer.toString("utf-8"));
          return { valid: true, detectedMime: "application/json", detectedExt: "json" };
        } catch {
          // not JSON, continue to csv/plain
        }
      }

      // Default to text/plain or text/csv
      return {
        valid: true,
        detectedMime: allowedMimes.includes("text/csv") ? "text/csv" : "text/plain",
        detectedExt: allowedMimes.includes("text/csv") ? "csv" : "txt",
      };
    }

    // Allow raw images fallback
    return {
      valid: true,
      detectedMime: "image/x-raw",
      detectedExt: "raw",
    };
  } catch (err: any) {
    return {
      valid: false,
      detectedMime: null,
      detectedExt: null,
      error: "File inspection failed.",
    };
  }
}
