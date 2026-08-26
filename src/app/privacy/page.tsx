import React from "react";
import { ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-3 border border-emerald-200">
          <ShieldCheck className="h-3.5 w-3.5" /> Privacy & Data Protection
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Privacy Policy</h1>
        <p className="text-xs text-slate-500 mt-2">Effective Date: August 26, 2026</p>
      </div>

      <div className="prose prose-slate max-w-none space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
        <h2 className="text-xl font-bold text-slate-900">1. Core Privacy Commitment (Zero File Retention)</h2>
        <p>
          At HSTools, your privacy is our primary engineering mandate. When you upload a file (image, PDF, spreadsheet, document) for processing:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Your files are held strictly inside an isolated per-job temporary workspace.</li>
          <li>Files are never mined, indexed, shared, or analyzed for advertising purposes.</li>
          <li>Temporary files and workspace directories are automatically and permanently purged within 60 minutes via an automated server-side garbage collection daemon, or immediately when you click "Delete Now".</li>
        </ul>

        <h2 className="text-xl font-bold text-slate-900">2. Data We Do NOT Collect</h2>
        <p>
          We do not require user accounts, passwords, or credit card information. We do not store original file contents, decrypted payload strings, or metadata beyond the fleeting duration of processing.
        </p>

        <h2 className="text-xl font-bold text-slate-900">3. Network Security & Encryption</h2>
        <p>
          All communications with HSTools are strictly encrypted in transit using modern Transport Layer Security (TLS 1.3). Download links are protected with cryptographic HMAC-SHA256 tokens to prevent enumeration attacks.
        </p>

        <h2 className="text-xl font-bold text-slate-900">4. Cookies and Advertising (Google AdSense)</h2>
        <p>
          We may display Google AdSense advertising. Google and its partners may use cookies to serve ads based on your prior visits to our website or other websites. You may opt out of personalized advertising by visiting Google Ads Settings.
        </p>

        <h2 className="text-xl font-bold text-slate-900">5. Contact Information</h2>
        <p>
          If you have questions regarding this Privacy Policy or file lifecycle architecture, please contact us at <span className="text-primary font-semibold">privacy@hstools.com</span>.
        </p>
      </div>
    </div>
  );
}
