"use client";

import React, { useState, useEffect } from "react";
import { 
  X, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Phone, 
  Mail, 
  MessageSquare, 
  ArrowRight 
} from "lucide-react";
import { SITE_CONFIG, SERVICES } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledService?: string;
}

export default function QuoteModal({ isOpen, onClose, prefilledService }: QuoteModalProps) {
  const { saveLead, globals, services: liveServices } = useSiteContent();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(prefilledService || "Custom Website Development");
  const [budget, setBudget] = useState("₹50k – ₹1.5 Lakhs");
  const [timeline, setTimeline] = useState("2 – 4 Weeks");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setService(prefilledService);
    }
  }, [prefilledService]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 1. Immediately persist to LocalStorage admin CRM
    saveLead({
      name,
      email,
      phone,
      service,
      budget,
      timeline,
      message,
      source: "quote_modal",
      status: "New",
      createdAt: new Date().toISOString(),
    });

    // 2. Also send to API endpoint asynchronously
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        phone,
        service,
        budget,
        timeline,
        message,
        source: "quote_modal",
      }),
    }).catch(() => {});

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto glass-panel rounded-3xl border border-slate-200 dark:border-white/20 bg-white dark:bg-[#0c0c16] text-slate-900 dark:text-white p-6 sm:p-10 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          /* Submission Success State */
          <div className="py-8 text-center space-y-6 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center shadow-lg border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                Quote Request Dispatched!
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Thank you, <span className="font-semibold text-brand-pink">{name || "there"}</span>. Our lead software architect is reviewing your specifications and will respond within 2 to 4 hours with a comprehensive roadmap.
              </p>
            </div>

            {/* Instant WhatsApp alternative */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] max-w-md mx-auto text-left space-y-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                Need urgent technical scoping today?
              </span>
              <a
                href={`https://wa.me/${(globals.whatsapp || SITE_CONFIG.whatsapp).replace(/[^0-9]/g, '')}?text=Hi%20Webiz%20Square%2C%20I%20just%20submitted%20a%20quote%20request%20for%20${encodeURIComponent(service)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                Notify Tech Lead Directly on WhatsApp →
              </a>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-full text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-white/20 hover:bg-slate-100 dark:hover:bg-white/10 transition-all cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          /* Main Quote Form */
          <div>
            <div className="mb-6">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-pink/15 text-brand-pink border border-brand-pink/30 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3 h-3" />
                <span>Zero Obligation Technical Assessment</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                Request a Custom Quote & Spec
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Tell us about your venture. We’ll deliver an itemized sprint breakdown, architecture plan, and fixed budget estimate.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-pink transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-pink transition-colors"
                  />
                </div>
              </div>

              {/* Row 2: Email & Service selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rajesh@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-pink transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Primary Service Needed
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-[#121220] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink transition-colors"
                  >
                    <option value="Custom Website Development">Custom Next.js Website</option>
                    <option value="Enterprise ERP Software">Enterprise Custom ERP Software</option>
                    <option value="E-Commerce Platform">High-Converting E-Commerce</option>
                    <option value="Mobile App Development">iOS / Android Mobile App</option>
                    <option value="UI/UX & Brand Design">UI/UX Design & Branding</option>
                    <option value="SEO & Growth Marketing">SEO & Growth Marketing</option>
                    <option value="Full Digital Transformation">Complete Full-Stack Package</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Budget Tier & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Target Budget Tier
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-[#121220] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink transition-colors"
                  >
                    <option value="₹25k – ₹50k">₹25,000 – ₹50,000 (Starter / MVP)</option>
                    <option value="₹50k – ₹1.5 Lakhs">₹50,000 – ₹1,50,000 (Growth / Scale)</option>
                    <option value="₹1.5 Lakhs – ₹3.5 Lakhs">₹1,50,000 – ₹3,50,000 (Advanced / Custom)</option>
                    <option value="₹3.5 Lakhs+">₹3,50,000+ (Enterprise Multi-Module)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Target Launch Timeline
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-[#121220] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink transition-colors"
                  >
                    <option value="Immediate (< 2 Weeks)">Immediate (&lt; 2 Weeks Fast-Track)</option>
                    <option value="2 – 4 Weeks">2 – 4 Weeks (Standard Sprint)</option>
                    <option value="1 – 2 Months">1 – 2 Months (Complex Architecture)</option>
                    <option value="Flexible / Ongoing">Flexible / Ongoing Retainer</option>
                  </select>
                </div>
              </div>

              {/* Message / Scope */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Project Brief & Core Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="Share details regarding features, target audience, reference sites, or existing challenges..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-50 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-pink transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-brand-pink via-[#ff3d73] to-brand-pink hover:shadow-brand-glow transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <span>Processing Submission...</span>
                  ) : (
                    <>
                      <span>Submit Request for Free Technical Proposal</span>
                      <Send className="w-4 h-4 ml-1.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Privacy and SLA note */}
              <div className="pt-3 flex items-center justify-center space-x-2 text-[11px] text-slate-500 dark:text-slate-400 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                <span>NDA & 100% Data Confidentiality Protected • Direct Architect Response</span>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
