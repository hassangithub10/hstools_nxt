import { categories, subcategories, tools, adminUsers, siteSettings } from "./schema";
import { hashPassword } from "../security/auth";

export interface SeedDataResult {
  categoriesCount: number;
  subcategoriesCount: number;
  toolsCount: number;
}

// Active Live Tools (Solar Sizing Calculator Ranked #1)
export const activePhase1Tools = [
  {
    slug: "solar-sizing-calculator",
    name: "Solar PV & Battery System Design Calculator (On-Grid & Hybrid)",
    tagline: "Professional solar engineering tool: PV array sizing, DC/AC inverter selection, LiFePO4 battery bank, appliance load profiler & 25-year financial ROI.",
    categorySlug: "calculators",
    description: "Industry-grade Solar PV & Battery energy storage system designer. Simulates appliance-level load profiles, peak sun hours (PSH), thermal & soiling derating factors, DC/AC inverter loading ratio, LiFePO4 lithium battery capacity (kWh & Ah @ 51.2V), system compatibility diagnostics, Levelized Cost of Energy (LCOE), and 25-year net metering cash flow.",
    icon: "Sun",
    status: "active",
    allowedMimeTypes: [],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "How does the Solar Sizing Calculator compute required PV capacity?", answer: "The calculator calculates your total daily kWh consumption (either from monthly bills or an itemized appliance load table), factors in local Peak Sun Hours (PSH), and adjusts for comprehensive system losses (shading, soiling, temperature coefficient, and wiring derating) using IEEE/NREL standard formulas." },
      { question: "What is the difference between On-Grid and Hybrid Solar Systems?", answer: "On-Grid systems synchronize with the utility grid to export excess daytime solar energy under Net Metering for bill credits. Hybrid systems integrate intelligent LiFePO4 lithium battery storage to provide uninterrupted backup during grid blackouts and maximize nighttime self-consumption." },
      { question: "How is the LiFePO4 Battery Bank sized in Hybrid Mode?", answer: "Battery capacity is computed based on your designated critical outage loads and desired autonomy hours, divided by maximum Depth of Discharge (90% for LiFePO4 vs 50% for Lead-Acid) and inverter round-trip conversion efficiency." },
      { question: "How are Levelized Cost of Energy (LCOE) and 25-Year ROI calculated?", answer: "The financial engine models 25 years of generation accounting for 0.5%/year panel degradation, local utility tariff inflation (3–7%/yr), scheduled inverter/battery replacements, and computes simple payback, net cumulative profit, and lifetime LCOE ($/kWh)." }
    ],
    howToSteps: [
      { step: "Choose System Type & Mode", detail: "Select On-Grid (Net Metering) or Hybrid (Battery Backup), and toggle Smart Auto-Design or Expert Mode." },
      { step: "Set Location & Load Profile", detail: "Pick your geographic region or input your monthly kWh consumption / build an appliance load list." },
      { step: "Configure Inverter & Storage", detail: "Adjust PV module wattage, roof area constraints, battery chemistry (LiFePO4), and backup duration." },
      { step: "Review Diagnostics & 25-Yr ROI", detail: "Examine engineering compatibility checkmarks, system BOM, cash flow table, and carbon offset metrics." }
    ]
  },
  {
    slug: "merge-images",
    name: "Merge Images",
    tagline: "Combine multiple JPG, PNG, or WebP images horizontally or vertically into a single image.",
    categorySlug: "image-tools",
    description: "Easily merge multiple photos and images into one cohesive image. Customize layout direction (horizontal, vertical) and export to high-quality PNG, JPEG, or WebP.",
    icon: "Layers",
    status: "active",
    allowedMimeTypes: ["image/*"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "Is there any loss of image quality when merging?", answer: "No, images are merged using pixel-perfect Sharp rendering with customizable quality settings." },
      { question: "Are my uploaded photos stored on your server?", answer: "No. Files are processed in isolated temporary memory and automatically deleted within 60 minutes." }
    ],
    howToSteps: [
      { step: "Upload Images", detail: "Select or drag and drop 2 or more image files." },
      { step: "Configure Layout", detail: "Choose whether to merge images horizontally or vertically." },
      { step: "Merge & Download", detail: "Click Merge and instantly download your combined image." }
    ]
  },
  {
    slug: "convert-image-format",
    name: "Image Converter",
    tagline: "Convert images seamlessly between JPG, PNG, GIF, WebP, BMP, TIFF, HEIC, AVIF, ICO, RAW, SVG, and PDF.",
    categorySlug: "image-tools",
    description: "Universal image conversion engine. Converts photos, icons, camera raw files, and vector graphics with precision.",
    icon: "RefreshCw",
    status: "active",
    allowedMimeTypes: ["image/*"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "Which formats can I convert to?", answer: "You can convert between JPG/JPEG, PNG, GIF, WebP, BMP, TIFF, HEIC/HEIF, AVIF, ICO, RAW/DNG, SVG (vector), and PDF." }
    ],
    howToSteps: [
      { step: "Upload File", detail: "Choose an image in any format from your device." },
      { step: "Choose Target Format", detail: "Select your desired output format (Raster, Vector SVG, Icon ICO, or Document PDF)." },
      { step: "Download", detail: "Save your converted file instantly." }
    ]
  },
  {
    slug: "compress-image",
    name: "Compress Image",
    tagline: "Reduce image file size without sacrificing visible visual quality.",
    categorySlug: "image-tools",
    description: "Smart lossy and lossless image compression for JPG, PNG, and WebP. Drastically reduce page load times and storage requirements.",
    icon: "Minimize2",
    status: "active",
    allowedMimeTypes: ["image/jpeg", "image/png", "image/webp"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "How much file size reduction can I expect?", answer: "Typically between 40% and 80% reduction depending on the source format and complexity." }
    ],
    howToSteps: [
      { step: "Drop Image", detail: "Upload your high-resolution image." },
      { step: "Adjust Quality", detail: "Set your target compression level." },
      { step: "Download", detail: "Retrieve your lightweight image." }
    ]
  },
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    tagline: "Combine multiple PDF documents into one single organized PDF file.",
    categorySlug: "pdf-tools",
    description: "Merge multiple PDF files in seconds with page preservation and high fidelity. 100% private and secure.",
    icon: "FilePlus",
    status: "active",
    allowedMimeTypes: ["application/pdf"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "Is there a limit on how many PDFs I can merge?", answer: "You can merge multiple PDFs within your configured upload size allowance." }
    ],
    howToSteps: [
      { step: "Upload PDFs", detail: "Select two or more PDF files." },
      { step: "Arrange & Merge", detail: "Confirm order and click Merge PDF." },
      { step: "Download", detail: "Download your consolidated document." }
    ]
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    tagline: "Extract individual pages or specific page ranges from a PDF document.",
    categorySlug: "pdf-tools",
    description: "Extract specific pages or separate entire chapters from your PDF files with custom page range syntax (e.g. 1-3, 5).",
    icon: "Scissors",
    status: "active",
    allowedMimeTypes: ["application/pdf"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "How do I specify page ranges?", answer: "Use comma-separated ranges such as '1-4, 7, 9-12'." }
    ],
    howToSteps: [
      { step: "Upload PDF", detail: "Choose the PDF you want to split." },
      { step: "Enter Page Range", detail: "Specify pages to extract (e.g., 1-5)." },
      { step: "Extract", detail: "Download your new targeted PDF." }
    ]
  },
  {
    slug: "merge-excel",
    name: "Merge Excel Workbooks",
    tagline: "Consolidate multiple XLSX / XLS spreadsheets and sheets into one single workbook.",
    categorySlug: "document-tools",
    description: "Merge multiple Excel sheets from different files into a master spreadsheet without losing structure or formatting.",
    icon: "Table",
    status: "active",
    allowedMimeTypes: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.ms-excel"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "Are formulas preserved?", answer: "Standard formulas and values across worksheets are preserved in the merged workbook." }
    ],
    howToSteps: [
      { step: "Upload Workbooks", detail: "Select your Excel files." },
      { step: "Consolidate", detail: "Click Merge to combine all sheets." },
      { step: "Download", detail: "Save your merged XLSX file." }
    ]
  },
  {
    slug: "csv-to-json",
    name: "CSV to JSON Converter",
    tagline: "Convert CSV tabular data into structured JSON objects or arrays.",
    categorySlug: "converters",
    description: "Instant CSV to JSON transformer with support for headers, automatic type inference, and formatted JSON output.",
    icon: "FileCode",
    status: "active",
    allowedMimeTypes: ["text/csv", "text/plain"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "Can I paste CSV text directly?", answer: "Yes, you can both upload a .csv file or paste raw text." }
    ],
    howToSteps: [
      { step: "Input CSV", detail: "Upload or paste your CSV content." },
      { step: "Convert", detail: "Parse instantly into JSON." },
      { step: "Copy or Download", detail: "Copy to clipboard or download as .json." }
    ]
  },
  {
    slug: "json-to-csv",
    name: "JSON to CSV Converter",
    tagline: "Transform JSON data and array objects into standard CSV spreadsheets.",
    categorySlug: "converters",
    description: "Convert nested or flat JSON payloads into RFC 4180 compliant CSV files with customizable headers.",
    icon: "FileSpreadsheet",
    status: "active",
    allowedMimeTypes: ["application/json", "text/plain"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "Does this handle nested objects?", answer: "Yes, nested keys are flattened or represented cleanly in output columns." }
    ],
    howToSteps: [
      { step: "Input JSON", detail: "Paste JSON payload or upload .json file." },
      { step: "Generate CSV", detail: "Click Convert to parse fields." },
      { step: "Download", detail: "Save your .csv file." }
    ]
  },
  {
    slug: "word-counter",
    name: "Word & Character Counter",
    tagline: "Real-time word, character, sentence count and keyword density analysis.",
    categorySlug: "developer-text-tools",
    description: "Professional text statistics tool for writers, SEOs, and developers. Analyze reading time, character count without spaces, and keyword frequency.",
    icon: "Type",
    status: "active",
    allowedMimeTypes: ["text/plain"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "How is reading time calculated?", answer: "Based on an average reading speed of 200 words per minute." }
    ],
    howToSteps: [
      { step: "Enter Text", detail: "Type or paste your text into the editor." },
      { step: "View Metrics", detail: "See live counts for words, chars, and reading time." }
    ]
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    tagline: "Calculate percentages, percentage increases, discounts, and GST/VAT instantly.",
    categorySlug: "calculators",
    description: "All-in-one percentage calculation suite with breakdown formulas for everyday finance, commerce, and mathematics.",
    icon: "Percent",
    status: "active",
    allowedMimeTypes: [],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "What modes are supported?", answer: "Calculate % of a number, percentage increase/decrease, retail discounts, and GST/VAT addition." }
    ],
    howToSteps: [
      { step: "Select Mode", detail: "Choose percentage calculation type." },
      { step: "Input Numbers", detail: "Enter base values and rates." },
      { step: "Get Result", detail: "View instant calculation with step-by-step breakdown." }
    ]
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    tagline: "Calculate precise age in years, months, days, hours, and countdown to next birthday.",
    categorySlug: "calculators",
    description: "Accurate chronological age calculator. Determine exact elapsed time and days remaining until your next milestone celebration.",
    icon: "Calendar",
    status: "active",
    allowedMimeTypes: [],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "Does this account for leap years?", answer: "Yes, leap years and variable month lengths are accurately calculated." }
    ],
    howToSteps: [
      { step: "Pick Birth Date", detail: "Select your date of birth." },
      { step: "Calculate", detail: "View your detailed age breakdown." }
    ]
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter & Validator",
    tagline: "Format, validate, beautify, and minify JSON payloads with syntax error detection.",
    categorySlug: "developer-text-tools",
    description: "Format messy JSON with custom indentation, validate RFC-compliant syntax, and minify for production payloads.",
    icon: "Braces",
    status: "active",
    allowedMimeTypes: ["application/json", "text/plain"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "Does it show the line where my JSON is broken?", answer: "Yes, syntax error messages pinpoint the exact parse discrepancy." }
    ],
    howToSteps: [
      { step: "Paste JSON", detail: "Paste unformatted or raw JSON string." },
      { step: "Format or Minify", detail: "Click Prettify or Minify." },
      { step: "Copy Result", detail: "Copy cleanly indented output with one click." }
    ]
  },
  {
    slug: "base64-encoder-decoder",
    name: "Base64 Encoder / Decoder",
    tagline: "Encode and decode text strings or binary files to and from Base64 representation.",
    categorySlug: "developer-text-tools",
    description: "RFC 4648 compliant Base64 encoding and decoding utility for developers and data pipelines.",
    icon: "Binary",
    status: "active",
    allowedMimeTypes: ["text/plain"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "Is Base64 encryption?", answer: "No, Base64 is an encoding scheme for safe binary transmission, not cryptographic encryption." }
    ],
    howToSteps: [
      { step: "Choose Mode", detail: "Select Encode or Decode." },
      { step: "Enter Input", detail: "Paste text or Base64 string." },
      { step: "Convert", detail: "Get instant converted string." }
    ]
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder / Decoder",
    tagline: "Safely encode and decode query parameters and URI components.",
    categorySlug: "developer-text-tools",
    description: "Transform special characters into percent-encoded strings for standard web URLs and APIs.",
    icon: "Link",
    status: "active",
    allowedMimeTypes: ["text/plain"],
    schemaType: "SoftwareApplication",
    faqData: [
      { question: "Why is URL encoding necessary?", answer: "To safely transmit reserved and non-ASCII characters inside URL queries." }
    ],
    howToSteps: [
      { step: "Input URL or Param", detail: "Paste URL component string." },
      { step: "Encode / Decode", detail: "Toggle encoding or decoding." },
      { step: "Copy Output", detail: "Copy safe RFC-encoded URL." }
    ]
  }
];

