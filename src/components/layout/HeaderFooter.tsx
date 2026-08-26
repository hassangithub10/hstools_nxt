import React from "react";
import Link from "next/link";
import { Shield, Zap } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-sm group-hover:bg-blue-700 transition-colors">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
              HSTools <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">PRO</span>
            </span>
            <span className="text-[10px] text-slate-500 font-medium tracking-wide">High-Speed Privacy First Utilities</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/tools" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            All Tools
          </Link>
          <Link href="/category/image-tools" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            Images
          </Link>
          <Link href="/category/pdf-tools" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            PDF
          </Link>
          <Link href="/category/calculators" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            Calculators
          </Link>
          <Link href="/category/converters" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            Converters
          </Link>
          <Link href="/blog" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            Guides
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/tools"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-all active:scale-95"
          >
            Explore 14 Tools
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pt-16 pb-12 mt-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-900">HSTools</span>
            </Link>
            <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
              Fast, privacy-hardened online utility platform. Files are processed in isolated sandbox memory and permanently deleted after 1 hour. No trackers, no watermarks, no registration required.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-md w-fit">
              <Shield className="h-3.5 w-3.5" /> End-to-End SSL & Automatic Ephemeral File Cleanup
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 tracking-wider uppercase mb-4">Core Utilities</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><Link href="/tool/solar-sizing-calculator" className="text-amber-600 hover:text-amber-700 font-semibold flex items-center gap-1.5 transition-colors">☀️ Solar Sizing (On-Grid/Hybrid)</Link></li>
              <li><Link href="/tool/convert-image-format" className="hover:text-primary transition-colors">Image Converter (12 Formats)</Link></li>
              <li><Link href="/tool/merge-images" className="hover:text-primary transition-colors">Merge Images</Link></li>
              <li><Link href="/tool/compress-image" className="hover:text-primary transition-colors">Compress Image</Link></li>
              <li><Link href="/tool/merge-pdf" className="hover:text-primary transition-colors">Merge PDF</Link></li>
              <li><Link href="/tool/split-pdf" className="hover:text-primary transition-colors">Split PDF</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 tracking-wider uppercase mb-4">Converters & Data</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><Link href="/tool/csv-to-json" className="hover:text-primary transition-colors">CSV to JSON</Link></li>
              <li><Link href="/tool/json-to-csv" className="hover:text-primary transition-colors">JSON to CSV</Link></li>
              <li><Link href="/tool/word-counter" className="hover:text-primary transition-colors">Word Counter</Link></li>
              <li><Link href="/tool/percentage-calculator" className="hover:text-primary transition-colors">Percentage Calculator</Link></li>
              <li><Link href="/tool/age-calculator" className="hover:text-primary transition-colors">Age Calculator</Link></li>
              <li><Link href="/tool/json-formatter" className="hover:text-primary transition-colors">JSON Formatter</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 tracking-wider uppercase mb-4">Legal & Trust</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/disclaimer" className="hover:text-primary transition-colors">Disclaimer</Link></li>
              <li><Link href="/dmca" className="hover:text-primary transition-colors">DMCA Policy</Link></li>
              <li><Link href="/accessibility" className="hover:text-primary transition-colors">Accessibility</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} HSTools. All rights reserved. Free & fast online utilities.</p>
          <div className="flex items-center gap-6">
            <span>Server Location: Local Node</span>
            <span>Security: AES-256 / SHA-256 HMAC</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
