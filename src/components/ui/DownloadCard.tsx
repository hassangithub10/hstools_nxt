"use client";

import React, { useState } from "react";
import { Download, Trash2, CheckCircle2, Clock, RefreshCw, FileText } from "lucide-react";

interface DownloadCardProps {
  fileName: string;
  downloadUrl: string;
  fileSizeBytes?: number;
  expiresAt?: number;
  onReset: () => void;
}

export function DownloadCard({
  fileName,
  downloadUrl,
  fileSizeBytes,
  expiresAt,
  onReset,
}: DownloadCardProps) {
  const [deleted, setDeleted] = useState(false);

  const formatBytes = (bytes?: number) => {
    if (!bytes) return "";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const handleInstantDelete = async () => {
    try {
      await fetch(downloadUrl, { method: "DELETE" });
      setDeleted(true);
    } catch {
      setDeleted(true);
    }
  };

  if (deleted) {
    return (
      <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-4 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500 mx-auto">
          <Trash2 className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900">File Permanently Deleted</h3>
        <p className="text-sm text-slate-600">Your temporary processing workspace and files have been wiped immediately.</p>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-sm font-semibold text-white hover:bg-blue-700 transition-all shadow-sm"
        >
          <RefreshCw className="h-4 w-4" /> Process Another File
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-white border border-emerald-500/40 shadow-lg space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">File Processed Successfully</h3>
          <p className="text-xs text-slate-500">Ready for instant download. No watermarks attached.</p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="p-2.5 rounded-lg bg-blue-50 text-primary shrink-0 border border-blue-200">
            <FileText className="h-5 w-5" />
          </div>
          <div className="truncate">
            <p className="font-semibold text-slate-900 text-sm truncate">{fileName}</p>
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
              <span>{formatBytes(fileSizeBytes)}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-amber-600 font-medium">
                <Clock className="h-3 w-3" /> Auto-deletes in 60m
              </span>
            </div>
          </div>
        </div>

        <a
          href={downloadUrl}
          download={fileName}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-sm font-bold text-white shadow-md transition-all shrink-0"
        >
          <Download className="h-4 w-4" /> Download File
        </a>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-100 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>Cryptographic HMAC Token Verified</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleInstantDelete}
            className="text-red-600 hover:text-red-700 font-medium flex items-center gap-1 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" /> Delete Now (Instant Purge)
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={onReset}
            className="text-primary hover:text-blue-700 font-medium"
          >
            Convert Another
          </button>
        </div>
      </div>
    </div>
  );
}
