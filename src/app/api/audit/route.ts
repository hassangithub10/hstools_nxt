import { NextRequest, NextResponse } from "next/server";
import { runFullSiteAudit } from "@/lib/audit/engine";
import { generateDocxAuditReport } from "@/lib/audit/docx-generator";
import { generatePdfAuditReport } from "@/lib/audit/pdf-generator";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const format = searchParams.get("format") || "json";
    const targetUrl = searchParams.get("url") || process.env.NEXT_PUBLIC_SITE_URL || "https://hstools.com";

    const report = runFullSiteAudit(targetUrl);

    if (format === "docx") {
      const docxBuffer = await generateDocxAuditReport(report);
      return new NextResponse(docxBuffer as any, {
        headers: {
          "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "Content-Disposition": `attachment; filename="HSTools_Audit_Report_${new Date().toISOString().split("T")[0]}.docx"`,
        },
      });
    }

    if (format === "pdf") {
      const pdfBytes = await generatePdfAuditReport(report);
      return new NextResponse(Buffer.from(pdfBytes) as any, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="HSTools_Audit_Report_${new Date().toISOString().split("T")[0]}.pdf"`,
        },
      });
    }

    return NextResponse.json({ success: true, report });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || "Failed to generate audit report" }, { status: 500 });
  }
}
