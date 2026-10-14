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
import ClientMarquee from "@/components/ClientMarquee";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import ProductsSection from "@/components/ProductsSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import CtaBanner from "@/components/CtaBanner";
import { SITE_CONFIG } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";
import { Sparkles, ArrowRight, ChevronRight, CheckCircle2 } from "lucide-react";

interface GenericPageProps {
  params: Promise<{ slug: string }>;
}

export default function GenericCustomPage({ params }: GenericPageProps) {
  const resolvedParams = use(params);
  const targetSlug = `/${resolvedParams.slug}`;

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);

  const { getPageBySlug, isLoaded } = useSiteContent();

  const page = getPageBySlug(targetSlug) || getPageBySlug(resolvedParams.slug);

  if (isLoaded && !page) {
    notFound();
  }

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

          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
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

          {/* Optional Uploaded Hero Graphic Banner */}
          {page.heroGraphic && (
            <div className="w-full max-w-4xl mx-auto rounded-3xl overflow-hidden glass-panel border border-slate-200/90 dark:border-white/[0.12] shadow-2xl p-2 sm:p-3 relative group">
              <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-slate-950/40">
                <Image
                  src={page.heroGraphic}
                  alt={page.heroGraphicAlt || page.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Body Content & Structured Sections (if provided) */}
      {(page.content || (page.sections && page.sections.length > 0)) && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 dark:border-white/[0.06] bg-white/50 dark:bg-black/20">
          <div className="max-w-4xl mx-auto space-y-12">
            {page.content && (
              <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                {page.content}
              </div>
            )}

            {page.sections && page.sections.length > 0 && (
              <div className="space-y-10">
                {page.sections.map((sec, sIdx) => (
                  <div key={sec.id || sIdx} className="space-y-3 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-white/[0.08]">
                    <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center">
                      <span className="w-7 h-7 rounded-lg bg-brand-pink/15 text-brand-pink flex items-center justify-center text-xs font-bold mr-3 shrink-0">
                        {sIdx + 1}
                      </span>
                      <span>{sec.title}</span>
                    </h2>
                    {sec.subtitle && (
                      <p className="text-xs font-semibold text-brand-pink uppercase tracking-wider pl-10">
                        {sec.subtitle}
                      </p>
                    )}
                    {sec.content && (
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-10 whitespace-pre-line">
                        {sec.content}
                      </p>
                    )}
                    {sec.bulletPoints && sec.bulletPoints.length > 0 && (
                      <ul className="pl-14 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        {sec.bulletPoints.map((bp, bIdx) => (
                          <li key={bIdx} className="flex items-start space-x-2">
                            <CheckCircle2 className="w-4 h-4 text-brand-pink shrink-0 mt-0.5" />
                            <span>{bp}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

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
