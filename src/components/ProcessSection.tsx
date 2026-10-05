"use client";

import React from "react";
import { 
  Sparkles, 
  Search, 
  Layers, 
  Code2, 
  CheckCircle2, 
  Rocket, 
  Clock, 
  ShieldCheck,
  Zap
} from "lucide-react";

interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  duration: string;
  icon: React.ReactNode;
  description: string;
  activities: string[];
  deliverable: string;
}

const steps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Blueprint",
    subtitle: "Strategy & Architecture",
    duration: "Week 1",
    icon: <Search className="w-5 h-5 text-brand-pink" />,
    description: "Deep dive into your business model, target audience, conversion goals, and technical requirements to create an airtight execution roadmap.",
    activities: [
      "Requirements gathering & tech scoping",
      "Database schema & API modeling",
      "Competitor gap & keyword analysis",
      "Milestone breakdown & SLA alignment"
    ],
    deliverable: "Architecture Blueprint & Technical Spec"
  },
  {
    step: "02",
    title: "UI/UX & Prototyping",
    subtitle: "Design & User Experience",
    duration: "Week 1 - 2",
    icon: <Layers className="w-5 h-5 text-cyan-500" />,
    description: "Crafting human-centered, interactive Figma wireframes and high-fidelity prototypes following modern glassmorphic aesthetics.",
    activities: [
      "User journey & wireframe mapping",
      "High-fidelity clickable Figma prototype",
      "Custom design system & design tokens",
      "Stakeholder feedback & design sign-off"
    ],
    deliverable: "Clickable Figma Prototype & Design System"
  },
  {
    step: "03",
    title: "Agile Development",
    subtitle: "Full-Stack Engineering",
    duration: "Week 2 - 4",
    icon: <Code2 className="w-5 h-5 text-emerald-500" />,
    description: "Writing clean, type-safe Next.js 15 App Router code with PostgreSQL, Supabase, and custom business logic in rapid bi-weekly sprints.",
    activities: [
      "Next.js Server Components & client UI",
      "PostgreSQL database & API integration",
      "Payment gateways & WhatsApp pipelines",
      "Bi-weekly client staging demo links"
    ],
    deliverable: "Functional Staging Build & API Suite"
  },
  {
    step: "04",
    title: "QA & Optimization",
    subtitle: "Security & Speed Audit",
    duration: "Week 4 - 5",
    icon: <ShieldCheck className="w-5 h-5 text-purple-500" />,
    description: "Rigorous automated & manual testing across 30+ device viewports, cross-browser compatibility, security hardening, and Lighthouse 95+ speed tuning.",
    activities: [
      "Core Web Vitals & LCP < 1.2s tuning",
      "Cross-browser & mobile viewport QA",
      "OWASP security & SQL injection audits",
      "Schema.org rich-snippet verification"
    ],
    deliverable: "Lighthouse 95+ Audit & Security Certificate"
  },
  {
    step: "05",
    title: "Production Launch",
    subtitle: "Deployment & Scaling",
    duration: "Week 5",
    icon: <Rocket className="w-5 h-5 text-amber-500" />,
    description: "Seamless zero-downtime deployment to Vercel edge networks, DNS routing, Google Search Console indexing, and 30-day post-launch warranty support.",
    activities: [
      "Zero-downtime edge network deployment",
      "SSL, custom domain & CDN configuration",
      "Google Analytics 4 & Meta Pixel setup",
      "30-day dedicated warranty & SLA support"
    ],
    deliverable: "Live Production App & Full Source IP"
  }
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 bg-slate-100/70 dark:bg-[#07070b] relative overflow-hidden border-t border-slate-200/80 dark:border-white/[0.06] transition-colors duration-300">
      {/* Background Decor */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 bg-brand-pink/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-4">
            <Zap className="w-3.5 h-3.5 text-brand-pink" />
            <span className="text-xs uppercase font-bold tracking-wider text-slate-800 dark:text-slate-200">
              Sprint Methodology
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Transparent, Agile & <br className="hidden sm:inline" />
            <span className="gradient-text">Predictable 5-Step Delivery</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            From raw concept to global production launch, our milestone-driven engineering process guarantees precision, speed, and zero surprises.
          </p>
        </div>

        {/* Spacious, Decongested 5-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className={`glass-panel glass-panel-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between border border-slate-200/90 dark:border-white/[0.08] relative group shadow-sm hover:shadow-xl transition-all duration-300 ${
                idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                {/* Step Top Row */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl sm:text-4xl font-display font-extrabold text-slate-300 dark:text-white/20 group-hover:text-brand-pink transition-colors">
                      {item.step}
                    </span>
                    <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-pink/10 border border-brand-pink/20 text-[11px] font-bold text-brand-pink">
                      <Clock className="w-3 h-3 text-brand-pink" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] group-hover:border-brand-pink/40 group-hover:bg-brand-pink/10 transition-colors shadow-inner">
                    {item.icon}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-brand-pink transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs font-semibold text-brand-pink uppercase tracking-wider mb-4">
                  {item.subtitle}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>

                {/* Activities Checklist */}
                <div className="space-y-2 pt-4 border-t border-slate-200/80 dark:border-white/[0.06]">
                  <span className="text-[11px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider block mb-1">
                    Key Sprint Activities:
                  </span>
                  {item.activities.map((act, aIdx) => (
                    <div key={aIdx} className="flex items-start space-x-2.5 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{act}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverable Footer */}
              <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.06] bg-slate-50/50 dark:bg-white/[0.02] -mx-7 -mb-7 sm:-mx-8 sm:-mb-8 p-5 sm:p-6 rounded-b-3xl">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                  Core Milestone Deliverable
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  {item.deliverable}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
