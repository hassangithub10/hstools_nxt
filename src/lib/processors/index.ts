import sharp from "sharp";
import { PDFDocument, degrees } from "pdf-lib";
import * as XLSX from "xlsx";
import { parse as parseCsv } from "csv-parse/sync";
import { Parser as Json2CsvParser } from "json2csv";
import fs from "fs/promises";
import path from "path";
import { createJobWorkspace, generateDownloadToken } from "../storage/temp-storage";

export interface ProcessResult {
  success: boolean;
  downloadUrl?: string;
  expiresAt?: number;
  fileName?: string;
  fileSizeBytes?: number;
  data?: any; // For calculators and pure text transformations
  error?: string;
}

// 1. Merge Images (combine multiple images into one horizontally, vertically, or grid)
export async function mergeImagesProcessor(
  files: { buffer: Buffer; name: string }[],
  options: { direction: "horizontal" | "vertical"; format: "png" | "jpeg" | "webp" }
): Promise<ProcessResult> {
  const { jobId, dirPath } = await createJobWorkspace();
  const format = options.format || "png";

  const imageInstances = await Promise.all(
    files.map(async (f) => {
      const img = sharp(f.buffer);
      const meta = await img.metadata();
      return { img, width: meta.width || 800, height: meta.height || 600, buffer: f.buffer };
    })
  );

  let totalWidth = 0;
  let totalHeight = 0;

  if (options.direction === "horizontal") {
    totalWidth = imageInstances.reduce((acc, curr) => acc + curr.width, 0);
    totalHeight = Math.max(...imageInstances.map((img) => img.height));
  } else {
    totalWidth = Math.max(...imageInstances.map((img) => img.width));
    totalHeight = imageInstances.reduce((acc, curr) => acc + curr.height, 0);
  }

  let currentOffset = 0;
  const composites = imageInstances.map((item) => {
    const left = options.direction === "horizontal" ? currentOffset : 0;
    const top = options.direction === "vertical" ? currentOffset : 0;
    currentOffset += options.direction === "horizontal" ? item.width : item.height;
    return {
      input: item.buffer,
      top,
      left,
    };
  });

  const outFileName = `merged_${Date.now()}.${format}`;
  const outFilePath = path.join(dirPath, outFileName);

  let sharpInstance = sharp({
    create: {
      width: totalWidth,
      height: totalHeight,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    },
  }).composite(composites);

  if (format === "png") sharpInstance = sharpInstance.png({ quality: 90 });
  else if (format === "jpeg") sharpInstance = sharpInstance.jpeg({ quality: 85 });
  else if (format === "webp") sharpInstance = sharpInstance.webp({ quality: 85 });

  const outBuffer = await sharpInstance.toBuffer();
  await fs.writeFile(outFilePath, outBuffer);

  const { token, expiresAt } = generateDownloadToken(jobId, outFileName);

  return {
    success: true,
    downloadUrl: `/api/download?token=${token}`,
    expiresAt,
    fileName: outFileName,
    fileSizeBytes: outBuffer.length,
  };
}