// Seed generator for planned conversion pairs (100+ planned pairs marked as status: 'planned', noindex)
export function generatePlannedConversions(): Array<{ slug: string; name: string; tagline: string; categorySlug: string }> {
  const formats = [
    "png", "jpg", "jpeg", "webp", "avif", "tiff", "bmp", "gif", "ico", "svg", "eps", "psd", "hdr", "tga",
    "pdf", "docx", "doc", "txt", "rtf", "odt", "html", "epub", "mobi",
    "xlsx", "xls", "csv", "tsv", "ods", "json", "xml", "yaml", "sql",
    "mp4", "avi", "mov", "mkv", "webm", "flv", "wmv",
    "mp3", "wav", "aac", "ogg", "flac", "m4a", "wma"
  ];

  const conversions: Array<{ slug: string; name: string; tagline: string; categorySlug: string }> = [];

  // Generate logical programmatic pairs
  const imageFormats = ["png", "jpg", "webp", "avif", "tiff", "bmp", "gif", "ico", "svg", "eps", "pdf"];
  for (const src of imageFormats) {
    for (const dest of imageFormats) {
      if (src !== dest && conversions.length < 50) {
        conversions.push({
          slug: `${src}-to-${dest}`,
          name: `${src.toUpperCase()} to ${dest.toUpperCase()} Converter`,
          tagline: `Convert ${src.toUpperCase()} files to high-quality ${dest.toUpperCase()} online.`,
          categorySlug: "converters"
        });
      }
    }
  }

  const docFormats = ["pdf", "docx", "doc", "txt", "rtf", "odt", "html", "epub"];
  for (const src of docFormats) {
    for (const dest of docFormats) {
      if (src !== dest && conversions.length < 90) {
        conversions.push({
          slug: `${src}-to-${dest}`,
          name: `${src.toUpperCase()} to ${dest.toUpperCase()} Converter`,
          tagline: `Transform ${src.toUpperCase()} documents directly to ${dest.toUpperCase()} format.`,
          categorySlug: "converters"
        });
      }
    }
  }

  const dataFormats = ["csv", "json", "xml", "yaml", "tsv", "xlsx", "sql"];
  for (const src of dataFormats) {
    for (const dest of dataFormats) {
      if (src !== dest && conversions.length < 120) {
        conversions.push({
          slug: `${src}-to-${dest}`,
          name: `${src.toUpperCase()} to ${dest.toUpperCase()} Converter`,
          tagline: `Convert structured ${src.toUpperCase()} datasets into ${dest.toUpperCase()} records.`,
          categorySlug: "converters"
        });
      }
    }
  }

  return conversions;
}

