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
  ChevronRight, 
  Scale, 
  Building2, 
  Mail, 
  Phone,
  Sparkles,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

export default function TermsConditionsPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const { getPageBySlug } = useSiteContent();

  const page = getPageBySlug("/terms-conditions") || getPageBySlug("terms-conditions");

  const heroBadge = page?.heroBadge || "Contractual Agreements & SLAs";
  const heroHeadline = page?.heroHeadline || "Terms of Service & Engagement";
  const heroSubheadline = page?.heroSubheadline || "Last Updated: April 2026 • Governing all software development contracts, SaaS deployments, technical consultations, and digital agency engagements with Webiz Square Software Solutions LLP.";
  const heroGraphic = page?.heroGraphic;
  const heroGraphicAlt = page?.heroGraphicAlt || "Webiz Square Terms of Service Banner";
  const sections = page?.sections && page.sections.length > 0 ? page.sections : [
    {
      id: "sec-tc-1",
      title: "Scope of Services & Statements of Work (SOW)",
      subtitle: "Milestone-driven software development agreements",
      content: "All client engagements with Webiz Square Software Solutions LLP are governed by mutually agreed Statements of Work (SOW) or formal project estimates:",
      bulletPoints: [
        "Each SOW outlines deliverables, architectural milestones, technology stacks, estimated completion schedules, and cost structures.",
        "Any additions, changes in architectural scope, or out-of-scope feature requests require an approved Change Request (CR) document.",
        "Development begins strictly after receipt of the agreed initial milestone payment or deposit as defined in the commercial quotation."
      ]
    },
    {
      id: "sec-tc-2",
      title: "Intellectual Property Rights & Code Ownership",
      subtitle: "Unrestricted ownership transferred upon final milestone settlement",
      content: "We believe in transparent, client-first intellectual property transfer:",
      bulletPoints: [
        "Custom Source Code: Upon 100% full and final payment of all contractual fees, full ownership and intellectual property of custom source code developed specifically for the client transfers to the client.",
        "Third-Party Libraries: Open-source packages, third-party frameworks (e.g., Next.js, React, Tailwind CSS), and cloud services remain subject to their respective open-source or commercial vendor licenses.",
        "Proprietary Starter Engines: Webiz Square retains proprietary rights to internal starter templates, utility libraries, and reusable internal scaffolding engines."
      ]
    },
    {
      id: "sec-tc-3",
      title: "Client Responsibilities & Asset Provisioning",
      subtitle: "Collaborative partnership for timely project completion",
      content: "Timely delivery depends on reciprocal cooperation from the client:",
      bulletPoints: [
        "Providing required logos, domain registrar access, third-party API keys (e.g., payment gateways, SMS gateways), and business content promptly.",
        "Reviewing and testing milestone builds within 7 business days of delivery notification.",
        "Designating a primary technical or business contact person authorized to make approvals on behalf of the client organization."
      ]
    },
    {
      id: "sec-tc-4",
      title: "Warranty Period, Maintenance & Technical Support",
      subtitle: "Complimentary bug warranty post-deployment",
      content: "Webiz Square provides a complimentary 30-day bug-fix warranty starting from the official production go-live date:",
      bulletPoints: [
        "The warranty covers bugs, broken UI behaviors, or discrepancies strictly against agreed SOW specifications.",
        "The warranty does not cover issues resulting from client modifications to code, server provider outages, third-party API deprecations, or security breaches from compromised client credentials.",
        "Ongoing support, cloud infrastructure monitoring, and feature iteration beyond 30 days are handled via dedicated Monthly Retainer SLAs."
      ]
    },
    {
      id: "sec-tc-5",
      title: "Commercial Terms, Invoicing & Taxes",
      subtitle: "GST and statutory commercial billing standards",
      content: "All Indian domestic transactions are billed with statutory Goods and Services Tax (GST) as applicable. International payments may be settled via wire transfer or designated foreign exchange payment rails.",
      bulletPoints: [
        "Invoices are payable within 7 business days of issuance unless otherwise stipulated in the client's SOW.",
        "Late payments may cause scheduled milestone delivery dates to shift accordingly."
      ]
    },
    {
      id: "sec-tc-6",
      title: "Governing Law & Jurisdiction",
      subtitle: "Legal jurisdiction and arbitration in Maharashtra",
      content: "These Terms of Service and any separate agreements shall be governed by and construed in accordance with the laws of India. Any legal disputes arising out of or related to our services shall be subject to the exclusive jurisdiction of the competent courts in Nashik, Maharashtra, India.",
      bulletPoints: []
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
          <span className="text-brand-pink font-medium">{page?.title || "Terms & Conditions"}</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative pt-16 pb-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-rose-50/30 to-slate-50 dark:from-[#0e0e18] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-4">
          {heroBadge && (
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30">
              <Scale className="w-4 h-4 text-brand-pink" />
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

          {/* Core Principles Card */}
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

          {/* Dynamic Sections */}
          {sections.map((section, idx) => (
            <div key={section.id || idx} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center">
                <span className="w-7 h-7 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-xs font-bold mr-3 shrink-0">
                  {idx + 1}
                </span>
                <span>{section.title}</span>
              </h2>

              {section.subtitle && (
                <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 pl-10 uppercase tracking-wider">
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

          {/* Legal Entity & Contracting Details Card */}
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
