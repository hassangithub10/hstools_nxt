import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { activePhase1Tools } from "@/lib/db/seed-data";
import { ToolClientView } from "@/components/ui/ToolClientView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = activePhase1Tools.find((t) => t.slug === slug);

  if (!tool) {
    return {
      title: "Tool Not Found - HSTools",
      robots: { index: false, follow: false },
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hstools.com";
  const canonicalUrl = `${baseUrl}/tool/${tool.slug}`;

  return {
    title: `${tool.name} - Free Online Tool | HSTools`,
    description: tool.description || tool.tagline,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${tool.name} | HSTools`,
      description: tool.tagline,
      url: canonicalUrl,
      siteName: "HSTools",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tool.name,
      description: tool.tagline,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
      },
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = activePhase1Tools.find((t) => t.slug === slug);

  if (!tool) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hstools.com";

  // Structured Data Schema for Rich Google Snippets
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": tool.schemaType || "WebApplication",
    name: tool.name,
    description: tool.description,
    url: `${baseUrl}/tool/${tool.slug}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: tool.howToSteps?.map((s) => s.step).join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolClientView serverSlug={slug} />
    </>
  );
}
