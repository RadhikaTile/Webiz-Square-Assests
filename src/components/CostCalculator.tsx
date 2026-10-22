"use client";

import React, { useState, useMemo } from "react";
import { 
  Calculator, 
  Sparkles, 
  Check, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  DollarSign, 
  Send 
} from "lucide-react";
import { useSiteContent } from "@/context/SiteContentContext";

interface CostCalculatorProps {
  onOpenQuoteModal: (details?: string) => void;
}

export default function CostCalculator({ onOpenQuoteModal }: CostCalculatorProps) {
  const { saveLead } = useSiteContent();
  const [serviceType, setServiceType] = useState<string>("web");
  const [scale, setScale] = useState<string>("growth");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["seo", "cms"]);
  const [timeline, setTimeline] = useState<string>("standard");
  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Dynamic pricing calculation logic
  const calculatedEstimate = useMemo(() => {
    let baseInr = 25000;
    let weeks = 2;

    // Service base
    if (serviceType === "web") {
      baseInr = 25000;
      weeks = 2;
    } else if (serviceType === "ecommerce") {
      baseInr = 45000;
      weeks = 3;
    } else if (serviceType === "erp") {
      baseInr = 85000;
      weeks = 5;
    } else if (serviceType === "mobile") {
      baseInr = 65000;
      weeks = 4;
    } else if (serviceType === "uiux") {
      baseInr = 20000;
      weeks = 2;
    } else if (serviceType === "seo") {
      baseInr = 18000;
      weeks = 2;
    }

    // Scale multiplier
    if (scale === "starter") {
      baseInr *= 1.0;
    } else if (scale === "growth") {
      baseInr *= 1.6;
      weeks += 1;
    } else if (scale === "enterprise") {
      baseInr *= 2.8;
      weeks += 3;
    }

    // Features addition
    const featureCost = selectedFeatures.length * 8000;
    const totalInr = Math.round(baseInr + featureCost);

    // Urgent speed up surcharge
    const finalInr = timeline === "urgent" ? Math.round(totalInr * 1.2) : totalInr;
    const finalWeeks = timeline === "urgent" ? Math.max(1, Math.round(weeks * 0.7)) : weeks;

    return {
      inr: finalInr.toLocaleString("en-IN"),
      usd: Math.round(finalInr / 86).toLocaleString("en-US"),
      weeks: finalWeeks
    };
  }, [serviceType, scale, selectedFeatures, timeline]);

  const toggleFeature = (fId: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(fId) ? prev.filter((id) => id !== fId) : [...prev, fId]
    );
  };

  const handleInstantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientContact) return;

    saveLead({
      name: clientName || "Estimate Prospect",
      email: clientContact.includes("@") ? clientContact : "",
      phone: !clientContact.includes("@") ? clientContact : "",
      service: `Cost Calculator: ${serviceType.toUpperCase()} (${scale})`,
      budget: `₹${calculatedEstimate.inr} / $${calculatedEstimate.usd}`,
      timeline: `${calculatedEstimate.weeks} Weeks (${timeline})`,
      message: `Selected features: ${selectedFeatures.join(", ")}`,
      source: "cost_calculator",
      status: "New",
      createdAt: new Date().toISOString(),
    });

    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: clientName || "Estimate Prospect",
        email: clientContact.includes("@") ? clientContact : "calculator-lead@webizsquare.com",
        phone: clientContact,
        service: `Calculator: ${serviceType}`,
        budget: `₹${calculatedEstimate.inr}`,
        timeline: `${calculatedEstimate.weeks} Weeks`,
        message: `Features: ${selectedFeatures.join(", ")}`,
        source: "cost_calculator",
      }),
    }).catch(() => {});

    setSubmitted(true);
  };

  return (
    <section id="calculator" className="py-24 bg-slate-50 dark:bg-[#090910] relative overflow-hidden border-t border-slate-200/80 dark:border-white/[0.06] transition-colors duration-300">
      {/* Background Accent Glows */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-brand-pink/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-4">
            <Calculator className="w-3.5 h-3.5 text-brand-pink" />
            <span className="text-xs uppercase font-bold tracking-wider text-slate-800 dark:text-slate-200">
              Interactive Investment Planner
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Transparent Pricing & <br className="hidden sm:inline" />
            <span className="gradient-text">Project Timeline Estimator</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Customize your tech scope to calculate instant approximate budgets and delivery timelines for your venture.
          </p>
        </div>

        {/* Calculator Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Scope Configurator (7 cols) */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-white/[0.08] space-y-8 bg-white/95 dark:bg-slate-900/60 shadow-xl">
            
            {/* Step 1: Service Type */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block mb-3">
                1. Select Solution Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: "web", label: "Custom Website / App" },
                  { id: "ecommerce", label: "E-Commerce Platform" },
                  { id: "erp", label: "Custom Enterprise ERP" },
                  { id: "mobile", label: "Cross-Platform App" },
                  { id: "uiux", label: "UI/UX & Branding" },
                  { id: "seo", label: "SEO & Growth Engine" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setServiceType(item.id)}
                    className={`p-3 rounded-xl text-xs font-semibold border text-left transition-all duration-200 cursor-pointer ${
                      serviceType === item.id
                        ? "bg-brand-pink text-white border-brand-pink shadow-md"
                        : "bg-slate-50 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/40"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Project Scale */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block mb-3">
                2. Select Project Scale & Complexity
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: "starter", title: "Starter / MVP", desc: "Core essentials & quick launch" },
                  { id: "growth", title: "Growth & Scale", desc: "Advanced features & integrations" },
                  { id: "enterprise", title: "Custom Enterprise", desc: "Full custom architecture & SLAs" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setScale(item.id)}
                    className={`p-3.5 rounded-xl text-left border transition-all duration-200 cursor-pointer ${
                      scale === item.id
                        ? "bg-brand-pink text-white border-brand-pink shadow-md"
                        : "bg-slate-50 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/40"
                    }`}
                  >
                    <div className="text-xs font-bold mb-1">{item.title}</div>
                    <div className={`text-[10px] line-clamp-2 ${scale === item.id ? "text-white/80" : "text-slate-500 dark:text-slate-400"}`}>{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Add-on Capabilities */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block mb-3">
                3. Choose Add-on Modules (Select multiple)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: "seo", label: "Programmatic SEO Architecture" },
                  { id: "cms", label: "Custom Headless CMS Panel" },
                  { id: "payment", label: "Payment Gateway & Automated Invoicing" },
                  { id: "whatsapp", label: "WhatsApp & SMS API Automation" },
                  { id: "analytics", label: "Advanced Bi-Dashboard Analytics" },
                  { id: "migration", label: "Legacy Database Data Migration" },
                ].map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-3 rounded-xl text-xs font-medium border text-left flex items-start space-x-2 transition-all duration-200 cursor-pointer ${
                        isChecked
                          ? "bg-brand-pink/15 text-brand-pink border-brand-pink/60 font-semibold"
                          : "bg-slate-50 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/40"
                      }`}
                    >
                      <div className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        isChecked ? "bg-brand-pink border-brand-pink text-white" : "border-slate-300 dark:border-white/20"
                      }`}>
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <span className="line-clamp-2">{feat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Speed Requirement */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block mb-3">
                4. Target Timeline Preference
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: "standard", title: "Standard Sprint Pace", desc: "Best value & thorough QA testing" },
                  { id: "urgent", title: "Fast-Track Priority (+20%)", desc: "Dedicated dual-engine sprint team" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTimeline(item.id)}
                    className={`p-3.5 rounded-xl text-left border transition-all duration-200 cursor-pointer ${
                      timeline === item.id
                        ? "bg-brand-pink text-white border-brand-pink shadow-md"
                        : "bg-slate-50 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/40"
                    }`}
                  >
                    <div className="text-xs font-bold">{item.title}</div>
                    <div className={`text-[10px] mt-0.5 ${timeline === item.id ? "text-white/80" : "text-slate-500 dark:text-slate-400"}`}>{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Live Estimate Summary & Inbound Form (5 cols) */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-white/[0.1] bg-white dark:bg-slate-900/90 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-pink/15 rounded-full blur-3xl pointer-events-none" />

            <div className="text-center pb-6 border-b border-slate-200/80 dark:border-white/[0.08]">
              <span className="text-[11px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                Estimated Project Investment
              </span>
              
              <div className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
                <span className="gradient-text-pink">₹{calculatedEstimate.inr}</span>
                <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-normal ml-2">
                  (~${calculatedEstimate.usd})
                </span>
              </div>

              <div className="mt-3 inline-flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08]">
                <Clock className="w-3.5 h-3.5 text-brand-pink" />
                <span>Estimated Delivery: ~{calculatedEstimate.weeks} Weeks</span>
              </div>
            </div>

            {/* Scope Recap */}
            <div className="py-4 space-y-2 text-xs text-slate-600 dark:text-slate-400 border-b border-slate-200/80 dark:border-white/[0.08]">
              <div className="flex justify-between">
                <span>Selected Solution:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 capitalize">{serviceType} Solution</span>
              </div>
              <div className="flex justify-between">
                <span>Project Tier:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 capitalize">{scale} Tier</span>
              </div>
              <div className="flex justify-between">
                <span>Included Add-on Modules:</span>
                <span className="font-semibold text-brand-pink">{selectedFeatures.length} Modules</span>
              </div>
            </div>

            {/* Direct Booking / Form */}
            {submitted ? (
              <div className="pt-6 text-center space-y-3 animate-in fade-in duration-300">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 dark:text-emerald-400 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">Estimate Request Received!</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Our technical architect will contact you within 2 hours with a detailed itemized breakdown and demo schedule.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInstantSubmit} className="pt-5 space-y-3.5">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Lock in this estimate & get a free milestone proposal:
                </p>

                <div>
                  <input
                    type="text"
                    required
                    placeholder="Your Name / Company"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-pink transition-colors"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    required
                    placeholder="Phone / WhatsApp or Email"
                    value={clientContact}
                    onChange={(e) => setClientContact(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-pink transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-brand-pink to-[#ff3d73] hover:shadow-brand-glow transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Request Itemized Proposal & Scope</span>
                  <Send className="w-4 h-4" />
                </button>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(`Custom Estimate for ${serviceType.toUpperCase()} (₹${calculatedEstimate.inr})`)}
                    className="text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white underline cursor-pointer"
                  >
                    Or open full bespoke questionnaire →
                  </button>
                </div>
              </form>
            )}

            {/* Bottom Trust Badge */}
            <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-center space-x-2 text-[11px] text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>100% Fixed-Price Guarantee • No Hidden Charges</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
