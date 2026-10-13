"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { LOCATIONS, SERVICES, SITE_CONFIG } from "@/data/site-data";
import { 
  MapPin, 
  Sparkles, 
  ChevronRight, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  Clock, 
  HelpCircle,
  Building2,
  CheckCircle2,
  Compass
} from "lucide-react";

interface LocationPageProps {
  params: Promise<{ slug: string }>;
}

export default function LocationDetailPage({ params }: LocationPageProps) {
  const resolvedParams = use(params);
  const location = LOCATIONS.find((l) => l.slug === resolvedParams.slug);

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!location) {
    notFound();
  }

  // Related other locations
  const otherLocations = LOCATIONS.filter((l) => l.id !== location.id);

  const localFaqs = [
    {
      q: `Do you provide on-site technical meetings and support in ${location.city}?`,
      a: `Yes! Our engineering and solutions team regularly conducts on-site requirement gathering, deployment reviews, and stakeholder consultations throughout ${location.city} and surrounding industrial zones.`
    },
    {
      q: `What software and web development services are most popular in ${location.city}?`,
      a: `In ${location.city}, we frequently build ${location.servicesOffered.join(", ")}, specifically configured for regional business compliance, GST automation, and high-concurrency cloud scaling.`
    },
    {
      q: `How long does an enterprise ERP or custom web platform take to deploy in ${location.city}?`,
      a: `Standard high-performance web applications take 2 to 4 weeks. Enterprise ERP platforms or custom software take between 4 to 8 weeks delivered through bi-weekly agile sprint milestones with full staging access.`
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Breadcrumb Navigation */}
      <div className="bg-slate-100 dark:bg-[#0b0b14] border-b border-slate-200/80 dark:border-white/[0.06] py-3 px-4 sm:px-6 lg:px-8 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-6xl mx-auto flex items-center space-x-2">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <span>Locations</span>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <span className="text-brand-pink font-medium truncate">{location.city}, {location.country}</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-rose-50/20 to-slate-50 dark:from-[#0d0d16] dark:via-[#130f1c] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
            <MapPin className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Regional Engineering Hub • {location.city}, {location.country}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Web & Software Engineering in <br />
            <span className="gradient-text">{location.city}</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            {location.intro}
          </p>

          {/* Local Coordinates & Proof Pill */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400 mb-10">
            <span className="flex items-center px-3.5 py-1.5 rounded-full bg-slate-200/70 dark:bg-white/[0.05] border border-slate-300/80 dark:border-white/[0.08]">
              <Compass className="w-3.5 h-3.5 mr-1.5 text-brand-pink" />
              GPS: {location.coordinates}
            </span>
            <span className="flex items-center px-3.5 py-1.5 rounded-full bg-slate-200/70 dark:bg-white/[0.05] border border-slate-300/80 dark:border-white/[0.08]">
              <Building2 className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />
              {location.localProof}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="px-8 py-4 rounded-full bg-brand-pink hover:bg-brand-pink-hover text-white font-bold text-sm shadow-brand-glow hover:scale-105 transition-all duration-300 cursor-pointer flex items-center space-x-2"
            >
              <span>Discuss Project in {location.city}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}?text=Hi%20Webiz%20Square%2C%20I%20am%20located%20in%20${encodeURIComponent(location.city)}%20and%20need%20software%20consultation`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full glass-panel hover:bg-slate-200/70 dark:hover:bg-white/10 text-slate-800 dark:text-white font-semibold text-sm transition-all duration-300 flex items-center space-x-2"
            >
              <span>WhatsApp Us Direct</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services in this Location */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="text-center mb-14">
          <span className="text-xs uppercase font-bold tracking-wider text-brand-pink block mb-2">
            Tailored Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white">
            Core Services Available in {location.city}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-2xl mx-auto mt-3">
            Engineered to local industry standards, multi-branch architectures, and regional compliance frameworks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}`}
              className="glass-panel p-6 rounded-3xl border border-slate-200/80 dark:border-white/[0.08] hover:border-brand-pink/50 transition-all duration-300 group flex flex-col justify-between hover:-translate-y-1 bg-white/95 dark:bg-[#0c0c16]"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-pink/10 border border-brand-pink/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6 text-brand-pink" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-brand-pink transition-colors mb-2">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>
              </div>

              <div className="flex items-center text-xs font-semibold text-brand-pink group-hover:underline pt-3 border-t border-slate-100 dark:border-white/[0.06]">
                <span>Explore Service</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Localized Proof & Value Proposition */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-100/70 dark:bg-white/[0.02] border-y border-slate-200/80 dark:border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-3xl glass-panel bg-white/90 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
              <Award className="w-8 h-8 text-brand-pink mb-4" />
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Regional Industry Track Record
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {location.localProof} Backed by measurable business outcomes, increased RFQs, and sub-second load times.
              </p>
            </div>

            <div className="p-6 rounded-3xl glass-panel bg-white/90 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
              <ShieldCheck className="w-8 h-8 text-brand-pink mb-4" />
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Bank-Grade Cloud Security
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                All platforms engineered with automated daily backups, SSL encryption, rate limiting, and 100% intellectual property transfer.
              </p>
            </div>

            <div className="p-6 rounded-3xl glass-panel bg-white/90 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10">
              <Clock className="w-8 h-8 text-brand-pink mb-4" />
              <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Rapid SLA & Direct WhatsApp
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Direct access to dedicated software architects. Under 30-minute inquiry response times during business hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local FAQs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-bold tracking-wider text-brand-pink block mb-2">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
            Common Questions for {location.city} Clients
          </h2>
        </div>

        <div className="space-y-4">
          {localFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl border border-slate-200/80 dark:border-white/[0.08] overflow-hidden bg-white/90 dark:bg-[#0c0c16]"
            >
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full px-6 py-4.5 text-left font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between cursor-pointer hover:text-brand-pink transition-colors"
              >
                <span>{faq.q}</span>
                <span className="text-brand-pink text-lg ml-4">
                  {openFaqIndex === idx ? "−" : "+"}
                </span>
              </button>
              {openFaqIndex === idx && (
                <div className="px-6 pb-5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-white/[0.06] pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Other Locations Links */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full border-t border-slate-200/80 dark:border-white/[0.06]">
        <h4 className="text-xs uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-6 text-center">
          Explore Other Regional Engineering Corridors
        </h4>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {otherLocations.map((loc) => (
            <Link
              key={loc.id}
              href={`/locations/${loc.slug}`}
              className="px-4 py-2 rounded-full glass-pill border border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-slate-300 hover:text-brand-pink hover:border-brand-pink/40 transition-colors"
            >
              {loc.city}, {loc.country} →
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-brand-pink/10 via-brand-pink/5 to-transparent border-t border-slate-200/80 dark:border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
            Ready to Engineer Your Next Digital Advantage in {location.city}?
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl mx-auto">
            Book a complimentary architectural consultation and receive a transparent milestone roadmap with fixed timelines.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="px-8 py-3.5 rounded-full bg-brand-pink hover:bg-brand-pink-hover text-white font-bold text-xs shadow-brand-glow hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              Schedule Consultation
            </button>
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
