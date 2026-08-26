import React from "react";
import Link from "next/link";
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";
import { AdSenseSlot } from "@/components/ads/AdSenseSlot";
import { activeBlogPosts } from "@/lib/db/blog-data";

export default function BlogListPage() {
  const posts = activeBlogPosts;

  return (
    <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Engineering & Utility Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-3">
          Deep-dives into web performance, file format specifications, solar PV engineering, and document security.
        </p>
      </div>

      <AdSenseSlot minHeight={90} format="horizontal" />

      <div className="space-y-6 mt-8">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md flex flex-col justify-between group hover:border-blue-500 transition-all"
          >
            <div>
              <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                <span className="font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">{post.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {post.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                href={`/blog/${post.slug}`}
                className="text-xs sm:text-sm font-semibold text-primary hover:text-blue-700 flex items-center gap-1.5"
              >
                Read Article <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
