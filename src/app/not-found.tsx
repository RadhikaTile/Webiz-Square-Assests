"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { SITE_CONFIG } from "@/data/site-data";
import { 
  Home, 
  ArrowLeft, 
  Search, 
  Sparkles, 
  Layers, 
  Briefcase, 
  FileCode2, 
  PhoneCall, 
  HelpCircle,
  ExternalLink
} from "lucide-react";

export default function NotFound() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Main 404 Hero Section */}
      <section className="relative flex-1 flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[250px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10 space-y-6">
          
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 shadow-[0_0_20px_rgba(255,89,135,0.15)] animate-in fade-in duration-500">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-pink" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Error 404 • Destination Unreachable
            </span>
            <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
          </div>

          {/* Large Stylized 404 */}
          <div className="relative">
            <h1 className="text-8xl sm:text-9xl font-display font-extrabold tracking-tighter gradient-text select-none">
              404
            </h1>
            <p className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white mt-2">
              Lost in Cyberspace? Let&apos;s Get You Back on Track.
            </p>
          </div>

          {/* Friendly Description */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
            The URL you requested does not exist, was renamed, or has moved to a new route. Explore our core engineering services below or head back to safety.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-bold text-white bg-brand-pink hover:bg-brand-pink-hover shadow-brand-glow transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>

            <Link
              href="/services"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 glass-panel border border-slate-200 dark:border-white/10 hover:border-brand-pink/30 hover:text-brand-pink transition-all flex items-center justify-center space-x-2"
            >
              <Layers className="w-4 h-4" />
              <span>Explore Capabilities</span>
            </Link>

            <button
              onClick={() => setQuoteModalOpen(true)}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-brand-pink transition-colors cursor-pointer"
            >
              <span>Get a Project Quote →</span>
            </button>
          </div>

          {/* Helpful Navigation Hub */}
          <div className="pt-10 border-t border-slate-200/80 dark:border-white/[0.08] mt-8 text-left">
            <h2 className="text-xs uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-4 text-center">
              Popular Destinations & Architecture Hubs
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Link
                href="/services"
                className="p-3.5 rounded-2xl glass-panel border border-slate-200 dark:border-white/10 hover:border-brand-pink/40 hover:bg-brand-pink/[0.03] transition-all group"
              >
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-xl bg-brand-pink/15 text-brand-pink">
                    <FileCode2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-brand-pink transition-colors">
                      Custom Development
                    </h3>
                    <p className="text-[11px] text-slate-500 line-clamp-1">Next.js, ERP & Mobile Apps</p>
                  </div>
                </div>
              </Link>

              <Link
                href="/portfolios"
                className="p-3.5 rounded-2xl glass-panel border border-slate-200 dark:border-white/10 hover:border-brand-pink/40 hover:bg-brand-pink/[0.03] transition-all group"
              >
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-500">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-brand-pink transition-colors">
                      Case Studies
                    </h3>
                    <p className="text-[11px] text-slate-500 line-clamp-1">Measured Client Results</p>
                  </div>
                </div>
              </Link>

              <Link
                href="/contact"
                className="p-3.5 rounded-2xl glass-panel border border-slate-200 dark:border-white/10 hover:border-brand-pink/40 hover:bg-brand-pink/[0.03] transition-all group"
              >
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-500">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 dark:text-white group-hover:text-brand-pink transition-colors">
                      Direct Consultation
                    </h3>
                    <p className="text-[11px] text-slate-500 line-clamp-1">Nashik HQ & Global WhatsApp</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>

        </div>
      </section>

      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
      <WhatsAppWidget />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
    </main>
  );
}
