"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { SITE_CONFIG } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";
import { 
  ShieldCheck, 
  ChevronRight, 
  Mail, 
  Phone, 
  Building2, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from "lucide-react";

export default function PrivacyPolicyPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const { getPageBySlug } = useSiteContent();

  const page = getPageBySlug("/privacy-policy") || getPageBySlug("privacy-policy");

  const heroBadge = page?.heroBadge || "DPDP Act 2023 & GDPR Compliant";
  const heroHeadline = page?.heroHeadline || "Privacy Policy & Data Protection";
  const heroSubheadline = page?.heroSubheadline || "Last Updated: April 2026 • Webiz Square Software Solutions LLP is committed to protecting your privacy, confidential software project data, and personal information.";
  const heroGraphic = page?.heroGraphic;
  const heroGraphicAlt = page?.heroGraphicAlt || "Webiz Square Privacy & Data Protection Banner";
  const sections = page?.sections && page.sections.length > 0 ? page.sections : [
    {
      id: "sec-1",
      title: "Information We Collect",
      subtitle: "Personal, technical, and project details gathered during digital consultations",
      content: "When you interact with our website, request a consultation, or partner with us for software engineering services, we may collect the following categories of information:",
      bulletPoints: [
        "Contact Identifiers: Name, professional email address, phone number, and company name provided through our contact and quote request forms.",
        "Project Specifications: Technical requirements, architectural documentation, estimated budget, desired project timelines, and business goals.",
        "Technical & Usage Data: IP address, browser type, device information, operating system, and anonymous interaction metrics collected via Google Analytics 4.",
        "Career Applicant Data: Resumes, employment history, portfolio links, and technical assessments submitted via our Careers portal."
      ]
    },
    {
      id: "sec-2",
      title: "How We Use Your Information",
      subtitle: "Purposes of data processing under legitimate business interests",
      content: "We process collected data solely for legitimate business operations:",
      bulletPoints: [
        "Preparing tailored engineering proposals, architectural feasibility assessments, and pricing quotes.",
        "Executing client development contracts, milestone deliverables, and post-launch technical support SLAs.",
        "Administering secure access to project management portals, staging builds, and client repositories.",
        "Evaluating prospective software engineering candidates and scheduling interviews.",
        "Maintaining compliance with statutory Indian business and tax regulations (GST, TDS)."
      ]
    },
    {
      id: "sec-3",
      title: "Client Code, Credentials & Confidentiality",
      subtitle: "Strict NDA protection for source code, API keys, and databases",
      content: "All proprietary client datasets, database credentials, server keys, third-party API tokens, and source code repositories managed under custom software contracts remain under strict Non-Disclosure Agreement (NDA) protections:",
      bulletPoints: [
        "Client source code is maintained in enterprise-restricted private Git repositories with multi-factor authentication (MFA).",
        "Environment secrets and production keys are never committed to version control and are stored strictly in encrypted credential vaults.",
        "Client production databases are isolated in dedicated database schemas or virtual private clouds (VPCs)."
      ]
    },
    {
      id: "sec-4",
      title: "Cookies & Analytics Telemetry",
      subtitle: "Respecting your browsing privacy and analytics transparency",
      content: "We use privacy-conscious session cookies and Google Analytics 4 telemetry to understand user journeys, diagnose page rendering bottlenecks, and enhance user experience. You can disable cookies at any time through your browser settings without impacting your ability to browse our core service offerings.",
      bulletPoints: []
    },
    {
      id: "sec-5",
      title: "Your Data Protection Rights (DPDP Act 2023)",
      subtitle: "Statutory rights under Indian and international privacy regulations",
      content: "Under India's Digital Personal Data Protection Act (DPDP Act 2023) and applicable international standards, you have the right to:",
      bulletPoints: [
        "Right of Access: Request a copy of the personal contact details we maintain about you.",
        "Right to Rectification: Request correction of inaccurate, incomplete, or outdated information.",
        "Right to Erasure: Request permanent removal of your contact details or submitted resumes from our systems.",
        "Right to Grievance Redressal: Submit inquiries directly to our designated Data Protection Officer."
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Breadcrumb Navigation */}
      <div className="bg-slate-100 dark:bg-[#0b0b14] border-b border-slate-200/80 dark:border-white/[0.06] py-3 px-4 sm:px-6 lg:px-8 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-5xl mx-auto flex items-center space-x-2">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <span className="text-brand-pink font-medium">{page?.title || "Privacy Policy"}</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative pt-16 pb-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-rose-50/30 to-slate-50 dark:from-[#0e0e18] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-4">
          {heroBadge && (
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30">
              <ShieldCheck className="w-4 h-4 text-brand-pink" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                {heroBadge}
              </span>
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            {heroHeadline}
          </h1>

          {heroSubheadline && (
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              {heroSubheadline}
            </p>
          )}

          {/* Optional Uploaded Hero Graphic Banner */}
          {heroGraphic && (
            <div className="mt-8 max-w-3xl mx-auto rounded-3xl overflow-hidden glass-panel border border-slate-200/90 dark:border-white/[0.12] shadow-2xl p-2 relative group">
              <div className="relative w-full aspect-[21/9] sm:aspect-[2.4/1] rounded-2xl overflow-hidden bg-slate-950/40">
                <Image
                  src={heroGraphic}
                  alt={heroGraphicAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Legal Content Container */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-4xl mx-auto space-y-10">

          {/* Quick Summary Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-brand-pink/20 bg-brand-pink/[0.03] space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center">
              <Sparkles className="w-5 h-5 mr-2 text-brand-pink" />
              Summary of Our Core Commitments
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>We never sell or lease user data to third-party marketing brokers.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>All client source code and databases remain protected under strict NDA.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Encrypted transit (TLS 1.3) and secure cloud infrastructure.</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Full compliance with India's DPDP Act 2023 and global privacy frameworks.</span>
              </li>
            </ul>
          </div>

          {/* Dynamic Clauses / Sections */}
          {sections.map((section, idx) => (
            <div key={section.id || idx} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center">
                <span className="w-7 h-7 rounded-lg bg-brand-pink/15 text-brand-pink flex items-center justify-center text-xs font-bold mr-3 shrink-0">
                  {idx + 1}
                </span>
                <span>{section.title}</span>
              </h2>

              {section.subtitle && (
                <p className="text-xs font-semibold text-brand-pink pl-10 uppercase tracking-wider">
                  {section.subtitle}
                </p>
              )}

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pl-10">
                {section.content && (
                  <p className="whitespace-pre-line">{section.content}</p>
                )}
                {section.bulletPoints && section.bulletPoints.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1.5">
                    {section.bulletPoints.map((bp, bIdx) => (
                      <li key={bIdx}>{bp}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}

          {/* Section: Statutory Grievance & Contact */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c16]/90 space-y-4">
            <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white flex items-center">
              <Building2 className="w-5 h-5 mr-2 text-brand-pink" />
              Data Protection Officer & Grievance Contact
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              If you have any questions regarding this Privacy Policy or wish to exercise your data rights, please contact our compliance team:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs sm:text-sm">
              <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-300">
                <Mail className="w-4 h-4 text-brand-pink shrink-0" />
                <span><strong>Email:</strong> <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-pink hover:underline">{SITE_CONFIG.email}</a></span>
              </div>
              <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-300">
                <Phone className="w-4 h-4 text-brand-pink shrink-0" />
                <span><strong>Phone:</strong> {SITE_CONFIG.phone}</span>
              </div>
              <div className="sm:col-span-2 flex items-start space-x-3 text-slate-700 dark:text-slate-300">
                <Building2 className="w-4 h-4 text-brand-pink shrink-0 mt-0.5" />
                <span><strong>Office:</strong> {SITE_CONFIG.address}</span>
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="text-center pt-6">
            <button
              onClick={() => setQuoteModalOpen(true)}
              className="px-8 py-3.5 rounded-full text-sm font-bold text-white bg-brand-pink hover:bg-brand-pink-hover shadow-brand-glow transition-all cursor-pointer inline-flex items-center space-x-2"
            >
              <span>Have a Project Inquiry? Talk to Our Engineers</span>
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
