import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ConditionalLayoutWrapper } from "@/components/layout/ConditionalLayoutWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HSTools - Free, Privacy-Hardened Online Utilities & Converters",
  description: "High-speed, zero-retention online tools for images, PDFs, spreadsheets, and calculations. Free forever with zero registration.",
  keywords: ["online tools", "pdf converter", "image compressor", "merge pdf", "json formatter", "calculators"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <body className={`${inter.className} min-h-screen flex flex-col justify-between selection:bg-primary selection:text-white bg-slate-50 text-slate-900`}>
        <ConditionalLayoutWrapper>{children}</ConditionalLayoutWrapper>
      </body>
    </html>
  );
}
