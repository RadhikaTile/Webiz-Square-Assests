"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { SITE_CONFIG, SERVICES } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";
import { 
  Sparkles, 
  ArrowRight, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  MessageSquare, 
  Send, 
  Loader2, 
  ShieldCheck 
} from "lucide-react";

export default function ContactPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const { globals, services: liveServices, saveLead } = useSiteContent();

  const activeServices = liveServices && liveServices.length > 0 ? liveServices : SERVICES;
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: activeServices[0]?.title || "Custom Website Development",
    budget: "₹50k - ₹1.5 Lakh / $1.5k",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      // 1. Immediately persist to LocalStorage admin CRM
      saveLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company || "",
        service: formData.service,
        budget: formData.budget,
        message: formData.message,
        source: "contact_page",
        status: "New",
        createdAt: new Date().toISOString(),
      });

      // 2. Also send to API endpoint
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: "contact_page",
        }),
      });

      if (!res.ok) {
        console.warn("API lead sync non-blocking warning, lead saved locally in Admin CRM.");
      }

      setSubmitted(true);
    } catch (err: any) {
      // Even if network or API fails, LocalStorage lead is safely persisted
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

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
              Direct Solutions Consultation
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Let&apos;s Engineer Your Next <br />
            <span className="gradient-text">High-Performance Build</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Have a project in mind, need an ERP audit, or want to migrate to Next.js? Speak directly with our solutions architects.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Credentials */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-4">
                Get in Touch Directly
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-8">
                We respond to all verified business inquiries within 24 business hours with a preliminary technical architecture review.
              </p>

              <div className="space-y-4">
                <a
                  href={`tel:${(globals.phone || SITE_CONFIG.phone).replace(/\s+/g, '')}`}
                  className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] hover:border-brand-pink/40 shadow-sm transition-all flex items-center space-x-4 group"
                >
                  <div className="p-3 rounded-xl bg-brand-pink/10 border border-brand-pink/20 group-hover:bg-brand-pink group-hover:text-white transition-colors text-brand-pink">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block">Direct Phone</span>
                    <strong className="text-sm sm:text-base text-slate-900 dark:text-white font-semibold">{globals.phone || SITE_CONFIG.phoneDisplay}</strong>
                  </div>
                </a>

                <a
                  href={`mailto:${globals.email || SITE_CONFIG.email}`}
                  className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] hover:border-brand-pink/40 shadow-sm transition-all flex items-center space-x-4 group"
                >
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-white transition-colors text-cyan-500">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block">Official Inquiries</span>
                    <strong className="text-sm sm:text-base text-slate-900 dark:text-white font-semibold">{globals.email || SITE_CONFIG.email}</strong>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${(globals.whatsapp || SITE_CONFIG.whatsapp).replace(/[^0-9]/g, '')}?text=Hi%20Webiz%20Square%2C%20I%20would%20like%20to%20discuss%20a%20project`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] hover:border-emerald-500/40 shadow-sm transition-all flex items-center space-x-4 group"
                >
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-white transition-colors text-emerald-500">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block">WhatsApp Instant Desk</span>
                    <strong className="text-sm sm:text-base text-emerald-600 dark:text-emerald-400 font-semibold">Chat with Engineering Team</strong>
                  </div>
                </a>

                <div className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] shadow-sm flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block">Engineering Studio</span>
                    <strong className="text-sm sm:text-base text-slate-900 dark:text-white font-semibold">{globals.address || SITE_CONFIG.address}</strong>
                  </div>
                </div>

                <div className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] shadow-sm flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-500">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block">Working Hours</span>
                    <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">{SITE_CONFIG.workingHours}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Proposal & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-[#0c0c16] shadow-2xl relative">
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Proposal Request Received!</h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md mx-auto mb-8">
                    Thank you, <strong className="text-brand-pink">{formData.name}</strong>. Our senior solutions architect is reviewing your requirements and will reach out with a detailed breakdown.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-brand-pink cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">
                      Send Us Your Project Brief
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">
                      Fill out the form below for a free technical estimation and fixed sprint quote.
                    </p>
                  </div>

                  {errorMessage && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-500">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Business Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 91729 44434"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Company / Entity Name</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Acme Global Inc."
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Service of Interest</label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#12121e] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      >
                        {activeServices.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Estimated Budget</label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#12121e] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      >
                        <option value="Under ₹50k / $600">Under ₹50k / $600</option>
                        <option value="₹50k - ₹1.5 Lakh / $1.5k">₹50k - ₹1.5 Lakh / $1.5k</option>
                        <option value="₹1.5 Lakh - ₹4 Lakh / $4k">₹1.5 Lakh - ₹4 Lakh / $4k</option>
                        <option value="₹4 Lakh+ / Enterprise">₹4 Lakh+ / Enterprise</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Project Scope & Details *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your goals, required features, timeline, and current system links..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-full text-base font-bold text-white bg-gradient-to-r from-brand-pink via-[#ff3d73] to-brand-pink hover:shadow-brand-glow transition-all duration-300 cursor-pointer flex items-center justify-center disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        <span>Transmitting Brief...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center space-x-2 text-[11px] text-slate-500 dark:text-slate-400 pt-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>256-Bit Encrypted & NDA Protected. Zero Spam.</span>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
