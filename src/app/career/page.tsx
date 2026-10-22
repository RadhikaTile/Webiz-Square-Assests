"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { CAREER_JOBS, SITE_CONFIG } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";
import { 
  Sparkles, 
  ArrowRight, 
  MapPin, 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  Upload, 
  Heart, 
  Zap, 
  Laptop, 
  TrendingUp,
  X
} from "lucide-react";

export default function CareerPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState(false);

  const { jobs: liveJobs, saveApplication } = useSiteContent();
  const activeJobs = liveJobs && liveJobs.length > 0 ? liveJobs : CAREER_JOBS;

  const [applicantForm, setApplicantForm] = useState({
    name: "",
    email: "",
    phone: "",
    portfolioUrl: "",
    coverNote: "",
  });

  const handleApplyClick = (jobTitle: string) => {
    setSelectedJob(jobTitle);
    setApplyModalOpen(true);
    setApplicationSuccess(false);
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    saveApplication({
      jobTitle: selectedJob || "General Application",
      name: applicantForm.name,
      email: applicantForm.email,
      phone: applicantForm.phone,
      portfolioUrl: applicantForm.portfolioUrl,
      coverNote: applicantForm.coverNote,
      status: "New",
      appliedAt: new Date().toISOString(),
    });
    setApplicationSuccess(true);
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
              Careers at Webiz Square
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Build the Future of Code. <br />
            <span className="gradient-text">Grow With High-Velocity Engineers.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
            We are looking for visionary software engineers, creative UI/UX designers, and growth strategists passionate about building world-class digital products.
          </p>
        </div>
      </section>

      {/* Engineering Culture Perks */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-3">
            Why You&apos;ll Love Building at Webiz Square
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm">
            We value clean architecture, continuous experimentation, and rewarding high craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div className="glass-panel p-6 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] shadow-sm">
            <Laptop className="w-6 h-6 text-brand-pink mb-4" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Modern Tech Stack</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Zero legacy PHP or monolithic spaghetti. Work daily with Next.js 15, TypeScript, and Supabase.</p>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] shadow-sm">
            <TrendingUp className="w-6 h-6 text-emerald-500 mb-4" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Accelerated Growth</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Rapid promotion cycles, annual equity options, and leadership on global accounts.</p>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] shadow-sm">
            <Zap className="w-6 h-6 text-amber-500 mb-4" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Hybrid Flexibility</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Flexible hours, ergonomic studio workstations in Nashik, and remote work privileges.</p>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] shadow-sm">
            <Heart className="w-6 h-6 text-cyan-500 mb-4" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Learning Allowance</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Annual sponsored budget for technical certifications, design books, and developer tooling.</p>
          </div>
        </div>

        {/* Current Open Positions */}
        <div className="pt-10 border-t border-slate-200/90 dark:border-white/[0.08]">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-2">
                Open Career Opportunities ({activeJobs.length})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Explore open positions across our engineering, design, and marketing teams.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {activeJobs.map((job) => (
              <div
                key={job.id}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] hover:border-brand-pink/40 shadow-sm transition-all duration-300 group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200/80 dark:border-white/[0.06]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full bg-brand-pink/10 border border-brand-pink/30 text-xs font-semibold text-brand-pink">
                        {job.department}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-xs text-slate-700 dark:text-slate-300">
                        {job.type}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white group-hover:text-brand-pink transition-colors">
                      {job.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 text-brand-pink mr-1" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 text-slate-400 mr-1" />
                      <span>{job.experience}</span>
                    </div>

                    <button
                      onClick={() => handleApplyClick(job.title)}
                      className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-brand-pink hover:shadow-brand-glow transition-all duration-200 cursor-pointer ml-auto sm:ml-0"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>

                <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wider text-xs">Core Responsibilities:</h4>
                    <ul className="space-y-1.5">
                      {job.responsibilities.map((r, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-pink shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wider text-xs">Requirements & Tech:</h4>
                    <ul className="space-y-1.5">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="glass-panel w-full max-w-lg p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-[#0c0c16] shadow-2xl relative">
            <button
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-800 dark:hover:text-white bg-slate-100 dark:bg-white/[0.05]"
            >
              <X className="w-5 h-5" />
            </button>

            {applicationSuccess ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Application Received!</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                  Thank you for applying for the <strong className="text-brand-pink">{selectedJob}</strong> role. Our hiring team will review your profile and reach out within 48 hours.
                </p>
                <button
                  onClick={() => setApplyModalOpen(false)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-brand-pink"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white mb-1">
                  Apply for Role
                </h3>
                <p className="text-xs text-brand-pink font-semibold mb-6">
                  {selectedJob}
                </p>

                <form onSubmit={handleSubmitApplication} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={applicantForm.name}
                      onChange={(e) => setApplicantForm({ ...applicantForm, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email *</label>
                      <input
                        type="email"
                        required
                        value={applicantForm.email}
                        onChange={(e) => setApplicantForm({ ...applicantForm, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={applicantForm.phone}
                        onChange={(e) => setApplicantForm({ ...applicantForm, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Portfolio / GitHub / LinkedIn URL *</label>
                    <input
                      type="url"
                      required
                      value={applicantForm.portfolioUrl}
                      onChange={(e) => setApplicantForm({ ...applicantForm, portfolioUrl: e.target.value })}
                      placeholder="https://github.com/yourhandle"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Why do you want to join Webiz Square?</label>
                    <textarea
                      rows={3}
                      value={applicantForm.coverNote}
                      onChange={(e) => setApplicantForm({ ...applicantForm, coverNote: e.target.value })}
                      placeholder="Tell us about your proudest technical build or design project..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full text-sm font-bold text-white bg-brand-pink hover:shadow-brand-glow transition-all duration-200 cursor-pointer"
                  >
                    Submit Application
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