// Seed generator for planned calculators (100+ planned calculators marked as status: 'planned', noindex)
export function generatePlannedCalculators(): Array<{ slug: string; name: string; tagline: string; categorySlug: string }> {
  const calcTypes = [
    // Financial (30)
    { prefix: "emi", label: "EMI Loan" },
    { prefix: "mortgage", label: "Mortgage Repayment" },
    { prefix: "compound-interest", label: "Compound Interest" },
    { prefix: "simple-interest", label: "Simple Interest" },
    { prefix: "car-loan", label: "Car Loan" },
    { prefix: "salary", label: "Net Take-Home Salary" },
    { prefix: "income-tax", label: "Income Tax" },
    { prefix: "sales-tax", label: "Sales Tax & VAT" },
    { prefix: "retirement-savings", label: "Retirement Savings" },
    { prefix: "401k", label: "401(k) Growth" },
    { prefix: "sip", label: "Mutual Fund SIP" },
    { prefix: "lump-sum", label: "Lump Sum Investment" },
    { prefix: "inflation", label: "Inflation Depreciation" },
    { prefix: "crypto-profit", label: "Cryptocurrency Profit/Loss" },
    { prefix: "roi", label: "Return on Investment (ROI)" },
    { prefix: "cagr", label: "CAGR Compound Annual Growth" },
    { prefix: "margin", label: "Gross & Net Profit Margin" },
    { prefix: "markup", label: "Retail Markup" },
    { prefix: "break-even", label: "Break-Even Point" },
    { prefix: "depreciation", label: "Asset Depreciation" },
    { prefix: "tip", label: "Restaurant Tip & Bill Split" },
    { prefix: "hourly-to-salary", label: "Hourly Wage to Annual Salary" },
    { prefix: "down-payment", label: "Home Down Payment" },
    { prefix: "real-estate-roi", label: "Rental Property ROI" },
    { prefix: "dividend-yield", label: "Stock Dividend Yield" },
    { prefix: "bond-yield", label: "Bond Yield to Maturity" },
    { prefix: "credit-card-payoff", label: "Credit Card Debt Payoff" },
    { prefix: "student-loan", label: "Student Loan Amortization" },
    { prefix: "fixed-deposit", label: "Fixed Deposit (FD) Return" },
    { prefix: "recurring-deposit", label: "Recurring Deposit (RD)" },

    // Health & Fitness (25)
    { prefix: "bmi", label: "Body Mass Index (BMI)" },
    { prefix: "bmr", label: "Basal Metabolic Rate (BMR)" },
    { prefix: "tdee", label: "Total Daily Energy Expenditure (TDEE)" },
    { prefix: "calorie-deficit", label: "Calorie Deficit & Weight Loss" },
    { prefix: "body-fat", label: "Body Fat Percentage" },
    { prefix: "ideal-weight", label: "Ideal Body Weight" },
    { prefix: "water-intake", label: "Daily Water Intake" },
    { prefix: "macro-nutrient", label: "Macronutrient Ratio" },
    { prefix: "pregnancy-due-date", label: "Pregnancy Due Date" },
    { prefix: "ovulation", label: "Ovulation & Fertility Window" },
    { prefix: "target-heart-rate", label: "Target Workout Heart Rate" },
    { prefix: "one-rep-max", label: "1-Rep Max (1RM)" },
    { prefix: "pace", label: "Running & Marathon Pace" },
    { prefix: "sleep-cycle", label: "Sleep REM Cycle Optimizer" },
    { prefix: "blood-alcohol", label: "Blood Alcohol Content (BAC)" },
    { prefix: "lean-body-mass", label: "Lean Body Mass" },
    { prefix: "waist-to-hip", label: "Waist-to-Hip Ratio" },
    { prefix: "intermittent-fasting", label: "Intermittent Fasting Timer" },
    { prefix: "protein-intake", label: "Daily Protein Intake Requirement" },
    { prefix: "steps-to-calories", label: "Steps to Calories Burned" },

    // Math & Science (25)
    { prefix: "fraction", label: "Fraction Addition & Reduction" },
    { prefix: "scientific-notation", label: "Scientific Notation" },
    { prefix: "standard-deviation", label: "Standard Deviation & Variance" },
    { prefix: "probability", label: "Probability & Combinations" },
    { prefix: "matrix-multiplication", label: "Matrix Multiplication" },
    { prefix: "logarithm", label: "Logarithm & Natural Log" },
    { prefix: "quadratic-equation", label: "Quadratic Equation Solver" },
    { prefix: "triangle-area", label: "Triangle Area & Hypotenuse" },
    { prefix: "circle-radius", label: "Circle Circumference & Area" },
    { prefix: "volume-cylinder", label: "Cylinder & Sphere Volume" },
    { prefix: "pythagorean", label: "Pythagorean Theorem" },
    { prefix: "ratio-proportion", label: "Ratio & Proportion" },
    { prefix: "binary-to-decimal", label: "Binary to Decimal" },
    { prefix: "hex-to-decimal", label: "Hexadecimal to Decimal" },
    { prefix: "octal-to-binary", label: "Octal to Binary" },
    { prefix: "speed-distance-time", label: "Speed Distance Time" },
    { prefix: "density-mass-volume", label: "Density Mass Volume" },
    { prefix: "kinetic-energy", label: "Kinetic Energy" },
    { prefix: "voltage-drop", label: "Ohm's Law Voltage Drop" },
    { prefix: "resistor-color-code", label: "Resistor Color Code" },

    // Everyday & Time (25)
    { prefix: "date-difference", label: "Date Difference & Days Between" },
    { prefix: "time-zone-converter", label: "Global Time Zone Difference" },
    { prefix: "work-hours", label: "Work Hours & Overtime" },
    { prefix: "fuel-cost", label: "Trip Fuel Cost & Mileage" },
    { prefix: "electricity-bill", label: "Appliance Electricity Consumption" },
    { prefix: "cooking-measurement", label: "Cooking Cups to Grams" },
    { prefix: "temperature-converter", label: "Celsius to Fahrenheit" },
    { prefix: "length-converter", label: "Meters to Feet & Inches" },
    { prefix: "weight-converter", label: "Kilograms to Pounds" },
    { prefix: "data-size-converter", label: "Gigabytes to Terabytes" },
    { prefix: "aspect-ratio", label: "Display Aspect Ratio (16:9 / 4:3)" },
    { prefix: "pet-age", label: "Dog & Cat Age in Human Years" },
    { prefix: "leap-year", label: "Leap Year Checker" },
    { prefix: "grade-gpa", label: "College GPA & Final Grade" },
    { prefix: "discount-double", label: "Stackable Double Discount" }
  ];

  return calcTypes.map((c) => ({
    slug: `${c.prefix}-calculator`,
    name: `${c.label} Calculator`,
    tagline: `Free, fast and accurate online ${c.label.toLowerCase()} calculation tool.`,
    categorySlug: "calculators"
  }));
}

