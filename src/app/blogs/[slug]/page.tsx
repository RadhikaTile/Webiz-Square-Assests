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
import { useSiteContent } from "@/context/SiteContentContext";
import { 
  ArrowRight, 
  Sparkles, 
  ChevronRight, 
  Calendar, 
  Clock, 
  User, 
  Share2, 
  ArrowLeft,
  BookOpen
} from "lucide-react";

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

export default function BlogDetailPage({ params }: BlogDetailProps) {
  const resolvedParams = use(params);
  const { blogs, isLoaded } = useSiteContent();

  const post = blogs.find(
    (p) => p.slug === resolvedParams.slug || p.slug === `/blogs/${resolvedParams.slug}`
  );

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const [copied, setCopied] = useState(false);

  if (isLoaded && !post) {
    notFound();
  }

  if (!post) {
    return null;
  }

  const relatedPosts = blogs.filter((p) => p.id !== post.id).slice(0, 2);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Breadcrumbs */}
      <div className="bg-slate-100 dark:bg-[#0b0b14] border-b border-slate-200/80 dark:border-white/[0.06] py-3 px-4 sm:px-6 lg:px-8 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-4xl mx-auto flex items-center space-x-2">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <Link href="/blogs" className="hover:text-slate-900 dark:hover:text-white transition-colors">Blogs</Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <span className="text-brand-pink font-medium truncate">{post.title}</span>
        </div>
      </div>

      {/* Post Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 w-full flex-1">
        
        {/* Back Link & Category Pill */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/blogs"
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Articles</span>
          </Link>

          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-pink/10 border border-brand-pink/30 text-xs font-semibold text-brand-pink">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{post.category}</span>
          </div>
        </div>

        {/* Article Title */}
        <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.2] mb-6">
          {post.title}
        </h1>

        {/* Author and Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-200/80 dark:border-white/[0.08] mb-10 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center space-x-3">
            {post.author?.avatar ? (
              <div className="w-10 h-10 rounded-full overflow-hidden relative border border-brand-pink/40">
                <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-full overflow-hidden border border-brand-pink/30 bg-brand-pink/20 flex items-center justify-center font-bold text-brand-pink">
                {post.author?.name ? post.author.name[0] : "W"}
              </div>
            )}
            <div>
              <p className="font-semibold text-slate-900 dark:text-white text-sm">{post.author?.name || "Webiz Square Editorial"}</p>
              <p className="text-slate-500 dark:text-slate-400">{post.author?.role || "Engineering Team"}</p>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1.5 text-brand-pink" />
              <span>{post.publishedAt || (post as any).publishDate || "April 2026"}</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1.5 text-slate-400" />
              <span>{post.readTime}</span>
            </div>
            <button
              onClick={handleShare}
              className="px-3 py-1.5 rounded-full glass-panel border border-slate-200 dark:border-white/10 hover:text-brand-pink transition-colors flex items-center space-x-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? "Copied Link!" : "Share"}</span>
            </button>
          </div>
        </div>

        {/* Featured Cover Image */}
        {post.coverImage && (
          <div className="relative w-full h-[300px] sm:h-[450px] rounded-3xl overflow-hidden glass-panel border border-slate-200/90 dark:border-white/[0.08] mb-12 bg-slate-100 dark:bg-[#0c0c14] shadow-md">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Post Content Body */}
        <div className="prose prose-pink max-w-none space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
          {post.excerpt && (
            <p className="text-xl text-slate-800 dark:text-slate-200 font-normal leading-relaxed border-l-2 border-brand-pink pl-4 italic mb-8">
              {post.excerpt}
            </p>
          )}

          <div className="whitespace-pre-line text-sm sm:text-base leading-relaxed space-y-4 font-normal">
            {post.content}
          </div>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-10 mt-12 border-t border-slate-200/80 dark:border-white/[0.08]">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold mr-2">Topic Tags:</span>
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.08] text-xs text-slate-700 dark:text-slate-300 font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Author Bio Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] mt-12 flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 bg-white/95 dark:bg-slate-900/60 shadow-sm">
          {post.author?.avatar ? (
            <div className="w-16 h-16 rounded-full overflow-hidden relative border-2 border-brand-pink/40 shrink-0">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand-pink/40 bg-brand-pink/20 flex items-center justify-center text-xl font-bold text-brand-pink shrink-0">
              {post.author?.name ? post.author.name[0] : "W"}
            </div>
          )}
          <div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{post.author?.name || "Webiz Square Editorial"}</h4>
            <p className="text-xs font-semibold text-brand-pink mb-2">{post.author?.role || "Engineering Studio"}</p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              Leading modern enterprise cloud architectures, Next.js optimization, and bespoke full-stack systems at Webiz Square Software Solutions LLP.
            </p>
          </div>
        </div>

        {/* Next Articles */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-10 border-t border-slate-200/80 dark:border-white/[0.08]">
            <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-6">
              Recommended Tech Guides
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.id}
                  href={`/blogs/${rp.slug}`}
                  className="glass-panel p-6 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] hover:border-brand-pink/40 transition-all block group bg-white/95 dark:bg-slate-900/60 shadow-sm"
                >
                  <span className="text-[11px] font-semibold text-brand-pink uppercase tracking-wider mb-2 block">
                    {rp.category}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-pink transition-colors mb-2 line-clamp-2">
                    {rp.title}
                  </h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{rp.readTime}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

      </article>

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
