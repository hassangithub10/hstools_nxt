"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileDropzone } from "@/components/ui/FileDropzone";
import { DownloadCard } from "@/components/ui/DownloadCard";
import { AdSenseSlot } from "@/components/ads/AdSenseSlot";
import { activePhase1Tools } from "@/lib/db/seed-data";
import {
  ShieldCheck,
  HelpCircle,
  ListOrdered,
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  Sun,
  Battery,
  Sliders,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Leaf,
  DollarSign,
  TrendingUp,
  Zap,
  Layers,
  MapPin,
  Home
} from "lucide-react";

// Regional presets with default solar parameters & average tariffs
const REGIONAL_PRESETS: Record<string, { name: string; psh: number; tilt: number; tariff: number; exportTariff: number }> = {
  "us-sunbelt": { name: "USA (California / Texas / Florida / AZ)", psh: 5.4, tilt: 26, tariff: 0.22, exportTariff: 0.08 },
  "us-midwest": { name: "USA (Northeast / Midwest)", psh: 4.2, tilt: 34, tariff: 0.18, exportTariff: 0.07 },
  "eu-central": { name: "Europe (Germany / UK / France)", psh: 3.6, tilt: 32, tariff: 0.34, exportTariff: 0.09 },
  "eu-south": { name: "Europe (Spain / Italy / Greece)", psh: 5.2, tilt: 28, tariff: 0.24, exportTariff: 0.08 },
  "middle-east": { name: "Middle East / UAE / Saudi Arabia", psh: 5.8, tilt: 24, tariff: 0.09, exportTariff: 0.05 },
  "south-asia": { name: "South Asia (Pakistan / India)", psh: 5.2, tilt: 25, tariff: 0.19, exportTariff: 0.14 },
  "australia": { name: "Australia (Sydney / Melbourne / Perth)", psh: 5.1, tilt: 28, tariff: 0.28, exportTariff: 0.06 },
  "custom": { name: "Custom / Global Manual Entry", psh: 4.8, tilt: 25, tariff: 0.16, exportTariff: 0.10 },
};

interface ApplianceItem {
  id: string;
  name: string;
  qty: number;
  watts: number;
  hoursPerDay: number;
  hasSurge: boolean;
  isCritical: boolean;
}

const DEFAULT_APPLIANCES: ApplianceItem[] = [
  { id: "1", name: "Inverter AC (1.5 Ton)", qty: 2, watts: 1400, hoursPerDay: 7, hasSurge: true, isCritical: true },
  { id: "2", name: "Refrigerator / Deep Freezer", qty: 1, watts: 220, hoursPerDay: 12, hasSurge: true, isCritical: true },
  { id: "3", name: "Water Pump (1 HP)", qty: 1, watts: 750, hoursPerDay: 1.5, hasSurge: true, isCritical: false },
  { id: "4", name: "LED Lights & Ceiling Fans", qty: 12, watts: 45, hoursPerDay: 8, hasSurge: false, isCritical: true },
  { id: "5", name: "Computers / WiFi / TV", qty: 3, watts: 90, hoursPerDay: 8, hasSurge: false, isCritical: true },
];

