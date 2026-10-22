"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  ShieldCheck
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export default function Hero({ onOpenQuoteModal }: HeroProps) {
  const { getPageBySlug, pages } = useSiteContent();
  const homePage = getPageBySlug("/") || pages[0];

  const heroBadge = homePage?.heroBadge || "Transforming Ideas Into Scalable Digital Engines";
  const heroHeadline = homePage?.heroHeadline || "Innovating Code. Engineering Global Digital Growth.";
  const heroSubheadline = homePage?.heroSubheadline || "We engineer high-performance web applications, bespoke enterprise ERPs, cross-platform mobile apps, and high-ROI digital marketing engines built for speed and global scale.";
  const primaryCtaText = homePage?.primaryCtaText || "Get Free Project Estimate";
  const primaryCtaLink = homePage?.primaryCtaLink;
  const secondaryCtaText = homePage?.secondaryCtaText || "Explore Our Services";
  const secondaryCtaLink = homePage?.secondaryCtaLink || "#services";
  const heroGraphic = homePage?.heroGraphic;
  const heroGraphicAlt = homePage?.heroGraphicAlt || "Webiz Square Digital Engineering Preview";

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-12 pb-20 bg-slate-50 dark:bg-[#07070b] transition-colors duration-300">
      {/* Background Ambient Glows and Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 dark:opacity-30 pointer-events-none" />
      
      {/* Radial Gradient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[500px] bg-gradient-radial from-brand-pink/20 via-accent-purple/10 to-transparent blur-3xl opacity-70 pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-brand-pink/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-accent-purple/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Top Pill Badge */}
          {heroBadge && (
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-pill border border-brand-pink/30 shadow-[0_0_20px_rgba(255,89,135,0.15)] mb-8 animate-in fade-in duration-700">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-80"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-pink"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-slate-800 dark:text-slate-200">
                {heroBadge}
              </span>
              <Sparkles className="w-4 h-4 text-brand-pink ml-1" />
            </div>
          )}

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6">
            {heroHeadline}
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
            {heroSubheadline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-12">
            {primaryCtaLink && !primaryCtaLink.startsWith("#") ? (
              <Link
                href={primaryCtaLink}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white rounded-full bg-gradient-to-r from-brand-pink via-[#ff3d73] to-brand-pink bg-size-200 hover:shadow-brand-glow transition-all duration-300 group cursor-pointer"
              >
                <span>{primaryCtaText}</span>
                <ArrowRight className="w-5 h-5 ml-2.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ) : (
              <button
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white rounded-full bg-gradient-to-r from-brand-pink via-[#ff3d73] to-brand-pink bg-size-200 hover:shadow-brand-glow transition-all duration-300 group cursor-pointer"
              >
                <span>{primaryCtaText}</span>
                <ArrowRight className="w-5 h-5 ml-2.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            )}

            <Link
              href={secondaryCtaLink}
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 rounded-full glass-pill hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/[0.12] transition-all duration-300 group"
            >
              <span>{secondaryCtaText}</span>
              <Zap className="w-4 h-4 ml-2 text-brand-pink group-hover:scale-110 transition-transform" />
            </Link>
          </div>

          {/* Optional Uploaded Hero Graphic Showcase */}
          {heroGraphic && (
            <div className="w-full max-w-4xl mb-12 rounded-3xl overflow-hidden glass-panel border border-slate-200/90 dark:border-white/[0.12] shadow-2xl p-2 sm:p-3 relative group">
              <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-slate-950/40">
                <Image
                  src={heroGraphic}
                  alt={heroGraphicAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          )}

          {/* Key Feature Highlight Chips */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-12">
            <div className="flex items-center space-x-1.5 glass-panel px-3.5 py-1.5 rounded-full border border-slate-200/80 dark:border-white/[0.08]">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>100% Custom Code (No Bloat)</span>
            </div>
            <div className="flex items-center space-x-1.5 glass-panel px-3.5 py-1.5 rounded-full border border-slate-200/80 dark:border-white/[0.08]">
              <Zap className="w-4 h-4 text-brand-pink" />
              <span>Sub-Second Lighthouse 95+ Speed</span>
            </div>
            <div className="flex items-center space-x-1.5 glass-panel px-3.5 py-1.5 rounded-full border border-slate-200/80 dark:border-white/[0.08]">
              <ShieldCheck className="w-4 h-4 text-cyan-500" />
              <span>Enterprise-Grade Security</span>
            </div>
          </div>

          {/* Interactive Live Metrics Bar */}
          <div className="w-full max-w-4xl glass-panel rounded-2xl p-6 sm:p-8 border border-slate-200/90 dark:border-white/[0.1] shadow-xl dark:shadow-2xl relative overflow-hidden bg-white/90 dark:bg-slate-900/60">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-pink/5 via-transparent to-accent-purple/5 pointer-events-none" />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center relative z-10">
              {SITE_CONFIG.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center">
                    <span className="gradient-text-pink">{stat.value}</span>
                  </div>
                  <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
