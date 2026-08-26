import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { activePhase1Tools } from "@/lib/db/seed-data";
import { ArrowRight, Image as ImageIcon, FileText, RefreshCw, Calculator, Code, Table } from "lucide-react";
import { AdSenseSlot } from "@/components/ads/AdSenseSlot";

const categoryMap: Record<string, { title: string; desc: string; icon: any }> = {
  "image-tools": {
    title: "Free Online Image Tools",
    desc: "Lossless image compression, conversion between modern image codecs (WebP, AVIF, PNG, JPEG), and horizontal/vertical image merging.",
    icon: ImageIcon,
  },
  "pdf-tools": {
    title: "Free Online PDF Utilities",
    desc: "Merge multi-page PDF documents and split out specific page ranges in private, isolated memory.",
    icon: FileText,
  },
  "converters": {
    title: "Universal Data & File Converters",
    desc: "Transform between CSV, JSON, spreadsheet columns, and standard data structures.",
    icon: RefreshCw,
  },
  "document-tools": {
    title: "Spreadsheet & Document Tools",
    desc: "Consolidate multiple Excel workbooks and sheets into one master workbook.",
    icon: Table,
  },
  "calculators": {
    title: "Online Utility Calculators",
    desc: "Instant percentage breakdown, age calculation, discounts, and GST/VAT additions.",
    icon: Calculator,
  },
  "developer-text-tools": {
    title: "Developer & Text Statistics Tools",
    desc: "Prettify JSON, analyze keyword density & reading times, encode Base64, and decode URL parameters.",
    icon: Code,
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const categoryInfo = categoryMap[slug];

  if (!categoryInfo) {
    return {
      title: "Category Not Found - HSTools",
      robots: { index: false, follow: false },
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hstools.com";
  const canonicalUrl = `${baseUrl}/category/${slug}`;

  return {
    title: `${categoryInfo.title} - Free Fast Utilities | HSTools`,
    description: categoryInfo.desc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: categoryInfo.title,
      description: categoryInfo.desc,
      url: canonicalUrl,
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function DynamicCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryInfo = categoryMap[slug];

  if (!categoryInfo) {
    notFound();
  }

  const categoryTools = activePhase1Tools.filter((t) => t.categorySlug === slug);
  const Icon = categoryInfo.icon;

  return (
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6 font-medium">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href="/tools" className="hover:text-primary">Categories</Link>
        <span>/</span>
        <span className="text-slate-900 font-semibold">{categoryInfo.title}</span>
      </nav>

      {/* Category Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-slate-200">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 border border-blue-200 text-primary shrink-0">
            <Icon className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {categoryInfo.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
              {categoryInfo.desc}
            </p>
          </div>
        </div>
      </div>

      <AdSenseSlot minHeight={90} format="horizontal" />

      {/* Tools List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-8">
        {categoryTools.map((tool, idx) => (
          <Link
            key={idx}
            href={`/tool/${tool.slug}`}
            className="bg-white p-5 rounded-xl flex flex-col justify-between group border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-500 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                  {tool.categorySlug.replace("-", " ")}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Live
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors">
                {tool.name}
              </h3>
              <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">
                {tool.tagline}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 group-hover:text-slate-900 transition-colors font-medium">
              <span>Launch Tool</span>
              <ArrowRight className="h-3.5 w-3.5 text-primary group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
