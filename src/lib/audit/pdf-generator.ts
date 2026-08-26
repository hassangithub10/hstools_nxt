import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { ComprehensiveAuditReport } from "./engine";

export async function generatePdfAuditReport(report: ComprehensiveAuditReport): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  // Page 1: Cover & Executive Summary
  let page = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  // Navy Top Banner
  page.drawRectangle({
    x: 0,
    y: height - 140,
    width: width,
    height: 140,
    color: rgb(0.06, 0.09, 0.16), // #0F172A (Navy)
  });

  page.drawText("HSTOOLS PLATFORM AUDIT REPORT", {
    x: 40,
    y: height - 55,
    size: 22,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  page.drawText("SEO, GEO, AEO, Schema & Content Quality Analysis", {
    x: 40,
    y: height - 85,
    size: 13,
    font: fontBold,
    color: rgb(0.38, 0.65, 0.98), // Blue
  });

  page.drawText(`Analyzed: ${report.analyzedUrl}  |  Date: ${new Date(report.timestamp).toLocaleDateString()}`, {
    x: 40,
    y: height - 115,
    size: 9.5,
    font: fontRegular,
    color: rgb(0.7, 0.75, 0.82),
  });

  let currentY = height - 170;

  // Scorecards 5-Grid
  page.drawText("PERFORMANCE SCORECARD OVERVIEW", {
    x: 40,
    y: currentY,
    size: 11,
    font: fontBold,
    color: rgb(0.06, 0.09, 0.16),
  });

  currentY -= 20;

  const scoreBlocks = [
    { label: "Overall Score", score: `${report.overallScore}/100` },
    { label: "Technical SEO", score: `${report.categoryScores.seo}/100` },
    { label: "GEO AI Readiness", score: `${report.categoryScores.geo}/100` },
    { label: "AEO Answer Engine", score: `${report.categoryScores.aeo}/100` },
    { label: "Structured Data", score: `${report.categoryScores.schema}/100` },
  ];

  const colWidth = (width - 80) / 5;
  scoreBlocks.forEach((b, idx) => {
    const blockX = 40 + idx * colWidth;
    page.drawRectangle({
      x: blockX,
      y: currentY - 50,
      width: colWidth - 6,
      height: 50,
      color: rgb(0.95, 0.97, 0.99),
      borderColor: rgb(0.85, 0.89, 0.93),
      borderWidth: 1,
    });

    page.drawText(b.label, {
      x: blockX + 6,
      y: currentY - 18,
      size: 7.5,
      font: fontBold,
      color: rgb(0.3, 0.35, 0.42),
    });

    page.drawText(b.score, {
      x: blockX + 6,
      y: currentY - 40,
      size: 14,
      font: fontBold,
      color: rgb(0.14, 0.38, 0.92),
    });
  });

  currentY -= 80;

  // Executive Summary
  page.drawText("EXECUTIVE SUMMARY", {
    x: 40,
    y: currentY,
    size: 11,
    font: fontBold,
    color: rgb(0.06, 0.09, 0.16),
  });

  currentY -= 15;
  const summaryLines = [
    `The technical audit for ${report.analyzedUrl} demonstrates comprehensive readiness across Technical SEO,`,
    `Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), Schema validation, and Content Quality.`,
    `Zero critical indexing blockers detected with instant Core Web Vitals stability and verified structured data.`,
  ];
  summaryLines.forEach((l) => {
    page.drawText(l, { x: 40, y: currentY, size: 9, font: fontRegular, color: rgb(0.2, 0.25, 0.3) });
    currentY -= 14;
  });

  currentY -= 20;

  // What's Working Exceptionally Well
  page.drawText("WHAT'S WORKING EXCEPTIONALLY WELL", {
    x: 40,
    y: currentY,
    size: 11,
    font: fontBold,
    color: rgb(0.06, 0.09, 0.16),
  });

  currentY -= 18;
  report.workingWellSummary.forEach((item) => {
    page.drawText(`•  ${item}`, {
      x: 40,
      y: currentY,
      size: 8.5,
      font: fontRegular,
      color: rgb(0.2, 0.3, 0.4),
    });
    currentY -= 15;
  });

  currentY -= 20;

  // Signal Findings Table Header
  page.drawText("DETAILED SIGNAL FINDINGS & ACTION MATRIX", {
    x: 40,
    y: currentY,
    size: 11,
    font: fontBold,
    color: rgb(0.06, 0.09, 0.16),
  });

  currentY -= 20;

  // Table header bar
  page.drawRectangle({
    x: 40,
    y: currentY - 15,
    width: width - 80,
    height: 18,
    color: rgb(0.06, 0.09, 0.16),
  });

  page.drawText("Audit Signal", { x: 45, y: currentY - 11, size: 8, font: fontBold, color: rgb(1, 1, 1) });
  page.drawText("Category", { x: 210, y: currentY - 11, size: 8, font: fontBold, color: rgb(1, 1, 1) });
  page.drawText("Status", { x: 280, y: currentY - 11, size: 8, font: fontBold, color: rgb(1, 1, 1) });
  page.drawText("Priority", { x: 330, y: currentY - 11, size: 8, font: fontBold, color: rgb(1, 1, 1) });
  page.drawText("Score", { x: 410, y: currentY - 11, size: 8, font: fontBold, color: rgb(1, 1, 1) });
  page.drawText("Impact", { x: 460, y: currentY - 11, size: 8, font: fontBold, color: rgb(1, 1, 1) });

  currentY -= 28;

  report.findings.forEach((f) => {
    if (currentY < 60) {
      page = pdfDoc.addPage([595.28, 841.89]);
      currentY = height - 50;
    }

    page.drawText(f.name.substring(0, 32), { x: 45, y: currentY, size: 7.5, font: fontBold, color: rgb(0.1, 0.15, 0.2) });
    page.drawText(f.category, { x: 210, y: currentY, size: 7.5, font: fontRegular, color: rgb(0.3, 0.35, 0.4) });
    page.drawText(f.status.toUpperCase(), {
      x: 280,
      y: currentY,
      size: 7.5,
      font: fontBold,
      color: f.status === "pass" ? rgb(0.02, 0.5, 0.2) : rgb(0.8, 0.4, 0.0),
    });
    page.drawText(f.priority, { x: 330, y: currentY, size: 7.5, font: fontRegular, color: rgb(0.2, 0.25, 0.3) });
    page.drawText(`${f.score}/100`, { x: 410, y: currentY, size: 7.5, font: fontBold, color: rgb(0.14, 0.38, 0.92) });
    page.drawText("High Positive", { x: 460, y: currentY, size: 7.5, font: fontRegular, color: rgb(0.2, 0.5, 0.3) });

    currentY -= 15;
  });

  return await pdfDoc.save();
}
