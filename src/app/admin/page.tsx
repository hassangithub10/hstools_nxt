"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Wrench,
  FileText,
  Settings,
  Globe,
  Bell,
  LogOut,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Trash2,
  Edit,
  Eye,
  Upload,
  Save,
  ArrowRight,
  Sparkles,
  Check,
  X,
  RefreshCw,
  Layers,
  ShieldCheck,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  FileSpreadsheet,
  Download,
  Search,
  ExternalLink,
  ChevronDown,
  Info,
  DollarSign,
  Sun,
  Battery,
  Sliders,
  Share2,
  Lock,
  Code,
  Zap,
  Activity
} from "lucide-react";
import { activePhase1Tools } from "@/lib/db/seed-data";
import { activeBlogPosts, BlogPostItem } from "@/lib/db/blog-data";
import { ComprehensiveAuditReport } from "@/lib/audit/engine";

// Popup notification definition
interface PopupToast {
  id: string;
  type: "success" | "warning" | "error";
  title: string;
  message: string;
}

export default function AdminPortalMaster() {
  const router = useRouter();

  // Navigation Tabs: 'dashboard', 'crm', 'tools', 'blog', 'pages', 'settings'
  const [activeTab, setActiveTab] = useState<"dashboard" | "crm" | "tools" | "blog" | "pages" | "settings">("dashboard");
  const [settingsSubTab, setSettingsSubTab] = useState<"header-footer" | "seo" | "identity" | "social" | "users" | "auth" | "css">("header-footer");
  const [headerBuilderTab, setHeaderBuilderTab] = useState<"header" | "footer">("header");

  // Live Entities State
  const [toolsList, setToolsList] = useState(activePhase1Tools);
  const [blogList, setBlogList] = useState<BlogPostItem[]>(activeBlogPosts);

  // CRM Queries Table State
  const [crmQueries, setCrmQueries] = useState([
    { id: "BK-575163", name: "Usama Khan", phone: "+1 (416) 555-0194", tool: "Solar 15kW Hybrid Sizing", type: "Solar Sizing", status: "New", date: "Just now" },
    { id: "BK-924845", name: "Hassan Ali", phone: "+1 (647) 555-8120", tool: "Image Converter (AVIF)", type: "Image Tool", status: "New", date: "10m ago" },
    { id: "QT-746234", name: "David Miller", phone: "+1 (514) 555-3921", tool: "Merge PDF (4 Documents)", type: "PDF Utility", status: "New", date: "25m ago" },
    { id: "QT-346654", name: "Sarah Jenkins", phone: "+1 (604) 555-7281", tool: "Solar On-Grid 8kW", type: "Solar Sizing", status: "New", date: "1h ago" },
    { id: "FLT-849500", name: "Ahmed Raza", phone: "+1 (403) 555-9012", tool: "CSV to JSON Large Payload", type: "Converter", status: "New", date: "2h ago" },
  ]);

  // Settings: Header & Footer Builders
  const [navItems, setNavItems] = useState([
    { id: "1", title: "All Tools", href: "/tools", subCount: 14 },
    { id: "2", title: "Images", href: "/category/image-tools", subCount: 3 },
    { id: "3", title: "PDF Utilities", href: "/category/pdf-tools", subCount: 2 },
    { id: "4", title: "Calculators", href: "/category/calculators", subCount: 2 },
    { id: "5", title: "Converters", href: "/category/converters", subCount: 2 },
    { id: "6", title: "Solar Engineering Sizer", href: "/tool/solar-sizing-calculator", subCount: 0 },
    { id: "7", title: "Engineering Guides", href: "/blog", subCount: 3 },
    { id: "8", title: "Contact Us", href: "/contact", subCount: 0 },
  ]);

  const [siteName, setSiteName] = useState("HSTools Canada");
  const [siteAltText, setSiteAltText] = useState("HSTools High-Speed Engineering & Utility Platform");
  const [footerDescription, setFooterDescription] = useState("A licensed high-speed online conversion and solar PV design platform — private, certified, and memory-isolated.");

  // Footer Builder Specific Sections State
  const [socialLinks, setSocialLinks] = useState([
    { id: "1", name: "Facebook", url: "https://www.facebook.com/hstools", openInNewTab: true },
    { id: "2", name: "Instagram", url: "https://www.instagram.com/hstools", openInNewTab: true },
    { id: "3", name: "LinkedIn", url: "https://ca.linkedin.com/company/hstools", openInNewTab: true },
    { id: "4", name: "TikTok", url: "https://www.tiktok.com/@hstools", openInNewTab: true },
    { id: "5", name: "Twitter X", url: "https://twitter.com/hstools", openInNewTab: true },
    { id: "6", name: "Pinterest", url: "https://pinterest.com/hstools", openInNewTab: true },
  ]);

  const [trustBadges, setTrustBadges] = useState([
    { id: "1", name: "ACTA" },
    { id: "2", name: "ATAC" },
    { id: "3", name: "TICO" },
    { id: "4", name: "IATA" },
    { id: "5", name: "AGTA" },
  ]);

  const [serviceLinks, setServiceLinks] = useState([
    { id: "1", title: "Solar Sizing Calculator", href: "/tool/solar-sizing-calculator" },
    { id: "2", title: "Image Converter (12 Formats)", href: "/tool/convert-image-format" },
    { id: "3", title: "Merge Images", href: "/tool/merge-images" },
    { id: "4", title: "Compress Image", href: "/tool/compress-image" },
    { id: "5", title: "Merge PDF", href: "/tool/merge-pdf" },
    { id: "6", title: "Split PDF", href: "/tool/split-pdf" },
  ]);

  const [sitemapLinks, setSitemapLinks] = useState([
    { id: "1", title: "About Us", href: "/about" },
    { id: "2", title: "Blogs & Guides", href: "/blog" },
    { id: "3", title: "Contact", href: "/contact" },
    { id: "4", title: "Privacy Policy", href: "/privacy" },
    { id: "5", title: "Terms of Service", href: "/terms" },
    { id: "6", title: "DMCA Policy", href: "/dmca" },
  ]);

  const [customerSupportRows, setCustomerSupportRows] = useState([
    { id: "1", value: "+1 905-624-8555", label: "General Support", action: "tel:+19056248555", openInNewTab: true },
    { id: "2", value: "+1 800 844 5464", label: "Toll Free", action: "tel:+18008445464", openInNewTab: true },
    { id: "3", value: "+1 647-982-8555", label: "Engineering Desk", action: "tel:+16479828555", openInNewTab: true },
    { id: "4", value: "info@hstools.com", label: "Email Support", action: "mailto:info@hstools.com", openInNewTab: true },
  ]);

  const [copyrightText, setCopyrightText] = useState("© 2026 HSTools Can LTD. All Rights Reserved.");
  const [developerAttribution, setDeveloperAttribution] = useState("Design & Developed by");
  const [developerUrl, setDeveloperUrl] = useState("https://hstools.com");

  // Popup Toast Manager
  const [toasts, setToasts] = useState<PopupToast[]>([]);
  const showToast = (type: "success" | "warning" | "error", title: string, message: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Modals
  const [isNewBlogModalOpen, setIsNewBlogModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ type: "tool" | "blog" | "crm" | "nav"; id: string; name: string } | null>(null);

  // New Blog Article Form
  const [newBlog, setNewBlog] = useState({
    title: "",
    slug: "",
    category: "Performance & SEO",
    summary: "",
    readTime: "5 min read",
    author: "HSTools Editorial Team",
    contentIntro: "",
  });

  // SEO Audit State
  const [auditReport, setAuditReport] = useState<ComprehensiveAuditReport | null>(null);
  const [isLoadingAudit, setIsLoadingAudit] = useState(false);
  const targetAuditUrl = "https://hstools.com";

  const fetchAuditData = async () => {
    setIsLoadingAudit(true);
    try {
      const res = await fetch(`/api/audit?url=${encodeURIComponent(targetAuditUrl)}`);
      const data = await res.json();
      if (data.success && data.report) {
        setAuditReport(data.report);
      }
    } catch {
      // Fallback
    } finally {
      setIsLoadingAudit(false);
    }
  };

  useEffect(() => {
    fetchAuditData();
  }, []);

  // Logout handler
  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
      showToast("warning", "Disconnected", "Admin session logged out safely.");
      setTimeout(() => {
        router.push("/admin/login");
        router.refresh();
      }, 700);
    } catch {
      router.push("/admin/login");
    }
  };

  // CRUD Actions
  const handleAddNavItem = () => {
    const newItem = {
      id: Date.now().toString(),
      title: "New Nav Link",
      href: "/new-link",
      subCount: 0,
    };
    setNavItems([...navItems, newItem]);
    showToast("success", "Navigation Item Added", "New link item created in header hierarchy.");
  };

  const handleRemoveNavItem = (id: string) => {
    setNavItems(navItems.filter((i) => i.id !== id));
    showToast("error", "Link Removed", "Navigation link removed from menu builder.");
  };

  const handleUpdateNavItem = (id: string, field: string, val: any) => {
    setNavItems(navItems.map((i) => (i.id === id ? { ...i, [field]: val } : i)));
  };

  const handleCreateBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlog.title || !newBlog.slug) {
      showToast("error", "Validation Failed", "Title and slug are required.");
      return;
    }

    const post: BlogPostItem = {
      slug: newBlog.slug.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
      title: newBlog.title,
      summary: newBlog.summary || "Technical engineering guide.",
      category: newBlog.category,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      readTime: newBlog.readTime,
      author: newBlog.author,
      content: {
        intro: newBlog.contentIntro || newBlog.summary,
        sections: [
          {
            heading: "Core Architecture & Principles",
            body: "Detailed technical breakdown and operational implementation steps.",
          }
        ],
        keyTakeaways: ["High performance architecture", "Zero data retention verified"]
      }
    };

    setBlogList([post, ...blogList]);
    setIsNewBlogModalOpen(false);
    setNewBlog({
      title: "",
      slug: "",
      category: "Performance & SEO",
      summary: "",
      readTime: "5 min read",
      author: "HSTools Editorial Team",
      contentIntro: "",
    });
    showToast("success", "Article Published", `"${post.title}" is now active in CMS.`);
  };

  const handleExecuteDelete = () => {
    if (!deleteConfirm) return;
    if (deleteConfirm.type === "blog") {
      setBlogList(blogList.filter((b) => b.slug !== deleteConfirm.id));
      showToast("error", "Article Deleted", `"${deleteConfirm.name}" permanently deleted.`);
    } else if (deleteConfirm.type === "tool") {
      setToolsList(toolsList.filter((t) => t.slug !== deleteConfirm.id));
      showToast("error", "Tool Removed", `"${deleteConfirm.name}" removed from catalog.`);
    } else if (deleteConfirm.type === "crm") {
      setCrmQueries(crmQueries.filter((q) => q.id !== deleteConfirm.id));
      showToast("error", "Query Archived", `Enquiry ID ${deleteConfirm.id} archived.`);
    }
    setDeleteConfirm(null);
  };

  const toggleToolStatus = (slug: string) => {
    setToolsList((prev) =>
      prev.map((t) => {
        if (t.slug === slug) {
          const next = t.status === "active" ? "planned" : "active";
          showToast("warning", "Status Modified", `${t.name} is now "${next.toUpperCase()}".`);
          return { ...t, status: next };
        }
        return t;
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#f3f6f3] text-slate-800 font-sans flex flex-col selection:bg-primary selection:text-white">
      {/* ========================================================================= */}
      {/* 🔔 FLOATING TOAST POPUPS (SUCCESS, WARNING, ERROR) 🔔 */}
      {/* ========================================================================= */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-2xl border shadow-xl transition-all flex items-start gap-3 bg-white ${toast.type === "success"
              ? "border-emerald-500 text-emerald-900"
              : toast.type === "warning"
                ? "border-amber-500 text-amber-900"
                : "border-red-500 text-red-900"
              }`}
          >
            {toast.type === "success" && <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />}
            {toast.type === "warning" && <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />}
            {toast.type === "error" && <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />}

            <div className="flex-1 overflow-hidden">
              <h5 className="text-xs font-bold uppercase tracking-wider flex items-center justify-between text-slate-900">
                <span>{toast.title}</span>
                <span className="text-[9px] text-slate-400">JUST NOW</span>
              </h5>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{toast.message}</p>
            </div>

            <button onClick={() => setToasts(toasts.filter((t) => t.id !== toast.id))} className="text-slate-400 hover:text-slate-700">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* 🟢 TOP ADMIN EXECUTIVE HEADER BAR 🟢 */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand & Status Pills */}
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
              <Zap className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <span className="text-base font-black tracking-tight text-[#0f2e28] flex items-center gap-1">
                HSTOOLS <span className="text-[10px] font-bold bg-primary text-white px-1.5 py-0.2 rounded">CAN</span>
              </span>
              <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase block">
                ADMIN PORTAL
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2.5 text-xs font-semibold pl-4 border-l border-slate-200">
            <span className="text-slate-600 font-bold">Dashboard</span>
            <span>|</span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> System Online
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              <Clock className="h-3 w-3 text-slate-500" /> Session: 08:42:15
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" /> 1 Online | 0 Offline
            </span>
          </div>
        </div>

        {/* Right Action Icons & User Card */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition-colors"
          >
            <Globe className="h-3.5 w-3.5 text-slate-600" /> Live Site <ExternalLink className="h-3 w-3" />
          </Link>

          <div className="flex items-center gap-2 p-1 pl-2 pr-3 rounded-full bg-slate-100 border border-slate-200">
            <div className="h-7 w-7 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">
              HS
            </div>
            <div className="text-left text-xs leading-none">
              <span className="font-bold text-slate-900 block">Super Admin</span>
              <span className="text-[10px] text-slate-500">Security Clearance L4</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-bold shadow-sm transition-all"
          >
            <LogOut className="h-3.5 w-3.5" /> Log Out
          </button>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 🧭 MAIN SPLIT LAYOUT (SIDEBAR + MAIN CANVAS) 🧭 */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col md:flex-row gap-6 p-4 sm:p-8 max-w-[1600px] w-full mx-auto">
        {/* Left Vertical Menu */}
        <aside className="w-full md:w-60 shrink-0 space-y-1.5">
          <div className="p-2.5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "crm", label: "Client Inquiries (CRM)", icon: Mail, count: "5 New" },
              { id: "tools", label: "Active Tools (14)", icon: Wrench, count: "Live" },
              { id: "blog", label: "Blogs & Articles", icon: FileText, count: `${blogList.length}` },
              { id: "pages", label: "CMS Pages & SEO", icon: Layers, count: "10" },
              { id: "settings", label: "Settings & Builders", icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all text-left ${isActive
                    ? "bg-primary text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`h-4 w-4 ${isActive ? "text-emerald-300" : "text-slate-400"}`} />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? "bg-[#0c2e26] text-emerald-300" : "bg-slate-100 text-slate-500"
                        }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick System Badge */}
          <div className="p-4 rounded-2xl bg-primary text-white shadow-sm space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
              ENGINEERING CORE
            </span>
            <p className="text-xs text-slate-200">
              Solar Engine V2.6 & Memory-Isolated Sandbox active.
            </p>
          </div>
        </aside>

        {/* Right Main Content Panel */}
        <main className="flex-1 space-y-6">
          {/* ========================================================================= */}
          {/* 🌟 1. EXECUTIVE DASHBOARD OVERVIEW TAB 🌟 */}
          {/* ========================================================================= */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Executive Banner */}
              <div className="p-6 sm:p-8 rounded-3xl bg-primary text-white shadow-sm relative overflow-hidden">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3">
                  <Sparkles className="h-3.5 w-3.5" /> EXECUTIVE OPERATIONS SUITE
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Welcome Back, Super Admin 👋
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-xl">
                  HSTools Real-Time High-Speed Utilities, Solar PV Designer & Dynamic Content Engine
                </p>
              </div>

              {/* 5 Executive Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                      <Mail className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                      ↑ 21 New
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-black text-slate-900">21</p>
                    <span className="text-xs text-slate-500 font-semibold">Total Inquiries</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-amber-50 text-amber-700">
                      <Sun className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">
                      ↑ Active
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-black text-slate-900">14</p>
                    <span className="text-xs text-slate-500 font-semibold">Production Tools</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
                      <Battery className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                      ↑ Hybrid Sizer
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-black text-slate-900">95%</p>
                    <span className="text-xs text-slate-500 font-semibold">LiFePO4 Efficiency</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-purple-50 text-purple-700">
                      <FileText className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700">
                      ↑ Live Guides
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-black text-slate-900">{blogList.length}</p>
                    <span className="text-xs text-slate-500 font-semibold">Knowledge Articles</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-cyan-50 text-cyan-700">
                      <Layers className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-700">
                      ↑ Live CMS
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-black text-slate-900">10</p>
                    <span className="text-xs text-slate-500 font-semibold">Indexed Routes</span>
                  </div>
                </div>
              </div>

              {/* SEO Global Audit Dashboard Card (Exact King Travel Style) */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <Activity className="h-6 w-6 text-emerald-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">SEO Center — Global Audit Dashboard</h3>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Next-Gen Intelligence
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        Real-time automated diagnostic health & AI search engine indexability across all active pages
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("settings")}
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                  >
                    Manage All Pages →
                  </button>
                </div>

                {/* Score Breakdown Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Gauge Rating */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col items-center justify-center">
                    <div className="h-20 w-20 rounded-full border-4 border-emerald-500 flex items-center justify-center bg-white shadow-sm mb-2">
                      <span className="text-xl font-black text-slate-900">80%</span>
                    </div>
                    <span className="text-xs font-bold text-emerald-700">Health Rating: Optimal</span>
                    <span className="text-[10px] text-slate-500 mt-0.5">8 of 10 Pages 100% Passed</span>
                  </div>

                  {/* Core Category Breakdown */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                    <span className="font-bold text-slate-800 text-[11px] block uppercase tracking-wider">
                      Core Category Breakdown
                    </span>
                    <div className="flex justify-between text-slate-600">
                      <span>Traditional Meta SEO</span>
                      <span className="font-bold text-slate-900">95%</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Image Accessibility (Alt Text)</span>
                      <span className="font-bold text-slate-900">100%</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Technical & Social Sharing</span>
                      <span className="font-bold text-slate-900">92%</span>
                    </div>
                  </div>

                  {/* AI Engine Readiness */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                    <span className="font-bold text-slate-800 text-[11px] block uppercase tracking-wider">
                      AI Engine Readiness
                    </span>
                    <div className="flex justify-between text-slate-600">
                      <span>Generative AI (ChatGPT/Perplexity)</span>
                      <span className="font-bold text-emerald-700">96%</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Voice Search & Answer Engines (AEO)</span>
                      <span className="font-bold text-emerald-700">95%</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>JSON-LD Knowledge Graph</span>
                      <span className="font-bold text-emerald-700">95%</span>
                    </div>
                  </div>

                  {/* Diagnostics Summary */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between text-xs">
                    <span className="font-bold text-slate-800 text-[11px] block uppercase tracking-wider">
                      Diagnostics Summary
                    </span>
                    <div className="grid grid-cols-2 gap-2 my-2 text-center">
                      <div className="p-2 rounded-xl bg-white border border-slate-200">
                        <p className="text-lg font-black text-amber-600">2</p>
                        <span className="text-[9px] text-slate-500 uppercase font-bold">Pages Need Fixes</span>
                      </div>
                      <div className="p-2 rounded-xl bg-white border border-slate-200">
                        <p className="text-lg font-black text-emerald-600">5</p>
                        <span className="text-[9px] text-slate-500 uppercase font-bold">Total Action Fixes</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-500">Multi-layer scanner detects missing alt tags and schemas.</span>
                  </div>
                </div>

                {/* Pages Requiring SEO Attention Accordion Table */}
                <div className="space-y-2.5 pt-2">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                    Pages Requiring SEO Attention (4)
                  </span>

                  {[
                    { title: "Home Page", slug: "/", score: "92% Score", issue: "Image Alt text missing — Click SEO to auto-generate" },
                    { title: "About Us", slug: "/about", score: "82% Score", issue: "Image Alt text missing — Click SEO to auto-generate" },
                    { title: "Solar Sizing Calculator", slug: "/tool/solar-sizing-calculator", score: "95% Score", issue: "BreadcrumbList Schema recommended for SERP trails" },
                    { title: "Image Converter", slug: "/tool/convert-image-format", score: "91% Score", issue: "Add FAQ snippet to elevate Voice Search ranking" },
                  ].map((p, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{p.title}</span>
                          <span className="text-[10px] font-mono text-slate-500">{p.slug}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                            {p.score}
                          </span>
                        </div>
                        <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-500" /> {p.issue}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab("settings");
                          setSettingsSubTab("seo");
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 shrink-0 self-start sm:self-auto"
                      >
                        <Wrench className="h-3 w-3" /> Open SEO Center →
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* CRM Recent Queries Table */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Recent Client Inquiries & Tool Submissions</h3>
                    <p className="text-xs text-slate-500">Real-time incoming lead queries and solar calculations</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("crm")}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    View All Queries →
                  </button>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs text-slate-700">
                    <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px] border-b border-slate-200">
                      <tr>
                        <th className="p-3">Query ID</th>
                        <th className="p-3">User / Client</th>
                        <th className="p-3">Phone / Email</th>
                        <th className="p-3">Tool Requested</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {crmQueries.map((q) => (
                        <tr key={q.id} className="hover:bg-slate-50">
                          <td className="p-3 font-mono font-bold text-[#d97706]">{q.id}</td>
                          <td className="p-3 font-bold text-slate-900">{q.name}</td>
                          <td className="p-3 font-mono text-slate-500">{q.phone}</td>
                          <td className="p-3 font-medium text-slate-700">{q.tool}</td>
                          <td className="p-3">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                              {q.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <button
                              type="button"
                              onClick={() => showToast("success", "Review Inquiry", `Opening details for ${q.name} (${q.id})`)}
                              className="text-xs font-bold text-primary hover:underline"
                            >
                              Review →
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 📝 2. BLOG & CMS CONTENT REGISTRY 📝 */}
          {/* ========================================================================= */}
          {activeTab === "blog" && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Knowledge & Technical Articles CMS</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Publish and manage structured SEO & GEO engineering guides</p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsNewBlogModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-[#0c2e26] text-white font-bold text-xs shadow-sm transition-all"
                >
                  <Plus className="h-4 w-4" /> Add New Article
                </button>
              </div>

              <div className="space-y-3">
                {blogList.map((post) => (
                  <div
                    key={post.slug}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-emerald-300 transition-all shadow-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {post.category}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">• {post.date}</span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 mt-1.5">{post.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{post.summary}</p>
                      <span className="text-[11px] text-primary font-mono mt-1.5 block">/blog/{post.slug}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                      <a
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                        title="View Live Article"
                      >
                        <Eye className="h-4 w-4" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setDeleteConfirm({ type: "blog", id: post.slug, name: post.title })}
                        className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition-colors"
                        title="Delete Article"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* ⚙️ 3. SETTINGS: HEADER & FOOTER BUILDERS + IDENTITY + AUDIT ⚙️ */}
          {/* ========================================================================= */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              {/* Settings Header */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2">
                  <Settings className="h-6 w-6 text-primary" />
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900">Settings</h2>
                    <p className="text-xs text-slate-500">
                      Manage global interface settings, brand identity, navigation builders, and system options.
                    </p>
                  </div>
                </div>

                {/* Sub Tab Navigation Bar (Exact King Travel Style) */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                  {[
                    { id: "header-footer", label: "Header & Footer", icon: Layers },
                    { id: "seo", label: "SEO Intelligence", icon: Activity },
                    { id: "identity", label: "Site Identity", icon: Globe },
                    { id: "social", label: "Share Tools", icon: Share2 },
                    { id: "users", label: "Users", icon: User },
                    { id: "auth", label: "Login Auth", icon: Lock },
                    { id: "css", label: "Global CSS", icon: Code },
                  ].map((sub) => {
                    const Icon = sub.icon;
                    const isSubActive = settingsSubTab === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setSettingsSubTab(sub.id as any)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${isSubActive
                          ? "bg-primary text-white border-primary shadow-sm"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                          }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{sub.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sub-view: Header & Footer Builders */}
              {settingsSubTab === "header-footer" && (
                <div className="space-y-6">
                  {/* Header / Footer Switcher Pills */}
                  <div className="flex items-center justify-between">
                    <div className="flex rounded-xl bg-white p-1 border border-slate-200 shadow-sm text-xs font-bold">
                      <button
                        type="button"
                        onClick={() => setHeaderBuilderTab("header")}
                        className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${headerBuilderTab === "header"
                          ? "bg-slate-100 text-slate-900 border border-slate-200"
                          : "text-slate-500 hover:text-slate-900"
                          }`}
                      >
                        <FileText className="h-3.5 w-3.5" /> Header Builder
                      </button>
                      <button
                        type="button"
                        onClick={() => setHeaderBuilderTab("footer")}
                        className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${headerBuilderTab === "footer"
                          ? "bg-slate-100 text-slate-900 border border-slate-200"
                          : "text-slate-500 hover:text-slate-900"
                          }`}
                      >
                        <Layers className="h-3.5 w-3.5" /> Footer Builder
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => showToast("success", "Settings Saved", "Header and footer configuration committed to database.")}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0f382f] hover:bg-[#0c2e26] text-white font-bold text-xs shadow-sm transition-all"
                    >
                      <Save className="h-4 w-4" /> Save {headerBuilderTab === "header" ? "Header" : "Footer"} Settings
                    </button>
                  </div>

                  {headerBuilderTab === "header" ? (
                    <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
                      {/* Logo & Identity Row */}
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                            <Globe className="h-4 w-4 text-primary" /> LOGO & IDENTITY
                          </h4>
                          <button
                            type="button"
                            onClick={() => showToast("success", "Identity Updated", "Site logo and alternative text saved.")}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0f382f] text-white text-xs font-bold shadow-sm"
                          >
                            <Save className="h-3.5 w-3.5" /> Save Logo & Identity
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-center">
                            <div className="h-12 w-36 bg-primary text-white rounded-xl flex items-center justify-center font-black text-sm tracking-tight mb-2">
                              HSTOOLS CAN
                            </div>
                            <span className="text-[10px] text-slate-400 font-mono">PNG, SVG or WEBP</span>
                          </div>

                          <div className="sm:col-span-2 space-y-3">
                            <div>
                              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                                SITE NAME (TEXT FALLBACK)
                              </label>
                              <input
                                type="text"
                                value={siteName ?? ""}
                                onChange={(e) => setSiteName(e.target.value)}
                                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 font-medium focus:outline-none focus:border-primary"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                                ALTERNATIVE TEXT
                              </label>
                              <input
                                type="text"
                                value={siteAltText ?? ""}
                                onChange={(e) => setSiteAltText(e.target.value)}
                                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 font-medium focus:outline-none focus:border-primary"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Navigation Menu Builder (Drag & Drop Styled Reordering) */}
                      <div className="pt-4 border-t border-slate-100 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                            NAVIGATION MENU BUILDER
                          </h4>
                          <button
                            type="button"
                            onClick={handleAddNavItem}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#0f382f] text-white text-xs font-bold shadow-sm"
                          >
                            + Add Item
                          </button>
                        </div>

                        <div className="space-y-2.5">
                          {navItems.map((item) => (
                            <div
                              key={item.id}
                              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
                            >
                              <div className="flex items-center gap-3 flex-1">
                                <span className="text-slate-400 font-mono text-xs">:::</span>
                                <input
                                  type="text"
                                  value={item.title}
                                  onChange={(e) => handleUpdateNavItem(item.id, "title", e.target.value)}
                                  className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-900 w-48"
                                />
                                {item.subCount > 0 && (
                                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                    {item.subCount} sub
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={item.href}
                                  onChange={(e) => handleUpdateNavItem(item.id, "href", e.target.value)}
                                  className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono text-slate-600 w-52"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveNavItem(item.id)}
                                  className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-4 flex justify-end">
                          <button
                            type="button"
                            onClick={() => showToast("success", "Menu Hierarchy Committed", "Live navigation menu updated successfully.")}
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0f382f] text-white font-bold text-xs shadow-sm"
                          >
                            <Save className="h-4 w-4" /> Save Header Settings
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Footer Builder Tab (Exact Template Sections 1 to 6) */
                    <div className="space-y-6">
                      {/* Section 1: Brand Logo & Tagline */}
                      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                            <span className="font-bold text-primary">1.</span> FOOTER BRAND LOGO & TAGLINE
                          </h4>
                          <button
                            type="button"
                            onClick={() => showToast("success", "Logo Updated", "Footer brand logo saved.")}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0f382f] text-white text-xs font-bold shadow-sm"
                          >
                            <Save className="h-3.5 w-3.5" /> Save Brand Info
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="p-4 rounded-2xl bg-primary text-white border border-slate-200 flex flex-col items-center justify-center text-center">
                            <div className="text-lg font-black tracking-tight mb-1">
                              HSTOOLS <span className="text-xs font-bold bg-white/20 px-1.5 py-0.5 rounded">CAN</span>
                            </div>
                            <span className="text-[10px] text-emerald-300 font-mono">Live Preview</span>
                          </div>

                          <div className="sm:col-span-2 space-y-3">
                            <div>
                              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                                FOOTER LOGO IMAGE PATH
                              </label>
                              <input
                                type="text"
                                defaultValue="/img/logo-footer.png"
                                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 font-mono"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                                BRAND TAGLINE DESCRIPTION
                              </label>
                              <textarea
                                rows={2}
                                value={footerDescription}
                                onChange={(e) => setFooterDescription(e.target.value)}
                                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-primary"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Section 2: Follow Us Social Links */}
                      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                            <span className="font-bold text-primary">2.</span> FOLLOW US SOCIAL LINKS (WITH NEW TAB SWITCH)
                          </h4>
                          <button
                            type="button"
                            onClick={() => {
                              const newId = Date.now().toString();
                              setSocialLinks([...socialLinks, { id: newId, name: "New Social", url: "https://", openInNewTab: true }]);
                              showToast("success", "Social Link Added", "New social network input row appended.");
                            }}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#0f382f] text-white text-xs font-bold shadow-sm"
                          >
                            + Add Social Icon
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {socialLinks.map((item, idx) => (
                            <div key={item.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold uppercase text-slate-700">
                                  ICON #{idx + 1}: {item.name}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setSocialLinks(socialLinks.filter((s) => s.id !== item.id))}
                                  className="p-1 rounded-md bg-red-50 text-red-600 hover:bg-red-100"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <div className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={item.name}
                                  onChange={(e) => {
                                    setSocialLinks(socialLinks.map((s) => s.id === item.id ? { ...s, name: e.target.value } : s));
                                  }}
                                  className="w-32 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold"
                                />
                                <input
                                  type="text"
                                  value={item.url}
                                  onChange={(e) => {
                                    setSocialLinks(socialLinks.map((s) => s.id === item.id ? { ...s, url: e.target.value } : s));
                                  }}
                                  className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono text-slate-600"
                                />
                              </div>

                              <div className="flex items-center justify-between pt-1">
                                <button
                                  type="button"
                                  onClick={() => showToast("success", "SVG Upload", "SVG Icon upload dialog triggered.")}
                                  className="text-[11px] font-bold text-slate-600 flex items-center gap-1 hover:text-slate-900"
                                >
                                  <Upload className="h-3 w-3" /> Upload SVG
                                </button>

                                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                                  <span>Open in New Tab</span>
                                  <input
                                    type="checkbox"
                                    checked={item.openInNewTab}
                                    onChange={(e) => {
                                      setSocialLinks(socialLinks.map((s) => s.id === item.id ? { ...s, openInNewTab: e.target.checked } : s));
                                    }}
                                    className="accent-primary h-4 w-4"
                                  />
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Section 3: Trust Accreditation Badges */}
                      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                            <span className="font-bold text-primary">3.</span> TRUST ACCREDITATION BADGES (SVG FORMAT)
                          </h4>
                          <button
                            type="button"
                            onClick={() => {
                              const newId = Date.now().toString();
                              setTrustBadges([...trustBadges, { id: newId, name: "New Badge" }]);
                              showToast("success", "Badge Slot Created", "New trust accreditation badge container added.");
                            }}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#0f382f] text-white text-xs font-bold shadow-sm"
                          >
                            + Add Trust Badge
                          </button>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                          {trustBadges.map((badge) => (
                            <div key={badge.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
                              <div className="h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center font-bold text-xs text-slate-800">
                                {badge.name}
                              </div>
                              <span className="text-[10px] text-slate-500 font-semibold block">{badge.name}</span>
                              <div className="flex items-center justify-center gap-1 pt-1">
                                <button
                                  type="button"
                                  onClick={() => showToast("success", "Upload SVG", `Triggered badge upload for ${badge.name}`)}
                                  className="px-2 py-1 bg-primary text-white text-[10px] font-bold rounded flex items-center gap-1"
                                >
                                  Upload SVG
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setTrustBadges(trustBadges.filter((b) => b.id !== badge.id))}
                                  className="p-1 bg-red-50 text-red-600 rounded hover:bg-red-100"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Section 4 & 5: Services Column Links + Sitemap Column Links */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* 4. Services Links */}
                        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                              4. SERVICES COLUMN LINKS
                            </h4>
                            <button
                              type="button"
                              onClick={() => {
                                const newId = Date.now().toString();
                                setServiceLinks([...serviceLinks, { id: newId, title: "New Utility Service", href: "/tool/new-service" }]);
                                showToast("success", "Service Link Appended", "New footer service column link created.");
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#0f382f] text-white text-xs font-bold"
                            >
                              + Add Link
                            </button>
                          </div>

                          <div className="space-y-2">
                            {serviceLinks.map((item) => (
                              <div key={item.id} className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                                <span className="text-slate-400 font-mono text-xs">↑ ↓</span>
                                <input
                                  type="text"
                                  value={item.title}
                                  onChange={(e) => {
                                    setServiceLinks(serviceLinks.map((s) => s.id === item.id ? { ...s, title: e.target.value } : s));
                                  }}
                                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-900"
                                />
                                <input
                                  type="text"
                                  value={item.href}
                                  onChange={(e) => {
                                    setServiceLinks(serviceLinks.map((s) => s.id === item.id ? { ...s, href: e.target.value } : s));
                                  }}
                                  className="w-36 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono text-slate-600"
                                />
                                <button
                                  type="button"
                                  onClick={() => setServiceLinks(serviceLinks.filter((s) => s.id !== item.id))}
                                  className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 5. Sitemap Column Links */}
                        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                              5. SITEMAP COLUMN LINKS
                            </h4>
                            <button
                              type="button"
                              onClick={() => {
                                const newId = Date.now().toString();
                                setSitemapLinks([...sitemapLinks, { id: newId, title: "New Legal / Nav Link", href: "/new-link" }]);
                                showToast("success", "Sitemap Link Appended", "New legal / sitemap link row created.");
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#0f382f] text-white text-xs font-bold"
                            >
                              + Add Link
                            </button>
                          </div>

                          <div className="space-y-2">
                            {sitemapLinks.map((item) => (
                              <div key={item.id} className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                                <span className="text-slate-400 font-mono text-xs">↑ ↓</span>
                                <input
                                  type="text"
                                  value={item.title}
                                  onChange={(e) => {
                                    setSitemapLinks(sitemapLinks.map((s) => s.id === item.id ? { ...s, title: e.target.value } : s));
                                  }}
                                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-900"
                                />
                                <input
                                  type="text"
                                  value={item.href}
                                  onChange={(e) => {
                                    setSitemapLinks(sitemapLinks.map((s) => s.id === item.id ? { ...s, href: e.target.value } : s));
                                  }}
                                  className="w-36 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono text-slate-600"
                                />
                                <button
                                  type="button"
                                  onClick={() => setSitemapLinks(sitemapLinks.filter((s) => s.id !== item.id))}
                                  className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Section 6: Customer Support Column */}
                      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                            6. CUSTOMER SUPPORT COLUMN (WITH NEW TAB SWITCHES)
                          </h4>
                          <button
                            type="button"
                            onClick={() => {
                              const newId = Date.now().toString();
                              setCustomerSupportRows([...customerSupportRows, { id: newId, value: "+1 000-000-0000", label: "New Support Line", action: "tel:+10000000000", openInNewTab: true }]);
                              showToast("success", "Support Row Created", "New customer support contact channel added.");
                            }}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#0f382f] text-white text-xs font-bold"
                          >
                            + Add Support Row
                          </button>
                        </div>

                        <div className="space-y-2.5">
                          {customerSupportRows.map((row) => (
                            <div key={row.id} className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                              <span className="text-slate-400 font-mono text-xs hidden sm:inline">↑ ↓</span>
                              <input
                                type="text"
                                value={row.value}
                                onChange={(e) => {
                                  setCustomerSupportRows(customerSupportRows.map((r) => r.id === row.id ? { ...r, value: e.target.value } : r));
                                }}
                                className="w-48 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold text-slate-900"
                              />
                              <input
                                type="text"
                                value={row.label}
                                onChange={(e) => {
                                  setCustomerSupportRows(customerSupportRows.map((r) => r.id === row.id ? { ...r, label: e.target.value } : r));
                                }}
                                className="w-36 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-700"
                              />
                              <input
                                type="text"
                                value={row.action}
                                onChange={(e) => {
                                  setCustomerSupportRows(customerSupportRows.map((r) => r.id === row.id ? { ...r, action: e.target.value } : r));
                                }}
                                className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono text-slate-600"
                              />
                              <div className="flex items-center gap-3 self-end sm:self-auto">
                                <label className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                                  <span>Open in New Tab</span>
                                  <input
                                    type="checkbox"
                                    checked={row.openInNewTab}
                                    onChange={(e) => {
                                      setCustomerSupportRows(customerSupportRows.map((r) => r.id === row.id ? { ...r, openInNewTab: e.target.checked } : r));
                                    }}
                                    className="accent-primary h-4 w-4"
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() => setCustomerSupportRows(customerSupportRows.filter((r) => r.id !== row.id))}
                                  className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Section 7: Copyright Text & Developer Attribution */}
                      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                              COPYRIGHT TEXT
                            </label>
                            <input
                              type="text"
                              value={copyrightText}
                              onChange={(e) => setCopyrightText(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 font-medium"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                              DEVELOPER ATTRIBUTION TEXT & URL
                            </label>
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={developerAttribution}
                                onChange={(e) => setDeveloperAttribution(e.target.value)}
                                className="w-1/2 px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 font-medium"
                              />
                              <input
                                type="text"
                                value={developerUrl}
                                onChange={(e) => setDeveloperUrl(e.target.value)}
                                className="w-1/2 px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-mono text-slate-600"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 flex justify-end">
                          <button
                            type="button"
                            onClick={() => showToast("success", "Footer Settings Saved", "All 6 footer sections, trust badges, and attribution URLs committed.")}
                            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#0f382f] text-white font-bold text-xs shadow-sm hover:bg-[#0c2e26] transition-all"
                          >
                            <Save className="h-4 w-4" /> Save Footer Settings
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Sub-view: SEO Intelligence */}
              {settingsSubTab === "seo" && (
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Settings</h3>
                      <p className="text-xs text-slate-500">Configure automated meta generation, sitemaps, and robots rules.</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href="/api/audit?format=docx"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-bold shadow-sm"
                      >
                        <Download className="h-3.5 w-3.5" /> Export DOCX Audit
                      </a>
                      <a
                        href="/api/audit?format=pdf"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-sm"
                      >
                        <FileSpreadsheet className="h-3.5 w-3.5" /> Export PDF Audit
                      </a>
                    </div>
                  </div>

                  {auditReport && (
                    <div className="space-y-4 text-xs">
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                        <span className="font-bold text-slate-900 block mb-1">Executive Summary</span>
                        <p className="text-slate-600 leading-relaxed">{auditReport.executiveSummary}</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {auditReport.findings.slice(0, 6).map((f) => (
                          <div key={f.id} className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-slate-900">{f.name}</span>
                              <span className="text-[10px] font-bold text-emerald-700">{f.score}/100</span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1">{f.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* 🗂️ 4. TOOLS MANAGEMENT TAB 🗂️ */}
          {/* ========================================================================= */}
          {activeTab === "tools" && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Tool Inventory & Engine Routing</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Toggle live status, modify allowed MIME types & inspect conversion rates</p>
                </div>
              </div>

              <div className="space-y-3">
                {toolsList.map((tool) => (
                  <div
                    key={tool.slug}
                    className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs hover:border-emerald-300 transition-all"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-slate-900">{tool.name}</h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {tool.categorySlug}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{tool.tagline}</p>
                      <span className="text-[11px] text-primary font-mono mt-1 block">/tool/{tool.slug}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={() => toggleToolStatus(tool.slug)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${tool.status === "active"
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
                          : "bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200"
                          }`}
                      >
                        {tool.status === "active" ? "● Active & Indexed" : "○ Planned Roadmap"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteConfirm({ type: "tool", id: tool.slug, name: tool.name })}
                        className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                        title="Remove Tool"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 📩 5. CLIENT INQUIRIES (CRM) TAB 📩 */}
          {/* ========================================================================= */}
          {activeTab === "crm" && (
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Pilgrimage & Solar Client Inquiries (CRM)</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Incoming user lead submissions and custom engineering requests</p>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px] border-b border-slate-200">
                    <tr>
                      <th className="p-3">Query ID</th>
                      <th className="p-3">Client Name</th>
                      <th className="p-3">Phone / Email</th>
                      <th className="p-3">Tool Requested</th>
                      <th className="p-3">Time</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {crmQueries.map((q) => (
                      <tr key={q.id} className="hover:bg-slate-50">
                        <td className="p-3 font-mono font-bold text-[#d97706]">{q.id}</td>
                        <td className="p-3 font-bold text-slate-900">{q.name}</td>
                        <td className="p-3 font-mono text-slate-500">{q.phone}</td>
                        <td className="p-3 font-medium text-slate-700">{q.tool}</td>
                        <td className="p-3 text-slate-400">{q.date}</td>
                        <td className="p-3">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {q.status}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => showToast("success", "Query Verified", `Review modal opened for ${q.name}.`)}
                            className="text-xs font-bold text-primary hover:underline"
                          >
                            Review →
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteConfirm({ type: "crm", id: q.id, name: `${q.name} (${q.id})` })}
                            className="text-xs font-bold text-red-600 hover:underline"
                          >
                            Archive
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================================= */}
      {/* 📝 NEW ARTICLE MODAL DIALOG 📝 */}
      {/* ========================================================================= */}
      {isNewBlogModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-xl p-6 rounded-3xl bg-white border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Plus className="h-4 w-4 text-primary" /> Create Knowledge Article
              </h4>
              <button onClick={() => setIsNewBlogModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateBlog} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Article Title</label>
                <input
                  type="text"
                  required
                  value={newBlog.title}
                  onChange={(e) => {
                    setNewBlog({
                      ...newBlog,
                      title: e.target.value,
                      slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
                    });
                  }}
                  placeholder="e.g. Modern Web Image Codecs in 2026"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">URL Slug</label>
                  <input
                    type="text"
                    required
                    value={newBlog.slug}
                    onChange={(e) => setNewBlog({ ...newBlog, slug: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newBlog.category}
                    onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-primary"
                  >
                    <option value="Performance & SEO">Performance & SEO</option>
                    <option value="Clean Energy Engineering">Clean Energy Engineering</option>
                    <option value="Security & Privacy">Security & Privacy</option>
                    <option value="Developer Productivity">Developer Productivity</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Summary</label>
                <textarea
                  rows={2}
                  value={newBlog.summary}
                  onChange={(e) => setNewBlog({ ...newBlog, summary: e.target.value })}
                  placeholder="Concise overview for Google Snippets..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewBlogModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-primary hover:bg-[#0c2e26] text-white font-bold"
                >
                  Publish Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* ⚠️ DELETE CONFIRMATION POPUP MODAL ⚠️ */}
      {/* ========================================================= */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 rounded-3xl bg-white border border-red-200 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <AlertTriangle className="h-6 w-6 shrink-0" />
              <h4 className="text-base font-bold text-slate-900">Confirm Deletion</h4>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you wish to delete <strong className="text-slate-900">&quot;{deleteConfirm.name}&quot;</strong>? This action cannot be reversed.
            </p>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 text-xs font-bold">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleExecuteDelete}
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white shadow-sm"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
