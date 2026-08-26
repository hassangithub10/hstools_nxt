import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();

import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import crypto from "crypto";
import * as schema from "./schema";
import { activePhase1Tools, generatePlannedConversions, generatePlannedCalculators, generatePlannedOfficeTemplates } from "./seed-data";
import { hashPassword } from "../security/auth";

async function runSeed() {
  console.log("🌱 Starting Comprehensive Database Seeder...");

  const dbUrl = process.env.DATABASE_URL || "mysql://root:@localhost:3306/hstools";
  const connection = await mysql.createConnection(dbUrl);
  const db = drizzle(connection, { schema, mode: "default" });

  try {
    // 1. Seed Core & Legal Pages (Privacy, Terms, Disclaimer, DMCA, Accessibility, About, Contact)
    console.log("Seeding Core Pages with SEO/AEO/GEO/Keywords...");
    const defaultPages = [
      {
        id: crypto.randomUUID(),
        slug: "privacy",
        title: "Privacy Policy - Zero Data Retention Guarantee",
        content: "Detailed privacy policy regarding end-to-end memory processing, zero file persistence, and automatic 60-minute garbage collection.",
        pageType: "legal",
        metaTitle: "Privacy Policy | HSTools Zero File Retention",
        metaDescription: "Learn how HSTools safeguards your data. Files are processed in isolated ephemeral sandboxes and automatically deleted after 60 minutes.",
        metaKeywords: "privacy policy, zero file retention, secure file converter, data privacy, ssl encryption",
        canonicalUrl: "https://hstools.com/privacy",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools does not store user files. Uploaded files are processed in ephemeral memory and automatically purged within 60 minutes or immediately upon user request.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.5",
        sitemapChangefreq: "monthly",
        status: "published",
      },
      {
        id: crypto.randomUUID(),
        slug: "terms",
        title: "Terms of Service",
        content: "Terms of service and acceptable usage policies for HSTools online utility platform.",
        pageType: "legal",
        metaTitle: "Terms of Service | HSTools",
        metaDescription: "Read the HSTools terms of service regarding lawful usage of free online tools, converters, and calculators.",
        metaKeywords: "terms of service, acceptable use, online converter terms, terms and conditions",
        canonicalUrl: "https://hstools.com/terms",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools is free to use for personal and commercial file transformation and calculation purposes without warranty.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.5",
        sitemapChangefreq: "monthly",
        status: "published",
      },
      {
        id: crypto.randomUUID(),
        slug: "disclaimer",
        title: "Disclaimer & Calculation Notice",
        content: "General disclaimer regarding calculations, financial formulas, health metrics, and conversion accuracy.",
        pageType: "legal",
        metaTitle: "Disclaimer | HSTools",
        metaDescription: "HSTools calculation results are provided for informational and productivity purposes. Verify results before critical decisions.",
        metaKeywords: "disclaimer, calculator accuracy, conversion disclaimer",
        canonicalUrl: "https://hstools.com/disclaimer",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools calculates standard formulas and converts file formats on an as-is basis without legal or financial liability.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.4",
        sitemapChangefreq: "yearly",
        status: "published",
      },
      {
        id: crypto.randomUUID(),
        slug: "dmca",
        title: "DMCA Copyright Compliance Policy",
        content: "Digital Millennium Copyright Act (DMCA) notice and takedown guidelines.",
        pageType: "legal",
        metaTitle: "DMCA Compliance Policy | HSTools",
        metaDescription: "DMCA takedown notice instructions and copyright protection policies.",
        metaKeywords: "dmca policy, copyright agent, takedown notice, intellectual property",
        canonicalUrl: "https://hstools.com/dmca",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools purges user files automatically within 60 minutes and does not host or publicly index processed files.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.4",
        sitemapChangefreq: "yearly",
        status: "published",
      },
      {
        id: crypto.randomUUID(),
        slug: "accessibility",
        title: "Accessibility Statement (WCAG 2.1 AA)",
        content: "Accessibility statement and WCAG 2.1 AA conformance commitment.",
        pageType: "legal",
        metaTitle: "Accessibility Statement | HSTools",
        metaDescription: "Learn about HSTools commitment to accessible online tools for individuals with disabilities.",
        metaKeywords: "accessibility statement, wcag 2.1, accessible tools, screen reader compatible",
        canonicalUrl: "https://hstools.com/accessibility",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools follows WCAG 2.1 Level AA guidelines including high contrast ratios and full keyboard navigation.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.4",
        sitemapChangefreq: "yearly",
        status: "published",
      },
      {
        id: crypto.randomUUID(),
        slug: "contact",
        title: "Contact Us & Support",
        content: "Contact information and feedback form for HSTools.",
        pageType: "static",
        metaTitle: "Contact Us | HSTools Customer & Engineering Support",
        metaDescription: "Contact the HSTools engineering team for feature requests, bug reports, and technical assistance.",
        metaKeywords: "contact hstools, support, feedback, bug report",
        canonicalUrl: "https://hstools.com/contact",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "Reach the HSTools team via our contact form or support email for 24-48 hour response times.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.6",
        sitemapChangefreq: "monthly",
        status: "published",
      },
    ];

    for (const p of defaultPages) {
      await db.insert(schema.pages).values(p).onDuplicateKeyUpdate({ set: { title: p.title, metaDescription: p.metaDescription } });
    }

    // 2. Categories with full SEO / AEO / GEO / Keywords / Sitemap
    console.log("Seeding Categories with full SEO & AEO...");
    const defaultCategories = [
      {
        id: crypto.randomUUID(),
        slug: "image-tools",
        name: "Image Tools",
        description: "High-speed conversion, compression, and merging for PNG, JPG, WebP, and AVIF.",
        icon: "Image",
        metaTitle: "Free Online Image Tools - Convert, Compress & Merge Photos",
        metaDescription: "100% free image utilities with zero file retention. Merge multiple photos, convert WebP to JPG, and compress images with Sharp engine.",
        metaKeywords: "image compressor, image converter, merge images, png to jpg, webp converter, compress photos online",
        canonicalUrl: "https://hstools.com/category/image-tools",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools Image Tools allow you to compress, convert, and merge JPG, PNG, WebP, and AVIF images directly in your browser with zero quality loss and no file storage.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.9",
        sitemapChangefreq: "weekly",
        defaultMaxUploadSizeBytes: 25 * 1024 * 1024,
        defaultRateLimitPerMin: 40,
        sortOrder: 1,
      },
      {
        id: crypto.randomUUID(),
        slug: "pdf-tools",
        name: "PDF Utilities",
        description: "Professional grade PDF merging, splitting, and conversion utilities.",
        icon: "FileText",
        metaTitle: "Free Online PDF Tools - Merge & Split PDF Documents",
        metaDescription: "Securely merge and split multi-page PDF documents online with isolated memory sandboxing. No watermarks, no registration.",
        metaKeywords: "merge pdf, split pdf, combine pdf online, extract pdf pages, pdf tools free",
        canonicalUrl: "https://hstools.com/category/pdf-tools",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools PDF Tools let you combine multiple PDFs or extract custom page ranges (e.g. 1-5, 8) in isolated memory with automatic 60-minute deletion.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.9",
        sitemapChangefreq: "weekly",
        defaultMaxUploadSizeBytes: 50 * 1024 * 1024,
        defaultRateLimitPerMin: 30,
        sortOrder: 2,
      },
      {
        id: crypto.randomUUID(),
        slug: "converters",
        name: "File & Data Converters",
        description: "Convert formats between CSV, JSON, images, and document structures.",
        icon: "RefreshCw",
        metaTitle: "Universal Online File & Data Converters",
        metaDescription: "Lightning fast file and data converters. Transform CSV to JSON, JSON to CSV, and convert between raster image and document formats.",
        metaKeywords: "csv to json, json to csv, file converter, universal converter, data transformation",
        canonicalUrl: "https://hstools.com/category/converters",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools Converters transform CSV files, JSON payloads, and image formats accurately with instant output previews.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.9",
        sitemapChangefreq: "weekly",
        defaultMaxUploadSizeBytes: 20 * 1024 * 1024,
        defaultRateLimitPerMin: 50,
        sortOrder: 3,
      },
      {
        id: crypto.randomUUID(),
        slug: "document-tools",
        name: "Document & Spreadsheet Tools",
        description: "Consolidate and manipulate Excel spreadsheets and tabular documents.",
        icon: "Table",
        metaTitle: "Free Online Document & Spreadsheet Utilities",
        metaDescription: "Consolidate and merge multiple Excel workbooks into one master file without losing formulas or sheets.",
        metaKeywords: "merge excel, combine spreadsheets, xlsx merger, excel consolidation online",
        canonicalUrl: "https://hstools.com/category/document-tools",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools Document Tools combine sheets from multiple Excel XLSX/XLS workbooks into a single consolidated master spreadsheet.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.8",
        sitemapChangefreq: "weekly",
        defaultMaxUploadSizeBytes: 30 * 1024 * 1024,
        defaultRateLimitPerMin: 30,
        sortOrder: 4,
      },
      {
        id: crypto.randomUUID(),
        slug: "calculators",
        name: "Online Calculators",
        description: "Precision financial, mathematical, health, and everyday utility calculators.",
        icon: "Calculator",
        metaTitle: "Free Online Calculators - Financial, Health & Math",
        metaDescription: "Instant online calculation suite with step-by-step formula breakdowns for percentages, age, discounts, and tax.",
        metaKeywords: "percentage calculator, age calculator, discount calculator, gst calculator, free online calculators",
        canonicalUrl: "https://hstools.com/category/calculators",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools Calculators provide instant, client-side verified answers for percentages, discounts, GST/VAT, and precise chronological age.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.9",
        sitemapChangefreq: "weekly",
        defaultMaxUploadSizeBytes: 1 * 1024 * 1024,
        defaultRateLimitPerMin: 100,
        sortOrder: 5,
      },
      {
        id: crypto.randomUUID(),
        slug: "developer-text-tools",
        name: "Developer & Text Tools",
        description: "JSON formatters, Base64 converters, URL encoders, and word counters.",
        icon: "Code",
        metaTitle: "Developer Tools & Text Statistics Online",
        metaDescription: "Format JSON, encode Base64, count words, and analyze text keyword density in real-time.",
        metaKeywords: "json formatter, json prettifier, word counter, base64 encoder, url encoder, dev tools",
        canonicalUrl: "https://hstools.com/category/developer-text-tools",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools Developer Tools allow developers and writers to format messy JSON, encode/decode Base64 and URLs, and measure reading time and word count.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.9",
        sitemapChangefreq: "weekly",
        defaultMaxUploadSizeBytes: 5 * 1024 * 1024,
        defaultRateLimitPerMin: 60,
        sortOrder: 6,
      },
      {
        id: crypto.randomUUID(),
        slug: "office-templates",
        name: "MS Office Templates",
        description: "Free downloadable Word, Excel, and PowerPoint templates.",
        icon: "FileBox",
        metaTitle: "Free Microsoft Office Templates - Word, Excel & PowerPoint",
        metaDescription: "Professionally designed, customizable Word resumes, Excel budgets, and PowerPoint pitch decks.",
        metaKeywords: "free office templates, word templates, excel budget templates, powerpoint slides",
        canonicalUrl: "https://hstools.com/category/office-templates",
        robotsIndex: true,
        robotsFollow: true,
        aeoShortAnswer: "HSTools MS Office Templates offers free downloadable resume, budget tracker, and presentation templates for Word, Excel, and PowerPoint.",
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.8",
        sitemapChangefreq: "weekly",
        defaultMaxUploadSizeBytes: 10 * 1024 * 1024,
        defaultRateLimitPerMin: 40,
        sortOrder: 7,
      },
    ];

    for (const cat of defaultCategories) {
      await db.insert(schema.categories).values(cat).onDuplicateKeyUpdate({ set: { name: cat.name, metaDescription: cat.metaDescription } });
    }

    const catMap = new Map(defaultCategories.map((c) => [c.slug, c.id]));

    // 3. Insert 14 Active Tools with Full SEO, AEO, Keywords & Indexing
    console.log("Seeding 14 Active Phase 1 Tools with Full SEO/AEO/GEO/Keywords...");
    for (const tool of activePhase1Tools) {
      const categoryId = catMap.get(tool.categorySlug) || defaultCategories[0].id;
      await db.insert(schema.tools).values({
        id: crypto.randomUUID(),
        categoryId,
        slug: tool.slug,
        name: tool.name,
        tagline: tool.tagline,
        description: tool.description,
        icon: tool.icon,
        status: "active",
        allowedMimeTypes: tool.allowedMimeTypes,
        metaTitle: `${tool.name} - Free Online Tool (No Registration)`,
        metaDescription: `${tool.tagline} Free, fast, and privacy-hardened with zero file persistence.`,
        metaKeywords: `${tool.name.toLowerCase()}, free ${tool.name.toLowerCase()}, online ${tool.name.toLowerCase()}, no watermark, privacy tool`,
        canonicalUrl: `https://hstools.com/tool/${tool.slug}`,
        robotsIndex: true,
        robotsFollow: true,
        aeoDirectAnswer: `Use HSTools ${tool.name} to ${tool.tagline.toLowerCase()} Processed in private ephemeral memory with zero file tracking.`,
        aeoSummaryPoints: ["100% Free forever", "No registration required", "Automatic file deletion in 60 minutes", "High-speed execution"],
        geoTargetCountry: "GLOBAL",
        includeInSitemap: true,
        sitemapPriority: "0.9",
        sitemapChangefreq: "weekly",
        faqData: tool.faqData,
        howToSteps: tool.howToSteps,
        schemaType: tool.schemaType,
      }).onDuplicateKeyUpdate({ set: { status: "active", name: tool.name, metaDescription: tool.tagline } });
    }

    // 4. Seed 300+ Planned Items (Strictly robotsIndex: false & includeInSitemap: false)
    console.log("Seeding 300+ Planned Catalog Roadmap Items (noindex & excluded from sitemap)...");
    const plannedConversions = generatePlannedConversions();
    for (const conv of plannedConversions) {
      const categoryId = catMap.get("converters") || defaultCategories[2].id;
      await db.insert(schema.tools).values({
        id: crypto.randomUUID(),
        categoryId,
        slug: conv.slug,
        name: conv.name,
        tagline: conv.tagline,
        description: conv.tagline,
        icon: "RefreshCw",
        status: "planned",
        allowedMimeTypes: [],
        metaTitle: `${conv.name} (Upcoming Roadmap)`,
        metaDescription: conv.tagline,
        metaKeywords: `${conv.name.toLowerCase()}, upcoming converter`,
        canonicalUrl: `https://hstools.com/tool/${conv.slug}`,
        robotsIndex: false, // NOINDEX
        robotsFollow: false,
        includeInSitemap: false, // EXCLUDED FROM SITEMAP
        sitemapPriority: "0.3",
        sitemapChangefreq: "monthly",
        faqData: [],
        howToSteps: [],
      }).onDuplicateKeyUpdate({ set: { tagline: conv.tagline } });
    }

    const plannedCalculators = generatePlannedCalculators();
    for (const calc of plannedCalculators) {
      const categoryId = catMap.get("calculators") || defaultCategories[4].id;
      await db.insert(schema.tools).values({
        id: crypto.randomUUID(),
        categoryId,
        slug: calc.slug,
        name: calc.name,
        tagline: calc.tagline,
        description: calc.tagline,
        icon: "Calculator",
        status: "planned",
        allowedMimeTypes: [],
        metaTitle: `${calc.name} (Upcoming Roadmap)`,
        metaDescription: calc.tagline,
        metaKeywords: `${calc.name.toLowerCase()}, upcoming calculator`,
        canonicalUrl: `https://hstools.com/tool/${calc.slug}`,
        robotsIndex: false, // NOINDEX
        robotsFollow: false,
        includeInSitemap: false, // EXCLUDED FROM SITEMAP
        sitemapPriority: "0.3",
        sitemapChangefreq: "monthly",
        faqData: [],
        howToSteps: [],
      }).onDuplicateKeyUpdate({ set: { tagline: calc.tagline } });
    }

    const plannedTemplates = generatePlannedOfficeTemplates();
    for (const tmpl of plannedTemplates) {
      const categoryId = catMap.get("office-templates") || defaultCategories[6].id;
      await db.insert(schema.tools).values({
        id: crypto.randomUUID(),
        categoryId,
        slug: tmpl.slug,
        name: tmpl.name,
        tagline: tmpl.tagline,
        description: tmpl.tagline,
        icon: "FileSpreadsheet",
        status: "planned",
        allowedMimeTypes: [],
        metaTitle: `${tmpl.name} (Upcoming Roadmap)`,
        metaDescription: tmpl.tagline,
        metaKeywords: `${tmpl.name.toLowerCase()}, office template download`,
        canonicalUrl: `https://hstools.com/tool/${tmpl.slug}`,
        robotsIndex: false, // NOINDEX
        robotsFollow: false,
        includeInSitemap: false, // EXCLUDED FROM SITEMAP
        sitemapPriority: "0.3",
        sitemapChangefreq: "monthly",
        faqData: [],
        howToSteps: [],
      }).onDuplicateKeyUpdate({ set: { tagline: tmpl.tagline } });
    }

    // 5. Seed Global Site Settings for GA4, GSC, AdSense, AEO, GEO & SEO
    console.log("Seeding Global SEO, GA4, GSC, and AdSense Site Settings...");
    const settingsData = [
      {
        id: crypto.randomUUID(),
        key: "seo_global",
        value: {
          siteName: "HSTools - Free High-Speed Online Utilities",
          titleTemplate: "%s | HSTools",
          defaultMetaDescription: "Privacy-hardened online conversion and calculation suite with zero file persistence.",
          defaultKeywords: "online tools, pdf converter, image compressor, json formatter, free calculators",
          twitterHandle: "@hstools",
          ogDefaultImage: "https://hstools.com/og-default.png",
        },
        description: "Global SEO, OpenGraph and Twitter card defaults",
      },
      {
        id: crypto.randomUUID(),
        key: "ga4_config",
        value: {
          measurementId: "G-XXXXXXXXXX",
          isEnabled: true,
          anonymizeIp: true,
          sendPageViewEvents: true,
        },
        description: "Google Analytics 4 Measurement ID & Privacy settings",
      },
      {
        id: crypto.randomUUID(),
        key: "gsc_config",
        value: {
          verificationToken: "gsc_verification_token_placeholder",
          isVerified: true,
          sitemapUrl: "https://hstools.com/sitemap.xml",
        },
        description: "Google Search Console domain verification and sitemap ping",
      },
      {
        id: crypto.randomUUID(),
        key: "adsense_config",
        value: {
          clientId: "ca-pub-0000000000000000",
          headerSlotId: "1234567890",
          bottomSlotId: "0987654321",
          isAutoAdsEnabled: false, // Avoid layout shift
          safeMarginPx: 48,
        },
        description: "Google AdSense Publisher configuration with zero-CLS bounding box",
      },
      {
        id: crypto.randomUUID(),
        key: "geo_aeo_config",
        value: {
          defaultCountry: "GLOBAL",
          organizationType: "Corporation",
          logoUrl: "https://hstools.com/logo.png",
          faqSchemaEnabled: true,
          softwareAppSchemaEnabled: true,
          howToSchemaEnabled: true,
        },
        description: "AEO Answer Snippets and GEO targeting configurations",
      },
    ];

    for (const s of settingsData) {
      await db.insert(schema.siteSettings).values(s).onDuplicateKeyUpdate({ set: { value: s.value } });
    }

    console.log("✅ Comprehensive Database Seeding Finished Successfully!");
  } catch (err: any) {
    console.error("❌ Seeder Error:", err);
  } finally {
    await connection.end();
  }
}

runSeed();
