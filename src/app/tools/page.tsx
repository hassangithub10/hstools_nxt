"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Filter, ArrowRight } from "lucide-react";
import { activePhase1Tools, generatePlannedConversions, generatePlannedCalculators, generatePlannedOfficeTemplates } from "@/lib/db/seed-data";
import { AdSenseSlot } from "@/components/ads/AdSenseSlot";

export default function ToolsDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "active" | "planned">("all");

  const plannedConversions = generatePlannedConversions();
  const plannedCalculators = generatePlannedCalculators();
  const plannedTemplates = generatePlannedOfficeTemplates();

  const allTools = [
    ...activePhase1Tools.map((t) => ({ ...t, status: "active" })),
    ...plannedConversions.map((t) => ({ ...t, status: "planned" })),
    ...plannedCalculators.map((t) => ({ ...t, status: "planned" })),
    ...plannedTemplates.map((t) => ({ ...t, status: "planned" })),
  ];

  const filteredTools = allTools.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === "all" || tool.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Tools Directory & Catalog
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-3">
          Explore our suite of 14 live production utilities and comprehensive roadmap of upcoming converters and calculators.
        </p>

        {/* Search Bar & Filters */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools, conversions, calculators..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:borderprimary text-sm shadow-sm"
            />
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-xl">
            <button
              onClick={() => setSelectedFilter("all")}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${selectedFilter === "all" ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
            >
              All ({allTools.length})
            </button>
            <button
              onClick={() => setSelectedFilter("active")}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${selectedFilter === "active" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Live ({activePhase1Tools.length})
            </button>
            <button
              onClick={() => setSelectedFilter("planned")}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors ${selectedFilter === "planned" ? "bg-slate-700 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Planned Roadmap
            </button>
          </div>
        </div>
      </div>

      <AdSenseSlot minHeight={90} format="horizontal" />

      {/* Grid of Tools */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-8">
        {filteredTools.slice(0, 100).map((tool, idx) => {
          const isActive = tool.status === "active";
          return isActive ? (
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
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 group-hover:text-slate-900 font-medium">
                <span>Launch Tool</span>
                <ArrowRight className="h-3.5 w-3.5 text-primary group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ) : (
            <div
              key={idx}
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between opacity-80"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {tool.categorySlug.replace("-", " ")}
                  </span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-200 text-slate-600">
                    Planned
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-700">
                  {tool.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                  {tool.tagline}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500">
                In Development (Roadmap)
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
