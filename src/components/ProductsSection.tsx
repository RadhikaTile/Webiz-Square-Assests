"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  ShieldCheck, 
  Zap,
  Maximize2
} from "lucide-react";
import { PRODUCTS, ProductItem, SITE_CONFIG } from "@/data/site-data";
import { useSiteContent } from "@/context/SiteContentContext";

interface ProductsSectionProps {
  onOpenQuoteModal: (productName?: string) => void;
}

const PRODUCT_PREVIEWS: Record<string, { image: string; label: string }> = {
  "webiz-square-one": {
    image: "/products/02_Executive_Dashboard.png",
    label: "Webiz Square One • Executive Operations & Sales Dashboard",
  },
  "bachat-gat-online": {
    image: "/products/08_Admin_Dashboard.png",
    label: "Bachat Gat Online • SHG Executive Administration & Sabha Hub",
  },
};

export default function ProductsSection({ onOpenQuoteModal }: ProductsSectionProps) {
  const { products, globals } = useSiteContent();
  const allProducts = products && products.length > 0 ? products : PRODUCTS;

  const [selectedProduct, setSelectedProduct] = useState<string>(allProducts[0]?.id || "webiz-square-one");

  const activeProduct = allProducts.find((p) => p.id === selectedProduct) || allProducts[0];
  const preview = PRODUCT_PREVIEWS[activeProduct?.id] || {
    image: "/products/02_Executive_Dashboard.png",
    label: `${activeProduct?.name} Cloud Interface`,
  };

  return (
    <section id="products" className="py-24 bg-slate-100/70 dark:bg-[#07070b] relative overflow-hidden transition-colors duration-300 border-t border-slate-200/80 dark:border-transparent">
      {/* Glow Effects */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-brand-pink/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-accent-purple/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-pill border border-brand-pink/30 mb-4">
            <Cpu className="w-3.5 h-3.5 text-brand-pink" />
            <span className="text-xs uppercase font-bold tracking-wider text-slate-800 dark:text-slate-200">
              Proprietary SaaS Ecosystem
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Battle-Tested Software Products <br className="hidden sm:inline" />
            <span className="gradient-text">Built for Indian & Global Scale</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Engineered in-house by Webiz Square to streamline enterprise operations and community finance.
          </p>
        </div>

        {/* Product Selector Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-full glass-panel border border-slate-200/90 dark:border-white/[0.1] max-w-md w-full shadow-sm">
            {allProducts.map((prod) => (
              <button
                key={prod.id}
                onClick={() => setSelectedProduct(prod.id)}
                className={`flex-1 py-3 px-4 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  selectedProduct === prod.id
                    ? "bg-brand-pink text-white shadow-brand-glow"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {prod.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Showcase Card */}
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-slate-200/90 dark:border-white/[0.12] shadow-xl dark:shadow-2xl relative overflow-hidden bg-white/95 dark:bg-gradient-to-br dark:from-[#0e0e18]/90 dark:via-[#141424]/90 dark:to-[#0a0a10]/95">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content Column (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-pink/15 text-brand-pink border border-brand-pink/30 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{activeProduct.badge}</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
                {activeProduct.name}
              </h3>

              <p className="text-base sm:text-lg text-brand-pink font-semibold">
                {activeProduct.tagline}
              </p>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                {activeProduct.description}
              </p>

              {/* Feature Bullets */}
              <div className="space-y-3 pt-2">
                {activeProduct.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-brand-pink flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={() => onOpenQuoteModal(`Live Demo for ${activeProduct.name}`)}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-brand-pink to-[#ff3d73] hover:shadow-brand-glow transition-all duration-300 flex items-center justify-center group cursor-pointer"
                >
                  <span>Schedule Guided Demo</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <Link
                  href="/products"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white glass-pill border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-all text-center flex items-center justify-center"
                >
                  <span>View All 30+ Screens</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Real Screenshot Visual & Live Metrics (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Screenshot Preview Card */}
              <Link 
                href="/products"
                className="group relative block aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/[0.12] bg-slate-950/40 shadow-xl"
              >
                <Image
                  src={preview.image}
                  alt={preview.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
                
                {/* Overlay Badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                  <span className="text-[11px] font-bold text-emerald-400 flex items-center mb-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                    Live Cloud Deployed
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-white truncate">
                    {preview.label}
                  </p>
                </div>
              </Link>

              {/* Impact Metrics Bar */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] text-center shadow-sm">
                {activeProduct.stats.map((stat, sIdx) => (
                  <div key={sIdx} className="p-2">
                    <div className="text-lg sm:text-xl font-extrabold text-brand-pink font-display">
                      {stat.value}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust Tag */}
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-2">
                <span className="flex items-center">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 mr-1.5" />
                  Isolated Multi-Tenant Security
                </span>
                <span className="flex items-center text-brand-pink font-semibold">
                  <Zap className="w-3.5 h-3.5 mr-1" />
                  Instant Provisioning
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
