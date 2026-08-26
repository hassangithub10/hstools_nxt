import React from "react";

export default function AccessibilityPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-8">Accessibility Statement</h1>
      <div className="prose prose-slate max-w-none space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
        <p>
          HSTools is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply relevant accessibility standards (WCAG 2.1 Level AA).
        </p>
        <h2 className="text-xl font-bold text-slate-900">Conformance Status</h2>
        <p>
          Our interface incorporates high-contrast typography, accessible color ratios, keyboard navigation support, and descriptive ARIA tags across all interactive dropzones and calculation forms.
        </p>
      </div>
    </div>
  );
}
