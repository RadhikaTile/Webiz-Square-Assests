"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import ClientMarquee from "@/components/ClientMarquee";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import ProductsSection from "@/components/ProductsSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import CtaBanner from "@/components/CtaBanner";
import { DEFAULT_PAGES, PageItem, SITE_CONFIG } from "@/data/site-data";
import { Sparkles, ArrowRight, ChevronRight } from "lucide-react";

interface GenericPageProps {
  params: Promise<{ slug: string }>;
}

export default function GenericCustomPage({ params }: GenericPageProps) {
  const resolvedParams = use(params);
  const targetSlug = `/${resolvedParams.slug}`;

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const [currentPage, setCurrentPage] = useState<PageItem | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check localStorage for custom pages saved in the Admin Suite
    try {
      const savedPages = localStorage.getItem("admin_pages");
      if (savedPages) {
        const parsed: PageItem[] = JSON.parse(savedPages);
        const match = parsed.find((p) => p.slug === targetSlug || p.slug === resolvedParams.slug);
        if (match) {
          setCurrentPage(match);
          setIsLoaded(true);
          return;
        }
      }
    } catch (e) {
      // Fallback to defaults
    }

    // Fallback to default pages
    const defaultMatch = DEFAULT_PAGES.find(
      (p) => p.slug === targetSlug || p.slug === resolvedParams.slug
    );
    setCurrentPage(defaultMatch || null);
    setIsLoaded(true);
  }, [targetSlug, resolvedParams.slug]);

  if (isLoaded && !currentPage) {
    notFound();
  }

  const page = currentPage || DEFAULT_PAGES.find((p) => p.slug === targetSlug);

  if (!page) {
    return null;
  }

  const blocks = page.layoutBlocks || ["Hero", "Services Grid", "FAQ Accordion", "CTA Banner"];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Breadcrumb Navigation */}
      <div className="bg-slate-100 dark:bg-[#0b0b14] border-b border-slate-200/80 dark:border-white/[0.06] py-3 px-4 sm:px-6 lg:px-8 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-6xl mx-auto flex items-center space-x-2">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <span className="text-brand-pink font-medium truncate">{page.title}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-rose-50/20 to-slate-50 dark:from-[#0d0d16] dark:via-[#130f1c] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {page.heroBadge && (
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
              <Sparkles className="w-4 h-4 text-brand-pink" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                {page.heroBadge}
              </span>
            </div>
          )}

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            {page.heroHeadline}
          </h1>

          {page.heroSubheadline && (
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
              {page.heroSubheadline}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="px-8 py-4 rounded-full bg-brand-pink hover:bg-brand-pink-hover text-white font-bold text-sm shadow-brand-glow hover:scale-105 transition-all duration-300 cursor-pointer flex items-center space-x-2"
            >
              <span>{page.primaryCtaText || "Get Started"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hi%20Webiz%20Square%2C%20I%20have%20an%20inquiry%20regarding%20${encodeURIComponent(page.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full glass-panel hover:bg-slate-200/70 dark:hover:bg-white/10 text-slate-800 dark:text-white font-semibold text-sm transition-all duration-300 flex items-center space-x-2"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Dynamic Layout Blocks */}
      <div className="flex-1 w-full">
        {blocks.includes("Client Logos") && <ClientMarquee />}
        {blocks.includes("Services Grid") && <ServicesSection onOpenQuoteModal={() => setQuoteModalOpen(true)} />}
        {blocks.includes("Portfolio Showcase") && <PortfolioSection onOpenQuoteModal={() => setQuoteModalOpen(true)} />}
        {blocks.includes("SaaS Products") && <ProductsSection onOpenQuoteModal={() => setQuoteModalOpen(true)} />}
        {blocks.includes("Agile Process") && <ProcessSection />}
        {blocks.includes("Testimonials") && <TestimonialsSection />}
        {blocks.includes("FAQ Accordion") && <FaqSection />}
        {blocks.includes("CTA Banner") && <CtaBanner onOpenQuoteModal={() => setQuoteModalOpen(true)} />}
      </div>

      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
      <WhatsAppWidget />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
    </main>
  );
}
