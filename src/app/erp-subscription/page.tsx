"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { SITE_CONFIG } from "@/data/site-data";
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Cpu, 
  Zap, 
  Server, 
  Building2, 
  Users,
  HelpCircle
} from "lucide-react";

export default function ErpSubscriptionPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  const plans = [
    {
      name: "Starter Business ERP",
      desc: "For growing single-branch businesses needing automated billing, stock tracking, and accounting.",
      priceAnnual: "₹2,499",
      priceMonthly: "₹3,199",
      badge: "Best for SMEs",
      features: [
        "Single Branch / Warehouse",
        "Up to 5 User Accounts with RBAC",
        "GST Invoicing & Auto Tax Computation",
        "Real-time Inventory & Low-Stock Alerts",
        "Daily Cloud Encrypted Backup",
        "Standard Email & WhatsApp Support"
      ]
    },
    {
      name: "Enterprise Multi-Branch",
      desc: "For multi-location manufacturing, distribution, and wholesale enterprises requiring full automation.",
      priceAnnual: "₹5,999",
      priceMonthly: "₹7,499",
      badge: "Most Popular",
      popular: true,
      features: [
        "Unlimited Branches & Multi-Warehouses",
        "Unlimited Staff Accounts & Granular Permissions",
        "Automated e-Way Bill & e-Invoicing API",
        "Barcode & QR Code Scanner Integration",
        "Advanced P&L, Balance Sheet, and Forecasting",
        "Priority 24/7 Dedicated Account Manager",
        "Custom API Integrations & Webhooks"
      ]
    },
    {
      name: "Bespoke Self-Hosted / On-Premise",
      desc: "For large industrial organizations requiring dedicated cloud hosting, custom source code, and custom modules.",
      priceAnnual: "Custom",
      priceMonthly: "Custom",
      badge: "Full Ownership",
      features: [
        "100% Source Code & Database Ownership",
        "Dedicated Cloud or On-Premise Server Deployment",
        "Tailor-Made Proprietary Industry Modules",
        "Custom ERP Legacy Data Migration",
        "Strict SLA & Annual Maintenance Agreement",
        "Enterprise Penetration Testing Certified"
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#07070b] text-slate-900 dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white">
      <Navbar onOpenQuoteModal={() => setQuoteModalOpen(true)} />

      {/* Hero Header */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 to-slate-50 dark:from-[#0e0e18] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
            <Sparkles className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              Webiz Square One ERP Pricing
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Transparent ERP Plans. <br />
            <span className="gradient-text">Zero Per-User Surprise Costs.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Empower your entire company without paying extortionate per-seat monthly license fees. Fixed transparent subscriptions with continuous cloud backups.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1.5 rounded-full glass-panel border border-slate-200 dark:border-white/10 bg-slate-200/60 dark:bg-white/[0.04]">
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                billingCycle === "annual" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Annual Billing (Save 20%)
            </button>
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                billingCycle === "monthly" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`glass-panel p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between relative shadow-sm ${
                plan.popular
                  ? "border-brand-pink shadow-[0_0_30px_rgba(255,89,135,0.2)] bg-gradient-to-b from-brand-pink/[0.08] to-white dark:to-transparent scale-105 z-10"
                  : "border-slate-200/90 dark:border-white/[0.08] hover:border-brand-pink/40"
              }`}
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-pink/10 border border-brand-pink/30 text-brand-pink">
                    {plan.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">{plan.desc}</p>

                <div className="mb-8 pb-6 border-b border-slate-200/80 dark:border-white/[0.08]">
                  <div className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white">
                    {billingCycle === "annual" ? plan.priceAnnual : plan.priceMonthly}
                    {plan.priceAnnual !== "Custom" && (
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-normal"> / month</span>
                    )}
                  </div>
                  {plan.priceAnnual !== "Custom" && (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
                      {billingCycle === "annual" ? "Billed annually" : "Billed monthly"}
                    </span>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8">
                  <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider">Plan Highlights:</span>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setQuoteModalOpen(true)}
                className={`w-full py-3.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  plan.popular
                    ? "bg-brand-pink text-white hover:shadow-brand-glow"
                    : "glass-pill text-slate-900 dark:text-white hover:bg-slate-200/80 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/10"
                }`}
              >
                {plan.priceAnnual === "Custom" ? "Contact Enterprise Sales" : "Start 14-Day Free Trial"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} prefilledService="ERP Subscription" />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
