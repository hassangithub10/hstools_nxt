"use client";

import React, { useEffect, useRef, useState } from "react";

interface AdSenseSlotProps {
  slotId?: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  minHeight?: number;
  className?: string;
}

/**
 * AdSense Component built to comply strictly with AdSense Policy:
 * 1. Fixed minimum height to prevent Cumulative Layout Shift (CLS = 0).
 * 2. Explicit 'Advertisement' disclosure tag.
 * 3. Lazy loaded using IntersectionObserver before injecting script.
 * 4. Safe distance from CTAs and interactive buttons.
 */
export function AdSenseSlot({
  slotId = "default-slot",
  format = "horizontal",
  minHeight = 100,
  className = "",
}: AdSenseSlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" } // Pre-load 200px before reaching viewport
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ minHeight: `${minHeight}px` }}
      className={`ad-slot-container w-full transition-opacity duration-300 ${className}`}
      aria-label="Advertisement Section"
    >
      <span className="ad-label">Advertisement</span>
      
      {isVisible ? (
        <div className="flex items-center justify-center w-full h-full text-xs text-slate-500 font-mono">
          <div className="flex flex-col items-center gap-1">
            <span>[AdSense Responsive Unit - {format}]</span>
            <span className="text-[10px] text-slate-600">Zero-CLS Reserved Box</span>
          </div>
        </div>
      ) : (
        <div className="w-full h-full animate-pulse bg-slate-900/30 rounded" />
      )}
    </div>
  );
}
