"use client";

import React, { useState } from "react";
import { ChevronDown, Sparkles, HelpCircle } from "lucide-react";
import { FAQS } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";

export default function FaqSection() {
  const { faqs: liveFaqs } = useSiteContent();
  const activeFaqs = liveFaqs && liveFaqs.length > 0 ? liveFaqs : FAQS;
  const [openFaq, setOpenFaq] = useState<string | null>(activeFaqs[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-slate-50 dark:bg-[#090910] relative overflow-hidden border-t border-slate-200/80 dark:border-white/[0.06] transition-colors duration-300">
      {/* Background Accent */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-pink/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-brand-pink" />
            <span className="text-xs uppercase font-bold tracking-wider text-slate-800 dark:text-slate-200">
              Frequently Asked Questions
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Clear Answers on Architecture, <br className="hidden sm:inline" />
            <span className="gradient-text">Timelines & Engineering</span>
          </h2>

          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            Have questions before initiating your project? Here are the most common inquiries we address.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {activeFaqs.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className={`glass-panel rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm ${
                  isOpen 
                    ? "border-brand-pink/60 bg-brand-pink/[0.03] dark:bg-white/[0.05]" 
                    : "border-slate-200/90 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full py-5 px-6 text-left flex items-center justify-between space-x-4 focus:outline-none cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-full transition-transform duration-300 flex-shrink-0 ${
                    isOpen 
                      ? "rotate-180 text-brand-pink bg-brand-pink/20" 
                      : "text-slate-400 bg-slate-100 dark:bg-white/[0.04]"
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/80 dark:border-white/[0.04] animate-in fade-in duration-200 font-normal">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Contact Prompt */}
        <div className="mt-12 text-center text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          <span>Still have questions? </span>
          <a
            href="https://wa.me/919172944434?text=Hi%20Webiz%20Square%2C%20I%20have%20a%20question%20regarding%20my%20project"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-pink font-semibold hover:underline"
          >
            Chat directly with our tech team on WhatsApp →
          </a>
        </div>

      </div>
    </section>
  );
}