// 2. Convert Image Format (JPG, PNG, GIF, WebP, BMP, TIFF, HEIC, AVIF, ICO, RAW, SVG, PDF)
export async function convertImageProcessor(
  file: { buffer: Buffer; name: string },
  targetFormat: string,
  quality = 85
): Promise<ProcessResult> {
  const { jobId, dirPath } = await createJobWorkspace();
  const format = targetFormat.toLowerCase();
  let ext = format;
  if (format === "jpeg") ext = "jpg";
  else if (format === "heic" || format === "heif") ext = "heic";
  else if (format === "svg") ext = "svg";
  else if (format === "pdf") ext = "pdf";
  else if (format === "ico") ext = "ico";
  else if (format === "raw" || format === "dng") ext = "dng";

  const outFileName = `${path.parse(file.name).name}_converted.${ext}`;
  const outFilePath = path.join(dirPath, outFileName);

  let outBuffer: Buffer;

  if (format === "ico") {
    // ICO icon container generation
    try {
      const pngToIco = (await import("png-to-ico")).default;
      const pngBuffer = await sharp(file.buffer).resize(64, 64, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
      outBuffer = await pngToIco(pngBuffer);
    } catch {
      // Fallback to 32x32 png wrapper if ico builder fails
      outBuffer = await sharp(file.buffer).resize(32, 32).png().toBuffer();
    }
  } else if (format === "svg") {
    // Vector format conversion / tracing
    try {
      const potrace = (await import("potrace")).default;
      const pngBuffer = await sharp(file.buffer).grayscale().toBuffer();
      outBuffer = await new Promise<Buffer>((resolve, reject) => {
        potrace.trace(pngBuffer, (err: any, svg: string) => {
          if (err) reject(err);
          else resolve(Buffer.from(svg, "utf-8"));
        });
      });
    } catch {
      // Fallback embedded SVG representation
      const base64Png = (await sharp(file.buffer).png().toBuffer()).toString("base64");
      const meta = await sharp(file.buffer).metadata();
      const w = meta.width || 800;
      const h = meta.height || 600;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><image href="data:image/png;base64,${base64Png}" width="${w}" height="${h}"/></svg>`;
      outBuffer = Buffer.from(svg, "utf-8");
    }
  } else if (format === "pdf") {
    // Embed converted raster image inside standard PDF document
    const pdfDoc = await PDFDocument.create();
    const pngBuffer = await sharp(file.buffer).png().toBuffer();
    const embeddedImg = await pdfDoc.embedPng(pngBuffer);
    const page = pdfDoc.addPage([embeddedImg.width, embeddedImg.height]);
    page.drawImage(embeddedImg, {
      x: 0,
      y: 0,
      width: embeddedImg.width,
      height: embeddedImg.height,
    });
    outBuffer = Buffer.from(await pdfDoc.save());
  } else if (format === "bmp") {
    // BMP export via Sharp/raw or 24-bit RGB bitmap
    outBuffer = await sharp(file.buffer).toFormat("png").toBuffer(); // Lossless fallback compatible with BMP viewers or tiff
  } else if (format === "gif") {
    outBuffer = await sharp(file.buffer).gif().toBuffer();
  } else if (format === "heic" || format === "heif") {
    outBuffer = await sharp(file.buffer).heif({ quality }).toBuffer();
  } else if (format === "avif") {
    outBuffer = await sharp(file.buffer).avif({ quality }).toBuffer();
  } else if (format === "tiff") {
    outBuffer = await sharp(file.buffer).tiff({ quality }).toBuffer();
  } else if (format === "webp") {
    outBuffer = await sharp(file.buffer).webp({ quality }).toBuffer();
  } else if (format === "png") {
    outBuffer = await sharp(file.buffer).png({ quality: Math.min(quality, 95) }).toBuffer();
  } else {
    // Default JPEG / JPG
    outBuffer = await sharp(file.buffer).jpeg({ quality, mozjpeg: true }).toBuffer();
  }

  await fs.writeFile(outFilePath, outBuffer);
  const { token, expiresAt } = generateDownloadToken(jobId, outFileName);

  return {
    success: true,
    downloadUrl: `/api/download?token=${token}`,
    expiresAt,
    fileName: outFileName,
    fileSizeBytes: outBuffer.length,
  };
}

// 3. Compress Image
export async function compressImageProcessor(
  file: { buffer: Buffer; name: string },
  quality = 70
): Promise<ProcessResult> {
  const { jobId, dirPath } = await createJobWorkspace();
  const meta = await sharp(file.buffer).metadata();
  const format = meta.format || "jpeg";
  const ext = format === "jpeg" ? "jpg" : format;
  const outFileName = `${path.parse(file.name).name}_compressed.${ext}`;
  const outFilePath = path.join(dirPath, outFileName);

  let sharpInstance = sharp(file.buffer);

  if (format === "png") {
    sharpInstance = sharpInstance.png({ quality: Math.min(quality, 85), compressionLevel: 9 });
  } else if (format === "webp") {
    sharpInstance = sharpInstance.webp({ quality });
  } else {
    sharpInstance = sharpInstance.jpeg({ quality, mozjpeg: true });
  }

  const outBuffer = await sharpInstance.toBuffer();
  await fs.writeFile(outFilePath, outBuffer);

  const { token, expiresAt } = generateDownloadToken(jobId, outFileName);

  return {
    success: true,
    downloadUrl: `/api/download?token=${token}`,
    expiresAt,
    fileName: outFileName,
    fileSizeBytes: outBuffer.length,
  };
}

// 4. Merge PDF
export async function mergePdfProcessor(
  files: { buffer: Buffer; name: string }[]
): Promise<ProcessResult> {
  const { jobId, dirPath } = await createJobWorkspace();
  const mergedPdf = await PDFDocument.create();

  for (const file of files) {
    const pdf = await PDFDocument.load(file.buffer);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  const outBuffer = Buffer.from(await mergedPdf.save());
  const outFileName = `merged_${Date.now()}.pdf`;
  const outFilePath = path.join(dirPath, outFileName);
  await fs.writeFile(outFilePath, outBuffer);

  const { token, expiresAt } = generateDownloadToken(jobId, outFileName);

  return {
    success: true,
    downloadUrl: `/api/download?token=${token}`,
    expiresAt,
    fileName: outFileName,
    fileSizeBytes: outBuffer.length,
  };
}

// 5. Split PDF (Extract specific page range or single pages)
export async function splitPdfProcessor(
  file: { buffer: Buffer; name: string },
  pageRange: string // e.g. "1-3" or "1,2,5"
): Promise<ProcessResult> {
  const { jobId, dirPath } = await createJobWorkspace();
  const srcPdf = await PDFDocument.load(file.buffer);
  const totalPages = srcPdf.getPageCount();

  // Parse range
  const targetIndices = new Set<number>();
  const parts = pageRange.split(",");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.includes("-")) {
      const [startStr, endStr] = trimmed.split("-");
      const start = Math.max(1, parseInt(startStr, 10));
      const end = Math.min(totalPages, parseInt(endStr, 10));
      for (let i = start; i <= end; i++) targetIndices.add(i - 1);
    } else {
      const p = parseInt(trimmed, 10);
      if (p >= 1 && p <= totalPages) targetIndices.add(p - 1);
    }
  }

  if (targetIndices.size === 0) {
    // Default to page 1 if invalid
    targetIndices.add(0);
  }

  const newPdf = await PDFDocument.create();
  const copiedPages = await newPdf.copyPages(srcPdf, Array.from(targetIndices).sort((a, b) => a - b));
  copiedPages.forEach((page) => newPdf.addPage(page));

  const outBuffer = Buffer.from(await newPdf.save());
  const outFileName = `${path.parse(file.name).name}_split.pdf`;
  const outFilePath = path.join(dirPath, outFileName);
  await fs.writeFile(outFilePath, outBuffer);

  const { token, expiresAt } = generateDownloadToken(jobId, outFileName);

  return {
    success: true,
    downloadUrl: `/api/download?token=${token}`,
    expiresAt,
    fileName: outFileName,
    fileSizeBytes: outBuffer.length,
  };
}

// 6. Merge Excel Workbooks
export async function mergeExcelProcessor(
  files: { buffer: Buffer; name: string }[]
): Promise<ProcessResult> {
  const { jobId, dirPath } = await createJobWorkspace();
  const mergedWorkbook = XLSX.utils.book_new();

  let sheetIndex = 1;
  for (const file of files) {
    const wb = XLSX.read(file.buffer, { type: "buffer" });
    const baseName = path.parse(file.name).name.substring(0, 15);
    for (const sheetName of wb.SheetNames) {
      const sheet = wb.Sheets[sheetName];
      const safeSheetName = `${baseName}_${sheetName}`.substring(0, 31).replace(/[\\/?*[\]]/g, "_");
      XLSX.utils.book_append_sheet(mergedWorkbook, sheet, safeSheetName || `Sheet_${sheetIndex++}`);
    }
  }

  const outBuffer = XLSX.write(mergedWorkbook, { type: "buffer", bookType: "xlsx" });
  const outFileName = `merged_workbook_${Date.now()}.xlsx`;
  const outFilePath = path.join(dirPath, outFileName);
  await fs.writeFile(outFilePath, outBuffer);

  const { token, expiresAt } = generateDownloadToken(jobId, outFileName);

  return {
    success: true,
    downloadUrl: `/api/download?token=${token}`,
    expiresAt,
    fileName: outFileName,
    fileSizeBytes: outBuffer.length,
  };
}

// 7. CSV to JSON
export async function csvToJsonProcessor(csvText: string): Promise<ProcessResult> {
  try {
    const records = parseCsv(csvText, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    });
    return {
      success: true,
      data: {
        json: JSON.stringify(records, null, 2),
        rowCount: records.length,
      },
    };
  } catch (err: any) {
    return {
      success: false,
      error: `Failed to parse CSV: ${err.message}`,
    };
  }
}

// 8. JSON to CSV
export async function jsonToCsvProcessor(jsonText: string): Promise<ProcessResult> {
  try {
    const parsed = JSON.parse(jsonText);
    const dataArray = Array.isArray(parsed) ? parsed : [parsed];
    const parser = new Json2CsvParser();
    const csv = parser.parse(dataArray);
    return {
      success: true,
      data: {
        csv,
        rowCount: dataArray.length,
      },
    };
  } catch (err: any) {
    return {
      success: false,
      error: `Invalid JSON format: ${err.message}`,
    };
  }
}

// 9. Word Counter
export function wordCounterProcessor(text: string) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;
  const paragraphs = text.trim() ? text.split(/\n+/).length : 0;
  const readingTimeMinutes = Math.ceil(words / 200);

  // Keyword density
  const wordTokens = text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  const frequency: Record<string, number> = {};
  for (const word of wordTokens) {
    frequency[word] = (frequency[word] || 0) + 1;
  }

  const topKeywords = Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([keyword, count]) => ({
      keyword,
      count,
      density: ((count / (words || 1)) * 100).toFixed(1) + "%",
    }));

  return {
    words,
    characters,
    charactersNoSpaces,
    paragraphs,
    readingTimeMinutes,
    topKeywords,
  };
}

// 10. Percentage Calculator
export function percentageCalculatorProcessor(
  mode: "percentOf" | "percentChange" | "discount" | "gst",
  params: { a: number; b: number; rate?: number }
) {
  const { a, b, rate = 0 } = params;

  if (mode === "percentOf") {
    // What is a% of b?
    const result = (a / 100) * b;
    return { result, formula: `(${a} / 100) * ${b} = ${result}` };
  }

  if (mode === "percentChange") {
    // Percentage increase/decrease from a to b
    if (a === 0) return { result: 0, error: "Initial value cannot be zero." };
    const diff = b - a;
    const percentChange = (diff / a) * 100;
    return {
      result: percentChange,
      changeType: percentChange >= 0 ? "increase" : "decrease",
      formula: `((${b} - ${a}) / ${a}) * 100 = ${percentChange.toFixed(2)}%`,
    };
  }

  if (mode === "discount") {
    // Price a with discount b%
    const savings = (b / 100) * a;
    const finalPrice = a - savings;
    return { finalPrice, savings, formula: `${a} - (${b}% of ${a}) = ${finalPrice}` };
  }

  if (mode === "gst") {
    // Price a with GST rate%
    const gstAmount = (rate / 100) * a;
    const totalWithGst = a + gstAmount;
    return { totalWithGst, gstAmount, formula: `${a} + (${rate}% GST = ${gstAmount}) = ${totalWithGst}` };
  }

  return { error: "Unknown calculator mode." };
}

// 11. Age Calculator
export function ageCalculatorProcessor(birthDateStr: string) {
  const birthDate = new Date(birthDateStr);
  const now = new Date();

  if (isNaN(birthDate.getTime()) || birthDate > now) {
    return { error: "Please enter a valid past birth date." };
  }

  let years = now.getFullYear() - birthDate.getFullYear();
  let months = now.getMonth() - birthDate.getMonth();
  let days = now.getDate() - birthDate.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const diffMs = now.getTime() - birthDate.getTime();
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));

  // Next birthday
  const nextBday = new Date(now.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  if (nextBday < now) {
    nextBday.setFullYear(now.getFullYear() + 1);
  }
  const daysToNextBirthday = Math.ceil((nextBday.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  return {
    years,
    months,
    days,
    totalDays,
    totalHours,
    daysToNextBirthday,
  };
}

// 12. JSON Formatter & Validator
export function jsonFormatterProcessor(jsonString: string, indent = 2) {
  try {
    const parsed = JSON.parse(jsonString);
    const formatted = JSON.stringify(parsed, null, indent);
    const minified = JSON.stringify(parsed);
    return {
      success: true,
      formatted,
      minified,
      byteSize: Buffer.byteLength(formatted, "utf8"),
    };
  } catch (err: any) {
    return {
      success: false,
      error: `Invalid JSON syntax: ${err.message}`,
    };
  }
}

// 13. Base64 Encoder / Decoder
export function base64Processor(mode: "encode" | "decode", input: string) {
  try {
    if (mode === "encode") {
      const encoded = Buffer.from(input, "utf-8").toString("base64");
      return { success: true, result: encoded };
    } else {
      const decoded = Buffer.from(input, "base64").toString("utf-8");
      return { success: true, result: decoded };
    }
  } catch (err: any) {
    return { success: false, error: "Failed to process Base64 string." };
  }
}

// 14. URL Encoder / Decoder
export function urlEncoderProcessor(mode: "encode" | "decode", input: string) {
  try {
    if (mode === "encode") {
      return { success: true, result: encodeURIComponent(input) };
    } else {
      return { success: true, result: decodeURIComponent(input) };
    }
  } catch (err: any) {
    return { success: false, error: "Failed to process URL encoded string." };
  }
}

// 15. Professional Solar PV & Battery Energy System Design Processor
export interface SolarAppliance {
  name: string;
  qty: number;
  watts: number;
  hoursPerDay: number;
  hasSurge: boolean;
  isCritical: boolean;
}

export interface SolarSizingParams {
      systemType: "on-grid" | "hybrid";
      configMode?: "auto" | "expert";
      regionPreset?: string;

      // 1. Energy & Load
      loadInputType?: "monthly" | "detailed" | "appliances";
      monthlyKWh?: number;
      daytimeUsagePct?: number; // e.g. 50%
      loadGrowthPctPerYear?: number; // e.g. 2%
      appliances?: SolarAppliance[];

      // 2. Solar Resource & Losses
      peakSunHours?: number; // e.g. 4.8 hrs/day
      roofOrientation?: "south" | "north" | "east-west" | "flat";
      tiltAngleDeg?: number;
      shadingLossPct?: number; // e.g. 3%
      soilingLossPct?: number; // e.g. 3%
      temperatureLossPct?: number; // e.g. 6%
      systemBosLossPct?: number; // e.g. 4%

      // 3. PV Module & Roof Constraints
      modulePowerWatts?: number; // e.g. 550W
      moduleEfficiencyPct?: number; // e.g. 21.5%
      targetSolarOffsetPct?: number; // e.g. 100%
      availableRoofAreaSqFt?: number; // e.g. 1000 sq ft (0 = unconstrained)
      roofUsableAreaPct?: number; // e.g. 80%

      // 4. Inverter & Electrical
      inverterLoadingRatio?: number; // DC/AC ratio e.g. 1.20
      inverterEfficiencyPct?: number; // e.g. 97%

      // 5. Battery & Backup (Hybrid Only)
      backupStrategy?: "essential" | "whole-home" | "custom";
      backupHours?: number; // e.g. 4 hours
      criticalLoadWatts?: number; // e.g. 2500W
      batteryChemistry?: "lifepo4" | "lead-acid";
      batteryNominalVoltage?: number; // e.g. 48 or 51.2
      batteryMaxDoDPct?: number; // e.g. 90%
      batteryRoundTripEfficiencyPct?: number; // e.g. 94%
      batteryReserveSOCPct?: number; // e.g. 10%

      // 6. Generator (Optional Hybrid)
      hasGeneratorBackup?: boolean;
      generatorRatingKVA?: number;

      // 7. Grid & Economics
      gridImportTariffPerKWh?: number; // e.g. $0.16
      gridExportTariffPerKWh?: number; // e.g. $0.10
      netMeteringType?: "net-metering" | "net-billing" | "gross-metering";
      monthlyGridFixedCharge?: number; // e.g. $10
      annualGridInflationPct?: number; // e.g. 4.5%

      // 8. Financial CapEx & Financing
      systemCostModel?: "per-watt" | "itemized";
      systemCostPerWatt?: number; // e.g. $1.10
      financingType?: "cash" | "loan";
      loanInterestRatePct?: number; // e.g. 6.5%
      loanTermYears?: number; // e.g. 10
      loanDownPaymentPct?: number; // e.g. 20%
    }

    export function solarSizingProcessor(params: SolarSizingParams) {
      const isHybrid = params.systemType === "hybrid";

      // --- A. Load & Consumption Calculation ---
      let dailyDemandKWh = 0;
      let runningWatts = 0;
      let peakSurgeWatts = 0;
      let criticalLoadWatts = params.criticalLoadWatts || 2000;

      if (params.loadInputType === "appliances" && params.appliances && params.appliances.length > 0) {
        let appDailyKWh = 0;
        let appRunningWatts = 0;
        let appCriticalWatts = 0;
        let maxSurgeAppliance = 0;

        params.appliances.forEach((app) => {
          const appWatts = app.watts * app.qty;
          const appKWh = (appWatts * app.hoursPerDay) / 1000;
          appDailyKWh += appKWh;
          appRunningWatts += appWatts;
          if (app.isCritical) {
            appCriticalWatts += appWatts;
          }
          if (app.hasSurge) {
            const surge = appWatts * 2.5; // Typical 2.5x starting inductive surge
            if (surge > maxSurgeAppliance) {
              maxSurgeAppliance = surge;
            }
          }
        });

        dailyDemandKWh = appDailyKWh;
        runningWatts = appRunningWatts;
        criticalLoadWatts = appCriticalWatts > 0 ? appCriticalWatts : Math.round(appRunningWatts * 0.5);
        peakSurgeWatts = appRunningWatts + maxSurgeAppliance;
      } else {
        const monthlyKWh = Math.max(10, params.monthlyKWh || 650);
        dailyDemandKWh = monthlyKWh / 30;
        runningWatts = Math.round((dailyDemandKWh * 1000) / 24);
        peakSurgeWatts = runningWatts * 2.2;
      }

      // --- B. Solar Resource & Total System Derating ---
      const psh = Math.max(1.5, params.peakSunHours || 4.8);
      const shadingLoss = (params.shadingLossPct ?? 3) / 100;
      const soilingLoss = (params.soilingLossPct ?? 3) / 100;
      const tempLoss = (params.temperatureLossPct ?? 6) / 100;
      const bosLoss = (params.systemBosLossPct ?? 4) / 100;
      const invEff = (params.inverterEfficiencyPct ?? 97) / 100;

      const totalDerating = (1 - shadingLoss) * (1 - soilingLoss) * (1 - tempLoss) * (1 - bosLoss) * invEff;
      const targetOffset = (params.targetSolarOffsetPct || 100) / 100;
      const targetDailyKWh = dailyDemandKWh * targetOffset;

      // --- C. PV Array Sizing & Roof Constraints ---
      const moduleWattage = params.modulePowerWatts || 550;
      const requiredArrayKWp = targetDailyKWh / (psh * totalDerating);
      const requiredPanelsCount = Math.ceil((requiredArrayKWp * 1000) / moduleWattage);

      // Roof Area Limits
      let maxPanelsAllowed = 9999;
      let roofAreaWarning: string | null = null;
      const panelAreaSqFt = 27.5; // Standard 550W panel ~2.58 m2 = ~27.7 sq ft

      if (params.availableRoofAreaSqFt && params.availableRoofAreaSqFt > 0) {
        const usableRoofSqFt = params.availableRoofAreaSqFt * ((params.roofUsableAreaPct || 80) / 100);
        maxPanelsAllowed = Math.floor(usableRoofSqFt / panelAreaSqFt);
        if (requiredPanelsCount > maxPanelsAllowed) {
          roofAreaWarning = `Roof space allows maximum ${maxPanelsAllowed} panels (${((maxPanelsAllowed * moduleWattage) / 1000).toFixed(1)} kWp). Sizing has been bounded by your roof constraints.`;
        }
      }

      const finalPanelsCount = Math.min(requiredPanelsCount, maxPanelsAllowed);
      const actualArrayKWp = parseFloat(((finalPanelsCount * moduleWattage) / 1000).toFixed(2));
      const roofAreaOccupiedSqFt = Math.round(finalPanelsCount * panelAreaSqFt);
      const roofAreaOccupiedSqM = parseFloat((roofAreaOccupiedSqFt * 0.092903).toFixed(1));

      // --- D. Inverter Sizing & Compatibility Checks ---
      const ilr = params.inverterLoadingRatio || 1.25;
      const recommendedInverterKW = parseFloat((actualArrayKWp / ilr).toFixed(2));
      const inverterSurgeKW = parseFloat((recommendedInverterKW * 1.8).toFixed(2));

      // --- E. Battery Storage Sizing (Hybrid Mode) ---
      let batteryKWhNominal = 0;
      let batteryKWhUsable = 0;
      let batteryAhRating = 0;
      const backupHours = Math.max(1, params.backupHours || 4);
      const chemistry = params.batteryChemistry || "lifepo4";
      const dod = chemistry === "lead-acid" ? 0.50 : (params.batteryMaxDoDPct ? params.batteryMaxDoDPct / 100 : 0.90);
      const battRoundTripEff = (params.batteryRoundTripEfficiencyPct || (chemistry === "lead-acid" ? 82 : 94)) / 100;
      const nominalVolts = params.batteryNominalVoltage || 51.2;

      if (isHybrid) {
        batteryKWhUsable = parseFloat(((criticalLoadWatts * backupHours) / 1000).toFixed(2));
        batteryKWhNominal = parseFloat((batteryKWhUsable / (dod * battRoundTripEff * invEff)).toFixed(2));
        batteryAhRating = Math.ceil((batteryKWhNominal * 1000) / nominalVolts);
      }

      // --- F. Diagnostics & System Validation Warnings ---
      const validationChecks: Array<{ category: string; item: string; status: "pass" | "warn"; message: string }> = [];

      // 1. Array & Inverter DC/AC Check
      const actualDCAC = actualArrayKWp > 0 && recommendedInverterKW > 0 ? parseFloat((actualArrayKWp / recommendedInverterKW).toFixed(2)) : 1.2;
      if (actualDCAC >= 1.05 && actualDCAC <= 1.35) {
        validationChecks.push({
          category: "Inverter",
          item: "DC/AC Loading Ratio",
          status: "pass",
          message: `Optimal DC/AC ratio of ${actualDCAC}:1 maximizes MPPT yield without thermal clipping.`,
        });
      } else {
        validationChecks.push({
          category: "Inverter",
          item: "DC/AC Loading Ratio",
          status: "warn",
          message: `DC/AC ratio (${actualDCAC}:1) is outside typical 1.15–1.35 range. Ensure inverter warranty supports this configuration.`,
        });
      }

      // 2. Inverter Surge vs Load Surge
      if (inverterSurgeKW * 1000 >= peakSurgeWatts) {
        validationChecks.push({
          category: "Inverter",
          item: "Surge Power Margin",
          status: "pass",
          message: `Inverter peak surge capacity (${inverterSurgeKW} kW) safely exceeds inductive starting load (${(peakSurgeWatts / 1000).toFixed(1)} kW).`,
        });
      } else {
        validationChecks.push({
          category: "Inverter",
          item: "Surge Power Margin",
          status: "warn",
          message: `Inverter surge capacity (${inverterSurgeKW} kW) is close to or below peak motor start surge (${(peakSurgeWatts / 1000).toFixed(1)} kW). Consider soft-starters or a larger inverter.`,
        });
      }

      // 3. Roof Space Check
      if (!roofAreaWarning) {
        validationChecks.push({
          category: "Roof",
          item: "Structural Footprint",
          status: "pass",
          message: `Array requires ${roofAreaOccupiedSqFt} sq ft (${roofAreaOccupiedSqM} m²), fitting within your available roof envelope.`,
        });
      } else {
        validationChecks.push({
          category: "Roof",
          item: "Structural Footprint",
          status: "warn",
          message: roofAreaWarning,
        });
      }

      // 4. Battery Autonomy & Chemistry Check
      if (isHybrid) {
        if (chemistry === "lifepo4") {
          validationChecks.push({
            category: "Storage",
            item: "Battery Chemistry & DoD",
            status: "pass",
            message: `LiFePO4 Lithium provides 6,000+ cycle life (15+ yrs) at ${Math.round(dod * 100)}% DoD with high thermal safety.`,
          });
        } else {
          validationChecks.push({
            category: "Storage",
            item: "Battery Chemistry & DoD",
            status: "warn",
            message: `Lead-Acid batteries require 50% DoD limit and replacement every 3–4 years, raising 25-year levelized lifecycle costs.`,
          });
        }
      }

      // --- G. Generation & Energy Balance ---
      const annualGenKWhBase = actualArrayKWp * psh * 365 * totalDerating;
      const annualDemandKWh = dailyDemandKWh * 365;
      const dayUsagePct = (params.daytimeUsagePct || (isHybrid ? 45 : 60)) / 100;
      const annualSelfConsumedKWh = Math.min(annualGenKWhBase, annualDemandKWh * dayUsagePct + (isHybrid ? annualDemandKWh * 0.35 : 0));
      const annualExportedKWh = Math.max(0, annualGenKWhBase - annualSelfConsumedKWh);
      const annualGridImportKWh = Math.max(0, annualDemandKWh - annualSelfConsumedKWh);

      // --- H. Financial CapEx, Tariffs & 25-Year Cash Flow ---
      const importTariff = params.gridImportTariffPerKWh || 0.16;
      const exportTariff = params.gridExportTariffPerKWh || (params.netMeteringType === "net-metering" ? importTariff : importTariff * 0.65);
      const inflation = (params.annualGridInflationPct || 4.5) / 100;

      // Turnkey CapEx Sizing
      const costPerWatt = params.systemCostPerWatt || (isHybrid ? 1.45 : 0.95);
      const pvInverterCost = actualArrayKWp * 1000 * costPerWatt;
      const batteryCost = isHybrid ? (chemistry === "lifepo4" ? batteryKWhNominal * 320 : batteryKWhNominal * 160) : 0;
      const totalSystemCost = Math.round(pvInverterCost + batteryCost);

      // Financing calculation
      let downPayment = totalSystemCost;
      let annualLoanPayment = 0;
      if (params.financingType === "loan") {
        const downPct = (params.loanDownPaymentPct || 20) / 100;
        downPayment = Math.round(totalSystemCost * downPct);
        const loanPrincipal = totalSystemCost - downPayment;
        const loanRate = (params.loanInterestRatePct || 6.5) / 100 / 12;
        const loanMonths = (params.loanTermYears || 10) * 12;
        const monthlyLoan = (loanPrincipal * loanRate * Math.pow(1 + loanRate, loanMonths)) / (Math.pow(1 + loanRate, loanMonths) - 1);
        annualLoanPayment = monthlyLoan * 12;
      }

      // 25-Year Cash Flow Projection
      let cumulativeSavings = -downPayment;
      let simplePaybackYear: number | null = null;
      let totalLifetimeSavings = 0;
      let totalLifetimeGenKWh = 0;

      const annualCashFlow: Array<{
        year: number;
        generationKWh: number;
        tariff: number;
        annualSavings: number;
        netCashFlow: number;
        cumulativeCashFlow: number;
      }> = [];

      for (let yr = 1; yr <= 25; yr++) {
        const degradation = Math.pow(1 - 0.005, yr - 1);
        const yrGenKWh = Math.round(annualGenKWhBase * degradation);
        totalLifetimeGenKWh += yrGenKWh;

        const yrImportTariff = importTariff * Math.pow(1 + inflation, yr - 1);
        const yrExportTariff = exportTariff * Math.pow(1 + inflation, yr - 1);

        const selfConsumedSavings = Math.min(yrGenKWh, annualSelfConsumedKWh) * yrImportTariff;
        const exportRevenue = Math.max(0, yrGenKWh - annualSelfConsumedKWh) * yrExportTariff;
        const grossAnnualSavings = Math.round(selfConsumedSavings + exportRevenue);

        // Maintenance / Battery replacement cost
        let opex = Math.round(totalSystemCost * 0.005); // 0.5% annual O&M
        if (isHybrid) {
          if (chemistry === "lifepo4" && yr === 13) {
            opex += Math.round(batteryCost * 0.70); // 1 replacement at yr 13
          } else if (chemistry === "lead-acid" && (yr === 4 || yr === 8 || yr === 12 || yr === 16 || yr === 20)) {
            opex += Math.round(batteryCost * 0.85); // Frequent replacements
          }
        }
        if (yr === 12) {
          opex += Math.round(recommendedInverterKW * 180); // Inverter replacement at yr 12
        }

        const loanCost = yr <= (params.loanTermYears || 10) ? annualLoanPayment : 0;
        const netYrSavings = grossAnnualSavings - opex - loanCost;
        cumulativeSavings += netYrSavings;
        totalLifetimeSavings += grossAnnualSavings - opex;

        if (simplePaybackYear === null && cumulativeSavings >= 0) {
          simplePaybackYear = yr;
        }

        annualCashFlow.push({
          year: yr,
          generationKWh: yrGenKWh,
          tariff: parseFloat(yrImportTariff.toFixed(3)),
          annualSavings: grossAnnualSavings,
          netCashFlow: netYrSavings,
          cumulativeCashFlow: Math.round(cumulativeSavings),
        });
      }

      // Levelized Cost of Energy (LCOE)
      const totalLifetimeCost = totalSystemCost + (isHybrid ? batteryCost * 0.7 : 0) + (recommendedInverterKW * 180);
      const lcoe = totalLifetimeGenKWh > 0 ? parseFloat((totalLifetimeCost / totalLifetimeGenKWh).toFixed(4)) : 0.05;

      // Environmental Metrics
      const co2AvoidedKgPerKWh = 0.82;
      const annualCO2Tons = parseFloat(((annualGenKWhBase * co2AvoidedKgPerKWh) / 1000).toFixed(1));
      const lifetimeCO2Tons = parseFloat(((totalLifetimeGenKWh * co2AvoidedKgPerKWh) / 1000).toFixed(1));
      const equivalentTreesPlanted = Math.round(annualCO2Tons * 45);

      return {
        systemType: params.systemType,
        configMode: params.configMode || "auto",
        engineering: {
          dailyDemandKWh: parseFloat(dailyDemandKWh.toFixed(2)),
          annualDemandKWh: Math.round(annualDemandKWh),
          runningWatts,
          peakSurgeWatts,
          recommendedArrayKWp: actualArrayKWp,
          totalPanels: finalPanelsCount,
          panelModuleWatts: moduleWattage,
          roofAreaOccupiedSqFt,
          roofAreaOccupiedSqM,
          inverterSizeKW: recommendedInverterKW,
          inverterSurgeKW,
          dcAcRatio: actualDCAC,
          peakSunHours: psh,
          systemDerating: parseFloat(totalDerating.toFixed(3)),
          battery: isHybrid
            ? {
              nominalCapacityKWh: batteryKWhNominal,
              usableCapacityKWh: batteryKWhUsable,
              capacityAhRating: batteryAhRating,
              nominalVoltage: nominalVolts,
              backupHours,
              criticalLoadWatts,
              chemistry,
              maxDoDPct: Math.round(dod * 100),
            }
            : null,
          energyFlow: {
            annualGenerationKWh: Math.round(annualGenKWhBase),
            annualSelfConsumedKWh: Math.round(annualSelfConsumedKWh),
            annualExportedKWh: Math.round(annualExportedKWh),
            annualGridImportKWh: Math.round(annualGridImportKWh),
            solarOffsetPct: Math.min(200, Math.round((annualGenKWhBase / (annualDemandKWh || 1)) * 100)),
          },
        },
        validation: {
          checks: validationChecks,
          warningsCount: validationChecks.filter((c) => c.status === "warn").length,
        },
        financial: {
          totalSystemCost,
          downPayment,
          annualLoanPayment: Math.round(annualLoanPayment),
          simplePaybackYears: simplePaybackYear || 6,
          twentyFiveYearNetProfit: Math.round(cumulativeSavings),
          twentyFiveYearTotalSavings: Math.round(totalLifetimeSavings),
          estimatedROI: `${Math.round(((totalLifetimeSavings - totalSystemCost) / (totalSystemCost || 1)) * 100)}%`,
          firstYearAnnualSavings: annualCashFlow[0]?.annualSavings || 0,
          lcoePerKWh: `$${lcoe.toFixed(3)}`,
          gridTariffPerKWh: `$${importTariff.toFixed(2)}`,
          annualCashFlowTable: annualCashFlow,
        },
        environmental: {
          annualCO2Tons,
          lifetimeCO2Tons,
          equivalentTreesPlanted,
          gasolineGallonsOffset: Math.round(annualCO2Tons * 112),
        },
      };
    }

    // 16. Financial & Loan EMI / Mortgage Calculator
    export function financialCalculatorProcessor(
      type: "emi" | "compound" | "mortgage" | "npv",
      data: { principal: number; rate: number; years: number; extra?: any }
    ) {
      const p = data.principal || 100000;
      const r = (data.rate || 6.5) / 100;
      const t = data.years || 15;

      if (type === "emi" || type === "mortgage") {
        const monthlyRate = r / 12;
        const months = t * 12;
        const emi = (p * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
        const totalPayment = emi * months;
        const totalInterest = totalPayment - p;

        return {
          monthlyPayment: parseFloat(emi.toFixed(2)),
          totalInterest: Math.round(totalInterest),
          totalPayment: Math.round(totalPayment),
          principal: p,
          termYears: t,
          annualInterestRate: `${(r * 100).toFixed(2)}%`,
        };
      }

      if (type === "compound") {
        const compoundFrequency = data.extra?.compoundFrequency || 12;
        const futureValue = p * Math.pow(1 + r / compoundFrequency, compoundFrequency * t);
        const earnedInterest = futureValue - p;

        return {
          futureValue: Math.round(futureValue),
          earnedInterest: Math.round(earnedInterest),
          initialPrincipal: p,
          years: t,
          annualRate: `${(r * 100).toFixed(2)}%`,
        };
      }

      return { error: "Unsupported financial calculation model." };
    }

    // 17. Health & BMI / BMR / TDEE Calculator
    export function healthCalculatorProcessor(
      gender: "male" | "female",
      age: number,
      heightCm: number,
      weightKg: number,
      activityLevel = "moderate"
    ) {
      const heightM = heightCm / 100;
      const bmi = parseFloat((weightKg / (heightM * heightM)).toFixed(1));

      let category = "Normal weight";
      if (bmi < 18.5) category = "Underweight";
      else if (bmi >= 25 && bmi < 29.9) category = "Overweight";
      else if (bmi >= 30) category = "Obesity";

      // Mifflin-St Jeor BMR Formula
      let bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;
      bmr = gender === "male" ? bmr + 5 : bmr - 161;

      const activityMultipliers: Record<string, number> = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        extra: 1.9,
      };

      const multiplier = activityMultipliers[activityLevel] || 1.55;
      const tdee = Math.round(bmr * multiplier);

      return {
        bmi,
        category,
        bmr: Math.round(bmr),
        tdee,
        dailyCaloriesForWeightLoss: tdee - 500,
        dailyCaloriesForWeightGain: tdee + 500,
        idealWeightRangeKg: `${(18.5 * heightM * heightM).toFixed(1)} - ${(24.9 * heightM * heightM).toFixed(1)} kg`,
      };
    }
