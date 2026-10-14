"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { useSiteContent } from "@/context/SiteContentContext";
import { Sparkles, ArrowRight, Clock, Calendar, Search, Tag, User, BookOpen } from "lucide-react";

export default function BlogsPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { blogs } = useSiteContent();

  // Derive unique categories dynamically from current blogs in CMS
  const dynamicCategories = React.useMemo(() => {
    const cats = new Set<string>();
    blogs.forEach((b) => {
      if (b.category && b.category.trim()) cats.add(b.category.trim());
    });
    return ["all", ...Array.from(cats)];
  }, [blogs]);

  const filteredPosts = blogs.filter((post) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      (post.tags && post.tags.some((t) => t.toLowerCase().includes(q)));
    const matchesCategory =
      selectedCategory === "all" ||
      post.category.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogs.find((p) => p.featured) || blogs[0];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Hero Header */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-rose-50/30 to-slate-50 dark:from-[#0e0e18] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
            <Sparkles className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Webiz Knowledge Hub & Engineering Insights
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Tech Journal & Software Guides <br />
            <span className="gradient-text">Architectural Insights & Growth</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Deep-dive technical guides on Next.js performance, custom ERP software architectures, zero-downtime website migrations, and organic Google SEO.
          </p>

          {/* Search & Category Filter */}
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles on Next.js, ERP, SEO, migration..."
                className="w-full pl-12 pr-4 py-3.5 rounded-full glass-panel border border-slate-200/90 dark:border-white/10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-pink bg-white/90 dark:bg-slate-900/60 shadow-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {dynamicCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer capitalize ${
                    selectedCategory === cat
                      ? "bg-brand-pink text-white font-semibold shadow-brand-glow"
                      : "glass-pill text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.08]"
                  }`}
                >
                  {cat === "all" ? "All Topics" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Spotlight (if no active filter and featured post exists) */}
      {!searchQuery && selectedCategory === "all" && featuredPost && (
        <section className="pt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <div className="glass-panel rounded-3xl overflow-hidden border border-brand-pink/30 hover:border-brand-pink/50 transition-all p-6 sm:p-8 relative bg-gradient-to-r from-brand-pink/[0.04] via-transparent to-purple-500/[0.04]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-pink/15 text-brand-pink text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Featured Spotlight</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
                  <Link href={`/blogs/${featuredPost.slug}`} className="hover:text-brand-pink transition-colors">
                    {featuredPost.title}
                  </Link>
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base line-clamp-3 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400 pt-2">
                  <span>{featuredPost.author?.name || "Editorial Team"}</span>
                  <span>•</span>
                  <span>{featuredPost.publishedAt || (featuredPost as any).publishDate || "Recently Published"}</span>
                  <span>•</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <div className="pt-2">
                  <Link
                    href={`/blogs/${featuredPost.slug}`}
                    className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-brand-pink hover:bg-brand-pink-hover text-white text-xs font-bold shadow-brand-glow transition-all"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 relative aspect-[16/10] rounded-2xl overflow-hidden glass-panel border border-slate-200/90 dark:border-white/10">
                {featuredPost.coverImage ? (
                  <Image
                    src={featuredPost.coverImage}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-500">
                    <BookOpen className="w-12 h-12 text-brand-pink/40" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
            {selectedCategory === "all" ? "Latest Articles & Guides" : `Articles in "${selectedCategory}"`}
          </h3>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
          </span>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 text-slate-500 dark:text-slate-400">
            No articles found matching &quot;{searchQuery}&quot;.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="glass-panel rounded-3xl overflow-hidden border border-slate-200/90 dark:border-white/[0.08] hover:border-brand-pink/40 transition-all duration-300 group flex flex-col justify-between shadow-sm hover:shadow-xl bg-white/95 dark:bg-slate-900/60"
              >
                {/* Cover Image */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-100 dark:bg-[#10101a]">
                  {post.coverImage ? (
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-500">
                      <BookOpen className="w-10 h-10 text-brand-pink/40" />
                    </div>
                  )}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 dark:bg-black/70 backdrop-blur-md border border-slate-200 dark:border-white/10 text-[11px] font-semibold text-brand-pink shadow-sm">
                    {post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                  <div>
                    {/* Meta info */}
                    <div className="flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <div className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1 text-brand-pink" />
                        <span>{post.publishedAt || (post as any).publishDate || "April 2026"}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-pink transition-colors line-clamp-2">
                      <Link href={`/blogs/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3 font-normal">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Author & Link */}
                  <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {post.author?.avatar ? (
                        <div className="w-6 h-6 rounded-full overflow-hidden relative border border-brand-pink/30">
                          <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full overflow-hidden border border-brand-pink/30 bg-brand-pink/20 flex items-center justify-center text-[10px] text-brand-pink font-bold">
                          {post.author?.name ? post.author.name[0] : "W"}
                        </div>
                      )}
                      <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">{post.author?.name || "Webiz Team"}</span>
                    </div>

                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center text-xs font-semibold text-brand-pink hover:underline"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
