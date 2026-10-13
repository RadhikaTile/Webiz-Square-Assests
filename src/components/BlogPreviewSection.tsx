"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/site-data";
import { Sparkles, ArrowRight, Calendar, Clock, Tag } from "lucide-react";

export default function BlogPreviewSection() {
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-4">
            <Sparkles className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Thought Leadership & Guides
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Latest Engineering & SEO Insights
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
            Architectural teardowns on Next.js performance, custom enterprise ERP design, and zero-downtime migrations.
          </p>
        </div>

        <Link
          href="/blogs"
          className="mt-6 md:mt-0 inline-flex items-center space-x-2 text-xs font-bold text-brand-pink hover:text-brand-pink-hover group"
        >
          <span>View All 15 Articles</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {featuredPosts.map((post) => (
          <article
            key={post.id}
            className="glass-panel rounded-3xl overflow-hidden border border-slate-200/90 dark:border-white/[0.08] hover:border-brand-pink/40 transition-all duration-300 group flex flex-col justify-between shadow-sm hover:shadow-xl bg-white/95 dark:bg-slate-900/60"
          >
            {/* Cover Image */}
            <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-[#10101a]">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-semibold text-white border border-white/10 flex items-center space-x-1">
                  <Tag className="w-3 h-3 text-brand-pink" />
                  <span>{post.category}</span>
                </span>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 text-[11px] text-slate-500 dark:text-slate-400 mb-2.5">
                  <span className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1 text-slate-400" />
                    {post.publishedAt}
                  </span>
                  <span>•</span>
                  <span className="flex items-center">
                    <Clock className="w-3 h-3 mr-1 text-slate-400" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-base font-display font-bold text-slate-900 dark:text-white group-hover:text-brand-pink transition-colors line-clamp-2 mb-2">
                  {post.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
                <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                  By {post.author.name}
                </span>

                <Link
                  href={`/blogs/${post.slug}`}
                  className="text-xs font-semibold text-brand-pink flex items-center group-hover:translate-x-1 transition-transform"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
