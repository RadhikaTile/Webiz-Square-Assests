"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { SERVICES, SITE_CONFIG } from "@/data/site-data";
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Globe, 
  Cpu, 
  ShoppingBag, 
  Smartphone, 
  Palette, 
  TrendingUp, 
  MessageSquare, 
  ShieldCheck,
  Zap,
  Layers
} from "lucide-react";

const serviceIcons: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-8 h-8 text-brand-pink" />,
  Cpu: <Cpu className="w-8 h-8 text-brand-pink" />,
  ShoppingBag: <ShoppingBag className="w-8 h-8 text-brand-pink" />,
  Smartphone: <Smartphone className="w-8 h-8 text-brand-pink" />,
  Palette: <Palette className="w-8 h-8 text-brand-pink" />,
  TrendingUp: <TrendingUp className="w-8 h-8 text-brand-pink" />,
  MessageSquare: <MessageSquare className="w-8 h-8 text-brand-pink" />,
  ShieldCheck: <ShieldCheck className="w-8 h-8 text-brand-pink" />,
};

export default function ServicesPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const handleOpenQuoteModal = (serviceName?: string) => {
    setPrefilledService(serviceName);
    setQuoteModalOpen(true);
  };

  const categories = [
    { id: "all", label: "All Capabilities" },
    { id: "development", label: "Web & Mobile" },
    { id: "enterprise", label: "ERP & Custom Software" },
    { id: "design", label: "UI/UX & Branding" },
    { id: "marketing", label: "SEO & Growth" },
    { id: "cloud", label: "Cloud & Security" },
  ];

  const filteredServices = selectedCategory === "all" 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#07070b] text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white">
      <Navbar onOpenQuoteModal={handleOpenQuoteModal} />

      {/* Hero Header */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0e0e18] to-[#07070b] border-b border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
            <Sparkles className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Enterprise Engineering Matrix
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight mb-6">
            Cutting-Edge IT Services <br />
            <span className="gradient-text">Engineered for Exponential Scale</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
            From lightning-fast Next.js web applications to custom ERP software architectures, we deliver high-velocity digital solutions that outpace the competition.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-brand-pink text-white shadow-brand-glow font-semibold"
                    : "glass-pill text-slate-300 hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/[0.08] hover:border-brand-pink/40 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-pink/5 rounded-full blur-2xl group-hover:bg-brand-pink/15 transition-all" />
              
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] group-hover:bg-brand-pink/10 group-hover:border-brand-pink/40 transition-colors">
                    {serviceIcons[service.iconName] || <Globe className="w-8 h-8 text-brand-pink" />}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-brand-pink">
                    {service.highlight}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4 group-hover:text-brand-pink transition-colors">
                  {service.title}
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  {service.fullDesc}
                </p>

                {/* Deliverables */}
                <div className="space-y-2.5 mb-6">
                  <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
                    Key Deliverables:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 mb-8">
                  {service.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] text-[11px] font-medium text-slate-400 border border-white/[0.06]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-white/[0.08] mt-auto">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center text-sm font-semibold text-white group-hover:text-brand-pink transition-colors"
                >
                  <span>Explore Deep Dive Specs</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                </Link>

                <button
                  onClick={() => handleOpenQuoteModal(service.title)}
                  className="px-5 py-2 rounded-full text-xs font-bold text-white bg-brand-pink/20 hover:bg-brand-pink border border-brand-pink/40 hover:shadow-brand-glow transition-all duration-200 cursor-pointer"
                >
                  Get Estimate
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} prefilledService={prefilledService} />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
