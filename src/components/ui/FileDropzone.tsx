"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, File, X, AlertCircle } from "lucide-react";

interface DropzoneProps {
  acceptMimes?: string[];
  maxSizeBytes?: number;
  multiple?: boolean;
  onFilesSelected: (files: File[]) => void;
}

export function FileDropzone({
  acceptMimes = [],
  maxSizeBytes = 25 * 1024 * 1024,
  multiple = false,
  onFilesSelected,
}: DropzoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const handleFiles = (filesList: FileList | null) => {
    if (!filesList || filesList.length === 0) return;
    setErrorMessage(null);

    const validFiles: File[] = [];
    const filesArray = Array.from(filesList);

    for (const file of filesArray) {
      if (file.size > maxSizeBytes) {
        setErrorMessage(`File "${file.name}" exceeds maximum allowed size of ${formatBytes(maxSizeBytes)}.`);
        return;
      }

      validFiles.push(file);
      if (!multiple) break;
    }

    setSelectedFiles(validFiles);
    onFilesSelected(validFiles);
  };

  const removeFile = (index: number) => {
    const updated = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updated);
    onFilesSelected(updated);
  };

  return (
    <div className="w-full space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center p-8 sm:p-12 rounded-2xl border-2 border-dashed transition-all cursor-pointer ${isDragOver
          ? "borderprimary bg-blue-50/70 scale-[1.01]"
          : "border-slate-300 bg-slate-50/80 hover:border-blue-500 hover:bg-slate-50"
          }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 border border-blue-200 text-primary mb-4 shadow-sm">
          <UploadCloud className="h-8 w-8 text-primary" />
        </div>

        <h3 className="text-lg font-semibold text-slate-900 text-center">
          {multiple ? "Drop files here or click to browse" : "Drop your file here or click to browse"}
        </h3>
        <p className="text-xs text-slate-600 mt-2 text-center">
          Max file size: <span className="text-primary font-semibold">{formatBytes(maxSizeBytes)}</span>. No registration required.
        </p>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {selectedFiles.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase text-slate-700 tracking-wider">
            Selected {selectedFiles.length} {selectedFiles.length === 1 ? "file" : "files"}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {selectedFiles.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 text-sm shadow-sm"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <File className="h-4 w-4 text-primary shrink-0" />
                  <div className="truncate">
                    <p className="font-medium text-slate-900 truncate">{file.name}</p>
                    <p className="text-[11px] text-slate-500">{formatBytes(file.size)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(idx);
                  }}
                  className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
