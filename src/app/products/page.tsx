"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import LegalModal, { LegalType } from "@/components/LegalModal";
import { PRODUCTS, SITE_CONFIG } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  X
} from "lucide-react";

// Real production screenshot catalogs for each software product
const PRODUCT_GALLERIES: Record<string, { title: string; image: string; tag: string }[]> = {
  "webiz-square-one": [
    { title: "Executive Operations Dashboard", image: "/products/02_Executive_Dashboard.png", tag: "Real-Time Telemetry" },
    { title: "CRM & Inquiries Sales Pipeline", image: "/products/03_CRM_Leads_Pipeline.png", tag: "Pipeline Engine" },
    { title: "Commercial Quotations & Revisions", image: "/products/04_Commercial_Sales_Quotations.png", tag: "Quotation Manager" },
    { title: "Contracted Sales Orders & Fulfillment", image: "/products/05_Commercial_Sales_Orders.png", tag: "Order Dispatch" },
    { title: "GST-Compliant Tax Invoice Printout", image: "/products/08_Tax_Invoice_Print_Document.png", tag: "GST Audit Ready" },
    { title: "Multi-Warehouse Inventory Master", image: "/products/13_Inventory_Master.png", tag: "Stock & Bins" },
    { title: "Centralized Reports & Financials Hub", image: "/products/16_Reports_Hub.png", tag: "P&L Analytics" },
  ],
  "bachat-gat-online": [
    { title: "Cloud SHG Portal & Hero Showcase", image: "/products/01_Hero_Landing_Page.png", tag: "Public SaaS Portal" },
    { title: "Admin Management & Sabha Dashboard", image: "/products/08_Admin_Dashboard.png", tag: "SHG Operations" },
    { title: "Member Directory & Digital Passbooks", image: "/products/09_Admin_Members_Management.png", tag: "Passbooks" },
    { title: "Monthly Sabha & Attendance Logs", image: "/products/10_Admin_Meetings_Sabha.png", tag: "Meeting Minutes" },
    { title: "Micro-Loan Disbursement & EMIs", image: "/products/11_Admin_Loans_Module.png", tag: "Interest Schedules" },
    { title: "Audit-Ready Financial Balance Sheet", image: "/products/12_Admin_Financial_Reports.png", tag: "Compliance" },
    { title: "Self-Service Pricing & Subscription Tiers", image: "/products/04_Pricing_Plans_Free_Tier.png", tag: "Free Tier Available" },
  ],
};

