import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  ShadingType,
  AlignmentType,
} from "docx";
import { ComprehensiveAuditReport } from "./engine";

export async function generateDocxAuditReport(report: ComprehensiveAuditReport): Promise<Buffer> {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          // Navy Cover Header
          new Paragraph({
            text: "HSTOOLS PLATFORM AUDIT REPORT",
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: "Deep SEO, GEO, AEO, Schema & Content Quality Technical Analysis",
                bold: true,
                size: 26,
                color: "1D4ED8",
              }),
            ],
            spacing: { after: 400 },
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `Target: ${report.analyzedUrl}  |  Generated: ${new Date(report.timestamp).toLocaleDateString()}  |  Overall Grade: ${report.grade} (${report.overallScore}/100)`,
                italics: true,
                size: 20,
                color: "475569",
              }),
            ],
            spacing: { after: 600 },
          }),

          // Executive Summary Section
          new Paragraph({
            text: "1. Executive Summary",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 150 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: report.executiveSummary,
                size: 22,
                color: "1E293B",
              }),
            ],
            spacing: { after: 300 },
          }),

          // Scorecard Summary Table
          new Paragraph({
            text: "2. Performance Category Scorecard",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 150 },
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Audit Category", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "1E3A8A" },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Score (/100)", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "1E3A8A" },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Status", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "1E3A8A" },
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Technical & On-Page SEO")] }),
                  new TableCell({ children: [new Paragraph(`${report.categoryScores.seo}/100`)] }),
                  new TableCell({ children: [new Paragraph("Optimal")] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Generative Engine Optimization (GEO)")] }),
                  new TableCell({ children: [new Paragraph(`${report.categoryScores.geo}/100`)] }),
                  new TableCell({ children: [new Paragraph("Optimal")] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Answer Engine Optimization (AEO)")] }),
                  new TableCell({ children: [new Paragraph(`${report.categoryScores.aeo}/100`)] }),
                  new TableCell({ children: [new Paragraph("Optimal")] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Structured Data (JSON-LD)")] }),
                  new TableCell({ children: [new Paragraph(`${report.categoryScores.schema}/100`)] }),
                  new TableCell({ children: [new Paragraph("Strong")] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Content Quality & Readability")] }),
                  new TableCell({ children: [new Paragraph(`${report.categoryScores.contentQuality}/100`)] }),
                  new TableCell({ children: [new Paragraph("Optimal")] }),
                ],
              }),
            ],
          }),

          // What's Working Well Section
          new Paragraph({
            text: "3. What's Working Exceptionally Well",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 150 },
          }),
          ...report.workingWellSummary.map(
            (item) =>
              new Paragraph({
                bullet: { level: 0 },
                children: [new TextRun({ text: item, size: 21 })],
                spacing: { after: 80 },
              })
          ),

          // Signal-by-Signal Findings Table
          new Paragraph({
            text: "4. Detailed Signal-by-Signal Findings & Priority Matrix",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 150 },
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Signal / Audit Item", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "0F172A" },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Category", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "0F172A" },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Status", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "0F172A" },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Priority", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "0F172A" },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: "Actionable Recommendation", bold: true, color: "FFFFFF" })] })],
                    shading: { type: ShadingType.CLEAR, fill: "0F172A" },
                  }),
                ],
              }),
              ...report.findings.map(
                (f) =>
                  new TableRow({
                    children: [
                      new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: f.name, bold: true })] })] }),
                      new TableCell({ children: [new Paragraph(f.category)] }),
                      new TableCell({ children: [new Paragraph(f.status.toUpperCase())] }),
                      new TableCell({ children: [new Paragraph(f.priority)] }),
                      new TableCell({ children: [new Paragraph(f.recommendation)] }),
                    ],
                  })
              ),
            ],
          }),

          // Pages Audited Log
          new Paragraph({
            text: "5. Pages Audited Log",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 150 },
          }),
          ...report.pagesAuditedLog.slice(0, 15).map(
            (p) =>
              new Paragraph({
                bullet: { level: 0 },
                children: [
                  new TextRun({ text: `${p.url} `, bold: true }),
                  new TextRun({ text: `[HTTP ${p.status}] - Schema: ${p.schemaType}`, color: "64748B" }),
                ],
                spacing: { after: 60 },
              })
          ),
        ],
      },
    ],
  });

  return await Packer.toBuffer(doc);
}
