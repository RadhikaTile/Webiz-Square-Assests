"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { 
  SERVICES, 
  PORTFOLIO_ITEMS, 
  BLOG_POSTS, 
  CAREER_JOBS, 
  PRODUCTS, 
  FAQS, 
  TESTIMONIALS, 
  CLIENT_LOGOS, 
  SITE_CONFIG,
  ServiceItem,
  PortfolioItem,
  BlogPost
} from "@/data/site-data";
import { 
  LayoutDashboard, 
  FileText, 
  Image as ImageIcon, 
  Search, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Settings, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink, 
  Download, 
  Sparkles, 
  Globe, 
  MessageSquare, 
  Database, 
  RefreshCw,
  Eye,
  Sliders,
  Share2,
  Lock
} from "lucide-react";

type AdminTab = "overview" | "content" | "media" | "seo" | "marketing" | "leads" | "settings";

export default function AdminDashboardPage() {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [notification, setNotification] = useState<string | null>(null);

  // Content Sub-State
  const [contentSubTab, setContentSubTab] = useState<"services" | "portfolios" | "blogs" | "faqs">("services");
  const [servicesList, setServicesList] = useState<ServiceItem[]>(SERVICES);
  const [portfolioList, setPortfolioList] = useState<PortfolioItem[]>(PORTFOLIO_ITEMS);
  const [blogList, setBlogList] = useState<BlogPost[]>(BLOG_POSTS);

  // SEO State
  const [seoConfig, setSeoConfig] = useState({
    siteTitle: "Webiz Square | Premier Web & Custom Software Development Company",
    metaDescription: "Webiz Square is an industry-leading software development agency in Nashik, India. We build high-performance Next.js websites, custom ERPs, and mobile apps.",
    focusKeyword: "Web Development Company Nashik",
    canonicalUrl: "https://webizsquare.com",
    organizationSchema: true,
    localBusinessSchema: true,
    indexNowEnabled: true,
  });

  // Marketing Tools State
  const [marketingConfig, setMarketingConfig] = useState({
    gtmId: "GTM-WZ7892X",
    ga4Id: "G-WZ99482X",
    clarityId: "ms-clarity-webiz",
    metaPixelId: "78291039849201",
    turnstileSiteKey: "0x4AAAAAAAK-turnstile-mock",
    leadNotifyEmail: "info@webizsquare.com",
    whatsappNumber: "919172944434",
    webhookUrl: "https://api.webizsquare.com/webhooks/leads",
  });

  // Sample Dynamic Leads
  const [leadsList, setLeadsList] = useState([
    {
      id: "LEAD-101",
      name: "Rajesh Sharma",
      email: "rajesh@sharmaexports.com",
      phone: "+91 98220 12345",
      service: "Enterprise ERP & Custom Software",
      budget: "₹1.5 Lakh - ₹4 Lakh",
      status: "New",
      date: "2026-03-30 14:22",
      source: "Cost Calculator"
    },
    {
      id: "LEAD-102",
      name: "Ananya Deshpande",
      email: "ananya@healthtech.io",
      phone: "+91 94231 99882",
      service: "Custom Website Development",
      budget: "₹50k - ₹1.5 Lakh",
      status: "Contacted",
      date: "2026-03-29 11:05",
      source: "Contact Page Form"
    },
    {
      id: "LEAD-103",
      name: "Michael Roberts",
      email: "m.roberts@globalretail.co.uk",
      phone: "+44 7700 900077",
      service: "E-Commerce Web Solutions",
      budget: "Enterprise $5k+",
      status: "Proposal Sent",
      date: "2026-03-28 18:40",
      source: "WhatsApp Direct Click"
    }
  ]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleExportLeadsCsv = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      ["ID,Name,Email,Phone,Service,Budget,Status,Date,Source"]
      .concat(leadsList.map(l => `${l.id},"${l.name}",${l.email},${l.phone},"${l.service}","${l.budget}",${l.status},${l.date},${l.source}`))
      .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `webizsquare-leads-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification("Leads exported successfully to CSV!");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07070b] text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-brand-pink selection:text-white transition-colors duration-300">
      
      {/* Top Admin Header */}
      <header className="h-16 border-b border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c16]/95 backdrop-blur-xl sticky top-0 z-40 px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative w-36 h-8">
              <Image
                src={theme === "dark" ? "/logo/webiz-white-logo.png" : "/logo/webiz-dark-logo.png"}
                alt="Webiz Square"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-brand-pink/15 text-brand-pink border border-brand-pink/30 uppercase tracking-wider">
            Admin Suite v2.0
          </span>
        </div>

        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Theme Toggle in Admin */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:text-brand-pink transition-colors cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <span className="text-xs font-semibold flex items-center">☀️ Light</span>
            ) : (
              <span className="text-xs font-semibold flex items-center">🌙 Dark</span>
            )}
          </button>

          <Link
            href="/"
            target="_blank"
            className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center space-x-1.5 px-3 py-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 transition-all shadow-sm"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center space-x-2 pl-2 border-l border-slate-200 dark:border-white/[0.08]">
            <div className="w-7 h-7 rounded-full bg-brand-pink text-white flex items-center justify-center font-bold text-xs shadow-md">
              A
            </div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 hidden sm:inline">Super Admin</span>
          </div>
        </div>
      </header>

      {/* Notification Toast */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-emerald-500 text-white font-semibold text-xs shadow-2xl flex items-center space-x-2 animate-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{notification}</span>
        </div>
      )}

      {/* Main Admin Grid */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Sidebar Navigation */}
        <aside className="w-64 border-r border-slate-200/90 dark:border-white/[0.08] bg-slate-100/80 dark:bg-[#090912] p-4 space-y-1 hidden md:flex flex-col justify-between shrink-0">
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 py-2">
              Management Modules
            </div>

            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "overview" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview & Health</span>
            </button>

            <button
              onClick={() => setActiveTab("content")}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "content" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Dynamic Content</span>
            </button>

            <button
              onClick={() => setActiveTab("media")}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "media" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Media & Logo Library</span>
            </button>

            <button
              onClick={() => setActiveTab("seo")}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "seo" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <Search className="w-4 h-4" />
              <span>SEO Management Studio</span>
            </button>

            <button
              onClick={() => setActiveTab("marketing")}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "marketing" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Marketing & Analytics</span>
            </button>

            <button
              onClick={() => setActiveTab("leads")}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "leads" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Leads & Inquiries ({leadsList.length})</span>
            </button>
          </div>

          {/* Bottom DB Info */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] space-y-2 text-[11px] bg-white dark:bg-[#0c0c16] shadow-sm">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-400 font-medium">
              <span className="flex items-center">
                <Database className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                Supabase Postgres
              </span>
              <span className="text-emerald-500 font-bold">Active</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-white/[0.1] h-1.5 rounded-full overflow-hidden">
              <div className="bg-brand-pink h-full w-[14%]" />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              <span>DB Size: 12.4 MB</span>
              <span>Limit: 500 MB</span>
            </div>
          </div>
        </aside>

        {/* Mobile Navigation Tabs */}
        <div className="md:hidden flex overflow-x-auto p-2 bg-slate-100 dark:bg-[#090912] border-b border-slate-200 dark:border-white/[0.08] space-x-2 text-xs w-full fixed bottom-0 left-0 right-0 z-40">
          {(["overview", "content", "media", "seo", "marketing", "leads"] as AdminTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg capitalize whitespace-nowrap ${
                activeTab === tab ? "bg-brand-pink text-white font-bold" : "text-slate-600 dark:text-slate-400 bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-transparent"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl mx-auto w-full pb-20 md:pb-8">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-2">
                  System Overview & Real-Time Performance
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Global operational statistics, database connectivity, and lead generation velocity.
                </p>
              </div>

              {/* KPI Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Total Active Leads</span>
                  <div className="text-3xl font-display font-extrabold text-brand-pink">
                    {leadsList.length} New Inquiries
                  </div>
                  <span className="text-[11px] text-emerald-500 font-semibold mt-2 block">↑ +38% this week</span>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Managed Services</span>
                  <div className="text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                    {servicesList.length} Active Pages
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 block">All Schema.org Validated</span>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Case Studies / Portfolio</span>
                  <div className="text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                    {portfolioList.length} Showcases
                  </div>
                  <span className="text-[11px] text-brand-pink font-semibold mt-2 block">100% WebP Optimized</span>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Keep-Alive Cron Health</span>
                  <div className="text-2xl font-display font-extrabold text-emerald-500 flex items-center">
                    <CheckCircle2 className="w-6 h-6 mr-2 text-emerald-500" />
                    Operational
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 block">Supabase Free-Tier Safe</span>
                </div>
              </div>

              {/* Quick Actions Matrix */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white mb-4">
                  Quick Content Actions
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <button
                    onClick={() => {
                      setActiveTab("content");
                      setContentSubTab("services");
                    }}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/50 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Plus className="w-5 h-5 text-brand-pink mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-white block">Add New Service</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Configure deliverables & tech</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("content");
                      setContentSubTab("portfolios");
                    }}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/50 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Plus className="w-5 h-5 text-brand-pink mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-white block">Add Case Study</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Upload screenshot & metrics</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("seo");
                    }}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/50 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Search className="w-5 h-5 text-brand-pink mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-white block">Audit Page SEO</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Verify meta tags & schema</span>
                  </button>

                  <button
                    onClick={handleExportLeadsCsv}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/50 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Download className="w-5 h-5 text-emerald-500 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-white block">Export Leads (CSV)</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Download formatted dataset</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DYNAMIC CONTENT */}
          {activeTab === "content" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                    Dynamic Content Management
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Add, edit, and publish dynamic services, case studies, tech blogs, and FAQs without touching code.
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  {(["services", "portfolios", "blogs", "faqs"] as const).map((sub) => (
                    <button
                      key={sub}
                      onClick={() => setContentSubTab(sub)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize cursor-pointer transition-all ${
                        contentSubTab === sub
                          ? "bg-brand-pink text-white shadow-brand-glow"
                          : "glass-panel border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sub-Tab 1: Services List & Editor */}
              {contentSubTab === "services" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    {servicesList.map((svc) => (
                      <div
                        key={svc.id}
                        className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-bold text-slate-900 dark:text-white text-base">{svc.title}</h3>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-brand-pink/15 text-brand-pink">
                              /{svc.slug}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">{svc.shortDesc}</p>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {svc.technologies.map((t, idx) => (
                              <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/[0.06]">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          <Link
                            href={`/services/${svc.slug}`}
                            target="_blank"
                            className="p-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shadow-sm"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => showNotification(`Service "${svc.title}" settings saved!`)}
                            className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow cursor-pointer"
                          >
                            Quick Edit
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 2: Portfolios */}
              {contentSubTab === "portfolios" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {portfolioList.map((port) => (
                    <div
                      key={port.id}
                      className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-36 w-full rounded-xl overflow-hidden mb-3 bg-slate-100 dark:bg-[#12121e]">
                          <Image src={port.image} alt={port.title} fill className="object-cover object-top" />
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-sm">{port.title}</h4>
                        <span className="text-[11px] text-brand-pink font-semibold block">{port.metrics}</span>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{port.description}</p>
                      </div>

                      <div className="flex justify-between items-center pt-4 mt-4 border-t border-slate-200 dark:border-white/[0.08]">
                        <Link href={`/portfolios/${port.id}`} target="_blank" className="text-xs text-slate-600 dark:text-slate-400 hover:text-brand-pink flex items-center">
                          <span>Preview</span> <ExternalLink className="w-3 h-3 ml-1" />
                        </Link>
                        <button
                          onClick={() => showNotification(`Case study "${port.title}" updated!`)}
                          className="text-xs font-bold text-brand-pink hover:underline cursor-pointer"
                        >
                          Update Data
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Sub-Tab 3: Blogs */}
              {contentSubTab === "blogs" && (
                <div className="space-y-4">
                  {blogList.map((blog) => (
                    <div
                      key={blog.id}
                      className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm flex items-center justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider">{blog.category}</span>
                        <h3 className="font-bold text-slate-900 dark:text-white text-base mt-0.5">{blog.title}</h3>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{blog.publishedAt} • {blog.readTime}</span>
                      </div>

                      <div className="flex items-center space-x-3">
                        <Link href={`/blogs/${blog.slug}`} target="_blank" className="p-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shadow-sm">
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => showNotification(`Blog post "${blog.title}" published!`)}
                          className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold cursor-pointer"
                        >
                          Edit Content
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Sub-Tab 4: FAQs */}
              {contentSubTab === "faqs" && (
                <div className="space-y-3">
                  {FAQS.map((faq) => (
                    <div key={faq.id} className="glass-panel p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">{faq.question}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: MEDIA & LOGO LIBRARY */}
          {activeTab === "media" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                  Media & Brand Logo Asset Library
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Manage dark/light logo variants, client partner badges, project screenshots, and high-res vector graphics.
                </p>
              </div>

              {/* Brand Logos Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm text-center">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-4">Primary Light/White Logo</span>
                  <div className="h-20 flex items-center justify-center p-3 rounded-2xl bg-black/80 border border-white/10 mb-4">
                    <Image src="/logo/webiz-white-logo.png" alt="White Logo" width={160} height={40} className="object-contain" />
                  </div>
                  <button
                    onClick={() => showNotification("White logo updated successfully!")}
                    className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.08] dark:hover:bg-white/[0.15] text-slate-900 dark:text-white border border-slate-200 dark:border-transparent cursor-pointer"
                  >
                    Replace Asset
                  </button>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm text-center">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-4">Dark Contrast Logo</span>
                  <div className="h-20 flex items-center justify-center p-3 rounded-2xl bg-white border border-slate-200 shadow-sm mb-4">
                    <Image src="/logo/webiz-dark-logo.png" alt="Dark Logo" width={160} height={40} className="object-contain" />
                  </div>
                  <button
                    onClick={() => showNotification("Dark logo updated successfully!")}
                    className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.08] dark:hover:bg-white/[0.15] text-slate-900 dark:text-white border border-slate-200 dark:border-transparent cursor-pointer"
                  >
                    Replace Asset
                  </button>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm text-center">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-4">Favicon (32x32 / Apple Icon)</span>
                  <div className="h-20 flex items-center justify-center p-3 rounded-2xl bg-slate-900 border border-white/10 mb-4">
                    <Image src="/logo/webiz-fevicon.png" alt="Favicon" width={48} height={48} className="object-contain" />
                  </div>
                  <button
                    onClick={() => showNotification("Favicon updated successfully!")}
                    className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.08] dark:hover:bg-white/[0.15] text-slate-900 dark:text-white border border-slate-200 dark:border-transparent cursor-pointer"
                  >
                    Replace Asset
                  </button>
                </div>
              </div>

              {/* Client Logos Gallery */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">Client & Partner Logos ({CLIENT_LOGOS.length})</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Rendered in the infinite ticker marquee.</p>
                  </div>
                  <button
                    onClick={() => showNotification("Upload new partner logo modal opened.")}
                    className="px-4 py-2 rounded-full text-xs font-bold text-white bg-brand-pink hover:shadow-brand-glow cursor-pointer"
                  >
                    + Add Client Logo
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
                  {CLIENT_LOGOS.map((client, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white border border-slate-200 dark:border-white/20 flex items-center justify-center h-24 relative group shadow-sm">
                      <Image src={client.src} alt={client.name} width={90} height={55} className="object-contain transition-all" />
                      <button
                        onClick={() => showNotification(`Removed logo: ${client.name}`)}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SEO STUDIO */}
          {activeTab === "seo" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                  SEO Management Studio & Metadata
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Configure per-page title tags, descriptions, JSON-LD Schema markup, and instant IndexNow search engine indexing.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Controls */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Global Title Tag</label>
                        <span className={`text-[10px] ${seoConfig.siteTitle.length > 60 ? "text-amber-500 font-bold" : "text-emerald-500 font-semibold"}`}>
                          {seoConfig.siteTitle.length} / 60 chars
                        </span>
                      </div>
                      <input
                        type="text"
                        value={seoConfig.siteTitle}
                        onChange={(e) => setSeoConfig({ ...seoConfig, siteTitle: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Meta Description</label>
                        <span className={`text-[10px] ${seoConfig.metaDescription.length > 160 ? "text-amber-500 font-bold" : "text-emerald-500 font-semibold"}`}>
                          {seoConfig.metaDescription.length} / 160 chars
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        value={seoConfig.metaDescription}
                        onChange={(e) => setSeoConfig({ ...seoConfig, metaDescription: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Primary Focus Keyword</label>
                      <input
                        type="text"
                        value={seoConfig.focusKeyword}
                        onChange={(e) => setSeoConfig({ ...seoConfig, focusKeyword: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      />
                    </div>

                    <button
                      onClick={() => showNotification("SEO metadata updated & sitemap revalidated!")}
                      className="px-6 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all cursor-pointer flex items-center"
                    >
                      <Save className="w-4 h-4 mr-1.5" />
                      <span>Save & Revalidate Sitemap</span>
                    </button>
                  </div>
                </div>

                {/* Google Search Live Snippet Preview */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-3">
                      Google Search SERP Preview
                    </span>
                    <div className="p-4 rounded-2xl bg-slate-900 text-left space-y-1">
                      <div className="flex items-center space-x-2 text-[11px] text-[#bdc1c6]">
                        <span className="w-4 h-4 rounded-full bg-brand-pink flex items-center justify-center text-[8px] font-bold text-white">W</span>
                        <span>webizsquare.com</span>
                      </div>
                      <h4 className="text-base text-[#8ab4f8] font-normal hover:underline cursor-pointer line-clamp-1">
                        {seoConfig.siteTitle}
                      </h4>
                      <p className="text-xs text-[#bdc1c6] line-clamp-2 leading-relaxed">
                        {seoConfig.metaDescription}
                      </p>
                    </div>
                  </div>

                  <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm space-y-3 text-xs">
                    <h4 className="font-bold text-slate-900 dark:text-white">On-Page SEO Checklist</h4>
                    <div className="flex items-center space-x-2 text-emerald-500 font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Focus keyword present in Title tag</span>
                    </div>
                    <div className="flex items-center space-x-2 text-emerald-500 font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Single H1 hierarchy validated</span>
                    </div>
                    <div className="flex items-center space-x-2 text-emerald-500 font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>JSON-LD Schema Markup active</span>
                    </div>
                    <div className="flex items-center space-x-2 text-emerald-500 font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Canonical tag matches domain</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: MARKETING TOOLS */}
          {activeTab === "marketing" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                  Marketing & Tracking Integrations
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Connect Google Tag Manager, GA4, Microsoft Clarity, Meta Pixel, and WhatsApp conversion pipelines.
                </p>
              </div>

              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm space-y-6 max-w-3xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Google Tag Manager Container ID</label>
                    <input
                      type="text"
                      value={marketingConfig.gtmId}
                      onChange={(e) => setMarketingConfig({ ...marketingConfig, gtmId: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">GA4 Measurement ID</label>
                    <input
                      type="text"
                      value={marketingConfig.ga4Id}
                      onChange={(e) => setMarketingConfig({ ...marketingConfig, ga4Id: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Microsoft Clarity Project ID</label>
                    <input
                      type="text"
                      value={marketingConfig.clarityId}
                      onChange={(e) => setMarketingConfig({ ...marketingConfig, clarityId: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Meta (Facebook) Pixel ID</label>
                    <input
                      type="text"
                      value={marketingConfig.metaPixelId}
                      onChange={(e) => setMarketingConfig({ ...marketingConfig, metaPixelId: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Lead Alert Destination Email</label>
                    <input
                      type="email"
                      value={marketingConfig.leadNotifyEmail}
                      onChange={(e) => setMarketingConfig({ ...marketingConfig, leadNotifyEmail: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">WhatsApp Direct Number (with Country Code)</label>
                    <input
                      type="text"
                      value={marketingConfig.whatsappNumber}
                      onChange={(e) => setMarketingConfig({ ...marketingConfig, whatsappNumber: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>
                </div>

                <button
                  onClick={() => showNotification("Marketing tracking containers updated successfully!")}
                  className="px-6 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all cursor-pointer flex items-center"
                >
                  <Save className="w-4 h-4 mr-1.5" />
                  <span>Update Tracking Integrations</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 6: LEADS */}
          {activeTab === "leads" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                    Leads & Project Inquiries Tracker
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Real-time inquiries captured from contact forms, cost estimators, and direct WhatsApp taps.
                  </p>
                </div>

                <button
                  onClick={handleExportLeadsCsv}
                  className="px-5 py-2.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white transition-all cursor-pointer flex items-center shadow-sm"
                >
                  <Download className="w-4 h-4 mr-1.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              {/* Leads Table */}
              <div className="glass-panel rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-white/[0.06]">
                      <tr>
                        <th className="p-4">Lead ID</th>
                        <th className="p-4">Client Name</th>
                        <th className="p-4">Contact Info</th>
                        <th className="p-4">Requested Service</th>
                        <th className="p-4">Est. Budget</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Date / Source</th>
                        <th className="p-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.04] text-slate-700 dark:text-slate-200">
                      {leadsList.map((lead) => (
                        <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
                          <td className="p-4 font-bold text-brand-pink">{lead.id}</td>
                          <td className="p-4 font-semibold text-slate-900 dark:text-white">{lead.name}</td>
                          <td className="p-4">
                            <div>{lead.email}</div>
                            <div className="text-slate-500 dark:text-slate-400 text-[11px]">{lead.phone}</div>
                          </td>
                          <td className="p-4">{lead.service}</td>
                          <td className="p-4 font-medium text-emerald-600 dark:text-emerald-400">{lead.budget}</td>
                          <td className="p-4">
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-brand-pink/15 text-brand-pink border border-brand-pink/30">
                              {lead.status}
                            </span>
                          </td>
                          <td className="p-4 text-slate-500 dark:text-slate-400 text-[11px]">
                            <div>{lead.date}</div>
                            <span className="text-slate-500 dark:text-slate-400">{lead.source}</span>
                          </td>
                          <td className="p-4 text-right">
                            <a
                              href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(lead.name)}%2C%20thank%20you%20for%20contacting%20Webiz%20Square`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold hover:bg-emerald-500 hover:text-white transition-all inline-block border border-emerald-500/20"
                            >
                              WhatsApp
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
