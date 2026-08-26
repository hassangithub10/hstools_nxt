import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rate-limiter";
import { 
  csvToJsonProcessor, 
  jsonToCsvProcessor, 
  wordCounterProcessor, 
  percentageCalculatorProcessor, 
  ageCalculatorProcessor, 
  jsonFormatterProcessor, 
  base64Processor, 
  urlEncoderProcessor,
  solarSizingProcessor,
  financialCalculatorProcessor,
  healthCalculatorProcessor
} from "@/lib/processors";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";

  try {
    const body = await req.json();
    const { 
      toolSlug, 
      textInput, 
      calcMode, 
      valA, 
      valB, 
      birthDate, 
      base64Mode, 
      urlMode,
      solarParams,
      financialParams,
      healthParams
    } = body;

    // Rate Limiting
    const rateLimit = await checkRateLimit(`rate:${ip}:${toolSlug}`, 60, 60000);
    if (!rateLimit.success) {
      return NextResponse.json(
        { success: false, error: "Rate limit exceeded. Please wait a moment." },
        { status: 429 }
      );
    }

    if (toolSlug === "solar-sizing-calculator") {
      const res = solarSizingProcessor(solarParams || {
        systemType: "on-grid",
        monthlyKWh: 650,
        peakSunHours: 4.8,
      });
      return NextResponse.json({ success: true, data: res });
    }

    if (toolSlug === "financial-calculator" || toolSlug === "emi-calculator" || toolSlug === "mortgage-calculator" || toolSlug === "compound-interest-calculator") {
      const type = toolSlug === "compound-interest-calculator" ? "compound" : toolSlug === "mortgage-calculator" ? "mortgage" : "emi";
      const res = financialCalculatorProcessor(type, financialParams || {
        principal: parseFloat(valA || "100000"),
        rate: parseFloat(valB || "6.5"),
        years: 15
      });
      return NextResponse.json({ success: true, data: res });
    }

    if (toolSlug === "bmi-calculator" || toolSlug === "health-calculator") {
      const res = healthCalculatorProcessor(
        healthParams?.gender || "male",
        healthParams?.age || 30,
        healthParams?.heightCm || 175,
        healthParams?.weightKg || 70,
        healthParams?.activityLevel || "moderate"
      );
      return NextResponse.json({ success: true, data: res });
    }

    if (toolSlug === "csv-to-json") {
      const res = await csvToJsonProcessor(textInput || "");
      return NextResponse.json(res);
    }

    if (toolSlug === "json-to-csv") {
      const res = await jsonToCsvProcessor(textInput || "");
      return NextResponse.json(res);
    }

    if (toolSlug === "word-counter") {
      const stats = wordCounterProcessor(textInput || "");
      return NextResponse.json({ success: true, data: stats });
    }

    if (toolSlug === "percentage-calculator") {
      const a = parseFloat(valA || "0");
      const b = parseFloat(valB || "0");
      const res = percentageCalculatorProcessor(calcMode || "percentOf", { a, b });
      return NextResponse.json({ success: true, data: res });
    }

    if (toolSlug === "age-calculator") {
      const res = ageCalculatorProcessor(birthDate || "2000-01-01");
      return NextResponse.json({ success: true, data: res });
    }

    if (toolSlug === "json-formatter") {
      const res = jsonFormatterProcessor(textInput || "");
      return NextResponse.json(res);
    }

    if (toolSlug === "base64-encoder-decoder") {
      const res = base64Processor(base64Mode || "encode", textInput || "");
      return NextResponse.json(res);
    }

    if (toolSlug === "url-encoder-decoder") {
      const res = urlEncoderProcessor(urlMode || "encode", textInput || "");
      return NextResponse.json(res);
    }

    return NextResponse.json({ success: false, error: "Unsupported data processor." }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to parse data." },
      { status: 500 }
    );
  }
}