export default function ProductsPage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string | undefined>(undefined);
  const [activeLegalType, setActiveLegalType] = useState<LegalType>(null);
  
  // Active screenshot index per product
  const [activeScreenIndex, setActiveScreenIndex] = useState<Record<string, number>>({
    "webiz-square-one": 0,
    "bachat-gat-online": 0,
  });

  // Modal lightbox image
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string } | null>(null);

  const { products, globals } = useSiteContent();
  const displayProducts = products && products.length > 0 ? products : PRODUCTS;

  const handleOpenQuoteModal = (productName?: string) => {
    setPrefilledService(productName ? `Product Demo: ${productName}` : "Product Demo");
    setQuoteModalOpen(true);
  };

  const handleSelectScreenshot = (productId: string, index: number) => {
    setActiveScreenIndex(prev => ({
      ...prev,
      [productId]: index,
    }));
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07070b] dark:text-slate-100 flex flex-col selection:bg-brand-pink selection:text-white transition-colors duration-300">
      <Navbar onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Hero Header */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-rose-50/30 to-slate-50 dark:from-[#0e0e18] dark:to-[#07070b] border-b border-slate-200/80 dark:border-white/[0.06] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-6">
            <Sparkles className="w-4 h-4 text-brand-pink" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Proprietary SaaS Ecosystems
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
            Engineered Software Products <br />
            <span className="gradient-text">Built for Indian & Global Scale</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Explore our battle-tested SaaS applications powering thousands of enterprise operations, multi-warehouse supply chains, and grassroots microfinance platforms.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full glass-panel border border-slate-200 dark:border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>100% Production Ready</span>
            </div>
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full glass-panel border border-slate-200 dark:border-white/10">
              <ShieldCheck className="w-4 h-4 text-cyan-500" />
              <span>Multi-Tenant & Isolated DB</span>
            </div>
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full glass-panel border border-slate-200 dark:border-white/10">
              <Zap className="w-4 h-4 text-brand-pink" />
              <span>Instant Cloud Provisioning</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Showcase Matrix */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex-1 space-y-28">
        {displayProducts.map((prod, idx) => {
          const gallery = PRODUCT_GALLERIES[prod.id] || [];
          const currentIndex = activeScreenIndex[prod.id] || 0;
          const currentScreen = gallery[currentIndex] || gallery[0];

          return (
            <div
              key={prod.id}
              id={prod.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Info Column (5 cols) */}
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}>
                <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-pink/10 border border-brand-pink/30 text-xs font-semibold text-brand-pink mb-4">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>{prod.badge}</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white mb-2">
                  {prod.name}
                </h2>
                <p className="text-sm font-semibold text-brand-pink mb-6">
                  {prod.tagline}
                </p>

                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                  {prod.description}
                </p>

                {/* Feature checklist */}
                <div className="space-y-3 mb-8">
                  {prod.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Live Impact Stats */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl glass-panel border border-slate-200/90 dark:border-white/[0.08] mb-8 text-center bg-white/90 dark:bg-slate-900/60 shadow-sm">
                  {prod.stats.map((st, sIdx) => (
                    <div key={sIdx}>
                      <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white font-display gradient-text-pink">
                        {st.value}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => handleOpenQuoteModal(prod.name)}
                    className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-brand-pink hover:bg-brand-pink-hover shadow-brand-glow transition-all duration-300 cursor-pointer flex items-center"
                  >
                    <span>Book Live Guided Demo</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>

                  <a
                    href={`https://wa.me/${(globals.whatsapp || SITE_CONFIG.whatsapp)}?text=Hello%20Webiz%20Square%2C%20I%20would%20like%20a%20demo%20of%20${encodeURIComponent(prod.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 glass-pill hover:bg-slate-100 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.12] transition-all"
                  >
                    WhatsApp Demo
                  </a>
                </div>
              </div>

              {/* Visual Showcase Gallery (7 cols) */}
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
                <div className="glass-panel rounded-3xl p-4 sm:p-6 border border-slate-200/90 dark:border-white/[0.12] shadow-2xl bg-white/95 dark:bg-[#0c0c16] space-y-4">
                  
                  {/* Top Bar with Screenshot Title & Fullscreen Button */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/[0.08]">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {currentScreen ? currentScreen.title : `${prod.name} Interface`}
                      </span>
                      {currentScreen?.tag && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-brand-pink/10 text-brand-pink border border-brand-pink/20">
                          {currentScreen.tag}
                        </span>
                      )}
                    </div>

                    {currentScreen && (
                      <button
                        onClick={() => setLightboxImage({ url: currentScreen.image, title: currentScreen.title })}
                        className="text-xs text-slate-500 dark:text-slate-400 hover:text-brand-pink flex items-center space-x-1 cursor-pointer transition-colors p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                        title="Expand Image"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline text-[11px]">Enlarge</span>
                      </button>
                    )}
                  </div>

                  {/* Main High-Resolution Screenshot Canvas */}
                  <div 
                    onClick={() => currentScreen && setLightboxImage({ url: currentScreen.image, title: currentScreen.title })}
                    className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-950/40 border border-slate-200/80 dark:border-white/[0.08] shadow-inner cursor-zoom-in group"
                  >
                    {currentScreen ? (
                      <Image
                        src={currentScreen.image}
                        alt={currentScreen.title}
                        fill
                        className="object-contain sm:object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        priority={idx === 0}
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-slate-400 text-xs">
                        No screenshot preview available
                      </div>
                    )}

                    {/* Hover Overlay Hint */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="px-4 py-2 rounded-xl bg-black/70 backdrop-blur-md text-white text-xs font-semibold flex items-center space-x-2 border border-white/20">
                        <Maximize2 className="w-4 h-4 text-brand-pink" />
                        <span>Click to View Full Resolution</span>
                      </div>
                    </div>
                  </div>

                  {/* Screenshot Selector Tabs */}
                  {gallery.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        Explore System Modules & Screens ({gallery.length})
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {gallery.map((screen, sIdx) => (
                          <button
                            key={sIdx}
                            onClick={() => handleSelectScreenshot(prod.id, sIdx)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer flex items-center space-x-1.5 ${
                              currentIndex === sIdx
                                ? "bg-brand-pink text-white shadow-brand-glow font-bold"
                                : "bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.06]"
                            }`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                            <span>{screen.title}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md p-4 sm:p-8 flex flex-col items-center justify-center animate-in fade-in duration-200"
        >
          <div className="w-full max-w-6xl flex items-center justify-between text-white mb-3 px-2">
            <span className="text-sm sm:text-base font-bold flex items-center">
              <Cpu className="w-4 h-4 mr-2 text-brand-pink" />
              {lightboxImage.title}
            </span>
            <button
              onClick={() => setLightboxImage(null)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl h-[80vh] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#080810]"
          >
            <Image
              src={lightboxImage.url}
              alt={lightboxImage.title}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}

      {/* Footer & Modals */}
      <Footer onOpenLegal={(type) => setActiveLegalType(type)} />
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} prefilledService={prefilledService} />
      <LegalModal type={activeLegalType} onClose={() => setActiveLegalType(null)} />
      <WhatsAppWidget />
    </main>
  );
}
