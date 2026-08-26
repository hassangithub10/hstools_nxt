import React from "react";

export default function DmcaPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-8">DMCA Policy</h1>
      <div className="prose prose-slate max-w-none space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
        <p>
          HSTools complies with the Digital Millennium Copyright Act (DMCA). Because HSTools does not host, publish, or publicly index user-uploaded files, user content is automatically purged after processing.
        </p>
        <p>
          If you believe that any editorial guide, article, or material hosted on our public domain infringes your copyright, please submit a formal takedown request containing proof of ownership to <span className="text-primary font-semibold">dmca@hstools.com</span>.
        </p>
      </div>
    </div>
  );
}
