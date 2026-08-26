import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Calendar, Clock, ArrowLeft, Shield, CheckCircle2, User } from "lucide-react";
import { AdSenseSlot } from "@/components/ads/AdSenseSlot";
import { activeBlogPosts } from "@/lib/db/blog-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = activeBlogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found - HSTools",
      robots: { index: false, follow: false },
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hstools.com";
  const canonicalUrl = `${baseUrl}/blog/${post.slug}`;

  return {
    title: `${post.title} | HSTools Guides`,
    description: post.summary,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.title,
      description: post.summary,
      url: canonicalUrl,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function DynamicBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = activeBlogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hstools.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.summary,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "HSTools",
      url: baseUrl,
    },
    datePublished: post.date,
    mainEntityOfPage: `${baseUrl}/blog/${post.slug}`,
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Guides
      </Link>

      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200">
          {post.category}
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2 border-b border-slate-200 pb-6">
          <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
          <span>•</span>
          <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
          <span>•</span>
          <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-primary" /> {post.author}</span>
        </div>
      </div>

      <AdSenseSlot minHeight={90} format="horizontal" />

      {/* Article Content */}
      <div className="prose prose-slate max-w-none mt-8 space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
        <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed">
          {post.content.intro}
        </p>

        {post.content.sections.map((section, idx) => (
          <div key={idx} className="space-y-4 pt-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {section.heading}
            </h2>
            <p>{section.body}</p>

            {section.list && section.list.length > 0 && (
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                {section.list.map((item, lIdx) => (
                  <li key={lIdx}>{item}</li>
                ))}
              </ul>
            )}

            {section.tip && (
              <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 not-prose my-6 shadow-sm">
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" /> {section.tip.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">
                  {section.tip.text}
                </p>
                {section.tip.toolLink && (
                  <div className="mt-4">
                    <Link
                      href={section.tip.toolLink.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-primary px-4 py-2 rounded-xl hover:bg-blue-700 transition-all shadow-sm"
                    >
                      {section.tip.toolLink.text} →
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Key Takeaways */}
        {post.content.keyTakeaways && post.content.keyTakeaways.length > 0 && (
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 not-prose mt-10 shadow-sm">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Key Takeaways
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              {post.content.keyTakeaways.map((item, tIdx) => (
                <li key={tIdx} className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <AdSenseSlot minHeight={120} format="horizontal" />
    </div>
  );
}