export function ToolClientView({ serverSlug }: { serverSlug?: string }) {
  const clientParams = useParams();
  const rawSlug = serverSlug || (clientParams?.slug as string);
  const slug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;

  const toolConfig = activePhase1Tools.find((t) => t.slug === slug);

  if (!toolConfig) {
    notFound();
  }

  // Global processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // File / Text standard tools state
  const [textInput, setTextInput] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [direction, setDirection] = useState<"horizontal" | "vertical">("horizontal");
  const [targetFormat, setTargetFormat] = useState<string>("jpeg");
  const [quality, setQuality] = useState<number>(85);
  const [pageRange, setPageRange] = useState<string>("1");
  const [calcMode, setCalcMode] = useState<string>("percentOf");
  const [valA, setValA] = useState<string>("20");
  const [valB, setValB] = useState<string>("100");
  const [birthDate, setBirthDate] = useState<string>("2000-01-01");
  const [base64Mode, setBase64Mode] = useState<"encode" | "decode">("encode");
  const [urlMode, setUrlMode] = useState<"encode" | "decode">("encode");

  // ==========================================
  // PROFESSIONAL SOLAR SIZING STATE
  // ==========================================
  const [solarMode, setSolarMode] = useState<"on-grid" | "hybrid">("on-grid");
  const [configLevel, setConfigLevel] = useState<"auto" | "expert">("auto");
  const [regionPreset, setRegionPreset] = useState<string>("us-sunbelt");

  // Collapsible Accordion Sections
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({
    site: false,
    load: false,
    roof: false,
    grid: false,
    battery: false,
    financial: false,
  });

  const toggleSection = (sec: string) => {
    setOpenSections((prev) => ({ ...prev, [sec]: !prev[sec] }));
  };

  // 1. Consumption & Load
  const [loadInputType, setLoadInputType] = useState<"monthly" | "detailed" | "appliances">("monthly");
  const [monthlyKWh, setMonthlyKWh] = useState<number>(650);
  const [daytimeUsagePct, setDaytimeUsagePct] = useState<number>(50);
  const [appliances, setAppliances] = useState<ApplianceItem[]>(DEFAULT_APPLIANCES);

  // 2. Solar Resource & Losses
  const [peakSunHours, setPeakSunHours] = useState<number>(5.4);
  const [roofOrientation, setRoofOrientation] = useState<"south" | "north" | "east-west" | "flat">("south");
  const [tiltAngle, setTiltAngle] = useState<number>(26);
  const [shadingLoss, setShadingLoss] = useState<number>(3);
  const [soilingLoss, setSoilingLoss] = useState<number>(3);
  const [tempLoss, setTempLoss] = useState<number>(6);
  const [bosLoss, setBosLoss] = useState<number>(4);

  // 3. PV Module & Roof
  const [moduleWatts, setModuleWatts] = useState<number>(550);
  const [targetOffsetPct, setTargetOffsetPct] = useState<number>(100);
  const [availableRoofArea, setAvailableRoofArea] = useState<number>(1200);
  const [roofUsablePct, setRoofUsablePct] = useState<number>(80);

  // 4. Inverter & Electrical
  const [inverterLoadingRatio, setInverterLoadingRatio] = useState<number>(1.25);
  const [inverterEfficiency, setInverterEfficiency] = useState<number>(97);

  // 5. Battery & Backup (Hybrid)
  const [backupStrategy, setBackupStrategy] = useState<"essential" | "whole-home" | "custom">("essential");
  const [backupHours, setBackupHours] = useState<number>(4);
  const [criticalLoadWatts, setCriticalLoadWatts] = useState<number>(2000);
  const [batteryChemistry, setBatteryChemistry] = useState<"lifepo4" | "lead-acid">("lifepo4");
  const [batteryDoDPct, setBatteryDoDPct] = useState<number>(90);

  // 6. Grid & Economics
  const [gridImportTariff, setGridImportTariff] = useState<number>(0.22);
  const [gridExportTariff, setGridExportTariff] = useState<number>(0.08);
  const [netMeteringType, setNetMeteringType] = useState<"net-metering" | "net-billing" | "gross-metering">("net-metering");
  const [gridInflationPct, setGridInflationPct] = useState<number>(4.5);

  // 7. Financial & CapEx
  const [systemCostPerWatt, setSystemCostPerWatt] = useState<number>(1.25);
  const [financingType, setFinancingType] = useState<"cash" | "loan">("cash");
  const [loanInterestRate, setLoanInterestRate] = useState<number>(6.5);
  const [loanTermYears, setLoanTermYears] = useState<number>(10);
  const [loanDownPaymentPct, setLoanDownPaymentPct] = useState<number>(20);

  // Handle Region Change
  const handleRegionChange = (regKey: string) => {
    setRegionPreset(regKey);
    const preset = REGIONAL_PRESETS[regKey];
    if (preset) {
      setPeakSunHours(preset.psh);
      setTiltAngle(preset.tilt);
      setGridImportTariff(preset.tariff);
      setGridExportTariff(preset.exportTariff);
    }
  };

  // Appliance Table Handlers
  const addAppliance = () => {
    const newItem: ApplianceItem = {
      id: Date.now().toString(),
      name: "Custom Appliance",
      qty: 1,
      watts: 300,
      hoursPerDay: 4,
      hasSurge: false,
      isCritical: true,
    };
    setAppliances([...appliances, newItem]);
  };

  const removeAppliance = (id: string) => {
    setAppliances(appliances.filter((a) => a.id !== id));
  };

  const updateAppliance = (id: string, field: keyof ApplianceItem, value: any) => {
    setAppliances(
      appliances.map((a) => (a.id === id ? { ...a, [field]: value } : a))
    );
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleProcess = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      if (["merge-images", "convert-image-format", "compress-image", "merge-pdf", "split-pdf", "merge-excel"].includes(toolConfig.slug)) {
        if (selectedFiles.length === 0) {
          setError("Please select at least one valid file.");
          setIsProcessing(false);
          return;
        }

        const formData = new FormData();
        formData.append("toolSlug", toolConfig.slug);
        formData.append("direction", direction);
        formData.append("targetFormat", targetFormat);
        formData.append("quality", quality.toString());
        formData.append("pageRange", pageRange);

        selectedFiles.forEach((file) => {
          formData.append("files", file);
        });

        const res = await fetch("/api/process/file", { method: "POST", body: formData });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.error || "File processing failed.");
        setResult(data);
      } else {
        const payload: any = {
          toolSlug: toolConfig.slug,
          textInput,
          calcMode,
          valA,
          valB,
          birthDate,
          base64Mode,
          urlMode,
        };

        if (toolConfig.slug === "solar-sizing-calculator") {
          payload.solarParams = {
            systemType: solarMode,
            configMode: configLevel,
            regionPreset,
            loadInputType,
            monthlyKWh: Number(monthlyKWh),
            daytimeUsagePct: Number(daytimeUsagePct),
            appliances: loadInputType === "appliances" ? appliances : undefined,
            peakSunHours: Number(peakSunHours),
            roofOrientation,
            tiltAngleDeg: Number(tiltAngle),
            shadingLossPct: Number(shadingLoss),
            soilingLossPct: Number(soilingLoss),
            temperatureLossPct: Number(tempLoss),
            systemBosLossPct: Number(bosLoss),
            modulePowerWatts: Number(moduleWatts),
            targetSolarOffsetPct: Number(targetOffsetPct),
            availableRoofAreaSqFt: Number(availableRoofArea),
            roofUsableAreaPct: Number(roofUsablePct),
            inverterLoadingRatio: Number(inverterLoadingRatio),
            inverterEfficiencyPct: Number(inverterEfficiency),
            backupStrategy,
            backupHours: Number(backupHours),
            criticalLoadWatts: Number(criticalLoadWatts),
            batteryChemistry,
            batteryMaxDoDPct: Number(batteryDoDPct),
            gridImportTariffPerKWh: Number(gridImportTariff),
            gridExportTariffPerKWh: Number(gridExportTariff),
            netMeteringType,
            annualGridInflationPct: Number(gridInflationPct),
            systemCostPerWatt: Number(systemCostPerWatt),
            financingType,
            loanInterestRatePct: Number(loanInterestRate),
            loanTermYears: Number(loanTermYears),
            loanDownPaymentPct: Number(loanDownPaymentPct),
          };
        }

        const res = await fetch("/api/process/data", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.error || "Execution failed.");
        setResult(data);
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsProcessing(false);
    }
  };

  const resetAll = () => {
    setResult(null);
    setSelectedFiles([]);
    setTextInput("");
    setError(null);
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6 font-medium">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href={`/category/${toolConfig.categorySlug}`} className="hover:text-primary capitalize">
          {toolConfig.categorySlug.replace("-", " ")}
        </Link>
        <span>/</span>
        <span className="text-slate-900 font-semibold">{toolConfig.name}</span>
      </nav>

      {/* Tool Header */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
          <Sparkles className="h-3.5 w-3.5" /> Professional Engineering & Sizing Tool
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {toolConfig.name}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2">
          {toolConfig.tagline}
        </p>
      </div>

      {/* Zero-CLS Top Ad */}
      <AdSenseSlot minHeight={90} format="horizontal" />

      {/* Main Interactive Tool Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md mt-6 relative overflow-hidden">
        {result?.downloadUrl ? (
          <DownloadCard
            fileName={result.fileName || "output_file"}
            downloadUrl={result.downloadUrl}
            fileSizeBytes={result.fileSizeBytes}
            expiresAt={result.expiresAt}
            onReset={resetAll}
          />
        ) : (
          <div className="space-y-6">
            {/* File Upload Dropzone for File Tools */}
            {["merge-images", "convert-image-format", "compress-image", "merge-pdf", "split-pdf", "merge-excel"].includes(toolConfig.slug) && (
              <FileDropzone
                multiple={["merge-images", "merge-pdf", "merge-excel"].includes(toolConfig.slug)}
                acceptMimes={toolConfig.allowedMimeTypes}
                onFilesSelected={(files) => setSelectedFiles(files)}
              />
            )}

            {/* Merge Images Layout Controls */}
            {toolConfig.slug === "merge-images" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                    Merge Direction
                  </label>
                  <select
                    value={direction}
                    onChange={(e) => setDirection(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary focus:ring-1 focus:ringprimary"
                  >
                    <option value="horizontal">Side-by-Side (Horizontal)</option>
                    <option value="vertical">Stacked (Vertical)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                    Output Format
                  </label>
                  <select
                    value={targetFormat}
                    onChange={(e) => setTargetFormat(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary focus:ring-1 focus:ringprimary"
                  >
                    <option value="png">PNG (Lossless)</option>
                    <option value="jpeg">JPEG (Optimized)</option>
                    <option value="webp">WebP (Next-Gen)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Universal Image Converter Controls */}
            {toolConfig.slug === "convert-image-format" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                    Target Output Format (Raster & Vector)
                  </label>
                  <select
                    value={targetFormat}
                    onChange={(e) => setTargetFormat(e.target.value)}
                    className="w-full sm:w-2/3 px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary font-medium"
                  >
                    <optgroup label="Standard Raster Formats">
                      <option value="jpeg">JPEG / JPG – Lossy photo compression</option>
                      <option value="png">PNG – Lossless with transparency</option>
                      <option value="webp">WebP – Modern compact web image</option>
                      <option value="gif">GIF – Animated & 256-color palette</option>
                      <option value="avif">AVIF – Next-gen high efficiency codec</option>
                      <option value="tiff">TIFF – High fidelity scanning / print</option>
                      <option value="bmp">BMP – Uncompressed Windows bitmap</option>
                      <option value="heic">HEIC / HEIF – Modern Apple container</option>
                      <option value="ico">ICO – Multi-resolution Windows Icon</option>
                      <option value="raw">RAW / DNG – Camera Digital Negative</option>
                    </optgroup>
                    <optgroup label="Vector & Document Formats">
                      <option value="svg">SVG – Scalable Vector Graphics</option>
                      <option value="pdf">PDF – Vector Embedded Document</option>
                    </optgroup>
                  </select>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* ☀️ PROFESSIONAL SOLAR PV & BATTERY SYSTEM DESIGNER UI ☀️ */}
            {/* ========================================================= */}
            {toolConfig.slug === "solar-sizing-calculator" && (
              <div className="space-y-6">
                {/* 1. Mode Bar: System Mode + Smart Auto-Design Switch */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  {/* System Mode Switcher */}
                  <div className="flex rounded-xl bg-slate-200/70 p-1">
                    <button
                      type="button"
                      onClick={() => setSolarMode("on-grid")}
                      className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-2 transition-all ${solarMode === "on-grid"
                        ? "bg-primary text-white shadow-sm"
                        : "text-slate-700 hover:text-slate-900"
                        }`}
                    >
                      <Sun className="h-4 w-4 text-amber-300" /> On-Grid (Net Metering)
                    </button>
                    <button
                      type="button"
                      onClick={() => setSolarMode("hybrid")}
                      className={`px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-2 transition-all ${solarMode === "hybrid"
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "text-slate-700 hover:text-slate-900"
                        }`}
                    >
                      <Battery className="h-4 w-4 text-emerald-300" /> Hybrid (Storage & Backup)
                    </button>
                  </div>

                  {/* Level Switcher */}
                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <span className="text-xs text-slate-600 font-semibold flex items-center gap-1">
                      <Sliders className="h-3.5 w-3.5 text-primary" /> Mode:
                    </span>
                    <div className="flex rounded-lg bg-slate-200/70 p-1 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => setConfigLevel("auto")}
                        className={`px-3 py-1.5 rounded-md transition-all ${configLevel === "auto"
                          ? "bg-white text-blue-700 shadow-sm border border-slate-200"
                          : "text-slate-600 hover:text-slate-900"
                          }`}
                      >
                        ⚡ Smart Auto-Design
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfigLevel("expert")}
                        className={`px-3 py-1.5 rounded-md transition-all ${configLevel === "expert"
                          ? "bg-white text-indigo-700 shadow-sm border border-slate-200"
                          : "text-slate-600 hover:text-slate-900"
                          }`}
                      >
                        🛠️ Expert / Engineer
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2. Core Primary Inputs (Clean 3-Column Solid Grid) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Region Preset */}
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1 flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-primary" /> Location / Solar Resource
                    </label>
                    <select
                      value={regionPreset}
                      onChange={(e) => handleRegionChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary font-medium"
                    >
                      {Object.entries(REGIONAL_PRESETS).map(([k, v]) => (
                        <option key={k} value={k}>{v.name}</option>
                      ))}
                    </select>
                    <span className="text-[11px] text-slate-500">Auto-populates PSH & Tariffs</span>
                  </div>

                  {/* Monthly Consumption */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-semibold uppercase text-slate-700">
                        Monthly Usage (kWh)
                      </label>
                      <span className="text-[11px] text-primary font-semibold">~{(monthlyKWh / 30).toFixed(1)} kWh/day</span>
                    </div>
                    <input
                      type="number"
                      value={monthlyKWh}
                      onChange={(e) => setMonthlyKWh(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary"
                    />
                    <span className="text-[11px] text-slate-500">Avg Home: 500 – 1,200 kWh/mo</span>
                  </div>

                  {/* Solar Module Wattage */}
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">
                      PV Panel Rating (Watts)
                    </label>
                    <select
                      value={moduleWatts}
                      onChange={(e) => setModuleWatts(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary font-medium"
                    >
                      <option value="550">550W Tier-1 Mono-PERC (Standard)</option>
                      <option value="600">600W Bifacial N-Type High Efficiency</option>
                      <option value="660">660W Ultra High Output Commercial</option>
                      <option value="450">450W Compact Residential</option>
                    </select>
                    <span className="text-[11px] text-slate-500">Module Area: ~2.58 m² / 27.5 sq ft</span>
                  </div>

                  {/* Peak Sun Hours */}
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1 flex items-center gap-1.5">
                      <Sun className="h-3.5 w-3.5 text-amber-600" /> Peak Sun Hours (PSH)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={peakSunHours}
                      onChange={(e) => setPeakSunHours(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary"
                    />
                    <span className="text-[11px] text-slate-500">Daily Average Solar Window</span>
                  </div>

                  {/* Electricity Tariff */}
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-700 mb-1 flex items-center gap-1.5">
                      <DollarSign className="h-3.5 w-3.5 text-emerald-600" /> Electricity Tariff ($/kWh)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={gridImportTariff}
                      onChange={(e) => setGridImportTariff(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary"
                    />
                    <span className="text-[11px] text-slate-500">Utility Grid Retail Rate</span>
                  </div>

                  {/* Hybrid Specific Core Fields */}
                  {solarMode === "hybrid" && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 mb-1 flex items-center gap-1.5">
                          <Battery className="h-3.5 w-3.5 text-emerald-600" /> Backup Duration (Hours)
                        </label>
                        <input
                          type="number"
                          value={backupHours}
                          onChange={(e) => setBackupHours(Number(e.target.value))}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary"
                        />
                        <span className="text-[11px] text-slate-500">Nighttime / Blackout Autonomy</span>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 mb-1 flex items-center gap-1.5">
                          <Zap className="h-3.5 w-3.5 text-amber-600" /> Critical Outage Load (Watts)
                        </label>
                        <input
                          type="number"
                          value={criticalLoadWatts}
                          onChange={(e) => setCriticalLoadWatts(Number(e.target.value))}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary"
                        />
                        <span className="text-[11px] text-slate-500">Essential loads during blackout</span>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">
                          Battery Chemistry
                        </label>
                        <select
                          value={batteryChemistry}
                          onChange={(e) => {
                            const val = e.target.value as any;
                            setBatteryChemistry(val);
                            setBatteryDoDPct(val === "lead-acid" ? 50 : 90);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:borderprimary"
                        >
                          <option value="lifepo4">LiFePO4 Lithium (90% DoD, 15yr Lifespan)</option>
                          <option value="lead-acid">Tubular Lead-Acid (50% DoD, 4yr Lifespan)</option>
                        </select>
                        <span className="text-[11px] text-slate-500">Lithium provides 4x cycle life</span>
                      </div>
                    </>
                  )}
                </div>

                {/* 3. Progressive Advanced Sections (Collapsible Light Cards) */}
                <div className="space-y-3 pt-2">
                  {/* Section A: Appliance Load Profile Builder */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleSection("load")}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-100/80 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Home className="h-4 w-4 text-primary" />
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Load Profile & Appliance Builder</h3>
                          <p className="text-[11px] text-slate-500">Calculate exact running watts, starting surge demand & daily kWh by appliance</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                          {loadInputType === "appliances" ? `${appliances.length} Appliances` : "Standard Monthly Mode"}
                        </span>
                        {openSections.load ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                      </div>
                    </button>

                    {openSections.load && (
                      <div className="p-4 pt-1 border-t border-slate-200 space-y-4 bg-white">
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-slate-700 font-semibold">Load Calculation Method:</span>
                          <div className="flex rounded-lg bg-slate-100 p-1 border border-slate-200 text-xs font-semibold">
                            <button
                              type="button"
                              onClick={() => setLoadInputType("monthly")}
                              className={`px-3 py-1.5 rounded-md ${loadInputType === "monthly" ? "bg-primary text-white shadow-sm" : "text-slate-600"}`}
                            >
                              Monthly Bill kWh
                            </button>
                            <button
                              type="button"
                              onClick={() => setLoadInputType("appliances")}
                              className={`px-3 py-1.5 rounded-md ${loadInputType === "appliances" ? "bg-primary text-white shadow-sm" : "text-slate-600"}`}
                            >
                              Appliance Level Profiler
                            </button>
                          </div>
                        </div>

                        {loadInputType === "appliances" && (
                          <div className="space-y-3">
                            <div className="overflow-x-auto rounded-xl border border-slate-200">
                              <table className="w-full text-left text-xs text-slate-700">
                                <thead className="bg-slate-50 text-slate-700 uppercase text-[10px] border-b border-slate-200">
                                  <tr>
                                    <th className="p-2.5">Appliance Name</th>
                                    <th className="p-2.5">Qty</th>
                                    <th className="p-2.5">Watts</th>
                                    <th className="p-2.5">Hrs/Day</th>
                                    <th className="p-2.5 text-center">Motor Surge?</th>
                                    <th className="p-2.5 text-center">Critical (Backup)</th>
                                    <th className="p-2.5 text-right">Action</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 font-mono">
                                  {appliances.map((app) => (
                                    <tr key={app.id} className="hover:bg-slate-50">
                                      <td className="p-2.5">
                                        <input
                                          type="text"
                                          value={app.name}
                                          onChange={(e) => updateAppliance(app.id, "name", e.target.value)}
                                          className="px-2 py-1 rounded bg-white border border-slate-300 text-slate-900 text-xs w-full"
                                        />
                                      </td>
                                      <td className="p-2.5">
                                        <input
                                          type="number"
                                          value={app.qty}
                                          onChange={(e) => updateAppliance(app.id, "qty", Number(e.target.value))}
                                          className="px-2 py-1 rounded bg-white border border-slate-300 text-slate-900 text-xs w-16"
                                        />
                                      </td>
                                      <td className="p-2.5">
                                        <input
                                          type="number"
                                          value={app.watts}
                                          onChange={(e) => updateAppliance(app.id, "watts", Number(e.target.value))}
                                          className="px-2 py-1 rounded bg-white border border-slate-300 text-slate-900 text-xs w-20"
                                        />
                                      </td>
                                      <td className="p-2.5">
                                        <input
                                          type="number"
                                          step="0.5"
                                          value={app.hoursPerDay}
                                          onChange={(e) => updateAppliance(app.id, "hoursPerDay", Number(e.target.value))}
                                          className="px-2 py-1 rounded bg-white border border-slate-300 text-slate-900 text-xs w-16"
                                        />
                                      </td>
                                      <td className="p-2.5 text-center">
                                        <input
                                          type="checkbox"
                                          checked={app.hasSurge}
                                          onChange={(e) => updateAppliance(app.id, "hasSurge", e.target.checked)}
                                          className="accentprimary h-4 w-4 cursor-pointer"
                                        />
                                      </td>
                                      <td className="p-2.5 text-center">
                                        <input
                                          type="checkbox"
                                          checked={app.isCritical}
                                          onChange={(e) => updateAppliance(app.id, "isCritical", e.target.checked)}
                                          className="accent-emerald-600 h-4 w-4 cursor-pointer"
                                        />
                                      </td>
                                      <td className="p-2.5 text-right">
                                        <button
                                          type="button"
                                          onClick={() => removeAppliance(app.id)}
                                          className="p-1 rounded text-red-600 hover:bg-red-50"
                                        >
                                          <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={addAppliance}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 border border-slate-300"
                              >
                                <Plus className="h-3.5 w-3.5" /> Add Appliance
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Section B: Site Losses, Tilt & Orientation */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleSection("site")}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-100/80 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Sun className="h-4 w-4 text-amber-600" />
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Solar Resource, Losses & Orientation</h3>
                          <p className="text-[11px] text-slate-500">Shading, soiling dust, temperature coefficient, and tilt angles</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                          Tilt: {tiltAngle}° | Total Loss: ~{shadingLoss + soilingLoss + tempLoss + bosLoss}%
                        </span>
                        {openSections.site ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                      </div>
                    </button>

                    {openSections.site && (
                      <div className="p-4 pt-1 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-white">
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Roof Orientation</label>
                          <select
                            value={roofOrientation}
                            onChange={(e) => setRoofOrientation(e.target.value as any)}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs"
                          >
                            <option value="south">True South (Optimal Northern Hemisphere)</option>
                            <option value="north">True North (Optimal Southern Hemisphere)</option>
                            <option value="east-west">East-West Split (Balanced Gen)</option>
                            <option value="flat">Flat Roof (Ballasted Array)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Tilt Angle (°)</label>
                          <input
                            type="number"
                            value={tiltAngle}
                            onChange={(e) => setTiltAngle(Number(e.target.value))}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Shading Loss ({shadingLoss}%)</label>
                          <input
                            type="range"
                            min="0"
                            max="25"
                            value={shadingLoss}
                            onChange={(e) => setShadingLoss(Number(e.target.value))}
                            className="w-full accentprimary h-2 bg-slate-200 rounded-lg cursor-pointer"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Soiling / Dust ({soilingLoss}%)</label>
                          <input
                            type="range"
                            min="0"
                            max="20"
                            value={soilingLoss}
                            onChange={(e) => setSoilingLoss(Number(e.target.value))}
                            className="w-full accentprimary h-2 bg-slate-200 rounded-lg cursor-pointer"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Section C: Roof Area Constraints */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleSection("roof")}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-100/80 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Layers className="h-4 w-4 text-indigo-600" />
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Roof Dimensions & Design Constraints</h3>
                          <p className="text-[11px] text-slate-500">Available physical space, usable area percentage, and target solar offset</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                          {availableRoofArea} sq ft ({Math.round(availableRoofArea * 0.0929)} m²)
                        </span>
                        {openSections.roof ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                      </div>
                    </button>

                    {openSections.roof && (
                      <div className="p-4 pt-1 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white">
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Total Roof Area (sq ft)</label>
                          <input
                            type="number"
                            value={availableRoofArea}
                            onChange={(e) => setAvailableRoofArea(Number(e.target.value))}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Usable Roof Area ({roofUsablePct}%)</label>
                          <input
                            type="range"
                            min="40"
                            max="100"
                            value={roofUsablePct}
                            onChange={(e) => setRoofUsablePct(Number(e.target.value))}
                            className="w-full accentprimary h-2 bg-slate-200 rounded-lg cursor-pointer"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Target Energy Offset ({targetOffsetPct}%)</label>
                          <input
                            type="range"
                            min="50"
                            max="150"
                            value={targetOffsetPct}
                            onChange={(e) => setTargetOffsetPct(Number(e.target.value))}
                            className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Section D: Grid, Net Metering & Inverter */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleSection("grid")}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-100/80 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Zap className="h-4 w-4 text-emerald-600" />
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Grid Net Metering & Inverter Electrical</h3>
                          <p className="text-[11px] text-slate-500">Export tariffs, DC/AC loading ratio, and annual grid escalation</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                          Export: ${gridExportTariff}/kWh
                        </span>
                        {openSections.grid ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                      </div>
                    </button>

                    {openSections.grid && (
                      <div className="p-4 pt-1 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white">
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Grid Export Tariff ($/kWh)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={gridExportTariff}
                            onChange={(e) => setGridExportTariff(Number(e.target.value))}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Net Metering Scheme</label>
                          <select
                            value={netMeteringType}
                            onChange={(e) => setNetMeteringType(e.target.value as any)}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs"
                          >
                            <option value="net-metering">1:1 Net Metering (Full Retail Credit)</option>
                            <option value="net-billing">Net Billing (Avoided Cost Rate)</option>
                            <option value="gross-metering">Gross Metering (Separate Export Meter)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">DC/AC Loading Ratio</label>
                          <select
                            value={inverterLoadingRatio}
                            onChange={(e) => setInverterLoadingRatio(Number(e.target.value))}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs"
                          >
                            <option value="1.15">1.15 : 1 (Conservative)</option>
                            <option value="1.25">1.25 : 1 (Industry Standard)</option>
                            <option value="1.35">1.35 : 1 (Aggressive MPPT Yield)</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Section E: Financial CapEx & Financing */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleSection("financial")}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-100/80 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <DollarSign className="h-4 w-4 text-emerald-600" />
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">Financial Modeling & Financing</h3>
                          <p className="text-[11px] text-slate-500">Turnkey installation cost per Watt, financing terms, and inflation rate</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                          ${systemCostPerWatt}/W ({financingType.toUpperCase()})
                        </span>
                        {openSections.financial ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                      </div>
                    </button>

                    {openSections.financial && (
                      <div className="p-4 pt-1 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-4 gap-4 bg-white">
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Turnkey Cost ($/Watt)</label>
                          <input
                            type="number"
                            step="0.05"
                            value={systemCostPerWatt}
                            onChange={(e) => setSystemCostPerWatt(Number(e.target.value))}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Payment Method</label>
                          <select
                            value={financingType}
                            onChange={(e) => setFinancingType(e.target.value as any)}
                            className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs"
                          >
                            <option value="cash">100% Cash Purchase</option>
                            <option value="loan">Solar Financing Loan</option>
                          </select>
                        </div>
                        {financingType === "loan" && (
                          <>
                            <div>
                              <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Loan Interest Rate (%)</label>
                              <input
                                type="number"
                                step="0.1"
                                value={loanInterestRate}
                                onChange={(e) => setLoanInterestRate(Number(e.target.value))}
                                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">Loan Term (Years)</label>
                              <input
                                type="number"
                                value={loanTermYears}
                                onChange={(e) => setLoanTermYears(Number(e.target.value))}
                                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs"
                              />
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Error Display */}
            {error && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
                {error}
              </div>
            )}

            {/* Execute CTA Button */}
            <div className="pt-4 flex items-center justify-end">
              <button
                type="button"
                onClick={handleProcess}
                disabled={isProcessing}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-primary hover:bg-blue-700 text-sm font-bold text-white shadow-md transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" /> Computing Engineering Sizing...
                  </>
                ) : (
                  <>Execute {toolConfig.name}</>
                )}
              </button>
            </div>

            {/* ========================================================= */}
            {/* 🌟 SOLID LIGHT RESULTS DASHBOARD PRESENTATION 🌟 */}
            {/* ========================================================= */}
            {result?.data?.engineering && toolConfig.slug === "solar-sizing-calculator" && (
              <div className="mt-8 pt-6 border-t border-slate-200 space-y-8">
                {/* Header Badge */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Sun className="h-5 w-5 text-amber-500" /> Engineering Design & System Bill of Materials
                    </h4>
                    <p className="text-xs text-slate-500">Validated against electrical surge, thermal derating, and roof constraints</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                      <TrendingUp className="h-3.5 w-3.5" /> Payback: ~{result.data.financial.simplePaybackYears} Years
                    </span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      LCOE: {result.data.financial.lcoePerKWh}/kWh
                    </span>
                  </div>
                </div>

                {/* 1. Core Engineering BOM Cards (4-Column Solid Light Layout) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">PV Array Capacity</span>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1">{result.data.engineering.recommendedArrayKWp} kWp</p>
                    <span className="text-[11px] text-primary font-semibold">{result.data.engineering.totalPanels} × {result.data.engineering.panelModuleWatts}W Modules</span>
                    <p className="text-[10px] text-slate-500 mt-1">Footprint: {result.data.engineering.roofAreaOccupiedSqFt} sq ft ({result.data.engineering.roofAreaOccupiedSqM} m²)</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">Inverter Sizing</span>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1">{result.data.engineering.inverterSizeKW} kW</p>
                    <span className="text-[11px] text-indigo-600 font-semibold">DC/AC Ratio: {result.data.engineering.dcAcRatio}:1</span>
                    <p className="text-[10px] text-slate-500 mt-1">Surge Margin: {result.data.engineering.inverterSurgeKW} kW Peak</p>
                  </div>

                  {result.data.engineering.battery ? (
                    <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
                      <span className="text-[11px] font-semibold text-slate-500 uppercase">LiFePO4 Storage</span>
                      <p className="text-2xl font-extrabold text-slate-900 mt-1">{result.data.engineering.battery.nominalCapacityKWh} kWh</p>
                      <span className="text-[11px] text-emerald-600 font-semibold">{result.data.engineering.battery.capacityAhRating} Ah @ {result.data.engineering.battery.nominalVoltage}V</span>
                      <p className="text-[10px] text-slate-500 mt-1">{result.data.engineering.battery.backupHours}h Autonomy @ {result.data.engineering.battery.criticalLoadWatts}W</p>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
                      <span className="text-[11px] font-semibold text-slate-500 uppercase">Net Metering Offset</span>
                      <p className="text-2xl font-extrabold text-emerald-600 mt-1">{result.data.engineering.energyFlow.solarOffsetPct}%</p>
                      <span className="text-[11px] text-slate-700 font-semibold">{result.data.engineering.energyFlow.annualGenerationKWh.toLocaleString()} kWh/yr</span>
                      <p className="text-[10px] text-slate-500 mt-1">Grid Sync: 100% Export Ready</p>
                    </div>
                  )}

                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase">Turnkey CapEx</span>
                    <p className="text-2xl font-extrabold text-emerald-600 mt-1">${result.data.financial.totalSystemCost.toLocaleString()}</p>
                    <span className="text-[11px] text-slate-700 font-semibold">25-Yr Return: ${result.data.financial.twentyFiveYearNetProfit.toLocaleString()}</span>
                    <p className="text-[10px] text-slate-500 mt-1">ROI: {result.data.financial.estimatedROI}</p>
                  </div>
                </div>

                {/* 2. Validation & Diagnostic Checks */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-primary" /> Engineering Diagnostics & Compatibility Validation
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {result.data.validation.checks.map((chk: any, idx: number) => (
                      <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm flex items-start gap-2.5">
                        {chk.status === "pass" ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-900">{chk.item}</span>
                            <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded ${chk.status === "pass" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200"}`}>
                              {chk.category}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{chk.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Environmental Impact Metrics */}
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-700">
                      <Leaf className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] text-emerald-900 font-semibold uppercase">CO₂ Offset</span>
                      <p className="text-base font-bold text-slate-900">{result.data.environmental.annualCO2Tons} Tons/Year</p>
                      <span className="text-[10px] text-emerald-700">{result.data.environmental.lifetimeCO2Tons} Tons Lifetime</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-700">
                      <Home className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] text-emerald-900 font-semibold uppercase">Trees Planted Equivalent</span>
                      <p className="text-base font-bold text-slate-900">{result.data.environmental.equivalentTreesPlanted.toLocaleString()} Trees</p>
                      <span className="text-[10px] text-emerald-700">Carbon absorption equivalent</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-700">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[11px] text-emerald-900 font-semibold uppercase">Vehicle Fuel Saved</span>
                      <p className="text-base font-bold text-slate-900">{result.data.environmental.gasolineGallonsOffset.toLocaleString()} Gallons</p>
                      <span className="text-[10px] text-emerald-700">Gasoline combustion avoided</span>
                    </div>
                  </div>
                </div>

                {/* 4. 25-Year Financial Amortization Table */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      25-Year Cash Flow & Cumulative Return (First 10 Years Preview)
                    </h5>
                    <span className="text-xs text-slate-600 font-mono">Utility Tariff: {result.data.financial.gridTariffPerKWh}/kWh</span>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                    <table className="w-full text-left text-xs text-slate-700">
                      <thead className="bg-slate-50 text-slate-700 uppercase text-[10px] border-b border-slate-200">
                        <tr>
                          <th className="p-2.5">Year</th>
                          <th className="p-2.5">Generation</th>
                          <th className="p-2.5">Grid Tariff</th>
                          <th className="p-2.5">Annual Savings</th>
                          <th className="p-2.5">Net Annual Flow</th>
                          <th className="p-2.5 text-right">Cumulative Return</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono">
                        {result.data.financial.annualCashFlowTable.slice(0, 10).map((row: any) => (
                          <tr key={row.year} className="hover:bg-slate-50">
                            <td className="p-2.5 font-bold text-slate-900">Year {row.year}</td>
                            <td className="p-2.5">{row.generationKWh.toLocaleString()} kWh</td>
                            <td className="p-2.5">${row.tariff.toFixed(3)}/kWh</td>
                            <td className="p-2.5 text-emerald-600 font-semibold">+${row.annualSavings.toLocaleString()}</td>
                            <td className={`p-2.5 font-semibold ${row.netCashFlow >= 0 ? "text-emerald-600" : "text-amber-600"}`}>
                              {row.netCashFlow >= 0 ? "+" : ""}${row.netCashFlow.toLocaleString()}
                            </td>
                            <td className={`p-2.5 text-right font-bold ${row.cumulativeCashFlow >= 0 ? "text-emerald-600" : "text-amber-600"}`}>
                              {row.cumulativeCashFlow >= 0 ? "+" : ""}${row.cumulativeCashFlow.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mid Page Ad Slot */}
      <AdSenseSlot minHeight={120} format="horizontal" />

      {/* How It Works (AEO / SEO Section) */}
      {toolConfig.howToSteps && toolConfig.howToSteps.length > 0 && (
        <section className="mt-14 space-y-6">
          <div className="flex items-center gap-2">
            <ListOrdered className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-slate-900">How to use {toolConfig.name}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {toolConfig.howToSteps.map((step, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-primary text-xs font-bold mb-3 border border-blue-200">
                  {idx + 1}
                </div>
                <h3 className="text-sm font-semibold text-slate-900">{step.step}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ Accordion Section (Rich Snippets) */}
      {toolConfig.faqData && toolConfig.faqData.length > 0 && (
        <section className="mt-14 space-y-6">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {toolConfig.faqData.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-900">{faq.question}</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Security Disclaimer Box */}
      <div className="mt-12 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3 text-xs text-slate-600">
        <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
        <span>
          HSTools executes processing inside ephemeral sandbox memory. Your calculations and parameters are never stored on external databases or shared with third parties.
        </span>
      </div>
    </div>
  );
}
