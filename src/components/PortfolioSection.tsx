"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Sparkles, 
  ExternalLink, 
  Layers, 
  Eye, 
  ArrowRight, 
  X, 
  CheckCircle2 
} from "lucide-react";
import { PORTFOLIO_ITEMS, PortfolioItem } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";

interface PortfolioSectionProps {
  onOpenQuoteModal: (projectName?: string) => void;
}

type PortfolioFilter = "all" | "web" | "erp" | "branding" | "packaging";

export default function PortfolioSection({ onOpenQuoteModal }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("all");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const { portfolios: livePortfolios } = useSiteContent();

  const allPortfolios = livePortfolios && livePortfolios.length > 0 ? livePortfolios : PORTFOLIO_ITEMS;

  const filteredItems = activeFilter === "all"
    ? allPortfolios
    : allPortfolios.filter((item) => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 bg-slate-50 dark:bg-[#090910] relative overflow-hidden border-t border-slate-200/80 dark:border-white/[0.06] transition-colors duration-300">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-brand-pink/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
            <span className="text-xs uppercase font-bold tracking-wider text-slate-800 dark:text-slate-200">
              Proven Track Record
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Featured Case Studies & <br className="hidden sm:inline" />
            <span className="gradient-text">Engineered Digital Products</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Explore a curated selection of our high-conversion websites, enterprise platforms, brand identities, and packaging systems.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: "all", label: "All Work" },
            { id: "web", label: "Web & E-Commerce" },
            { id: "branding", label: "Branding & Creative" },
            { id: "packaging", label: "Packaging & Print" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as PortfolioFilter)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeFilter === tab.id
                  ? "bg-brand-pink text-white shadow-brand-glow"
                  : "glass-pill text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.08]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedProject(item)}
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/[0.08] cursor-pointer group flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div>
                {/* Image Container */}
                <div className="relative h-60 w-full overflow-hidden bg-slate-100 dark:bg-black/40 border-b border-slate-200/80 dark:border-white/[0.06]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 dark:from-[#090910] via-transparent to-transparent opacity-80" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-md text-slate-900 dark:text-slate-200 border border-slate-200 dark:border-white/10 shadow-sm">
                      {item.categoryLabel}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-pink text-white shadow-sm">
                      {item.category}
                    </span>
                  </div>

                  {/* Hover Overlay Button */}
                  <div className="absolute inset-0 bg-brand-pink/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <span className="px-4 py-2 rounded-full bg-white dark:bg-[#07070b] text-slate-900 dark:text-white text-xs font-bold shadow-lg flex items-center">
                      <Eye className="w-3.5 h-3.5 mr-1.5 text-brand-pink" /> View Case Study
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span>{item.client}</span>
                    <span className="text-brand-pink font-semibold">Verified Case</span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-pink transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mb-4 leading-relaxed font-normal">
                    {item.description}
                  </p>

                  {/* Key Metric Pill */}
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-brand-pink/10 border border-brand-pink/20 text-brand-pink text-xs font-semibold mb-4">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{item.metrics}</span>
                  </div>

                  {/* Tech / Deliverables Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/80 dark:border-white/[0.06]">
                    {item.tech.slice(0, 3).map((del, dIdx) => (
                      <span
                        key={dIdx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/[0.06]"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="p-6 pt-0">
                <div className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-white/[0.03] group-hover:bg-brand-pink group-hover:text-white transition-all duration-300 flex items-center justify-center">
                  <span>Explore Architecture & Results</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl border border-slate-200 dark:border-white/20 bg-white dark:bg-[#0c0c16] text-slate-900 dark:text-white p-6 sm:p-10 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Close Case Study"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-brand-pink mb-2">
                <span>{selectedProject.categoryLabel}</span>
                <span>•</span>
                <span>{selectedProject.client}</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-2">
                {selectedProject.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-normal">
                {selectedProject.description}
              </p>
            </div>

            {/* Modal Image */}
            <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden mb-8 border border-slate-200 dark:border-white/10 shadow-lg">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover object-top"
              />
            </div>

            {/* Description & Impact Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="md:col-span-2 space-y-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                <h4 className="text-base font-bold text-slate-900 dark:text-white">Project Overview</h4>
                <p>{selectedProject.description}</p>
                
                <h4 className="text-base font-bold text-slate-900 dark:text-white pt-2">Scope of Work & Technologies</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProject.tech.map((del, dIdx) => (
                    <div key={dIdx} className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-pink flex-shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar Stats Box */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] space-y-4">
                <div>
                  <span className="text-[11px] uppercase font-bold text-slate-500 dark:text-slate-400 block mb-1">
                    Key Performance Outcome
                  </span>
                  <span className="text-lg font-bold text-brand-pink">
                    {selectedProject.metrics}
                  </span>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-white/[0.08]">
                  <span className="text-[11px] uppercase font-bold text-slate-500 dark:text-slate-400 block mb-1">
                    Delivered In
                  </span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Production Release
                  </span>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-white/[0.08]">
                  <span className="text-[11px] uppercase font-bold text-slate-500 dark:text-slate-400 block mb-1">
                    Industry Domain
                  </span>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {selectedProject.client}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Bottom CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200 dark:border-white/10">
              <div className="text-xs text-slate-600 dark:text-slate-400 text-center sm:text-left">
                Want similar technical excellence and conversion results for your brand?
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    onOpenQuoteModal(`Similar to: ${title}`);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-bold text-white bg-brand-pink hover:bg-brand-pink-hover shadow-brand-glow transition-all duration-300 flex items-center justify-center cursor-pointer"
                >
                  <span>Build Similar Solution</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