// Seed generator for planned MS Office templates (100+ planned templates marked as status: 'planned', noindex)
export function generatePlannedOfficeTemplates(): Array<{ slug: string; name: string; tagline: string; categorySlug: string }> {
  const templates = [
    // Word Templates (35)
    "modern-chronological-resume", "minimalist-tech-cv", "executive-cover-letter", "formal-job-resignation-letter",
    "business-partnership-proposal", "freelance-service-contract", "non-disclosure-agreement-nda", "commercial-lease-agreement",
    "project-meeting-minutes", "employee-performance-evaluation", "standard-operating-procedure-sop", "business-plan-template",
    "weekly-company-newsletter", "press-release-announcement", "formal-memo-format", "academic-research-paper-apa",
    "student-internship-application", "legal-affidavit-declaration", "bill-of-sale-vehicle", "promissory-note",
    "freelance-writing-invoice", "project-scope-statement", "consulting-agreement", "incident-report-form",
    "event-itinerary-brief", "travel-reimbursement-request", "charity-donation-receipt", "certificate-of-appreciation",
    "training-completion-certificate", "employee-onboarding-checklist", "medical-consent-authorization", "parental-consent-trip",
    "formal-demand-letter", "cease-and-desist-notice", "general-power-of-attorney",

    // Excel Templates (35)
    "personal-monthly-budget-tracker", "small-business-cash-flow-forecast", "profit-and-loss-statement-pnl", "balance-sheet-standard",
    "automated-invoice-generator-gst", "inventory-stock-management", "employee-attendance-timesheet", "project-gantt-chart-planner",
    "construction-cost-estimator", "freelance-hourly-billing-tracker", "loan-amortization-schedule-table", "cryptocurrency-portfolio-tracker",
    "real-estate-rental-income-log", "car-maintenance-mileage-log", "sales-pipeline-crm-tracker", "marketing-campaign-budget-roi",
    "workout-and-weight-tracker", "meal-planner-grocery-budget", "wedding-event-budget-planner", "college-tuition-savings-plan",
    "emergency-fund-savings-goal", "annual-tax-deduction-log", "vendor-supplier-price-comparison", "social-media-content-calendar",
    "customer-churn-rate-analyzer", "kpi-executive-dashboard", "depreciation-schedule-fixed-assets", "break-even-analysis-model",
    "accounts-receivable-aging-report", "petty-cash-voucher-log", "travel-expense-report-multi-currency", "employee-shift-roster-schedule",
    "seo-keyword-rank-tracker", "ecommerce-order-fulfillment-log", "subscription-recurring-expense-tracker",

    // PowerPoint Templates (30)
    "startup-seed-pitch-deck", "corporate-quarterly-business-review", "digital-marketing-strategy-deck", "product-launch-keynote-slides",
    "consulting-client-proposal-deck", "minimalist-tech-portfolio-slides", "cybersecurity-training-workshop", "company-all-hands-meeting-deck",
    "brand-identity-guidelines-deck", "case-study-showcase-presentation", "real-estate-listing-presentation", "educational-classroom-lecture-deck",
    "medical-clinical-case-presentation", "financial-investor-update-slides", "ux-ui-design-sprint-deck", "sales-enablement-pitch-template",
    "project-post-mortem-retrospective", "human-resources-policy-briefing", "non-profit-impact-report-slides", "architecture-portfolio-lookbook",
    "modern-dark-mode-gradient-deck", "infographics-data-visualization-pack", "social-media-agency-pitch", "agile-scrum-sprint-review",
    "sustainability-esg-report-deck", "conference-keynote-speaker-deck", "software-architecture-deep-dive", "supply-chain-logistics-overview",
    "ai-machine-learning-explainer-deck", "annual-shareholder-summary-slides"
  ];

  return templates.map((slug) => {
    const formattedName = slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    return {
      slug: `${slug}-template`,
      name: `${formattedName} Template`,
      tagline: `Free professionally formatted, customizable Microsoft Office template download.`,
      categorySlug: "office-templates"
    };
  });
}
