import React from "react";
import Link from "next/link";
import { ArrowLeft, Zap, Wrench } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-24 text-center">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-primary border border-blue-200 mb-6 shadow-sm">
        <Zap className="h-8 w-8" />
      </div>

      <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
        404 - Page Not Found
      </h1>

      <p className="text-slate-600 text-base mt-4 max-w-md mx-auto leading-relaxed">
        The tool or page you requested could not be located or has been relocated to a secure endpoint.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-blue-700 font-bold text-white text-sm shadow-sm transition-all"
        >
          <ArrowLeft className="h-4 w-4" /> Return to Homepage
        </Link>
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 font-semibold text-slate-800 text-sm border border-slate-300 transition-all"
        >
          <Wrench className="h-4 w-4" /> Explore 14 Active Tools
        </Link>
      </div>
    </div>
  );
}
