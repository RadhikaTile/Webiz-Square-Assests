"use client";

import React, { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { BLOG_POSTS, BLOG_CATEGORIES, SITE_CONFIG } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";
import { Sparkles, ArrowRight, Clock, Calendar, Tag, User, ChevronRight, BookOpen } from "lucide-react";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default function BlogCategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = use(params);
  const currentCategory = BLOG_CATEGORIES.find((c) => c.slug === resolvedParams.slug);

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const { blogs: liveBlogs } = useSiteContent();

  const allPosts = liveBlogs && liveBlogs.length > 0 ? liveBlogs : BLOG_POSTS;

  if (!currentCategory) {
    notFound();
  }

  // Map category slug to category names in blog posts
  const categoryNameMap: Record<string, string[]> = {
    "business": ["Business Strategy", "Business"],
    "design": ["UI/UX & Design", "Design", "UI/UX Design"],
    "seo-marketing": ["SEO & Digital Marketing", "Technical SEO", "SEO", "SMO"],
    "web-and-app-development": ["Web & App Development", "Web Development", "Application Development", "Hosting"],
    "erp-software": ["ERP & Enterprise Software", "Enterprise Software", "ERP", "Software Development"],
  };

  const allowedNames = categoryNameMap[currentCategory.slug] || [currentCategory.name];

  const matchingPosts = allPosts.filter((post) =>
    allowedNames.some((name) => post.category.toLowerCase().includes(name.toLowerCase()))
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Breadcrumb Navigation */}
      <div className="bg-slate-100 dark:bg-[#0b0b14] border-b border-slate-200/80 dark:border-white/[0.06] py-3 px-4 sm:px-6 lg:px-8 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-6xl mx-auto flex items-center space-x-2">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <Link href="/blogs" className="hover:text-slate-900 dark:hover:text-white transition-colors">Blogs</Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <span>Category</span>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <span className="text-brand-pink font-medium truncate">{currentCategory.name}</span>
        </div>
      </div>

      {/* Category Hero */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-rose-50/20 to-slate-50 dark:from-[#0e0e18] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
            <BookOpen className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Curated Topic Archive
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            {currentCategory.name}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            {currentCategory.description}
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/blogs"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium glass-pill text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              All Topics
            </Link>
            {BLOG_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blogs/category/${cat.slug}`}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  cat.slug === currentCategory.slug
                    ? "bg-brand-pink text-white font-semibold shadow-brand-glow"
                    : "glass-pill text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Category Posts Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
        {matchingPosts.length === 0 ? (
          <div className="text-center py-20 text-slate-500 dark:text-slate-400">
            No articles found in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {matchingPosts.map((post) => (
              <article
                key={post.id}
                className="glass-panel rounded-3xl overflow-hidden border border-slate-200/90 dark:border-white/[0.08] hover:border-brand-pink/40 transition-all duration-300 group flex flex-col justify-between shadow-sm hover:shadow-xl bg-white/95 dark:bg-slate-900/60"
              >
                {/* Cover Image */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-[#10101a]">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[11px] font-semibold text-white border border-white/10 flex items-center space-x-1">
                      <Tag className="w-3 h-3 text-brand-pink" />
                      <span>{post.category}</span>
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-4 text-[11px] text-slate-500 dark:text-slate-400 mb-3">
                      <span className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
                        {post.publishedAt}
                      </span>
                      <span>•</span>
                      <span className="flex items-center">
                        <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white group-hover:text-brand-pink transition-colors line-clamp-2 mb-2.5">
                      {post.title}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Footer Author & CTA */}
                  <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full overflow-hidden relative bg-brand-pink/20">
                        <Image
                          src={post.author.avatar}
                          alt={post.author.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                        {post.author.name}
                      </span>
                    </div>

                    <Link
                      href={`/blogs/${post.slug}`}
                      className="text-xs font-semibold text-brand-pink flex items-center group-hover:translate-x-1 transition-transform"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
      <WhatsAppWidget />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
    </main>
  );
}
