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
import { PORTFOLIO_ITEMS, SITE_CONFIG } from "@/data/site-data";
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  Layers, 
  TrendingUp, 
  ExternalLink,
  Target,
  Lightbulb,
  Award
} from "lucide-react";

interface PortfolioDetailProps {
  params: Promise<{ slug: string }>;
}

export default function PortfolioDetailPage({ params }: PortfolioDetailProps) {
  const resolvedParams = use(params);
  const item = PORTFOLIO_ITEMS.find((p) => p.id === resolvedParams.slug);

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#07070b] text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Breadcrumb Navigation */}
      <div className="bg-[#0b0b14] border-b border-white/[0.06] py-3 px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <Link href="/portfolios" className="hover:text-white transition-colors">Portfolios</Link>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <span className="text-brand-pink font-medium">{item.title}</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative pt-16 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#0e0e1a] to-[#07070b] border-b border-white/[0.06]">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
            <Sparkles className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Case Study: {item.categoryLabel}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.15] mb-6">
            {item.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            {item.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-300">
            <span className="px-4 py-2 rounded-full glass-pill border border-white/10">
              Client: <strong className="text-white ml-1">{item.client}</strong>
            </span>
            <span className="px-4 py-2 rounded-full glass-pill border border-brand-pink/40 text-brand-pink font-bold">
              Impact: {item.metrics}
            </span>
          </div>
        </div>
      </section>

      {/* Case Study Deep Dive */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full flex-1">
        
        {/* Full Showcase Image */}
        <div className="relative w-full h-[350px] sm:h-[550px] rounded-3xl overflow-hidden glass-panel border border-white/[0.1] shadow-2xl mb-16 bg-[#0c0c14]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-contain sm:object-cover object-top"
            priority
          />
        </div>

        {/* 3 Pillar Breakdown: Challenge, Solution, Measurable Impact */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="glass-panel p-8 rounded-3xl border border-white/[0.08]">
            <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 w-fit mb-6">
              <Target className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">The Challenge</h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              The client faced bottlenecks with legacy system latency, lack of mobile responsiveness, and sluggish conversion funnels that hindered global growth.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-white/[0.08]">
            <div className="p-3 rounded-2xl bg-brand-pink/10 border border-brand-pink/20 w-fit mb-6">
              <Lightbulb className="w-6 h-6 text-brand-pink" />
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">The Engineering Solution</h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              We engineered a bespoke Next.js and cloud database architecture with atomic design tokens, automated CI/CD pipelines, and sub-second asset distribution.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-white/[0.08]">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 w-fit mb-6">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">Measurable Results</h3>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Achieved <strong className="text-emerald-400">{item.metrics}</strong>, 98% user satisfaction, zero downtime SLA, and top tier Google SEO rankings.
            </p>
          </div>
        </div>

        {/* Tech Stack Matrix */}
        <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/[0.08] mb-16">
          <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center">
            <Layers className="w-5 h-5 text-brand-pink mr-2.5" />
            Architecture & Frameworks Utilized
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {item.tech.map((t, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] text-xs font-semibold text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Project CTA Bar */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-brand-pink/30 text-center relative overflow-hidden bg-gradient-to-r from-brand-pink/10 via-transparent to-accent-purple/10">
          <h3 className="text-2xl sm:text-4xl font-display font-bold text-white mb-4">
            Want to Build a Similar High-Performance Solution?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8">
            Speak directly with our solutions architects to receive a technical blueprint and fixed estimate tailored to your requirements.
          </p>
          <button
            onClick={() => setQuoteModalOpen(true)}
            className="px-8 py-4 rounded-full text-base font-bold text-white bg-brand-pink hover:shadow-brand-glow transition-all duration-300 cursor-pointer inline-flex items-center"
          >
            <span>Start Your Project Discovery</span>
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>

      </section>

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} prefilledService={item.title} />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
