"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import {
  DEFAULT_PAGES,
  PageItem,
  PageSectionItem,
  BLOG_POSTS,
  BlogPost,
  SERVICES,
  ServiceItem,
  PRODUCTS,
  ProductItem,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  TESTIMONIALS,
  TestimonialItem,
  FAQS,
  FaqItem,
  TEAM_MEMBERS,
  TeamMember,
  CAREER_JOBS,
  JobOpening,
  DEFAULT_HEADER_NAV,
  HeaderNavItem,
  DEFAULT_FOOTER_NAV,
  FooterNavItem,
  SITE_CONFIG,
} from "@/data/site-data";

export interface MediaAsset {
  id: string;
  name: string;
  altText: string;
  caption: string;
  bucket: "site-media" | "private-uploads";
  url: string;
  fileSize: string;
  dimensions: string;
  format: "WebP" | "PNG" | "PDF" | "SVG";
  uploadedAt: string;
}

export interface SiteGlobalsConfig {
  siteName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  announcementEnabled: boolean;
  announcementText: string;
  announcementLink: string;
  headerCtaText: string;
  headerCtaLink: string;
  darkLogoUrl: string;
  whiteLogoUrl: string;
  faviconUrl: string;
  copyrightText: string;
  headerNavItems: HeaderNavItem[];
  footerNavItems: FooterNavItem[];
}

export const DEFAULT_GLOBALS_CONFIG: SiteGlobalsConfig = {
  siteName: SITE_CONFIG.name,
  tagline: SITE_CONFIG.tagline,
  phone: SITE_CONFIG.phoneDisplay,
  whatsapp: SITE_CONFIG.whatsapp,
  email: SITE_CONFIG.email,
  address: SITE_CONFIG.address,
  announcementEnabled: true,
  announcementText: "Q4 Enterprise Software & Web Development Booking Open",
  announcementLink: "/contact",
  headerCtaText: "Get a Quote",
  headerCtaLink: "/contact",
  darkLogoUrl: "/logo/webiz-dark-logo.png",
  whiteLogoUrl: "/logo/webiz-white-logo.png",
  faviconUrl: "/logo/webiz-fevicon.png",
  copyrightText: `© ${new Date().getFullYear()} Webiz Square Software Solutions LLP. All rights reserved.`,
  headerNavItems: DEFAULT_HEADER_NAV,
  footerNavItems: DEFAULT_FOOTER_NAV,
};

interface SiteContentContextType {
  pages: PageItem[];
  blogs: BlogPost[];
  services: ServiceItem[];
  products: ProductItem[];
  portfolios: PortfolioItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  team: TeamMember[];
  jobs: JobOpening[];
  globals: SiteGlobalsConfig;
  media: MediaAsset[];
  isLoaded: boolean;
  // Page operations
  savePage: (page: PageItem) => void;
  deletePage: (id: string) => void;
  getPageBySlug: (slug: string) => PageItem | undefined;
  // Blog operations
  saveBlog: (blog: BlogPost) => void;
  deleteBlog: (id: string) => void;
  getBlogBySlug: (slug: string) => BlogPost | undefined;
  // Service operations
  saveService: (service: ServiceItem) => void;
  deleteService: (id: string) => void;
  // Product operations
  saveProduct: (product: ProductItem) => void;
  deleteProduct: (id: string) => void;
  // Portfolio operations
  savePortfolio: (portfolio: PortfolioItem) => void;
  deletePortfolio: (id: string) => void;
  // Global & Media
  saveGlobals: (globals: Partial<SiteGlobalsConfig>) => void;
  saveMediaItem: (item: MediaAsset) => void;
  deleteMediaItem: (id: string) => void;
  // Lead & Career applicant operations
  saveLead: (lead: any) => void;
  saveApplication: (app: any) => void;
  // Navigation helpers
  getEffectiveHeaderNav: () => { label: string; href: string; hasDropdown?: boolean; isMegaMenu?: boolean; badge?: string }[];
  getEffectiveFooterNav: () => {
    quickLinks: { label: string; href: string }[];
    services: { label: string; href: string }[];
    company: { label: string; href: string }[];
    legal: { label: string; href: string }[];
    products: { label: string; href: string }[];
  };
  // Data management
  resetAllToDefaults: () => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonString: string) => boolean;
}

const SiteContentContext = createContext<SiteContentContextType | null>(null);

