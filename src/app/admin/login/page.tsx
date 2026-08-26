"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Globe,
  CheckCircle2,
  AlertCircle,
  Zap
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@hstools.com");
  const [password, setPassword] = useState("admin123456");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Authentication failed");
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/admin");
        router.refresh();
      }, 700);
    } catch (err: any) {
      setError(err.message || "Failed to authenticate.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#2c5346] flex flex-col items-center justify-center p-4 relative font-sans text-slate-800">
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#10b981]" />

      <div className="w-full max-w-[480px] bg-white rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10 border border-slate-100">
        {/* Brand Logo & Tag */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white shadow-md">
              <Zap className="h-6 w-6 text-emerald-400" />
            </div>
            <div className="text-left leading-tight">
              <span className="text-2xl font-black tracking-tight text-[#0f2e28] flex items-center gap-1.5">
                HSTOOLS <span className="text-[10px] font-bold bg-primary text-white px-2 py-0.5 rounded">CAN</span>
              </span>
              <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase block">
                No.1 High-Speed Privacy & Solar Engineering Utilities
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3">
            ★ MANAGEMENT PORTAL
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Admin Portal Sign In
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Authorized access to HSTools Operations & Global Sizing Engine
          </p>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>Access Verified. Initializing Executive Workspace...</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@hstools.com"
              className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              PASSWORD
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] font-bold text-[#d97706] hover:underline cursor-pointer uppercase tracking-wider">
              FORGOT PASSWORD?
            </span>
          </div>

          <button
            type="submit"
            disabled={isLoading || success}
            className="w-full py-3.5 rounded-xl bg-[#0f382f] hover:bg-[#0c2e26] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 tracking-wide mt-2"
          >
            {isLoading ? (
              <>Verifying Credentials...</>
            ) : (
              <>Sign In to Portal →</>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> AES-256 HMAC Encrypted
          </span>
          <span>IP LOGGED // TLS 1.3</span>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="mt-6 text-center text-xs text-white/80 font-medium">
        © 2026 HSTools Can Ltd. All Rights Reserved.
      </div>
    </div>
  );
}
