"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { SERVICES, SITE_CONFIG, PORTFOLIO_ITEMS, FAQS } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Clock, 
  Award,
  Globe, 
  Cpu, 
  ShoppingBag, 
  Smartphone, 
  Palette, 
  TrendingUp, 
  MessageSquare,
  HelpCircle
} from "lucide-react";

const serviceIcons: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-10 h-10 text-brand-pink" />,
  Cpu: <Cpu className="w-10 h-10 text-brand-pink" />,
  ShoppingBag: <ShoppingBag className="w-10 h-10 text-brand-pink" />,
  Smartphone: <Smartphone className="w-10 h-10 text-brand-pink" />,
  Palette: <Palette className="w-10 h-10 text-brand-pink" />,
  TrendingUp: <TrendingUp className="w-10 h-10 text-brand-pink" />,
  MessageSquare: <MessageSquare className="w-10 h-10 text-brand-pink" />,
  ShieldCheck: <ShieldCheck className="w-10 h-10 text-brand-pink" />,
};

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export default function ServiceDetailPage({ params }: ServiceDetailProps) {
  const resolvedParams = use(params);
  const { services: liveServices, globals, faqs } = useSiteContent();
  const allServices = liveServices && liveServices.length > 0 ? liveServices : SERVICES;
  const service = allServices.find((s) => s.slug === resolvedParams.slug);

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!service) {
    notFound();
  }

  // Related services
  const relatedServices = allServices.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Breadcrumb Navigation */}
      <div className="bg-slate-100 dark:bg-[#0b0b14] border-b border-slate-200/80 dark:border-white/[0.06] py-3 px-4 sm:px-6 lg:px-8 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <Link href="/services" className="hover:text-slate-900 dark:hover:text-white transition-colors">Services</Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <span className="text-brand-pink font-medium">{service.title}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-slate-100 via-rose-50/30 to-slate-50 dark:from-[#0e0e1a] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06]">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
            <div className="p-1 rounded-full bg-brand-pink/20">
              {serviceIcons[service.iconName] || <Globe className="w-4 h-4 text-brand-pink" />}
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              {service.highlight}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15] mb-6">
            {service.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
            {service.fullDesc}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-bold text-white bg-gradient-to-r from-brand-pink via-[#ff3d73] to-brand-pink hover:shadow-brand-glow transition-all duration-300 cursor-pointer flex items-center justify-center"
            >
              <span>Get Custom Proposal & Quote</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>

            <a
              href={`https://wa.me/${(globals.whatsapp || SITE_CONFIG.whatsapp).replace(/[^0-9]/g, '')}?text=Hello%20Webiz%20Square%2C%20I%20would%20like%20to%20inquire%20about%20${encodeURIComponent(service.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 rounded-full text-base font-semibold text-slate-700 dark:text-slate-200 glass-pill hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/[0.12] transition-all flex items-center justify-center"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2"></span>
              <span>Discuss on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Deliverables & Architecture Matrix */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Deliverables Breakdown */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-brand-pink mb-3">
                <Sparkles className="w-4 h-4" />
                <span>Engineered Capabilities</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white mb-6">
                What We Deliver With Every Build
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-8">
                Our engineering standards enforce clean architecture, strict type-safety, and continuous optimization. Every deliverable is thoroughly tested for peak concurrency and search engine visibility.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.deliverables.map((deliv, idx) => (
                  <div key={idx} className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] flex items-start space-x-3 bg-white/95 dark:bg-slate-900/60 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{deliv}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Enterprise production standard with strict SLA and validation.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Spotlight */}
            <div className="glass-panel p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-slate-900/60 shadow-sm">
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                <Layers className="w-5 h-5 text-brand-pink mr-2" />
                Technology Stack & Frameworks
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-6">
                We select the optimal modern stack for long-term scalability, low cloud bills, and zero vendor lock-in.
              </p>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.1] text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Service FAQ Accordion */}
            <div className="space-y-4 pt-6">
              <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-6 flex items-center">
                <HelpCircle className="w-6 h-6 text-brand-pink mr-2.5" />
                Frequently Asked Technical Questions
              </h3>
              {FAQS.slice(0, 4).map((faq, idx) => (
                <div key={faq.id} className="glass-panel rounded-2xl border border-slate-200/90 dark:border-white/[0.08] overflow-hidden bg-white/95 dark:bg-slate-900/60 shadow-sm">
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                    className="w-full text-left p-5 flex items-center justify-between font-semibold text-sm sm:text-base text-slate-900 dark:text-white hover:text-brand-pink transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="text-brand-pink text-xl font-bold ml-4">
                      {openFaqIndex === idx ? "−" : "+"}
                    </span>
                  </button>
                  {openFaqIndex === idx && (
                    <div className="px-5 pb-5 text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-slate-200/80 dark:border-white/[0.04] pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar CTA & Quick Specs */}
          <div className="space-y-6">
            <div className="glass-panel p-8 rounded-3xl border border-brand-pink/30 shadow-xl dark:shadow-2xl relative overflow-hidden bg-white/95 dark:bg-gradient-to-b dark:from-brand-pink/[0.08] dark:to-transparent">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-brand-pink mb-4">
                <Clock className="w-4 h-4" />
                <span>Project Timeline & SLA</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-3">
                Ready to Start Your Project?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                Receive a fixed-price proposal, complete sprint breakdown, and technical architecture blueprint within 24 hours.
              </p>

              <div className="space-y-3 mb-6 text-xs text-slate-600 dark:text-slate-300 border-y border-slate-200/80 dark:border-white/[0.08] py-4">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Average Turnaround:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">2 - 6 Weeks</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Post-Launch Warranty:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">30 Days Included</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Performance Target:</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">Lighthouse 95+</span>
                </div>
              </div>

              <button
                onClick={() => setQuoteModalOpen(true)}
                className="w-full py-3.5 rounded-full text-sm font-bold text-white bg-brand-pink hover:bg-brand-pink-hover shadow-brand-glow transition-all duration-200 cursor-pointer text-center block mb-3"
              >
                Request Proposal
              </button>

              <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
                100% Confidential. NDA signed on request.
              </p>
            </div>

            {/* Related Services */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-slate-900/60 shadow-sm">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                Explore Other Services
              </h4>
              <div className="space-y-2.5">
                {relatedServices.map((rs) => (
                  <Link
                    key={rs.id}
                    href={`/services/${rs.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.05] border border-transparent hover:border-slate-200 dark:hover:border-white/[0.08] transition-all group"
                  >
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-brand-pink transition-colors">
                      {rs.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover:text-brand-pink group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} prefilledService={service.title} />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
