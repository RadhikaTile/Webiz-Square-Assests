"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { SITE_CONFIG, TEAM_MEMBERS, TESTIMONIALS } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Award, 
  Users, 
  Download, 
  CheckCircle2, 
  Globe2, 
  HeartHandshake,
  Cpu
} from "lucide-react";

export default function AboutPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const { team: liveTeam, globals } = useSiteContent();

  const activeTeam = liveTeam && liveTeam.length > 0 ? liveTeam : TEAM_MEMBERS;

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
              Who We Are & What Drives Us
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Engineering Code That Powers <br />
            <span className="gradient-text">Global Enterprise Scale</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Webiz Square Software Solutions LLP is an industry-recognized software engineering studio headquartered in Nashik, Maharashtra. We partner with ambitious startups and forward-thinking enterprises worldwide to build modern, high-velocity digital products.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="px-8 py-4 rounded-full text-base font-bold text-white bg-brand-pink hover:bg-brand-pink-hover shadow-brand-glow transition-all duration-300 cursor-pointer"
            >
              Partner With Us
            </button>

            <a
              href="/uploads/company-profile-2026.pdf"
              target="_blank"
              download
              className="px-7 py-4 rounded-full text-base font-semibold text-slate-700 dark:text-slate-200 glass-pill hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/[0.12] transition-all flex items-center"
            >
              <Download className="w-4 h-4 mr-2 text-brand-pink" />
              <span>Download 2026 Company Deck (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Stats Matrix */}
      <section className="py-12 border-b border-slate-200/80 dark:border-white/[0.06] bg-slate-100/70 dark:bg-[#090910]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {SITE_CONFIG.stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white mb-1">
                  <span className="gradient-text-pink">{stat.value}</span>
                </span>
                <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Origin Story & Core Philosophy */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-brand-pink mb-3">
              <Cpu className="w-4 h-4" />
              <span>Our Engineering Philosophy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white mb-6">
              Rejecting Slow Tech. <br />
              Building for Pure Performance.
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
              <p>
                Founded with a mission to deliver world-class digital craftsmanship, Webiz Square bridges the gap between complex enterprise software and intuitive, human-centered user experiences.
              </p>
              <p>
                Unlike generic agencies that rely on heavy WordPress templates and dozens of bloated plugins, we write clean, modular, and type-safe code using Next.js App Router, TypeScript, and modern PostgreSQL cloud databases.
              </p>
              <p>
                The result? Websites that load in under 1.2 seconds globally, custom ERP platforms that automate hundreds of labor hours, and digital brands that command industry authority.
              </p>
            </div>
          </div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-panel p-6 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-slate-900/60 shadow-sm">
              <Zap className="w-6 h-6 text-brand-pink mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Speed Obsession</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">95+ Lighthouse mobile performance score guaranteed across every page template.</p>
            </div>
            <div className="glass-panel p-6 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-slate-900/60 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-emerald-500 mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Bank-Grade Security</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">OWASP compliance, encrypted cloud backups, and zero third-party plugin vulnerability.</p>
            </div>
            <div className="glass-panel p-6 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-slate-900/60 shadow-sm">
              <HeartHandshake className="w-6 h-6 text-cyan-500 mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Zero Vendor Lock-in</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">100% code and database ownership transferred to your organization upon launch.</p>
            </div>
            <div className="glass-panel p-6 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-slate-900/60 shadow-sm">
              <Globe2 className="w-6 h-6 text-amber-500 mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Global Scale</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Deployed across global edge networks in India, UAE, UK, USA, and Australia.</p>
            </div>
          </div>
        </div>

        {/* Leadership & Studio Team */}
        <div className="pt-10 border-t border-slate-200/80 dark:border-white/[0.08]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex items-center justify-center space-x-2 text-xs font-bold uppercase tracking-wider text-brand-pink mb-3">
              <Users className="w-4 h-4" />
              <span>Leadership & Minds</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">
              Meet the Architects Behind Webiz Square
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
              A multidisciplinary collective of senior engineers, cloud architects, UI/UX researchers, and technical SEO specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activeTeam.map((member) => (
              <div
                key={member.id}
                className="glass-panel p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] hover:border-brand-pink/40 transition-all duration-300 group text-center bg-white/95 dark:bg-slate-900/60 shadow-sm hover:shadow-xl"
              >
                <div className="relative w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-2 border-brand-pink/40 shadow-brand-glow bg-slate-100 dark:bg-[#12121e] flex items-center justify-center">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>

                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-1 group-hover:text-brand-pink transition-colors">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-brand-pink uppercase tracking-wider mb-4">
                  {member.role}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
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
