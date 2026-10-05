"use client";

import React, { useEffect } from "react";
import { X, ShieldCheck, FileText, Lock } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-data";

export type LegalType = "privacy" | "terms" | "security" | null;

interface LegalModalProps {
  type: LegalType;
  onClose: () => void;
}

export default function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && type) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto glass-panel rounded-3xl border border-slate-200 dark:border-white/20 bg-white dark:bg-[#0c0c16] text-slate-900 dark:text-white p-6 sm:p-10 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2.5 rounded-full bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          aria-label="Close Legal Window"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content based on type */}
        {type === "privacy" && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-3 rounded-2xl bg-brand-pink/15 text-brand-pink border border-brand-pink/30">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-brand-pink">
                  Legal Compliance
                </span>
                <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                  Privacy Policy
                </h3>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Last Updated: September 2026 • Compliant with DPDP Act (India) & Global Privacy Guidelines
            </p>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <h4 className="font-bold text-slate-900 dark:text-white text-base">1. Information Collection & Usage</h4>
              <p>
                Webiz Square Software Solutions LLP collects contact information (name, email, phone number, company name) solely to provide customized software development proposals, project deliverables, and technical consultations. We never sell or lease user data to any third-party marketing entities.
              </p>

              <h4 className="font-bold text-slate-900 dark:text-white text-base">2. Proprietary Code & Data Confidentiality</h4>
              <p>
                All proprietary client datasets, database credentials, server keys, and source code repositories managed under custom software contracts remain under strict Non-Disclosure Agreement (NDA) protections.
              </p>

              <h4 className="font-bold text-slate-900 dark:text-white text-base">3. Cookie & Analytics Tracking</h4>
              <p>
                We use privacy-centric session cookies and Google Analytics 4 telemetry to analyze user traffic flows, optimize performance, and improve page loading metrics.
              </p>

              <h4 className="font-bold text-slate-900 dark:text-white text-base">4. Contacting Data Officer</h4>
              <p>
                For data access, rectification, or deletion requests, please contact our compliance officer directly at <a href={`mailto:${SITE_CONFIG.email}`} className="text-brand-pink underline">{SITE_CONFIG.email}</a>.
              </p>
            </div>
          </div>
        )}

        {type === "terms" && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-3 rounded-2xl bg-cyan-500/15 text-cyan-500 border border-cyan-500/30">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-cyan-500">
                  Contractual Agreements
                </span>
                <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                  Terms of Service & Delivery SLAs
                </h3>
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Applicable to All Engineering Contracts & Software Deployments
            </p>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <h4 className="font-bold text-slate-900 dark:text-white text-base">1. Intellectual Property & Code Ownership</h4>
              <p>
                Upon final invoice clearance, 100% of all custom written source code, assets, UI designs, and database schemas are transferred unconditionally to the client with full commercial exploitation rights.
              </p>

              <h4 className="font-bold text-slate-900 dark:text-white text-base">2. Milestone-Driven Sprint Deliveries</h4>
              <p>
                Development proceeds in structured bi-weekly sprints with clearly defined deliverables, staging review URLs, and documented acceptance tests.
              </p>

              <h4 className="font-bold text-slate-900 dark:text-white text-base">3. Post-Launch Warranty Period</h4>
              <p>
                All custom production deployments include a complimentary 30-day bug-fix and stabilization warranty covering any regressions or defects within original project scope.
              </p>
            </div>
          </div>
        )}

        {type === "security" && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-3 rounded-2xl bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-emerald-500">
                  Infrastructure Hardening
                </span>
                <h3 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                  Security & Data Protection Standards
                </h3>
              </div>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <h4 className="font-bold text-slate-900 dark:text-white text-base">1. Zero Plugin Vulnerability Vectors</h4>
              <p>
                Unlike standard WordPress setups, Webiz Square applications are custom-engineered in Next.js 15, eliminating insecure third-party plugins.
              </p>

              <h4 className="font-bold text-slate-900 dark:text-white text-base">2. Database Isolation & Encryption</h4>
              <p>
                All client SaaS platforms utilize isolated PostgreSQL schemas with TLS 1.3 in-transit and AES-256 at-rest encryption.
              </p>

              <h4 className="font-bold text-slate-900 dark:text-white text-base">3. OWASP Top 10 Mitigation</h4>
              <p>
                Automated rate limiting via Redis, prepared SQL statements, CORS restrictions, and CSP headers are standard across all endpoints.
              </p>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full text-xs font-bold text-white bg-brand-pink hover:bg-brand-pink-hover transition-colors cursor-pointer"
          >
            I Understand & Accept
          </button>
        </div>

      </div>
    </div>
  );
}
