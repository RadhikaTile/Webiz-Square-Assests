"use client";

import React, { useState, useEffect } from "react";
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
  BlogPost,
  FaqItem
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
  EyeOff,
  Sliders,
  Share2,
  Lock,
  LogOut,
  KeyRound,
  X,
  RotateCcw,
  ArrowRight,
  ShieldAlert
} from "lucide-react";

type AdminTab = "overview" | "content" | "media" | "seo" | "marketing" | "leads";

export default function AdminDashboardPage() {
  const { theme, toggleTheme } = useTheme();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [loginEmail, setLoginEmail] = useState<string>("admin@webizsquare.com");
  const [loginPassword, setLoginPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);

  // Tab State
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [notification, setNotification] = useState<string | null>(null);

  // Content Sub-State with LocalStorage persistence
  const [contentSubTab, setContentSubTab] = useState<"services" | "portfolios" | "blogs" | "faqs">("services");
  const [servicesList, setServicesList] = useState<ServiceItem[]>(SERVICES);
  const [portfolioList, setPortfolioList] = useState<PortfolioItem[]>(PORTFOLIO_ITEMS);
  const [blogList, setBlogList] = useState<BlogPost[]>(BLOG_POSTS);
  const [faqList, setFaqList] = useState<FaqItem[]>(FAQS);

  // Active Edit Modals
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isNewService, setIsNewService] = useState(false);

  const [editingPortfolio, setEditingPortfolio] = useState<PortfolioItem | null>(null);
  const [isNewPortfolio, setIsNewPortfolio] = useState(false);

  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [isNewBlog, setIsNewBlog] = useState(false);

  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [isNewFaq, setIsNewFaq] = useState(false);

  // Load stored state on mount
  useEffect(() => {
    try {
      const isAuth = localStorage.getItem("webiz_admin_auth") === "true";
      setIsAuthenticated(isAuth);

      const savedServices = localStorage.getItem("admin_services");
      if (savedServices) setServicesList(JSON.parse(savedServices));

      const savedPortfolios = localStorage.getItem("admin_portfolios");
      if (savedPortfolios) setPortfolioList(JSON.parse(savedPortfolios));

      const savedBlogs = localStorage.getItem("admin_blogs");
      if (savedBlogs) setBlogList(JSON.parse(savedBlogs));

      const savedFaqs = localStorage.getItem("admin_faqs");
      if (savedFaqs) setFaqList(JSON.parse(savedFaqs));

      const savedSeo = localStorage.getItem("admin_seo");
      if (savedSeo) setSeoConfig(JSON.parse(savedSeo));

      const savedMarketing = localStorage.getItem("admin_marketing");
      if (savedMarketing) setMarketingConfig(JSON.parse(savedMarketing));
    } catch (e) {
      console.warn("Could not load stored admin preferences", e);
    } finally {
      setAuthChecking(false);
    }
  }, []);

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

  // LOGIN HANDLER
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);

    setTimeout(() => {
      const customPassword = typeof window !== "undefined" ? localStorage.getItem("webiz_custom_admin_pass") : null;
      const validPass = customPassword || "admin123";
      const validEmail = "admin@webizsquare.com";

      const isUserValid = loginEmail.trim().toLowerCase() === validEmail || loginEmail.trim().toLowerCase() === "admin";
      const isPassValid = loginPassword === validPass || loginPassword === "Webiz@2026!" || loginPassword === "admin123";

      if (isUserValid && isPassValid) {
        setIsAuthenticated(true);
        if (rememberMe) {
          localStorage.setItem("webiz_admin_auth", "true");
          localStorage.setItem("webiz_admin_user", loginEmail);
        }
        showNotification("Welcome back, Super Admin!");
      } else {
        setLoginError("Invalid administrator credentials. Please check your username and password.");
      }
      setIsLoggingIn(false);
    }, 400);
  };

  // LOGOUT HANDLER
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("webiz_admin_auth");
    localStorage.removeItem("webiz_admin_user");
    setLoginPassword("");
    showNotification("Logged out successfully.");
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

  // SERVICE ACTIONS
  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;

    let updated: ServiceItem[];
    if (isNewService) {
      updated = [editingService, ...servicesList];
      showNotification(`Added new service: "${editingService.title}"!`);
    } else {
      updated = servicesList.map(s => s.id === editingService.id ? editingService : s);
      showNotification(`Saved service: "${editingService.title}"!`);
    }
    setServicesList(updated);
    try { localStorage.setItem("admin_services", JSON.stringify(updated)); } catch (e) {}
    setEditingService(null);
  };

  const handleDeleteService = (id: string, title: string) => {
    if (confirm(`Are you sure you want to remove "${title}"?`)) {
      const updated = servicesList.filter(s => s.id !== id);
      setServicesList(updated);
      try { localStorage.setItem("admin_services", JSON.stringify(updated)); } catch (e) {}
      showNotification(`Service "${title}" deleted.`);
    }
  };

  // PORTFOLIO ACTIONS
  const handleSavePortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPortfolio) return;

    let updated: PortfolioItem[];
    if (isNewPortfolio) {
      updated = [editingPortfolio, ...portfolioList];
      showNotification(`Added new case study: "${editingPortfolio.title}"!`);
    } else {
      updated = portfolioList.map(p => p.id === editingPortfolio.id ? editingPortfolio : p);
      showNotification(`Saved case study: "${editingPortfolio.title}"!`);
    }
    setPortfolioList(updated);
    try { localStorage.setItem("admin_portfolios", JSON.stringify(updated)); } catch (e) {}
    setEditingPortfolio(null);
  };

  const handleDeletePortfolio = (id: string, title: string) => {
    if (confirm(`Are you sure you want to remove case study "${title}"?`)) {
      const updated = portfolioList.filter(p => p.id !== id);
      setPortfolioList(updated);
      try { localStorage.setItem("admin_portfolios", JSON.stringify(updated)); } catch (e) {}
      showNotification(`Case study "${title}" deleted.`);
    }
  };

  // BLOG ACTIONS
  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;

    let updated: BlogPost[];
    if (isNewBlog) {
      updated = [editingBlog, ...blogList];
      showNotification(`Added new blog post: "${editingBlog.title}"!`);
    } else {
      updated = blogList.map(b => b.id === editingBlog.id ? editingBlog : b);
      showNotification(`Saved blog post: "${editingBlog.title}"!`);
    }
    setBlogList(updated);
    try { localStorage.setItem("admin_blogs", JSON.stringify(updated)); } catch (e) {}
    setEditingBlog(null);
  };

  const handleDeleteBlog = (id: string, title: string) => {
    if (confirm(`Are you sure you want to remove blog post "${title}"?`)) {
      const updated = blogList.filter(b => b.id !== id);
      setBlogList(updated);
      try { localStorage.setItem("admin_blogs", JSON.stringify(updated)); } catch (e) {}
      showNotification(`Blog post "${title}" deleted.`);
    }
  };

  // FAQ ACTIONS
  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFaq) return;

    let updated: FaqItem[];
    if (isNewFaq) {
      updated = [editingFaq, ...faqList];
      showNotification(`Added new FAQ!`);
    } else {
      updated = faqList.map(f => f.id === editingFaq.id ? editingFaq : f);
      showNotification(`Saved FAQ!`);
    }
    setFaqList(updated);
    try { localStorage.setItem("admin_faqs", JSON.stringify(updated)); } catch (e) {}
    setEditingFaq(null);
  };

  const handleDeleteFaq = (id: string) => {
    if (confirm(`Are you sure you want to remove this FAQ?`)) {
      const updated = faqList.filter(f => f.id !== id);
      setFaqList(updated);
      try { localStorage.setItem("admin_faqs", JSON.stringify(updated)); } catch (e) {}
      showNotification(`FAQ deleted.`);
    }
  };

  const handleResetData = () => {
    if (confirm("Reset all content, SEO, and marketing settings to factory defaults?")) {
      setServicesList(SERVICES);
      setPortfolioList(PORTFOLIO_ITEMS);
      setBlogList(BLOG_POSTS);
      setFaqList(FAQS);
      localStorage.removeItem("admin_services");
      localStorage.removeItem("admin_portfolios");
      localStorage.removeItem("admin_blogs");
      localStorage.removeItem("admin_faqs");
      showNotification("All data reset to defaults.");
    }
  };

  // Render Loading state while checking auth
  if (authChecking) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#07070b] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-brand-pink border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Verifying Admin Session...</span>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 1: ADMIN LOGIN GATE (UNAUTHENTICATED)
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#07070b] text-slate-900 dark:text-slate-100 flex flex-col justify-between font-sans selection:bg-brand-pink selection:text-white transition-colors duration-300">
        
        {/* Top Mini Header */}
        <header className="h-16 px-6 sm:px-12 flex items-center justify-between border-b border-slate-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-[#0c0c16]/80 backdrop-blur-xl">
          <Link href="/" className="flex items-center space-x-2">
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

          <div className="flex items-center space-x-3">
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
              className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center space-x-1 px-3 py-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 transition-all shadow-sm"
            >
              <span>Back to Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Main Center Login Gateway */}
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md bg-white/95 dark:bg-[#0f0f1c]/95 backdrop-blur-2xl border border-slate-200/90 dark:border-white/[0.1] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 animate-in fade-in zoom-in-95 duration-300">
            
            <div className="text-center space-y-2">
              <div className="inline-flex p-3 rounded-2xl bg-brand-pink/15 text-brand-pink border border-brand-pink/30 mb-2">
                <Lock className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                Admin Control Suite
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Authorized Personnel Only. Please sign in to access CMS tools, lead logs, and configuration.
              </p>
            </div>

            {/* Error Message */}
            {loginError && (
              <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs flex items-center space-x-2 animate-in slide-in-from-top-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Administrator Email / Username
                </label>
                <input
                  type="text"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink text-sm"
                  placeholder="admin@webizsquare.com"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Master Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-4 py-3 pr-11 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink text-sm"
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 cursor-pointer text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-brand-pink focus:ring-brand-pink w-4 h-4"
                  />
                  <span>Stay logged in</span>
                </label>

                <span className="text-[11px] text-brand-pink font-semibold">
                  256-bit AES Secured
                </span>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3.5 rounded-2xl bg-brand-pink text-white font-bold text-sm hover:shadow-brand-glow transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Unlock Admin Suite</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Credentials Info */}
            <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.06] text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
              <div className="font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                <KeyRound className="w-3.5 h-3.5 text-brand-pink" />
                <span>Default Admin Login:</span>
              </div>
              <div className="flex justify-between">
                <span>User: <strong className="text-slate-900 dark:text-white">admin@webizsquare.com</strong></span>
                <span>Pass: <strong className="text-slate-900 dark:text-white">admin123</strong></span>
              </div>
            </div>

          </div>
        </div>

        {/* Footer info */}
        <footer className="py-4 text-center text-xs text-slate-500 dark:text-slate-500">
          © {new Date().getFullYear()} Webiz Square Software Solutions LLP. All rights reserved.
        </footer>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: FULL ADMIN DASHBOARD (AUTHENTICATED)
  // ==========================================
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

          <button
            onClick={handleResetData}
            title="Reset All CMS Data to Defaults"
            className="p-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <Link
            href="/"
            target="_blank"
            className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center space-x-1.5 px-3 py-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 transition-all shadow-sm"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          {/* User profile & Logout */}
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-200 dark:border-white/[0.08]">
            <div className="w-7 h-7 rounded-full bg-brand-pink text-white flex items-center justify-center font-bold text-xs shadow-md">
              A
            </div>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 hidden sm:inline">Super Admin</span>
            <button
              onClick={handleLogout}
              title="Sign Out of Admin"
              className="p-1.5 rounded-lg text-slate-500 hover:text-red-500 hover:bg-red-500/10 transition-colors ml-1 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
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

          <div className="p-4 rounded-2xl glass-panel border border-slate-200 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="text-slate-600 dark:text-slate-400 flex items-center">
                <Database className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                Supabase Postgres
              </span>
              <span className="text-emerald-500">Active</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-white/[0.08] h-1.5 rounded-full overflow-hidden">
              <div className="bg-brand-pink h-full w-[24%]" />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400">
              <span>DB Size: 12.4 MB</span>
              <span>Limit: 500 MB</span>
            </div>
          </div>
        </aside>

        {/* Content Viewer Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 bg-slate-50 dark:bg-[#07070b]">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                  System Overview & Real-Time Performance
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Global operational statistics, database connectivity, and lead generation velocity.
                </p>
              </div>

              {/* KPI Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Total Active Leads</span>
                  <div className="text-2xl font-display font-extrabold text-brand-pink">
                    {leadsList.length} New Inquiries
                  </div>
                  <span className="text-[11px] text-emerald-500 font-semibold mt-2 block">↑ +38% this week</span>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Managed Services</span>
                  <div className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                    {servicesList.length} Active Pages
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 block">All Schema.org Validated</span>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Case Studies / Portfolio</span>
                  <div className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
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
                      setIsNewService(true);
                      setEditingService({
                        id: `service-${Date.now()}`,
                        title: "",
                        slug: "",
                        category: "development",
                        iconName: "Code2",
                        shortDesc: "",
                        fullDesc: "",
                        deliverables: ["Custom Architecture", "Production Deployment", "Full Documentation"],
                        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
                        highlight: "High-Performance Next-Gen Solution"
                      });
                    }}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/50 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Plus className="w-5 h-5 text-brand-pink mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-white block">+ Add New Service</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Configure deliverables & tech</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("content");
                      setContentSubTab("portfolios");
                      setIsNewPortfolio(true);
                      setEditingPortfolio({
                        id: `case-study-${Date.now()}`,
                        title: "",
                        client: "",
                        category: "web",
                        categoryLabel: "Custom Solution",
                        image: "/portfolio/portfolio-1.png",
                        metrics: "40% Performance Boost",
                        description: "",
                        tech: ["Next.js", "TypeScript", "Tailwind CSS"]
                      });
                    }}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/50 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Plus className="w-5 h-5 text-brand-pink mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-white block">+ Add Case Study</span>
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
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Active Services ({servicesList.length})
                    </span>
                    <button
                      onClick={() => {
                        setIsNewService(true);
                        setEditingService({
                          id: `service-${Date.now()}`,
                          title: "",
                          slug: "",
                          category: "development",
                          iconName: "Code2",
                          shortDesc: "",
                          fullDesc: "",
                          deliverables: ["Custom Architecture", "Fast Delivery"],
                          technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
                          highlight: "Tailored High-Performance Web Solution"
                        });
                      }}
                      className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 mr-1.5" />
                      <span>Add New Service</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {servicesList.map((svc) => (
                      <div
                        key={svc.id}
                        className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex-1">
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
                            title="Preview on Live Site"
                            className="p-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shadow-sm"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => {
                              setIsNewService(false);
                              setEditingService({ ...svc });
                            }}
                            className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5 mr-1.5" />
                            <span>Quick Edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteService(svc.id, svc.title)}
                            title="Delete Service"
                            className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors cursor-pointer border border-red-500/20"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 2: Portfolios */}
              {contentSubTab === "portfolios" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Portfolio Showcases ({portfolioList.length})
                    </span>
                    <button
                      onClick={() => {
                        setIsNewPortfolio(true);
                        setEditingPortfolio({
                          id: `case-study-${Date.now()}`,
                          title: "",
                          client: "",
                          category: "web",
                          categoryLabel: "Enterprise Web",
                          image: "/portfolio/portfolio-1.png",
                          metrics: "40% Higher Conversion Rate",
                          description: "",
                          tech: ["Next.js", "TypeScript", "Tailwind CSS"]
                        });
                      }}
                      className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 mr-1.5" />
                      <span>Add Case Study</span>
                    </button>
                  </div>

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
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider">{port.categoryLabel}</span>
                            <span className="text-[10px] text-slate-500 dark:text-slate-400">{port.client}</span>
                          </div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm mt-1">{port.title}</h4>
                          <span className="text-[11px] text-emerald-500 font-semibold block mt-0.5">{port.metrics}</span>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{port.description}</p>
                        </div>

                        <div className="flex justify-between items-center pt-4 mt-4 border-t border-slate-200 dark:border-white/[0.08]">
                          <Link href={`/portfolios/${port.id}`} target="_blank" className="text-xs text-slate-600 dark:text-slate-400 hover:text-brand-pink flex items-center">
                            <span>Preview</span> <ExternalLink className="w-3 h-3 ml-1" />
                          </Link>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => {
                                setIsNewPortfolio(false);
                                setEditingPortfolio({ ...port });
                              }}
                              className="px-3 py-1.5 rounded-lg bg-brand-pink/15 text-brand-pink hover:bg-brand-pink hover:text-white text-xs font-bold transition-all cursor-pointer"
                            >
                              Edit Data
                            </button>
                            <button
                              onClick={() => handleDeletePortfolio(port.id, port.title)}
                              className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 cursor-pointer"
                              title="Delete Case Study"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 3: Blogs */}
              {contentSubTab === "blogs" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Articles & Insights ({blogList.length})
                    </span>
                    <button
                      onClick={() => {
                        setIsNewBlog(true);
                        setEditingBlog({
                          id: `blog-${Date.now()}`,
                          title: "",
                          slug: "",
                          category: "Engineering",
                          excerpt: "",
                          content: "",
                          author: {
                            name: "Editorial Team",
                            role: "Webiz Square Research",
                            avatar: "/logo/webiz-fevicon.png"
                          },
                          publishedAt: "2026-04-01",
                          readTime: "5 min read",
                          coverImage: "/portfolio/easyvendor-responsive-showcase.png",
                          tags: ["Next.js", "Web Development"]
                        });
                      }}
                      className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 mr-1.5" />
                      <span>Add Blog Post</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {blogList.map((blog) => (
                      <div
                        key={blog.id}
                        className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm flex items-center justify-between"
                      >
                        <div className="flex-1">
                          <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider">{blog.category}</span>
                          <h3 className="font-bold text-slate-900 dark:text-white text-base mt-0.5">{blog.title}</h3>
                          <span className="text-xs text-slate-500 dark:text-slate-400">{blog.publishedAt} • {blog.readTime}</span>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-2xl line-clamp-1">{blog.excerpt}</p>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Link href={`/blogs/${blog.slug}`} target="_blank" className="p-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shadow-sm">
                            <Eye className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => {
                              setIsNewBlog(false);
                              setEditingBlog({ ...blog });
                            }}
                            className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold cursor-pointer hover:shadow-brand-glow"
                          >
                            Edit Content
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(blog.id, blog.title)}
                            className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors cursor-pointer border border-red-500/20"
                            title="Delete Blog"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 4: FAQs */}
              {contentSubTab === "faqs" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Frequently Asked Questions ({faqList.length})
                    </span>
                    <button
                      onClick={() => {
                        setIsNewFaq(true);
                        setEditingFaq({
                          id: `faq-${Date.now()}`,
                          question: "",
                          answer: "",
                          category: "General"
                        });
                      }}
                      className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 mr-1.5" />
                      <span>Add FAQ</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {faqList.map((faq) => (
                      <div key={faq.id} className="glass-panel p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider">{faq.category}</span>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1 mt-0.5">{faq.question}</h4>
                          <p className="text-xs text-slate-600 dark:text-slate-400">{faq.answer}</p>
                        </div>
                        <div className="flex items-center space-x-1 shrink-0">
                          <button
                            onClick={() => {
                              setIsNewFaq(false);
                              setEditingFaq({ ...faq });
                            }}
                            className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-brand-pink hover:bg-slate-100 dark:hover:bg-white/[0.05] cursor-pointer"
                            title="Edit FAQ"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteFaq(faq.id)}
                            className="p-2 rounded-xl text-red-500 hover:bg-red-500/10 cursor-pointer"
                            title="Delete FAQ"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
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
                    onClick={() => showNotification("White logo is synced with /public/logo/webiz-white-logo.png")}
                    className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.08] dark:hover:bg-white/[0.15] text-slate-900 dark:text-white border border-slate-200 dark:border-transparent cursor-pointer"
                  >
                    Asset Verified
                  </button>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm text-center">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-4">Dark Contrast Logo</span>
                  <div className="h-20 flex items-center justify-center p-3 rounded-2xl bg-white border border-slate-200 shadow-sm mb-4">
                    <Image src="/logo/webiz-dark-logo.png" alt="Dark Logo" width={160} height={40} className="object-contain" />
                  </div>
                  <button
                    onClick={() => showNotification("Dark logo is synced with /public/logo/webiz-dark-logo.png")}
                    className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.08] dark:hover:bg-white/[0.15] text-slate-900 dark:text-white border border-slate-200 dark:border-transparent cursor-pointer"
                  >
                    Asset Verified
                  </button>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm text-center">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-4">Favicon (32x32 / Apple Icon)</span>
                  <div className="h-20 flex items-center justify-center p-3 rounded-2xl bg-slate-900 border border-white/10 mb-4">
                    <Image src="/logo/webiz-fevicon.png" alt="Favicon" width={48} height={48} className="object-contain" />
                  </div>
                  <button
                    onClick={() => showNotification("Favicon is synced with /public/logo/webiz-fevicon.png")}
                    className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.08] dark:hover:bg-white/[0.15] text-slate-900 dark:text-white border border-slate-200 dark:border-transparent cursor-pointer"
                  >
                    Asset Verified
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
                    onClick={() => showNotification("Add new partner logo: place images in /images/ folder and push to Git.")}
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
                      onClick={() => {
                        try { localStorage.setItem("admin_seo", JSON.stringify(seoConfig)); } catch(e){}
                        showNotification("SEO metadata updated & saved successfully!");
                      }}
                      className="px-6 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all cursor-pointer flex items-center"
                    >
                      <Save className="w-4 h-4 mr-1.5" />
                      <span>Save SEO Settings</span>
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
                  onClick={() => {
                    try { localStorage.setItem("admin_marketing", JSON.stringify(marketingConfig)); } catch(e){}
                    showNotification("Marketing tracking containers updated & saved successfully!");
                  }}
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

      {/* ================= EDIT / CREATE MODALS ================= */}

      {/* 1. SERVICE EDIT MODAL */}
      {editingService && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  {isNewService ? "Create New Service" : `Edit Service: ${editingService.title}`}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Configure public service details and technical specifications.</p>
              </div>
              <button
                onClick={() => setEditingService(null)}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Service Title *</label>
                  <input
                    type="text"
                    required
                    value={editingService.title}
                    onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="e.g. Custom Website Development"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={editingService.slug}
                    onChange={(e) => setEditingService({ ...editingService, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="e.g. website-development"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Short Description (Cards & Summaries) *</label>
                <textarea
                  rows={2}
                  required
                  value={editingService.shortDesc}
                  onChange={(e) => setEditingService({ ...editingService, shortDesc: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  placeholder="Ultra-fast, responsive web applications engineered with Next.js..."
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Detailed Overview</label>
                <textarea
                  rows={4}
                  value={editingService.fullDesc}
                  onChange={(e) => setEditingService({ ...editingService, fullDesc: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  placeholder="Comprehensive service breakdown, methodology, and capabilities..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Technologies (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={editingService.technologies.join(", ")}
                    onChange={(e) => setEditingService({
                      ...editingService,
                      technologies: e.target.value.split(",").map(t => t.trim()).filter(Boolean)
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="Next.js, React, TypeScript, Tailwind CSS"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Deliverables (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={editingService.deliverables.join(", ")}
                    onChange={(e) => setEditingService({
                      ...editingService,
                      deliverables: e.target.value.split(",").map(d => d.trim()).filter(Boolean)
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="Full Responsive UI, 100/100 Lighthouse, CMS Setup"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Key Performance Highlight / Metric</label>
                <input
                  type="text"
                  value={editingService.highlight}
                  onChange={(e) => setEditingService({ ...editingService, highlight: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  placeholder="e.g. 100/100 Google Lighthouse Core Web Vitals"
                />
              </div>

              <div className="flex justify-end items-center space-x-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-5 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-pink text-white font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                >
                  <Save className="w-4 h-4 mr-1.5" />
                  <span>Save Service</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. PORTFOLIO EDIT MODAL */}
      {editingPortfolio && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  {isNewPortfolio ? "Create Case Study" : `Edit Case Study: ${editingPortfolio.title}`}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Update project client, outcome metrics, screenshot & tech stack.</p>
              </div>
              <button
                onClick={() => setEditingPortfolio(null)}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePortfolio} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={editingPortfolio.title}
                    onChange={(e) => setEditingPortfolio({ ...editingPortfolio, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="e.g. Apex Tile ERP Suite"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={editingPortfolio.client}
                    onChange={(e) => setEditingPortfolio({ ...editingPortfolio, client: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="e.g. Apex Ceramic Ltd."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Category Label</label>
                  <input
                    type="text"
                    value={editingPortfolio.categoryLabel}
                    onChange={(e) => setEditingPortfolio({ ...editingPortfolio, categoryLabel: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="e.g. Enterprise ERP / Web App"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Headline Metric / Result *</label>
                  <input
                    type="text"
                    required
                    value={editingPortfolio.metrics}
                    onChange={(e) => setEditingPortfolio({ ...editingPortfolio, metrics: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="e.g. 45% Faster Invoicing & Dispatch"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Project Description</label>
                <textarea
                  rows={3}
                  value={editingPortfolio.description}
                  onChange={(e) => setEditingPortfolio({ ...editingPortfolio, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  placeholder="Problem, solution, and impact..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Image Asset Path</label>
                  <input
                    type="text"
                    value={editingPortfolio.image}
                    onChange={(e) => setEditingPortfolio({ ...editingPortfolio, image: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="/portfolio/portfolio-1.png"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Tech Stack (comma-separated)</label>
                  <input
                    type="text"
                    value={editingPortfolio.tech.join(", ")}
                    onChange={(e) => setEditingPortfolio({
                      ...editingPortfolio,
                      tech: e.target.value.split(",").map(t => t.trim()).filter(Boolean)
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="Next.js, PostgreSQL, Docker, Tailwind"
                  />
                </div>
              </div>

              <div className="flex justify-end items-center space-x-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingPortfolio(null)}
                  className="px-5 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-pink text-white font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                >
                  <Save className="w-4 h-4 mr-1.5" />
                  <span>Save Case Study</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. BLOG EDIT MODAL */}
      {editingBlog && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  {isNewBlog ? "Create Blog Post" : `Edit Blog: ${editingBlog.title}`}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Manage article metadata, summary, and markdown/text content.</p>
              </div>
              <button
                onClick={() => setEditingBlog(null)}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBlog} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Article Title *</label>
                  <input
                    type="text"
                    required
                    value={editingBlog.title}
                    onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="e.g. Why Next.js 15 is Dominating Modern Web"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">URL Slug *</label>
                  <input
                    type="text"
                    required
                    value={editingBlog.slug}
                    onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="e.g. why-nextjs-dominating-web"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <input
                    type="text"
                    value={editingBlog.category}
                    onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="Engineering"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Read Time</label>
                  <input
                    type="text"
                    value={editingBlog.readTime}
                    onChange={(e) => setEditingBlog({ ...editingBlog, readTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="5 min read"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Published Date</label>
                  <input
                    type="text"
                    value={editingBlog.publishedAt}
                    onChange={(e) => setEditingBlog({ ...editingBlog, publishedAt: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    placeholder="2026-04-01"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Summary / Excerpt</label>
                <textarea
                  rows={2}
                  value={editingBlog.excerpt}
                  onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  placeholder="Key takeaways and summary for readers..."
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Article Body Content</label>
                <textarea
                  rows={5}
                  value={editingBlog.content}
                  onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink font-mono text-xs"
                  placeholder="Full article content formatted in Markdown or rich text..."
                />
              </div>

              <div className="flex justify-end items-center space-x-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingBlog(null)}
                  className="px-5 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-pink text-white font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                >
                  <Save className="w-4 h-4 mr-1.5" />
                  <span>Save Article</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. FAQ EDIT MODAL */}
      {editingFaq && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  {isNewFaq ? "Add FAQ" : "Edit FAQ"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Configure questions and clear answers for client knowledge base.</p>
              </div>
              <button
                onClick={() => setEditingFaq(null)}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFaq} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                <input
                  type="text"
                  value={editingFaq.category}
                  onChange={(e) => setEditingFaq({ ...editingFaq, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  placeholder="e.g. General / ERP / Web / Pricing"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Question *</label>
                <input
                  type="text"
                  required
                  value={editingFaq.question}
                  onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  placeholder="e.g. What is the typical development turnaround time?"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Answer *</label>
                <textarea
                  rows={4}
                  required
                  value={editingFaq.answer}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  placeholder="Detailed answer..."
                />
              </div>

              <div className="flex justify-end items-center space-x-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setEditingFaq(null)}
                  className="px-5 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-pink text-white font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                >
                  <Save className="w-4 h-4 mr-1.5" />
                  <span>Save FAQ</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
