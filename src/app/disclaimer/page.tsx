import React from "react";

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-8">Disclaimer</h1>
      <div className="prose prose-slate max-w-none space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
        <p>
          The information and utilities provided on HSTools are for general informational, educational, and productivity purposes only. All calculations (financial, solar engineering, health, mathematical) should be verified independently before making critical business, legal, medical, or investment decisions.
        </p>
        <p>
          HSTools does not warrant or make any representations concerning the accuracy, likely results, or reliability of file transformations or data conversions.
        </p>
      </div>
    </div>
  );
}
