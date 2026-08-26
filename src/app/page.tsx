import React from "react";
import Link from "next/link";
import {
  Zap,
  ShieldCheck,
  FileText,
  Image as ImageIcon,
  Calculator,
  RefreshCw,
  Code,
  Table,
  ArrowRight,
  Sparkles,
  Lock,
  BookOpen,
  Calendar,
  Clock
} from "lucide-react";
import { activePhase1Tools } from "@/lib/db/seed-data";
import { activeBlogPosts } from "@/lib/db/blog-data";
import { AdSenseSlot } from "@/components/ads/AdSenseSlot";

export default function HomePage() {
  const categoriesList = [
    { title: "Image Tools", desc: "Merge, convert, and compress images with Sharp high-res engine.", icon: ImageIcon, href: "/category/image-tools", count: "3 Live Tools" },
    { title: "PDF Utilities", desc: "Merge and split multi-page PDF documents securely.", icon: FileText, href: "/category/pdf-tools", count: "2 Live Tools" },
    { title: "Converters", desc: "Transform between CSV, JSON, and standard data payloads.", icon: RefreshCw, href: "/category/converters", count: "2 Live Tools" },
    { title: "Calculators", desc: "Percentage, age, and financial metrics calculators.", icon: Calculator, href: "/category/calculators", count: "2 Live Tools" },
    { title: "Developer Tools", desc: "Format JSON, encode Base64, count words & analyze density.", icon: Code, href: "/category/developer-text-tools", count: "4 Live Tools" },
    { title: "Office & Excel", desc: "Merge workbooks and generate spreadsheet records.", icon: Table, href: "/category/document-tools", count: "1 Live Tool" },
  ];

  return (
    <div className="flex flex-col items-center justify-center bg-slate-50">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 bg-white border-b border-slate-200">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-6 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" /> High-Speed Utility Platform (No Registration Required)
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.1]">
            Fast, Free & Privacy-Hardened <span className="text-primary">Online Tools</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Manipulate PDFs, compress images, convert tabular datasets, and compute complex metrics in milliseconds. Files are never retained.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/tool/solar-sizing-calculator"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-amber-600 font-bold text-white shadow-md hover:bg-amber-700 transition-all active:scale-95"
            >
              ☀️ Solar Sizing Calculator (On-Grid & Hybrid) <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary font-semibold text-white shadow-md hover:bg-blue-700 transition-all active:scale-95"
            >
              Browse All Utilities
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600">
            <div className="flex items-center gap-1.5 font-medium">
              <Lock className="h-4 w-4 text-emerald-600" />
              <span>Isolated Sandbox Processing</span>
            </div>
            <div className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span>Auto Deletion after 60 mins</span>
            </div>
            <div className="flex items-center gap-1.5 font-medium">
              <Zap className="h-4 w-4 text-amber-600" />
              <span>Zero-Limit Client Execution</span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Banner Ad Container (Zero CLS) */}
      <div className="container mx-auto max-w-7xl px-4 py-4">
        <AdSenseSlot minHeight={90} format="horizontal" />
      </div>

      {/* Categories Grid */}
      <section className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Explore Tool Categories</h2>
            <p className="text-sm text-slate-600 mt-1">Organized, utility-first toolsets for productivity and engineering.</p>
          </div>
          <Link href="/tools" className="text-sm font-semibold text-primary hover:text-blue-700 flex items-center gap-1 mt-4 md:mt-0">
            View full catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesList.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Link
                key={idx}
                href={cat.href}
                className="bg-white p-6 rounded-2xl flex flex-col justify-between group border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-500 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      {cat.count}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform">
                  Launch tools <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured 14 Real Tools Showcase */}
      <section className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Active Productivity Utilities</h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl mx-auto">
            High precision conversion and calculations processed directly on your input.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {activePhase1Tools.map((tool, idx) => (
            <Link
              key={idx}
              href={`/tool/${tool.slug}`}
              className="bg-white p-5 rounded-xl flex flex-col justify-between group border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-500 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                    {tool.categorySlug.replace("-", " ")}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors">
                  {tool.name}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                  {tool.tagline}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 group-hover:text-slate-900 transition-colors font-medium">
                <span>Free & Unlimited</span>
                <ArrowRight className="h-3.5 w-3.5 text-primary" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Engineering & Practical Guides Section */}
      <section className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-3 border border-blue-200">
              <BookOpen className="h-3.5 w-3.5" /> Technical Guides & Articles
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Engineering & Utility Insights
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Practical guides on web performance, solar PV design, file conversion specs, and document privacy.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:text-blue-700 transition-colors shrink-0"
          >
            Browse All Guides <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activeBlogPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md flex flex-col justify-between group hover:border-blue-500 transition-all"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[11px]">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-[11px]">
                    <Clock className="h-3 w-3" /> {post.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-xs text-slate-600 mt-2.5 line-clamp-3 leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 group-hover:text-slate-900 transition-colors">
                <span className="flex items-center gap-1 text-[11px]"><Calendar className="h-3 w-3" /> {post.date}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="font-semibold text-primary group-hover:translate-x-0.5 transition-transform flex items-center gap-1"
                >
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Security Architecture Highlights */}
      <section className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Engineered for Maximum Security & Speed</h2>
            <p className="text-slate-600 text-sm mt-3 leading-relaxed">
              Unlike generic online converters that cache documents indefinitely, HSTools executes all transformations inside isolated per-job directories. Download URLs use cryptographic HMAC-SHA256 tokens that expire automatically.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> Magic-Byte Verification
                </h4>
                <p className="text-xs text-slate-600 mt-1">Binary headers are parsed server-side to reject disguised files.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                  <Lock className="h-4 w-4 text-primary" /> Instant Purge Action
                </h4>
                <p className="text-xs text-slate-600 mt-1">Users can immediately delete processed artifacts with one click.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
