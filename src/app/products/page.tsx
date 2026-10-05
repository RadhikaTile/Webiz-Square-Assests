"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { PRODUCTS, SITE_CONFIG } from "@/data/site-data";
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  FileSpreadsheet,
  Layers
} from "lucide-react";

export default function ProductsPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);

  const handleOpenQuoteModal = (productName?: string) => {
    setPrefilledService(productName ? `Product Demo: ${productName}` : "Product Demo");
    setQuoteModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Hero Header */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-rose-50/30 to-slate-50 dark:from-[#0e0e18] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
            <Sparkles className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Proprietary SaaS Ecosystems
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Engineered Software Products <br />
            <span className="gradient-text">Built for Indian & Global Scale</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Explore our battle-tested SaaS applications powering thousands of enterprise operations, multi-warehouse supply chains, and grassroots microfinance platforms.
          </p>
        </div>
      </section>

      {/* Products Showcase Matrix */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1 space-y-24">
        {PRODUCTS.map((prod, idx) => (
          <div
            key={prod.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
              idx % 2 === 1 ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* Info Column */}
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}>
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-pink/10 border border-brand-pink/30 text-xs font-semibold text-brand-pink mb-4">
                <Cpu className="w-3.5 h-3.5" />
                <span>{prod.badge}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white mb-2">
                {prod.name}
              </h2>
              <p className="text-sm font-semibold text-brand-pink mb-6">
                {prod.tagline}
              </p>

              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                {prod.description}
              </p>

              {/* Feature checklist */}
              <div className="space-y-3 mb-8">
                {prod.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Live Impact Stats */}
              <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl glass-panel border border-slate-200/90 dark:border-white/[0.08] mb-8 text-center bg-white/90 dark:bg-slate-900/60 shadow-sm">
                {prod.stats.map((st, sIdx) => (
                  <div key={sIdx}>
                    <div className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white font-display gradient-text-pink">
                      {st.value}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => handleOpenQuoteModal(prod.name)}
                  className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-brand-pink hover:bg-brand-pink-hover shadow-brand-glow transition-all duration-300 cursor-pointer flex items-center"
                >
                  <span>Book Live Product Walkthrough</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>

                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hello%20Webiz%20Square%2C%20I%20would%20like%20a%20demo%20of%20${encodeURIComponent(prod.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 glass-pill hover:bg-slate-100 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.12] transition-all"
                >
                  WhatsApp Instant Demo
                </a>
              </div>
            </div>

            {/* Visual Column */}
            <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
              <div className="relative w-full h-[320px] sm:h-[450px] rounded-3xl overflow-hidden glass-panel border border-brand-pink/30 shadow-xl dark:shadow-2xl p-6 flex items-center justify-center bg-white/95 dark:bg-[#0d0d18]">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-brand-pink/10 border border-brand-pink/30 flex items-center justify-center mx-auto shadow-brand-glow">
                    <Cpu className="w-12 h-12 text-brand-pink" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">{prod.name}</h3>
                  <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                    ✓ Cloud Deployed & Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} prefilledService={prefilledService} />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