const STORAGE_KEYS = {
  PAGES: "admin_pages",
  BLOGS: "admin_blogs",
  SERVICES: "admin_services",
  PRODUCTS: "admin_products",
  PORTFOLIOS: "admin_portfolios",
  TESTIMONIALS: "admin_testimonials",
  FAQS: "admin_faqs",
  TEAM: "admin_team",
  JOBS: "admin_jobs",
  GLOBALS: "admin_globals",
  MEDIA: "admin_media",
  LEADS: "admin_leads",
  APPLICATIONS: "admin_applications",
};

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pages, setPages] = useState<PageItem[]>(DEFAULT_PAGES);
  const [blogs, setBlogs] = useState<BlogPost[]>(BLOG_POSTS);
  const [services, setServices] = useState<ServiceItem[]>(SERVICES);
  const [products, setProducts] = useState<ProductItem[]>(PRODUCTS);
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>(PORTFOLIO_ITEMS);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(TESTIMONIALS);
  const [faqs, setFaqs] = useState<FaqItem[]>(FAQS);
  const [team, setTeam] = useState<TeamMember[]>(TEAM_MEMBERS);
  const [jobs, setJobs] = useState<JobOpening[]>(CAREER_JOBS);
  const [globals, setGlobals] = useState<SiteGlobalsConfig>(DEFAULT_GLOBALS_CONFIG);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  const loadFromStorage = useCallback(() => {
    if (typeof window === "undefined") return;

    try {
      const storedPages = localStorage.getItem(STORAGE_KEYS.PAGES);
      if (storedPages) {
        const parsed: PageItem[] = JSON.parse(storedPages);
        // Merge defaults for any missing core pages
        const existingSlugs = new Set(parsed.map(p => p.slug));
        const merged = [...parsed];
        for (const defaultPage of DEFAULT_PAGES) {
          if (!existingSlugs.has(defaultPage.slug)) {
            merged.push(defaultPage);
          }
        }
        setPages(merged);
      } else {
        setPages(DEFAULT_PAGES);
      }

      const storedBlogs = localStorage.getItem(STORAGE_KEYS.BLOGS);
      if (storedBlogs) {
        setBlogs(JSON.parse(storedBlogs));
      } else {
        setBlogs(BLOG_POSTS);
      }

      const storedServices = localStorage.getItem(STORAGE_KEYS.SERVICES);
      if (storedServices) setServices(JSON.parse(storedServices));

      const storedProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (storedProducts) setProducts(JSON.parse(storedProducts));

      const storedPortfolios = localStorage.getItem(STORAGE_KEYS.PORTFOLIOS);
      if (storedPortfolios) setPortfolios(JSON.parse(storedPortfolios));

      const storedTestimonials = localStorage.getItem(STORAGE_KEYS.TESTIMONIALS);
      if (storedTestimonials) setTestimonials(JSON.parse(storedTestimonials));

      const storedFaqs = localStorage.getItem(STORAGE_KEYS.FAQS);
      if (storedFaqs) setFaqs(JSON.parse(storedFaqs));

      const storedTeam = localStorage.getItem(STORAGE_KEYS.TEAM);
      if (storedTeam) setTeam(JSON.parse(storedTeam));

      const storedJobs = localStorage.getItem(STORAGE_KEYS.JOBS);
      if (storedJobs) setJobs(JSON.parse(storedJobs));

      const storedMedia = localStorage.getItem(STORAGE_KEYS.MEDIA);
      if (storedMedia) setMedia(JSON.parse(storedMedia));

      const storedGlobals = localStorage.getItem(STORAGE_KEYS.GLOBALS);
      if (storedGlobals) {
        const parsed = JSON.parse(storedGlobals);
        setGlobals((prev) => ({
          ...prev,
          ...parsed,
          copyrightText: parsed.footerCopyright || parsed.copyrightText || prev.copyrightText,
          headerNavItems: Array.isArray(parsed.headerNavItems) ? parsed.headerNavItems : DEFAULT_HEADER_NAV,
          footerNavItems: Array.isArray(parsed.footerNavItems) ? parsed.footerNavItems : DEFAULT_FOOTER_NAV,
        }));
      }
    } catch (e) {
      console.warn("Could not load stored site content:", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Real-time favicon sync to browser tab
  useEffect(() => {
    if (typeof window !== "undefined" && globals.faviconUrl) {
      try {
        const favUrl = globals.faviconUrl;
        const existingIcons = document.querySelectorAll<HTMLLinkElement>("link[rel*='icon']");
        if (existingIcons.length > 0) {
          existingIcons.forEach((link) => {
            link.href = favUrl;
          });
        } else {
          const link = document.createElement("link");
          link.rel = "shortcut icon";
          link.href = favUrl;
          document.head.appendChild(link);
        }
      } catch (err) {}
    }
  }, [globals.faviconUrl]);

  useEffect(() => {
    loadFromStorage();

    // Listen for storage changes from other windows or tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key && Object.values(STORAGE_KEYS).includes(e.key)) {
        loadFromStorage();
      }
    };

    // Listen for same-window custom sync event
    const handleCustomSync = () => {
      loadFromStorage();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("webiz_content_sync", handleCustomSync);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("webiz_content_sync", handleCustomSync);
    };
  }, [loadFromStorage]);

  const dispatchSync = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("webiz_content_sync"));
    }
  };

  // Page operations
  const savePage = useCallback((page: PageItem) => {
    setPages((prev) => {
      const idx = prev.findIndex((p) => p.id === page.id);
      let updated: PageItem[];
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = { ...page, lastModified: new Date().toISOString().slice(0, 10) };
      } else {
        updated = [{ ...page, lastModified: new Date().toISOString().slice(0, 10) }, ...prev];
      }
      try {
        localStorage.setItem(STORAGE_KEYS.PAGES, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  const deletePage = useCallback((id: string) => {
    setPages((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.PAGES, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  const getPageBySlug = useCallback((slug: string) => {
    const cleanSlug = slug.startsWith("/") ? slug : `/${slug}`;
    return pages.find((p) => p.slug === cleanSlug || p.slug === slug);
  }, [pages]);

  // Blog operations
  const saveBlog = useCallback((blog: BlogPost) => {
    setBlogs((prev) => {
      const idx = prev.findIndex((b) => b.id === blog.id);
      let updated: BlogPost[];
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = blog;
      } else {
        updated = [blog, ...prev];
      }
      try {
        localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  const deleteBlog = useCallback((id: string) => {
    setBlogs((prev) => {
      const updated = prev.filter((b) => b.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  const getBlogBySlug = useCallback((slug: string) => {
    return blogs.find((b) => b.slug === slug);
  }, [blogs]);

  // Service operations
  const saveService = useCallback((service: ServiceItem) => {
    setServices((prev) => {
      const idx = prev.findIndex((s) => s.id === service.id);
      let updated: ServiceItem[];
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = service;
      } else {
        updated = [service, ...prev];
      }
      try {
        localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  const deleteService = useCallback((id: string) => {
    setServices((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  // Product operations
  const saveProduct = useCallback((product: ProductItem) => {
    setProducts((prev) => {
      const idx = prev.findIndex((p) => p.id === product.id);
      let updated: ProductItem[];
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = product;
      } else {
        updated = [product, ...prev];
      }
      try {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  // Portfolio operations
  const savePortfolio = useCallback((portfolio: PortfolioItem) => {
    setPortfolios((prev) => {
      const idx = prev.findIndex((p) => p.id === portfolio.id);
      let updated: PortfolioItem[];
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = portfolio;
      } else {
        updated = [portfolio, ...prev];
      }
      try {
        localStorage.setItem(STORAGE_KEYS.PORTFOLIOS, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  const deletePortfolio = useCallback((id: string) => {
    setPortfolios((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.PORTFOLIOS, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  // Globals operations
  const saveGlobals = useCallback((updates: Partial<SiteGlobalsConfig>) => {
    setGlobals((prev) => {
      const updated = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEYS.GLOBALS, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  // Media operations
  const saveMediaItem = useCallback((item: MediaAsset) => {
    setMedia((prev) => {
      const idx = prev.findIndex((m) => m.id === item.id);
      let updated: MediaAsset[];
      if (idx >= 0) {
        updated = [...prev];
        updated[idx] = item;
      } else {
        updated = [item, ...prev];
      }
      try {
        localStorage.setItem(STORAGE_KEYS.MEDIA, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  const deleteMediaItem = useCallback((id: string) => {
    setMedia((prev) => {
      const updated = prev.filter((m) => m.id !== id);
      try {
        localStorage.setItem(STORAGE_KEYS.MEDIA, JSON.stringify(updated));
      } catch (e) {}
      dispatchSync();
      return updated;
    });
  }, []);

  // Dynamic Lead & Application savers (sync with Admin Suite V2.0)
  const saveLead = useCallback((lead: any) => {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem("admin_leads");
      const list = stored ? JSON.parse(stored) : [];
      const newLead = {
        id: `LEAD-${Date.now().toString().slice(-4)}`,
        status: "New",
        priority: "High",
        source: "Website Lead Form",
        country: "IN",
        device: "Desktop",
        spamScore: 0,
        duplicate: false,
        date: "Just now",
        expectedValue: "₹50,000",
        assignedTo: "Siddhesh Khond",
        notes: "Inquiry received via website.",
        ...lead,
      };
      const updated = [newLead, ...list];
      localStorage.setItem("admin_leads", JSON.stringify(updated));
      dispatchSync();
    } catch (e) {
      console.warn("Could not save lead to localStorage", e);
    }
  }, []);

  const saveApplication = useCallback((app: any) => {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem("admin_applications");
      const list = stored ? JSON.parse(stored) : [];
      const newApp = {
        id: `APP-${Date.now().toString().slice(-4)}`,
        status: "New",
        appliedDate: "Just now",
        ...app,
      };
      const updated = [newApp, ...list];
      localStorage.setItem("admin_applications", JSON.stringify(updated));
      dispatchSync();
    } catch (e) {
      console.warn("Could not save application to localStorage", e);
    }
  }, []);

  // Dynamic Header Navigation
  const getEffectiveHeaderNav = useCallback(() => {
    const rawNav =
      globals.headerNavItems && globals.headerNavItems.length > 0
        ? globals.headerNavItems
        : DEFAULT_HEADER_NAV;

    // Filter enabled items only & map mega menu / dropdown flag
    const baseNav: { label: string; href: string; hasDropdown?: boolean; isMegaMenu?: boolean; badge?: string }[] = rawNav
      .filter((n) => n.enabled !== false)
      .map((n) => ({
        label: n.label,
        href: n.href,
        hasDropdown: Boolean(n.isMegaMenu || n.href === "/services"),
        isMegaMenu: Boolean(n.isMegaMenu || n.href === "/services"),
        badge: n.badge,
      }));

    const currentHrefs = new Set(baseNav.map((n) => n.href));

    // Append custom or policy pages that have linkToHeader enabled
    pages.forEach((p) => {
      if (p.status === "Published" && p.linkToHeader && !currentHrefs.has(p.slug)) {
        baseNav.push({
          label: p.headerNavLabel || p.title,
          href: p.slug,
          hasDropdown: false,
          isMegaMenu: false,
        });
        currentHrefs.add(p.slug);
      }
    });

    return baseNav;
  }, [globals.headerNavItems, pages]);

  // Dynamic Footer Navigation
  const getEffectiveFooterNav = useCallback(() => {
    const quickLinks = [
      { label: "Home", href: "/" },
      { label: "Our Services", href: "/services" },
      { label: "Client Portfolio", href: "/portfolios" },
      { label: "Tech Journal & Blogs", href: "/blogs" },
      { label: "ERP Pricing Plans", href: "/erp-subscription" },
    ];

    const servicesLinks = [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Custom ERP Systems", href: "/services/erp-software-development" },
      { label: "Mobile Apps (iOS & Android)", href: "/services/application-development" },
      { label: "Search Engine Optimization", href: "/services/search-engine-optimization" },
      { label: "UI/UX & Brand Design", href: "/services/graphics-designing" },
      { label: "WhatsApp & Cloud API", href: "/services/bulk-sms-whatsapp-api" },
    ];

    const companyLinks = [
      { label: "About Webiz Square", href: "/about" },
      { label: "Careers & Openings", href: "/career" },
      { label: "Contact Engineering Team", href: "/contact" },
      { label: "Client Case Studies", href: "/portfolios" },
    ];

    const legalLinks = [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-conditions" },
    ];

    const productsLinks = [
      { label: "Webiz Square One ERP", href: "/products#webiz-square-one" },
      { label: "Bachat Gat Online Portal", href: "/products#bachat-gat" },
      { label: "Enterprise SaaS Suite", href: "/products" },
    ];

    const currentLegalHrefs = new Set(legalLinks.map((l) => l.href));
    const currentQuickHrefs = new Set(quickLinks.map((l) => l.href));
    const currentCompanyHrefs = new Set(companyLinks.map((l) => l.href));
    const currentServicesHrefs = new Set(servicesLinks.map((l) => l.href));
    const currentProductsHrefs = new Set(productsLinks.map((l) => l.href));

    // Dynamic routing of newly added pages to their chosen footer category
    pages.forEach((p) => {
      if (p.status === "Published" && p.linkToFooter) {
        const item = { label: p.footerNavLabel || p.title, href: p.slug };
        const category = p.footerCategory || "Quick Links";

        if (category === "Legal" && !currentLegalHrefs.has(p.slug)) {
          legalLinks.push(item);
          currentLegalHrefs.add(p.slug);
        } else if (category === "Company" && !currentCompanyHrefs.has(p.slug)) {
          companyLinks.push(item);
          currentCompanyHrefs.add(p.slug);
        } else if (category === "Services" && !currentServicesHrefs.has(p.slug)) {
          servicesLinks.push(item);
          currentServicesHrefs.add(p.slug);
        } else if (category === "Products" && !currentProductsHrefs.has(p.slug)) {
          productsLinks.push(item);
          currentProductsHrefs.add(p.slug);
        } else if (!currentQuickHrefs.has(p.slug)) {
          quickLinks.push(item);
          currentQuickHrefs.add(p.slug);
        }
      }
    });

    return {
      quickLinks,
      services: servicesLinks,
      company: companyLinks,
      legal: legalLinks,
      products: productsLinks,
    };
  }, [pages]);

  // Reset to defaults
  const resetAllToDefaults = useCallback(() => {
    if (typeof window !== "undefined") {
      Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    }
    setPages(DEFAULT_PAGES);
    setBlogs(BLOG_POSTS);
    setServices(SERVICES);
    setProducts(PRODUCTS);
    setPortfolios(PORTFOLIO_ITEMS);
    setTestimonials(TESTIMONIALS);
    setFaqs(FAQS);
    setTeam(TEAM_MEMBERS);
    setJobs(CAREER_JOBS);
    setGlobals(DEFAULT_GLOBALS_CONFIG);
    setMedia([]);
    dispatchSync();
  }, []);

  // Export JSON Backup
  const exportBackupJson = useCallback(() => {
    const backupData = {
      version: "2.0",
      exportedAt: new Date().toISOString(),
      pages,
      blogs,
      services,
      products,
      portfolios,
      testimonials,
      faqs,
      team,
      jobs,
      globals,
      media,
    };
    return JSON.stringify(backupData, null, 2);
  }, [pages, blogs, services, products, portfolios, testimonials, faqs, team, jobs, globals, media]);

  // Import JSON Backup
  const importBackupJson = useCallback((jsonString: string): boolean => {
    try {
      const data = JSON.parse(jsonString);
      if (data.pages && Array.isArray(data.pages)) {
        setPages(data.pages);
        localStorage.setItem(STORAGE_KEYS.PAGES, JSON.stringify(data.pages));
      }
      if (data.blogs && Array.isArray(data.blogs)) {
        setBlogs(data.blogs);
        localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(data.blogs));
      }
      if (data.services && Array.isArray(data.services)) {
        setServices(data.services);
        localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(data.services));
      }
      if (data.products && Array.isArray(data.products)) {
        setProducts(data.products);
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(data.products));
      }
      if (data.portfolios && Array.isArray(data.portfolios)) {
        setPortfolios(data.portfolios);
        localStorage.setItem(STORAGE_KEYS.PORTFOLIOS, JSON.stringify(data.portfolios));
      }
      if (data.globals) {
        setGlobals((prev) => ({ ...prev, ...data.globals }));
        localStorage.setItem(STORAGE_KEYS.GLOBALS, JSON.stringify(data.globals));
      }
      dispatchSync();
      return true;
    } catch (e) {
      console.error("Failed to import backup JSON", e);
      return false;
    }
  }, []);

  const value = useMemo(
    () => ({
      pages,
      blogs,
      services,
      products,
      portfolios,
      testimonials,
      faqs,
      team,
      jobs,
      globals,
      media,
      isLoaded,
      savePage,
      deletePage,
      getPageBySlug,
      saveBlog,
      deleteBlog,
      getBlogBySlug,
      saveService,
      deleteService,
      saveProduct,
      deleteProduct,
      savePortfolio,
      deletePortfolio,
      saveGlobals,
      saveMediaItem,
      deleteMediaItem,
      saveLead,
      saveApplication,
      getEffectiveHeaderNav,
      getEffectiveFooterNav,
      resetAllToDefaults,
      exportBackupJson,
      importBackupJson,
    }),
    [
      pages,
      blogs,
      services,
      products,
      portfolios,
      testimonials,
      faqs,
      team,
      jobs,
      globals,
      media,
      isLoaded,
      savePage,
      deletePage,
      getPageBySlug,
      saveBlog,
      deleteBlog,
      getBlogBySlug,
      saveService,
      deleteService,
      saveProduct,
      deleteProduct,
      savePortfolio,
      deletePortfolio,
      saveGlobals,
      saveMediaItem,
      deleteMediaItem,
      saveLead,
      saveApplication,
      getEffectiveHeaderNav,
      getEffectiveFooterNav,
      resetAllToDefaults,
      exportBackupJson,
      importBackupJson,
    ]
  );

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
};

export const useSiteContent = (): SiteContentContextType => {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error("useSiteContent must be used within a SiteContentProvider");
  }
  return context;
};
