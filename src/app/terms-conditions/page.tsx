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
  FileText, 
  CheckCircle2, 
  ChevronRight, 
  Scale, 
  ShieldCheck, 
  Award, 
  Building2, 
  Mail, 
  Phone,
  Sparkles,
  ArrowRight
} from "lucide-react";

export default function TermsConditionsPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Breadcrumb Navigation */}
      <div className="bg-slate-100 dark:bg-[#0b0b14] border-b border-slate-200/80 dark:border-white/[0.06] py-3 px-4 sm:px-6 lg:px-8 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-5xl mx-auto flex items-center space-x-2">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <span className="text-brand-pink font-medium">Terms & Conditions</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative pt-16 pb-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-rose-50/30 to-slate-50 dark:from-[#0e0e18] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30">
            <Scale className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Contractual Agreements & SLAs
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Terms of Service & Engagement
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Last Updated: April 2026 • Governing all software development contracts, SaaS deployments, technical consultations, and digital agency engagements with Webiz Square Software Solutions LLP.
          </p>
        </div>
      </section>

      {/* Main Legal Content Container */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-4xl mx-auto space-y-10">

          {/* Quick Summary Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/20 bg-cyan-500/[0.03] space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-cyan-500" />
              Key Client Guarantees & Terms Summary
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>100% IP Ownership:</strong> Complete source code transferred upon final invoice clearance.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>30-Day Warranty:</strong> Complimentary defect resolution covering original scope.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Transparent Milestones:</strong> Sprint-based deliverables with staging demo URLs.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Zero Vendor Lock-in:</strong> Clean, documented, standard Next.js and Postgres stacks.</span>
              </li>
            </ul>
          </div>

          {/* Section 1 */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center">
              <span className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-xs font-bold mr-3">1</span>
              Scope of Engineering Services
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-10">
              <p>
                Webiz Square Software Solutions LLP delivers custom digital products, web applications, mobile platforms, enterprise ERP systems, and cloud infrastructure according to mutually executed Statements of Work (SOW) or digital project estimates.
              </p>
              <p>
                Any alterations, feature expansions, or architectural shifts requested after SOW sign-off are evaluated through a formal Change Request (CR) specifying timeline and budget adjustments.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center">
              <span className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-xs font-bold mr-3">2</span>
              Intellectual Property & Source Code Ownership
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-10">
              <p>
                <strong>Complete Client Ownership:</strong> Upon receipt of full and final contractual payment, all custom code, frontend components, proprietary business algorithms, database schemas, and tailored UI designs developed specifically for the client become the sole property of the client with unconditional commercial exploitation rights.
              </p>
              <p>
                <strong>Pre-Existing Tools & Libraries:</strong> Standard open-source frameworks (such as Next.js, React, Tailwind CSS, PostgreSQL, and MIT-licensed libraries) remain governed by their respective open-source licenses.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center">
              <span className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-xs font-bold mr-3">3</span>
              Milestone Deliverables & Acceptance Testing
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-10">
              <p>
                Engineering projects proceed across sprint milestones. Upon completion of each milestone:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Webiz Square provides deployment access on an authenticated staging environment for client User Acceptance Testing (UAT).</li>
                <li>The client has seven (7) business days to review the milestone against the agreed acceptance criteria.</li>
                <li>Feedback or bug notifications provided during UAT are addressed prior to milestone sign-off and production rollout.</li>
              </ul>
            </div>
          </div>

          {/* Section 4 */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center">
              <span className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-xs font-bold mr-3">4</span>
              30-Day Post-Launch Warranty
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-10">
              <p>
                Every custom application deployed into production includes a complimentary thirty (30) day bug-fix warranty commencing from the launch date. During this window, Webiz Square will resolve any functional regressions or defects within the original project scope at no additional charge.
              </p>
              <p>
                Optional Annual Maintenance Contracts (AMC) and ongoing DevOps retainers are available for continuous monitoring, dependency upgrades, and server administration beyond the warranty period.
              </p>
            </div>
          </div>

          {/* Section 5 */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center">
              <span className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-xs font-bold mr-3">5</span>
              Payment Terms & Statutory Invoicing
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-10">
              <p>
                Invoices are issued according to project milestones (e.g., 30% upfront sprint initiation, 40% intermediate beta release, 30% final UAT sign-off).
              </p>
              <p>
                All Indian domestic transactions are billed with statutory Goods and Services Tax (GST) as applicable. International payments may be settled via wire transfer or designated foreign exchange payment rails.
              </p>
            </div>
          </div>

          {/* Section 6 */}
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center">
              <span className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-xs font-bold mr-3">6</span>
              Governing Law & Dispute Resolution
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-10">
              <p>
                These Terms of Service and any separate agreements shall be governed by and construed in accordance with the laws of India. Any legal disputes arising out of or related to our services shall be subject to the exclusive jurisdiction of the competent courts in Nashik, Maharashtra, India.
              </p>
            </div>
          </div>

          {/* Contact Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c16]/90 space-y-4">
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white flex items-center">
              <Building2 className="w-5 h-5 mr-2 text-cyan-500" />
              Legal Entity & Contracting Details
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              For contractual queries, master service agreements (MSA), or enterprise procurement paperwork:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs sm:text-sm">
              <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-300">
                <Mail className="w-4 h-4 text-cyan-500 shrink-0" />
                <span><strong>Legal:</strong> <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-pink hover:underline">{SITE_CONFIG.email}</a></span>
              </div>
              <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-300">
                <Phone className="w-4 h-4 text-cyan-500 shrink-0" />
                <span><strong>Phone:</strong> {SITE_CONFIG.phone}</span>
              </div>
              <div className="sm:col-span-2 flex items-start space-x-3 text-slate-700 dark:text-slate-300">
                <Building2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                <span><strong>Registered Office:</strong> {SITE_CONFIG.address}</span>
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="text-center pt-6">
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="px-8 py-3.5 rounded-full text-sm font-bold text-white bg-brand-pink hover:bg-brand-pink-hover shadow-brand-glow transition-all cursor-pointer inline-flex items-center space-x-2"
            >
              <span>Ready to Start Your Project? Schedule a Discussion</span>
              <ArrowRight className="w-4 h-4" />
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
