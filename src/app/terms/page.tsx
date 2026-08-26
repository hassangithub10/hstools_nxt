import React from "react";

export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-8">Terms of Service</h1>
      <div className="prose prose-slate max-w-none space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
        <p>
          By accessing and using HSTools, you agree to be bound by these Terms of Service and all applicable laws and regulations.
        </p>

        <h2 className="text-xl font-bold text-slate-900">2. Permitted Use</h2>
        <p>
          You agree to use our utilities only for lawful purposes. You must not upload or process files containing malicious code, viruses, illegal content, or material that infringes upon third-party intellectual property rights.
        </p>

        <h2 className="text-xl font-bold text-slate-900">3. Disclaimer of Warranties</h2>
        <p>
          The tools and services on this website are provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind, whether express or implied.
        </p>

        <h2 className="text-xl font-bold text-slate-900">4. Limitation of Liability</h2>
        <p>
          In no event shall HSTools, its creators, or contributors be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use the platform.
        </p>
      </div>
    </div>
  );
}
