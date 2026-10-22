"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { PORTFOLIO_ITEMS, SITE_CONFIG } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";
import { Sparkles, ArrowRight, ExternalLink, Zap, Layers, CheckCircle2 } from "lucide-react";

export default function PortfoliosPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const { portfolios: livePortfolios } = useSiteContent();

  const allPortfolios = livePortfolios && livePortfolios.length > 0 ? livePortfolios : PORTFOLIO_ITEMS;

  const categories = [
    { id: "all", label: `All Works (${allPortfolios.length}+)` },
    { id: "web", label: "Web Applications" },
    { id: "branding", label: "Brand Identity" },
    { id: "packaging", label: "Packaging & Print" },
  ];

  const filteredItems = selectedCategory === "all"
    ? allPortfolios
    : allPortfolios.filter((item) => item.category === selectedCategory);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Hero Header */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-rose-50/30 to-slate-50 dark:from-[#0e0e18] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
            <Sparkles className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Verified Case Studies & Client Success
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Engineering Proven Impact. <br />
            <span className="gradient-text">Explore Our Digital Portfolio.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
            A curated showcase of high-performance web platforms, enterprise ERP implementations, bespoke e-commerce engines, and award-winning brand identities.
          </p>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-brand-pink text-white shadow-brand-glow font-semibold"
                    : "glass-pill text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.08]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="glass-panel rounded-3xl overflow-hidden border border-slate-200/90 dark:border-white/[0.08] hover:border-brand-pink/40 transition-all duration-300 group flex flex-col justify-between shadow-sm hover:shadow-xl bg-white/95 dark:bg-slate-900/60"
            >
              {/* Image Preview Container */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-100 dark:bg-[#0e0e16]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 dark:from-[#0c0c14] via-transparent to-transparent opacity-80" />
                
                {/* Metric Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-md border border-brand-pink/40 text-xs font-bold text-brand-pink shadow-md">
                  {item.metrics}
                </div>

                {/* Category Pill */}
                <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-medium text-slate-200">
                  {item.categoryLabel}
                </div>
              </div>

              {/* Content Description */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-pink transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-brand-pink font-semibold uppercase tracking-wider mb-3">
                    Client: {item.client}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {item.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/[0.04] text-[11px] font-medium text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-pink">
                    Impact: {item.metrics}
                  </span>

                  <button
                    onClick={() => setQuoteModalOpen(true)}
                    className="text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-brand-pink hover:underline cursor-pointer"
                  >
                    Build Similar Solution →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
