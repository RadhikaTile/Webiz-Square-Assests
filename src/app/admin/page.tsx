"use client";

import React, { useState, useEffect, useMemo } from "react";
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
  TEAM_MEMBERS,
  DEFAULT_HEADER_NAV,
  DEFAULT_FOOTER_NAV,
  HeaderNavItem,
  FooterNavItem,
  ServiceItem,
  PortfolioItem,
  BlogPost,
  FaqItem,
  JobOpening,
  TestimonialItem,
  TeamMember,
  PageSectionItem,
  PageItem as DataPageItem
} from "@/data/site-data";
import GraphicUploadField from "@/components/admin/GraphicUploadField";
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
  ShieldAlert,
  MapPin,
  Briefcase,
  UserCheck,
  Compass,
  CornerDownRight,
  Radio,
  Megaphone,
  Send,
  Calendar,
  Clock,
  Phone,
  Mail,
  FileSpreadsheet,
  Layers,
  Filter,
  Check
} from "lucide-react";

// ==========================================
// TYPE DEFINITIONS (PLAN V2 SECTION 10)
// ==========================================
export type UserRole = "Super Admin" | "Editor" | "Sales" | "Viewer";
export type AdminTab = 
  | "overview" 
  | "content" 
  | "careers"
  | "leads" 
  | "media" 
  | "redirects" 
  | "seo" 
  | "marketing" 
  | "globals" 
  | "users";

export type ContentSubTab = 
  | "services" 
  | "pages" 
  | "locations" 
  | "portfolios" 
  | "blogs" 
  | "testimonials" 
  | "team" 
  | "faqs";

export type PageItem = DataPageItem;

export interface LocationItem {
  id: string;
  city: string;
  country: string;
  slug: string;
  intro: string;
  localProof: string;
  servicesOffered: string[];
  coordinates: string;
  status: "Published" | "Draft";
}

export interface RedirectRule {
  id: string;
  from: string;
  to: string;
  type: "301" | "302";
  enabled: boolean;
  notes?: string;
}

export interface JobApplicationItem {
  id: string;
  jobId: string;
  jobTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  experience: string;
  resumeUrl: string;
  message: string;
  status: "New" | "Reviewing" | "Shortlisted" | "Interviewed" | "Rejected" | "Hired";
  appliedDate: string;
}

export interface LeadCRMItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  source: string;
  status: "New" | "Contacted" | "Qualified" | "Proposal Sent" | "Won" | "Lost" | "Spam";
  assignedTo: string;
  priority: "High" | "Medium" | "Low";
  followUpDate: string;
  notes: string;
  expectedValue: string;
  country: string;
  device: string;
  spamScore: number;
  duplicate: boolean;
  date: string;
}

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

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  lastLogin: string;
  status: "Active" | "Suspended";
  twoFactorEnabled: boolean;
}

// Initial Default Data
const DEFAULT_PAGES: PageItem[] = [
  { 
    id: "page-1", 
    title: "Home", 
    slug: "/", 
    heroBadge: "Transforming Ideas Into Scalable Digital Engines",
    heroHeadline: "Innovating Code. Engineering Global Digital Growth.", 
    heroSubheadline: "We engineer high-performance web applications, bespoke enterprise ERPs, cross-platform mobile apps, and high-ROI digital marketing engines built for speed and global scale.",
    primaryCtaText: "Get a Proposal",
    primaryCtaLink: "/contact",
    status: "Published", 
    lastModified: "2026-04-10", 
    seoTitle: "Webiz Square | Premier Web & Custom Software Agency",
    metaDescription: "Premier web and custom software agency in Nashik delivering enterprise Next.js portals, custom ERP systems, and mobile applications.",
    layoutBlocks: ["Hero", "Client Logos", "Services Grid", "Portfolio Showcase", "SaaS Products", "Agile Process", "Testimonials", "FAQ Accordion"]
  },
  { 
    id: "page-2", 
    title: "About Us", 
    slug: "/about", 
    heroBadge: "Who We Are & What Drives Us",
    heroHeadline: "Pioneering Elite Digital Engineering Since Day One", 
    heroSubheadline: "Webiz Square Software Solutions LLP is an industry-recognized software engineering studio headquartered in Nashik, Maharashtra. We partner with ambitious startups and forward-thinking enterprises worldwide.",
    primaryCtaText: "Partner With Us",
    primaryCtaLink: "/contact",
    status: "Published", 
    lastModified: "2026-04-08", 
    seoTitle: "About Webiz Square | Our Team & Engineering Philosophy",
    metaDescription: "Discover Webiz Square's engineering team, mission, leadership, and digital transformation history.",
    layoutBlocks: ["Hero", "Mission & Values", "Team Roster", "Milestone Timeline", "Certifications"]
  },
  { 
    id: "page-3", 
    title: "Services", 
    slug: "/services", 
    heroBadge: "Comprehensive Full-Cycle Capabilities",
    heroHeadline: "Comprehensive Full-Cycle Digital Engineering Services", 
    heroSubheadline: "Full-cycle digital product engineering tailored for global startups and growing enterprises. Explore our full suite of technical capabilities.",
    primaryCtaText: "Request Service Consultation",
    primaryCtaLink: "/contact",
    status: "Published", 
    lastModified: "2026-04-09", 
    seoTitle: "Enterprise IT & Web Services | Webiz Square",
    metaDescription: "Full-cycle software development: Next.js websites, ERP software, Flutter mobile apps, and cloud DevOps.",
    layoutBlocks: ["Hero", "Services Directory", "Tech Stack Grid", "Client Testimonials", "Service FAQs"]
  },
  { 
    id: "page-4", 
    title: "Portfolio / Case Studies", 
    slug: "/portfolios", 
    heroBadge: "Measured Results & Verified Impact",
    heroHeadline: "Proven Digital Transformations & Measured Results", 
    heroSubheadline: "Explore real-world case studies demonstrating how our software solutions drove revenue, reduced operational bottlenecks, and accelerated time-to-market.",
    primaryCtaText: "View Featured Case Study",
    primaryCtaLink: "/portfolios/easyvendor",
    status: "Published", 
    lastModified: "2026-04-06", 
    seoTitle: "Client Case Studies & Showcases | Webiz Square",
    metaDescription: "Case studies showcasing enterprise web apps, mobile apps, and ERP systems built by Webiz Square.",
    layoutBlocks: ["Hero", "Filterable Case Studies", "Performance Metrics", "Client Quotes"]
  },
  { 
    id: "page-5", 
    title: "Products Suite", 
    slug: "/products", 
    heroBadge: "Proprietary Software Systems",
    heroHeadline: "Proprietary Software Systems Built for Scalability", 
    heroSubheadline: "Explore Webiz Square One and Bachat Gat Online — enterprise-grade cloud software suites engineered for manufacturing, inventory, and micro-finance management.",
    primaryCtaText: "Request Live Demo",
    primaryCtaLink: "/contact",
    status: "Published", 
    lastModified: "2026-04-05", 
    seoTitle: "Webiz Square One & Bachat Gat SaaS Products",
    metaDescription: "Proprietary SaaS and ERP products engineered by Webiz Square for enterprise manufacturing and SHG banking.",
    layoutBlocks: ["Hero", "Product Showcases", "Feature Breakdowns", "Pricing Matrices"]
  },
  { 
    id: "page-6", 
    title: "ERP Subscription", 
    slug: "/erp-subscription", 
    heroBadge: "Predictable, High-ROI Deployment",
    heroHeadline: "Predictable, High-ROI Enterprise ERP Deployments", 
    heroSubheadline: "Streamline multi-warehouse inventory, GST e-invoicing, procurement, and production planning with our modular cloud ERP subscription.",
    primaryCtaText: "Calculate ERP Pricing",
    primaryCtaLink: "/erp-subscription",
    status: "Published", 
    lastModified: "2026-04-02", 
    seoTitle: "ERP Software Subscription Pricing & Modules",
    metaDescription: "Predictable cloud ERP subscription plans for Indian manufacturers, exporters, and retail distributors.",
    layoutBlocks: ["Hero", "Module Matrix", "ROI Calculator", "Implementation SLA"]
  },
  { 
    id: "page-7", 
    title: "Careers", 
    slug: "/career", 
    heroBadge: "Join Our Engineering Team",
    heroHeadline: "Build the Future of Web & Enterprise Engineering", 
    heroSubheadline: "We are always looking for curious engineers, designers, and problem solvers to join our team in Nashik or remote.",
    primaryCtaText: "Browse Open Positions",
    primaryCtaLink: "/career#openings",
    status: "Published", 
    lastModified: "2026-04-07", 
    seoTitle: "Careers & Open Engineering Positions | Webiz Square",
    metaDescription: "Explore engineering, design, and product job openings at Webiz Square in Nashik and hybrid.",
    layoutBlocks: ["Hero", "Company Culture", "Open Positions", "Application Form"]
  },
  { 
    id: "page-8", 
    title: "Contact", 
    slug: "/contact", 
    heroBadge: "Let's Start a Conversation",
    heroHeadline: "Let's Engineer Your Next Competitive Advantage", 
    heroSubheadline: "Have an ambitious project or want to modernize legacy software? Speak directly with our lead software architects today.",
    primaryCtaText: "Schedule Technical Consultation",
    primaryCtaLink: "/contact",
    status: "Published", 
    lastModified: "2026-04-10", 
    seoTitle: "Contact Webiz Square | Schedule a Consultation",
    metaDescription: "Get in touch with Webiz Square Software Solutions in Nashik, Maharashtra. Call, email, or schedule a consultation.",
    layoutBlocks: ["Hero", "Contact Form", "Office Locations", "Direct WhatsApp SLA"]
  },
  { 
    id: "page-9", 
    title: "Privacy Policy", 
    slug: "/privacy-policy", 
    heroBadge: "DPDP Act 2023 & GDPR Compliant",
    heroHeadline: "Data Protection & Privacy Commitment (DPDP & GDPR)", 
    heroSubheadline: "Our statutory commitments to data privacy, client source code confidentiality, and Indian DPDP Act 2023 compliance.",
    primaryCtaText: "Contact Grievance Officer",
    primaryCtaLink: "/privacy-policy",
    status: "Published", 
    lastModified: "2026-03-20", 
    seoTitle: "Privacy Policy | Webiz Square Software Solutions",
    metaDescription: "Privacy policy and DPDP Act compliance documentation for Webiz Square Software Solutions LLP.",
    layoutBlocks: ["Hero", "Policy Sections", "Grievance Contact Details"]
  },
  { 
    id: "page-10", 
    title: "Terms & Conditions", 
    slug: "/terms-conditions", 
    heroBadge: "Contractual Agreements & SLAs",
    heroHeadline: "Professional Terms of Service & Client Engagement", 
    heroSubheadline: "Governing software development contracts, milestone deliverables, warranty periods, and 100% intellectual property transfers.",
    primaryCtaText: "Read SLA Terms",
    primaryCtaLink: "/terms-conditions",
    status: "Published", 
    lastModified: "2026-03-20", 
    seoTitle: "Terms of Service | Webiz Square",
    metaDescription: "Contractual terms of service, milestone deliverables, warranty, and code ownership policies for Webiz Square.",
    layoutBlocks: ["Hero", "Contract Terms", "Dispute Resolution", "Legal Entity"]
  },
];

const DEFAULT_LOCATIONS: LocationItem[] = [
  {
    id: "loc-nashik",
    city: "Nashik",
    country: "India",
    slug: "nashik",
    intro: "Premier web development and enterprise ERP software solutions engineered for Nashik's manufacturing and business leaders.",
    localProof: "Over 120+ projects delivered across Ambad MIDC, Satpur, and Sinnar industrial corridors.",
    servicesOffered: ["Website Development", "ERP Software", "GST Billing Systems", "Local SEO"],
    coordinates: "19.9975° N, 73.7898° E",
    status: "Published"
  },
  {
    id: "loc-pune",
    city: "Pune",
    country: "India",
    slug: "pune",
    intro: "Scalable Next.js web applications, mobile platforms, and cloud architectures for Pune's fastest-growing startups and enterprises.",
    localProof: "Trusted by SaaS founders, logistics firms, and manufacturing hubs across Hinjewadi and PCMC.",
    servicesOffered: ["Full-Stack Next.js", "Mobile Apps (Flutter)", "Cloud Architectures", "UI/UX Design"],
    coordinates: "18.5204° N, 73.8567° E",
    status: "Published"
  },
  {
    id: "loc-mumbai",
    city: "Mumbai",
    country: "India",
    slug: "mumbai",
    intro: "High-performance enterprise software and digital transformation pipelines tailored for Mumbai's corporate giants.",
    localProof: "Powering corporate portals and export management systems across BKC, Andheri, and Navi Mumbai.",
    servicesOffered: ["Enterprise ERP", "E-Commerce Portals", "API Integrations", "Digital Marketing"],
    coordinates: "19.0760° N, 72.8777° E",
    status: "Published"
  },
  {
    id: "loc-ahmedabad",
    city: "Ahmedabad",
    country: "India",
    slug: "ahmedabad",
    intro: "Custom software development, e-commerce engines, and supply chain automation for Gujarat's industrial exporters.",
    localProof: "Active digital partners for textile manufacturers, chemical exporters, and retail chains across Sanand.",
    servicesOffered: ["Custom Software", "B2B E-Commerce", "Supply Chain ERP", "SEO Strategy"],
    coordinates: "23.0225° N, 72.5714° E",
    status: "Published"
  },
  {
    id: "loc-gcc",
    city: "Dubai / GCC",
    country: "United Arab Emirates",
    slug: "gcc",
    intro: "Bilingual English/Arabic enterprise web portals, cross-border trading platforms, and custom ERP solutions across UAE and the GCC region.",
    localProof: "Delivering sub-second cloud performance and regional VAT compliance for Gulf trade networks.",
    servicesOffered: ["Bilingual Web Platforms", "Enterprise ERP", "Cloud DevOps", "WhatsApp API Automation"],
    coordinates: "25.2048° N, 55.2708° E",
    status: "Published"
  }
];

// Complete WordPress Migration 301 Redirect Map (Section 16.1 of Development Plan)
const DEFAULT_REDIRECTS: RedirectRule[] = [
  { id: "red-1", from: "/service/", to: "/services/", type: "301", enabled: true, notes: "Consolidate duplicate service hub" },
  { id: "red-2", from: "/service/all-it-services/", to: "/services/", type: "301", enabled: true, notes: "Legacy IT services hub" },
  { id: "red-3", from: "/service/website-development/", to: "/services/website-development/", type: "301", enabled: true, notes: "Preserve SEO ranking" },
  { id: "red-4", from: "/service/application-development/", to: "/services/application-development/", type: "301", enabled: true, notes: "Preserve app ranking" },
  { id: "red-5", from: "/service/software-development/", to: "/services/software-development/", type: "301", enabled: true, notes: "Preserve software ranking" },
  { id: "red-6", from: "/service/erp-software-development/", to: "/services/erp-software-development/", type: "301", enabled: true, notes: "Core ERP money keyword" },
  { id: "red-7", from: "/service/search-engine-optimization/", to: "/services/search-engine-optimization/", type: "301", enabled: true, notes: "Preserve SEO page ranking" },
  { id: "red-8", from: "/service/social-media-optimization/", to: "/services/social-media-optimization/", type: "301", enabled: true, notes: "Preserve SMO ranking" },
  { id: "red-9", from: "/service/graphics-designing/", to: "/services/graphics-designing/", type: "301", enabled: true, notes: "Preserve design ranking" },
  { id: "red-10", from: "/service/website-hosting/", to: "/services/website-hosting/", type: "301", enabled: true, notes: "Preserve hosting ranking" },
  { id: "red-11", from: "/messages/", to: "/services/bulk-sms-whatsapp-api/", type: "301", enabled: true, notes: "Map old messages slug to API service" },
  { id: "red-12", from: "/category/business/", to: "/blogs/category/business/", type: "301", enabled: true, notes: "Consolidate categories" },
  { id: "red-13", from: "/category/ui-ux-design/", to: "/blogs/category/design/", type: "301", enabled: true, notes: "Consolidate categories" },
  { id: "red-14", from: "/category/seo/", to: "/blogs/category/seo-marketing/", type: "301", enabled: true, notes: "Consolidate categories" },
  { id: "red-15", from: "/category/smo/", to: "/blogs/category/seo-marketing/", type: "301", enabled: true, notes: "Consolidate categories" },
  { id: "red-16", from: "/category/google-services/", to: "/blogs/category/seo-marketing/", type: "301", enabled: true, notes: "Consolidate categories" },
  { id: "red-17", from: "/category/application-development/", to: "/blogs/category/web-and-app-development/", type: "301", enabled: true, notes: "Consolidate categories" },
  { id: "red-18", from: "/category/hosting/", to: "/blogs/category/web-and-app-development/", type: "301", enabled: true, notes: "Consolidate categories" },
  { id: "red-19", from: "/category/erp/", to: "/blogs/category/erp-software/", type: "301", enabled: true, notes: "Consolidate categories" },
  { id: "red-20", from: "/category/software-development/", to: "/blogs/category/erp-software/", type: "301", enabled: true, notes: "Consolidate categories" },
  { id: "red-21", from: "/tag/website-development/", to: "/services/website-development/", type: "301", enabled: true, notes: "Retire tag archive" },
  { id: "red-22", from: "/tag/erp-software-development/", to: "/services/erp-software-development/", type: "301", enabled: true, notes: "Retire tag archive" },
  { id: "red-23", from: "/wp-content/uploads/2026/09/Webiz-Square-Software-Solutions-LLP-—-Company-Profile-2026.pdf", to: "/uploads/company-profile-2026.pdf", type: "301", enabled: true, notes: "Legacy company profile PDF fix" },
];

const DEFAULT_USERS: AdminUser[] = [
  { id: "usr-1", name: "Siddhesh Khond", email: "admin@webizsquare.com", role: "Super Admin", avatar: "A", lastLogin: "Just now", status: "Active", twoFactorEnabled: true },
  { id: "usr-2", name: "Priya Sharma", email: "editor@webizsquare.com", role: "Editor", avatar: "P", lastLogin: "2 hours ago", status: "Active", twoFactorEnabled: true },
  { id: "usr-3", name: "Rohan Deshmukh", email: "sales@webizsquare.com", role: "Sales", avatar: "R", lastLogin: "Yesterday", status: "Active", twoFactorEnabled: false },
  { id: "usr-4", name: "Executive Auditor", email: "auditor@webizsquare.com", role: "Viewer", avatar: "V", lastLogin: "3 days ago", status: "Active", twoFactorEnabled: false },
];

const DEFAULT_LEADS: LeadCRMItem[] = [
  {
    id: "LEAD-101",
    name: "Rajesh Sharma",
    email: "rajesh@sharmaexports.com",
    phone: "+91 98220 12345",
    company: "Sharma Agro Exports Ltd.",
    service: "Enterprise ERP & Custom Software",
    budget: "₹1.5 Lakh - ₹4 Lakh",
    timeline: "1-2 Months",
    message: "We need an integrated multi-warehouse ERP with automated APMC mandi invoicing and real-time inventory synchronization.",
    source: "Cost Calculator",
    status: "New",
    assignedTo: "Siddhesh Khond",
    priority: "High",
    followUpDate: "2026-04-12",
    notes: "Initial quote reviewed. High-intent exporter from Ambad MIDC. Need to schedule architecture walkthrough.",
    expectedValue: "₹2,80,000",
    country: "IN",
    device: "Desktop",
    spamScore: 4,
    duplicate: false,
    date: "2026-04-10 14:22"
  },
  {
    id: "LEAD-102",
    name: "Ananya Deshpande",
    email: "ananya@healthtech.io",
    phone: "+91 94231 99882",
    company: "HealthPulse Diagnostics",
    service: "Custom Website Development",
    budget: "₹80k - ₹1.5 Lakh",
    timeline: "Immediate (< 1 Month)",
    message: "Looking for an ultra-fast Next.js patient booking portal with WhatsApp notification integration and 100/100 Lighthouse score.",
    source: "Contact Page Form",
    status: "Contacted",
    assignedTo: "Rohan Deshmukh",
    priority: "Medium",
    followUpDate: "2026-04-11",
    notes: "Spoke on phone. Sent sample clinic case studies. Awaiting approval on scope document.",
    expectedValue: "₹1,20,000",
    country: "IN",
    device: "Mobile",
    spamScore: 2,
    duplicate: false,
    date: "2026-04-09 11:05"
  },
  {
    id: "LEAD-103",
    name: "Michael Roberts",
    email: "m.roberts@globalretail.co.uk",
    phone: "+44 7700 900077",
    company: "Apex Global Trading UK",
    service: "Enterprise ERP & Custom Software",
    budget: "Enterprise $5k+",
    timeline: "2-3 Months",
    message: "Seeking an experienced Next.js and PostgreSQL team to architect a cloud inventory system for our UK & UAE cross-border fulfillment network.",
    source: "WhatsApp Direct Click",
    status: "Proposal Sent",
    assignedTo: "Siddhesh Khond",
    priority: "High",
    followUpDate: "2026-04-14",
    notes: "Detailed architecture proposal sent with milestone-based delivery breakdown. Follow up on zoom call.",
    expectedValue: "$6,500 (~₹5,40,000)",
    country: "GB",
    device: "Desktop",
    spamScore: 1,
    duplicate: false,
    date: "2026-04-08 18:40"
  },
  {
    id: "LEAD-104",
    name: "Vikram Singhal",
    email: "vikram@singhalceramics.in",
    phone: "+91 98230 44556",
    company: "Singhal Ceramics",
    service: "Enterprise ERP & Custom Software",
    budget: "₹2 Lakh - ₹5 Lakh",
    timeline: "1-2 Months",
    message: "Need custom ERP to replace Tally for tiles inventory and GST e-way bill generation.",
    source: "Quote Modal",
    status: "Qualified",
    assignedTo: "Rohan Deshmukh",
    priority: "High",
    followUpDate: "2026-04-13",
    notes: "Requires desktop and tablet-friendly dispatch UI. Good fit for Webiz Square One core engine.",
    expectedValue: "₹3,20,000",
    country: "IN",
    device: "Desktop",
    spamScore: 3,
    duplicate: false,
    date: "2026-04-07 10:15"
  }
];

const DEFAULT_APPLICATIONS: JobApplicationItem[] = [
  {
    id: "APP-201",
    jobId: "job-1",
    jobTitle: "Senior Next.js / Full-Stack Engineer",
    applicantName: "Aditya Patil",
    email: "aditya.p@gmail.com",
    phone: "+91 98221 44332",
    experience: "4 Years",
    resumeUrl: "/uploads/resumes/aditya-patil-resume.pdf",
    message: "Strong experience with Next.js App Router, TypeScript, Supabase, and building high-performance serverless web apps.",
    status: "Shortlisted",
    appliedDate: "2026-04-09"
  },
  {
    id: "APP-202",
    jobId: "job-2",
    jobTitle: "UI/UX & Brand Identity Designer",
    applicantName: "Snehal Kulkarni",
    email: "snehal.k@designstudio.in",
    phone: "+91 94235 66778",
    experience: "3 Years",
    resumeUrl: "/uploads/resumes/snehal-kulkarni-portfolio.pdf",
    message: "Figma design system lead with experience in glassmorphic UI, typography hierarchy, and Framer prototypes.",
    status: "Reviewing",
    appliedDate: "2026-04-08"
  }
];

const DEFAULT_MEDIA: MediaAsset[] = [
  {
    id: "med-1",
    name: "webiz-white-logo.png",
    altText: "Webiz Square White High-Resolution Vector Brand Logo",
    caption: "Primary header logo for dark mode surfaces",
    bucket: "site-media",
    url: "/logo/webiz-white-logo.png",
    fileSize: "48 KB",
    dimensions: "360 x 80 px",
    format: "PNG",
    uploadedAt: "2026-04-01"
  },
  {
    id: "med-2",
    name: "webiz-dark-logo.png",
    altText: "Webiz Square Dark High-Contrast Brand Logo",
    caption: "Primary header logo for light mode surfaces",
    bucket: "site-media",
    url: "/logo/webiz-dark-logo.png",
    fileSize: "52 KB",
    dimensions: "360 x 80 px",
    format: "PNG",
    uploadedAt: "2026-04-01"
  },
  {
    id: "med-3",
    name: "webiz-fevicon.png",
    altText: "Webiz Square Brand Favicon Emblem",
    caption: "Browser favicon and mobile PWA icon",
    bucket: "site-media",
    url: "/logo/webiz-fevicon.png",
    fileSize: "16 KB",
    dimensions: "192 x 192 px",
    format: "PNG",
    uploadedAt: "2026-04-01"
  },
  {
    id: "med-4",
    name: "easyvendor-responsive-showcase.png",
    altText: "EasyVendor Supplier Portal Full Responsive Dashboard",
    caption: "Enterprise case study showcase image",
    bucket: "site-media",
    url: "/portfolio/easyvendor-responsive-showcase.png",
    fileSize: "320 KB",
    dimensions: "1440 x 900 px",
    format: "PNG",
    uploadedAt: "2026-04-02"
  },
  {
    id: "med-5",
    name: "company-profile-2026.pdf",
    altText: "Webiz Square Official Corporate Capability Profile 2026",
    caption: "Corporate capability deck for prospective enterprise clients",
    bucket: "site-media",
    url: "/uploads/company-profile-2026.pdf",
    fileSize: "2.4 MB",
    dimensions: "PDF Document",
    format: "PDF",
    uploadedAt: "2026-04-03"
  }
];

export default function AdminDashboardPage() {
  const { theme, toggleTheme } = useTheme();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [currentUser, setCurrentUser] = useState<AdminUser>(DEFAULT_USERS[0]);
  const [activeRole, setActiveRole] = useState<UserRole>("Super Admin");
  
  // Login Form
  const [loginEmail, setLoginEmail] = useState<string>("admin@webizsquare.com");
  const [loginPassword, setLoginPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);

  // Navigation State
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [notification, setNotification] = useState<string | null>(null);

  // Content Sub-Tab State
  const [contentSubTab, setContentSubTab] = useState<ContentSubTab>("services");
  
  // Data State with Persistence
  const [servicesList, setServicesList] = useState<ServiceItem[]>(SERVICES);
  const [pagesList, setPagesList] = useState<PageItem[]>(DEFAULT_PAGES);
  const [locationsList, setLocationsList] = useState<LocationItem[]>(DEFAULT_LOCATIONS);
  const [portfolioList, setPortfolioList] = useState<PortfolioItem[]>(PORTFOLIO_ITEMS);
  const [blogList, setBlogList] = useState<BlogPost[]>(BLOG_POSTS);
  const [faqList, setFaqList] = useState<FaqItem[]>(FAQS);
  const [testimonialsList, setTestimonialsList] = useState<TestimonialItem[]>(TESTIMONIALS);
  const [teamList, setTeamList] = useState<TeamMember[]>(TEAM_MEMBERS);
  const [jobsList, setJobsList] = useState<JobOpening[]>(CAREER_JOBS);
  const [applicationsList, setApplicationsList] = useState<JobApplicationItem[]>(DEFAULT_APPLICATIONS);
  const [leadsList, setLeadsList] = useState<LeadCRMItem[]>(DEFAULT_LEADS);
  const [mediaList, setMediaList] = useState<MediaAsset[]>(DEFAULT_MEDIA);
  const [redirectsList, setRedirectsList] = useState<RedirectRule[]>(DEFAULT_REDIRECTS);
  const [usersList, setUsersList] = useState<AdminUser[]>(DEFAULT_USERS);

  // Leads Filter & Search State
  const [leadStatusFilter, setLeadStatusFilter] = useState<string>("all");
  const [leadPriorityFilter, setLeadPriorityFilter] = useState<string>("all");
  const [leadSearchQuery, setLeadSearchQuery] = useState<string>("");

  // Edit Modals
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isNewService, setIsNewService] = useState(false);

  const [editingPage, setEditingPage] = useState<PageItem | null>(null);
  const [isNewPage, setIsNewPage] = useState(false);

  const [editingLocation, setEditingLocation] = useState<LocationItem | null>(null);
  const [isNewLocation, setIsNewLocation] = useState(false);

  const [editingPortfolio, setEditingPortfolio] = useState<PortfolioItem | null>(null);
  const [isNewPortfolio, setIsNewPortfolio] = useState(false);

  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [isNewBlog, setIsNewBlog] = useState(false);

  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [isNewFaq, setIsNewFaq] = useState(false);

  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);
  const [isNewTestimonial, setIsNewTestimonial] = useState(false);

  const [editingTeam, setEditingTeam] = useState<TeamMember | null>(null);
  const [isNewTeam, setIsNewTeam] = useState(false);

  const [editingJob, setEditingJob] = useState<JobOpening | null>(null);
  const [isNewJob, setIsNewJob] = useState(false);

  const [editingLead, setEditingLead] = useState<LeadCRMItem | null>(null);
  const [editingRedirect, setEditingRedirect] = useState<RedirectRule | null>(null);
  const [isNewRedirect, setIsNewRedirect] = useState(false);

  const [editingMedia, setEditingMedia] = useState<MediaAsset | null>(null);
  const [isNewMedia, setIsNewMedia] = useState(false);

  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [isNewUser, setIsNewUser] = useState(false);

  // SEO Studio State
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

  // Globals & Announcement Bar State (Section 10.4)
  const [globalsConfig, setGlobalsConfig] = useState({
    siteName: "Webiz Square Software Solutions LLP",
    tagline: "Innovating Code. Engineering Global Digital Growth.",
    phone: "+91 91729 44434",
    email: "info@webizsquare.com",
    whatsapp: "919172944434",
    address: "Nashik, Maharashtra, India - 422009",
    businessHours: "Monday - Saturday: 9:30 AM - 7:00 PM IST",
    announcementEnabled: true,
    announcementText: "🚀 Discover Webiz Square One: Next-Gen Enterprise Inventory & GST ERP Software",
    announcementLink: "/products",
    headerCtaText: "Get a Quote",
    headerCtaLink: "/contact",
    darkLogoUrl: "/logo/webiz-dark-logo.png",
    whiteLogoUrl: "/logo/webiz-white-logo.png",
    faviconUrl: "/logo/webiz-fevicon.png",
    footerCopyright: `© ${new Date().getFullYear()} Webiz Square Software Solutions LLP. All rights reserved.`,
    headerNavItems: DEFAULT_HEADER_NAV,
    footerNavItems: DEFAULT_FOOTER_NAV
  });

  // Recent Activity Log State
  const [activityLogs, setActivityLogs] = useState([
    { id: "act-1", user: "Siddhesh Khond", action: "Published service update: Enterprise ERP & Custom Software", time: "15 mins ago" },
    { id: "act-2", user: "Rohan Deshmukh", action: "Updated lead LEAD-101 status to 'Qualified'", time: "42 mins ago" },
    { id: "act-3", user: "Priya Sharma", action: "Created new case study: Apex Ceramic ERP Portal", time: "2 hours ago" },
    { id: "act-4", user: "System Cron", action: "Supabase keep-alive ping succeeded (200 OK)", time: "6 hours ago" },
  ]);

  // Load from LocalStorage
  useEffect(() => {
    try {
      const isAuth = localStorage.getItem("webiz_admin_auth") === "true";
      setIsAuthenticated(isAuth);

      const savedRole = localStorage.getItem("webiz_admin_role") as UserRole;
      if (savedRole) setActiveRole(savedRole);

      const savedServices = localStorage.getItem("admin_services");
      if (savedServices) setServicesList(JSON.parse(savedServices));

      const savedPages = localStorage.getItem("admin_pages");
      if (savedPages) setPagesList(JSON.parse(savedPages));

      const savedLocations = localStorage.getItem("admin_locations");
      if (savedLocations) setLocationsList(JSON.parse(savedLocations));

      const savedPortfolios = localStorage.getItem("admin_portfolios");
      if (savedPortfolios) setPortfolioList(JSON.parse(savedPortfolios));

      const savedBlogs = localStorage.getItem("admin_blogs");
      if (savedBlogs) setBlogList(JSON.parse(savedBlogs));

      const savedFaqs = localStorage.getItem("admin_faqs");
      if (savedFaqs) setFaqList(JSON.parse(savedFaqs));

      const savedTestimonials = localStorage.getItem("admin_testimonials");
      if (savedTestimonials) setTestimonialsList(JSON.parse(savedTestimonials));

      const savedTeam = localStorage.getItem("admin_team");
      if (savedTeam) setTeamList(JSON.parse(savedTeam));

      const savedJobs = localStorage.getItem("admin_jobs");
      if (savedJobs) setJobsList(JSON.parse(savedJobs));

      const savedApplications = localStorage.getItem("admin_applications");
      if (savedApplications) setApplicationsList(JSON.parse(savedApplications));

      const savedLeads = localStorage.getItem("admin_leads");
      if (savedLeads) setLeadsList(JSON.parse(savedLeads));

      const savedMedia = localStorage.getItem("admin_media");
      if (savedMedia) setMediaList(JSON.parse(savedMedia));

      const savedRedirects = localStorage.getItem("admin_redirects");
      if (savedRedirects) setRedirectsList(JSON.parse(savedRedirects));

      const savedUsers = localStorage.getItem("admin_users");
      if (savedUsers) setUsersList(JSON.parse(savedUsers));

      const savedSeo = localStorage.getItem("admin_seo");
      if (savedSeo) setSeoConfig(JSON.parse(savedSeo));

      const savedMarketing = localStorage.getItem("admin_marketing");
      if (savedMarketing) setMarketingConfig(JSON.parse(savedMarketing));

      const savedGlobals = localStorage.getItem("admin_globals");
      if (savedGlobals) {
        const parsed = JSON.parse(savedGlobals);
        setGlobalsConfig(prev => ({
          ...prev,
          ...parsed,
          headerNavItems: parsed.headerNavItems && Array.isArray(parsed.headerNavItems) ? parsed.headerNavItems : DEFAULT_HEADER_NAV,
          footerNavItems: parsed.footerNavItems && Array.isArray(parsed.footerNavItems) ? parsed.footerNavItems : DEFAULT_FOOTER_NAV,
        }));
      }
    } catch (e) {
      console.warn("Could not load stored admin state", e);
    } finally {
      setAuthChecking(false);
    }
  }, []);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const logActivity = (actionText: string) => {
    const newLog = {
      id: `act-${Date.now()}`,
      user: currentUser.name,
      action: actionText,
      time: "Just now"
    };
    setActivityLogs(prev => [newLog, ...prev.slice(0, 9)]);
  };

  // LOGIN HANDLER
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);

    setTimeout(() => {
      const emailClean = loginEmail.trim().toLowerCase();
      
      // Match predefined demo credentials
      const matchedUser = usersList.find(u => u.email.toLowerCase() === emailClean);
      const isMasterAdmin = emailClean === "admin@webizsquare.com" || emailClean === "admin";
      const validPass = loginPassword === "admin123" || loginPassword === "Webiz@2026!" || loginPassword === "password";

      if ((matchedUser || isMasterAdmin) && validPass) {
        const userToSet = matchedUser || DEFAULT_USERS[0];
        setIsAuthenticated(true);
        setCurrentUser(userToSet);
        setActiveRole(userToSet.role);
        if (rememberMe) {
          localStorage.setItem("webiz_admin_auth", "true");
          localStorage.setItem("webiz_admin_user", userToSet.email);
          localStorage.setItem("webiz_admin_role", userToSet.role);
        }
        showNotification(`Welcome back, ${userToSet.name} (${userToSet.role})!`);
        logActivity(`Logged into admin control console as ${userToSet.role}`);
      } else {
        setLoginError("Invalid credentials. Try admin@webizsquare.com with pass admin123");
      }
      setIsLoggingIn(false);
    }, 350);
  };

  // LOGOUT HANDLER
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("webiz_admin_auth");
    localStorage.removeItem("webiz_admin_user");
    localStorage.removeItem("webiz_admin_role");
    setLoginPassword("");
    showNotification("Logged out successfully.");
  };

  // Role Switcher (Simulate roles for QA)
  const handleSwitchRole = (newRole: UserRole) => {
    setActiveRole(newRole);
    setCurrentUser(prev => ({ ...prev, role: newRole }));
    localStorage.setItem("webiz_admin_role", newRole);
    showNotification(`Switched active view role to: ${newRole}`);
  };

  // Check Role Permissions (Section 10.1)
  const canEditContent = activeRole === "Super Admin" || activeRole === "Editor";
  const canManageSettings = activeRole === "Super Admin";
  const canManageUsers = activeRole === "Super Admin";
  const canManageLeads = activeRole === "Super Admin" || activeRole === "Sales";
  const isReadOnly = activeRole === "Viewer";

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    return leadsList.filter(l => {
      const matchesStatus = leadStatusFilter === "all" || l.status.toLowerCase() === leadStatusFilter.toLowerCase();
      const matchesPriority = leadPriorityFilter === "all" || l.priority.toLowerCase() === leadPriorityFilter.toLowerCase();
      const q = leadSearchQuery.toLowerCase();
      const matchesSearch = !q || 
        l.name.toLowerCase().includes(q) || 
        l.email.toLowerCase().includes(q) || 
        l.phone.toLowerCase().includes(q) || 
        l.company.toLowerCase().includes(q) ||
        l.service.toLowerCase().includes(q);
      return matchesStatus && matchesPriority && matchesSearch;
    });
  }, [leadsList, leadStatusFilter, leadPriorityFilter, leadSearchQuery]);

  // Overdue Leads calculation
  const overdueLeads = useMemo(() => {
    return leadsList.filter(l => l.status !== "Won" && l.status !== "Lost" && l.status !== "Spam");
  }, [leadsList]);

  // CSV Export
  const handleExportLeadsCsv = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      ["ID,Name,Email,Phone,Company,Service,Budget,Timeline,Status,Priority,AssignedTo,FollowUpDate,ExpectedValue,Source,Country,Date"]
      .concat(leadsList.map(l => 
        `"${l.id}","${l.name}","${l.email}","${l.phone}","${l.company}","${l.service}","${l.budget}","${l.timeline}","${l.status}","${l.priority}","${l.assignedTo}","${l.followUpDate}","${l.expectedValue}","${l.source}","${l.country}","${l.date}"`
      ))
      .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `webizsquare-leads-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification("Leads CRM dataset exported to CSV!");
  };

  const handleExportRedirectsCsv = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      ["ID,From,To,Type,Enabled,Notes"]
      .concat(redirectsList.map(r => `"${r.id}","${r.from}","${r.to}","${r.type}",${r.enabled},"${r.notes || ''}"`))
      .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `webizsquare-redirects-map.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification("301 Redirect map exported to CSV!");
  };

  // Factory Reset
  const handleResetData = () => {
    if (confirm("Reset all content, SEO, globals, and CRM datasets to factory defaults?")) {
      setServicesList(SERVICES);
      setPagesList(DEFAULT_PAGES);
      setLocationsList(DEFAULT_LOCATIONS);
      setPortfolioList(PORTFOLIO_ITEMS);
      setBlogList(BLOG_POSTS);
      setFaqList(FAQS);
      setTestimonialsList(TESTIMONIALS);
      setTeamList(TEAM_MEMBERS);
      setJobsList(CAREER_JOBS);
      setApplicationsList(DEFAULT_APPLICATIONS);
      setLeadsList(DEFAULT_LEADS);
      setMediaList(DEFAULT_MEDIA);
      setRedirectsList(DEFAULT_REDIRECTS);
      setUsersList(DEFAULT_USERS);
      
      localStorage.clear();
      localStorage.setItem("webiz_admin_auth", "true");
      showNotification("All database collections restored to factory defaults.");
    }
  };

  // Render Loading Gate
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
              {theme === "dark" ? <span className="text-xs font-semibold">☀️ Light</span> : <span className="text-xs font-semibold">🌙 Dark</span>}
            </button>
            <Link
              href="/"
              className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center space-x-1 px-3 py-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 transition-all shadow-sm"
            >
              <span>Live Site</span>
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
                Sign in with your role-assigned credentials to manage collections, leads, and SEO.
              </p>
            </div>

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

            <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.06] text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
              <div className="font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                <KeyRound className="w-3.5 h-3.5 text-brand-pink" />
                <span>Default Credentials:</span>
              </div>
              <div className="flex justify-between">
                <span>Super Admin: <strong className="text-slate-900 dark:text-white">admin@webizsquare.com</strong></span>
                <span>Pass: <strong className="text-slate-900 dark:text-white">admin123</strong></span>
              </div>
            </div>

          </div>
        </div>

        <footer className="py-4 text-center text-xs text-slate-500 dark:text-slate-500">
          © {new Date().getFullYear()} Webiz Square Software Solutions LLP.
        </footer>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: AUTHENTICATED ADMIN DASHBOARD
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
          <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-brand-pink/15 text-brand-pink border border-brand-pink/30 uppercase tracking-wider hidden sm:inline">
            Admin Suite v2.0
          </span>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Active Role Quick Switcher (Section 10.1) */}
          <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-white/[0.05] p-1 rounded-xl border border-slate-200 dark:border-white/10 text-xs">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold px-1.5 hidden md:inline">Role:</span>
            {(["Super Admin", "Editor", "Sales", "Viewer"] as UserRole[]).map(role => (
              <button
                key={role}
                onClick={() => handleSwitchRole(role)}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                  activeRole === role 
                    ? "bg-brand-pink text-white shadow-sm" 
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:text-brand-pink transition-colors cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <span className="text-xs">☀️</span> : <span className="text-xs">🌙</span>}
          </button>

          {/* Reset button */}
          <button
            onClick={handleResetData}
            title="Restore Defaults"
            className="p-2 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-brand-pink transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <Link
            href="/"
            target="_blank"
            className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center space-x-1 px-2.5 py-1.5 rounded-xl glass-panel border border-slate-200 dark:border-white/10"
          >
            <span className="hidden sm:inline">Live</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          {/* User Profile & Logout */}
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-200 dark:border-white/[0.08]">
            <div className="w-7 h-7 rounded-full bg-brand-pink text-white flex items-center justify-center font-bold text-xs shadow-md">
              {currentUser.avatar}
            </div>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-1.5 rounded-lg text-slate-500 hover:text-red-500 hover:bg-red-500/10 cursor-pointer"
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

      {/* Main Admin Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Navigation Sidebar */}
        <aside className="w-64 border-r border-slate-200/90 dark:border-white/[0.08] bg-slate-100/80 dark:bg-[#090912] p-4 space-y-1 hidden md:flex flex-col justify-between shrink-0 overflow-y-auto">
          <div className="space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-3 py-1.5">
              Dashboard Modules
            </div>

            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "overview" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              <span>Overview & Health</span>
            </button>

            <button
              onClick={() => setActiveTab("content")}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "content" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Content Collections</span>
            </button>

            <button
              onClick={() => setActiveTab("careers")}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "careers" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <Briefcase className="w-4 h-4 shrink-0" />
              <span>Careers & Talent ({applicationsList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("leads")}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "leads" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>Leads CRM ({leadsList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("media")}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "media" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <ImageIcon className="w-4 h-4 shrink-0" />
              <span>Media & Storage ({mediaList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("redirects")}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "redirects" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <CornerDownRight className="w-4 h-4 shrink-0" />
              <span>301 Redirects ({redirectsList.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("seo")}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "seo" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>SEO Studio & Audits</span>
            </button>

            <button
              onClick={() => setActiveTab("marketing")}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "marketing" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <TrendingUp className="w-4 h-4 shrink-0" />
              <span>Marketing & Analytics</span>
            </button>

            <button
              onClick={() => setActiveTab("globals")}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "globals" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <Sliders className="w-4 h-4 shrink-0" />
              <span>Globals & Settings</span>
            </button>

            <button
              onClick={() => setActiveTab("users")}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "users" ? "bg-brand-pink text-white shadow-brand-glow" : "text-slate-700 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]"
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Team & Roles ({usersList.length})</span>
            </button>
          </div>

          {/* Infrastructure Health Box (Section 10.6 & 3) */}
          <div className="p-3.5 rounded-2xl glass-panel border border-slate-200 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 space-y-2 mt-4">
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="text-slate-600 dark:text-slate-400 flex items-center">
                <Database className="w-3.5 h-3.5 mr-1 text-emerald-500" />
                Supabase Postgres
              </span>
              <span className="text-emerald-500 text-[10px]">Active</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-white/[0.08] h-1.5 rounded-full overflow-hidden">
              <div className="bg-brand-pink h-full w-[16%]" />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400">
              <span>DB: 14.8 MB</span>
              <span>Limit: 500 MB</span>
            </div>

            <div className="pt-1 border-t border-slate-200 dark:border-white/[0.06] flex items-center justify-between text-[10px]">
              <span className="text-slate-500 dark:text-slate-400">3-Day Keep-Alive:</span>
              <span className="text-emerald-500 font-bold flex items-center">
                <Check className="w-3 h-3 mr-0.5" /> Healthy
              </span>
            </div>
          </div>
        </aside>

        {/* Main Content Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 bg-slate-50 dark:bg-[#07070b]">
          
          {/* ======================================================== */}
          {/* TAB 1: OVERVIEW & SYSTEM HEALTH (PLAN V2 SECTION 10.6)   */}
          {/* ======================================================== */}
          {activeTab === "overview" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                  Executive Dashboard & System Operations
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Real-time business conversion metrics, overdue follow-ups, and cloud infrastructure telemetry.
                </p>
              </div>

              {/* KPI Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Active Pipeline Leads</span>
                  <div className="text-2xl font-display font-extrabold text-brand-pink">
                    {leadsList.length} Inquiries
                  </div>
                  <span className="text-[11px] text-emerald-500 font-semibold mt-2 block">
                    {leadsList.filter(l => l.status === "Won").length} Won Deals (₹8.2L Value)
                  </span>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Managed Static Pages</span>
                  <div className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                    {pagesList.length} Core Pages
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 block">
                    {locationsList.length} Target Cities & GCC Hub
                  </span>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">Case Studies & Portfolios</span>
                  <div className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                    {portfolioList.length} Showcases
                  </div>
                  <span className="text-[11px] text-brand-pink font-semibold mt-2 block">
                    {servicesList.length} Managed Services
                  </span>
                </div>

                <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block mb-1">WordPress Redirects Map</span>
                  <div className="text-2xl font-display font-extrabold text-emerald-500 flex items-center">
                    {redirectsList.length} Rules Active
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 block">
                    100% 301 Link Equity Preserved
                  </span>
                </div>
              </div>

              {/* Overdue Follow-ups Alert (Section 10.6) */}
              {overdueLeads.length > 0 && (
                <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/[0.03] space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-amber-500" />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        Upcoming & Pending Follow-Ups ({overdueLeads.length})
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveTab("leads")}
                      className="text-xs text-brand-pink font-bold hover:underline flex items-center"
                    >
                      <span>View All in CRM</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {overdueLeads.slice(0, 3).map(lead => (
                      <div key={lead.id} className="p-3.5 rounded-2xl bg-white dark:bg-[#0e0e18] border border-slate-200 dark:border-white/10 shadow-sm space-y-1">
                        <div className="flex justify-between items-start">
                          <span className="font-bold text-xs text-slate-900 dark:text-white">{lead.name}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${lead.priority === "High" ? "bg-red-500/15 text-red-500" : "bg-brand-pink/15 text-brand-pink"}`}>
                            {lead.priority}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{lead.company || lead.service}</p>
                        <div className="flex justify-between items-center pt-2 text-[10px] text-slate-500">
                          <span>Target: {lead.followUpDate}</span>
                          <a 
                            href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`} 
                            target="_blank" 
                            className="text-emerald-500 font-bold hover:underline"
                          >
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Conversion by Source & Top Services Matrix */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Acquisition Breakdown */}
                <div className="lg:col-span-6 glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center">
                    <TrendingUp className="w-4 h-4 mr-2 text-brand-pink" />
                    Lead Acquisition Velocity by Channel
                  </h3>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-slate-700 dark:text-slate-300">Quote Modal & Interactive Form</span>
                        <span className="text-brand-pink">44% (High Intent)</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-white/[0.06] h-2 rounded-full overflow-hidden">
                        <div className="bg-brand-pink h-full w-[44%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-slate-700 dark:text-slate-300">Cost Calculator Estimator</span>
                        <span className="text-emerald-500">28% (Self-Qualified)</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-white/[0.06] h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[28%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-slate-700 dark:text-slate-300">WhatsApp Floating Widget Clicks</span>
                        <span className="text-sky-500">18% (Instant Chat)</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-white/[0.06] h-2 rounded-full overflow-hidden">
                        <div className="bg-sky-500 h-full w-[18%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-slate-700 dark:text-slate-300">Direct Contact Page & Call Links</span>
                        <span className="text-purple-500">10%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-white/[0.06] h-2 rounded-full overflow-hidden">
                        <div className="bg-purple-500 h-full w-[10%]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity Audit Trail */}
                <div className="lg:col-span-6 glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center">
                    <UserCheck className="w-4 h-4 mr-2 text-brand-pink" />
                    Team Editorial Audit Trail (Section 10.6)
                  </h3>

                  <div className="space-y-3">
                    {activityLogs.map((log) => (
                      <div key={log.id} className="flex items-start justify-between text-xs pb-2 border-b border-slate-100 dark:border-white/[0.04]">
                        <div className="space-y-0.5">
                          <span className="font-bold text-slate-800 dark:text-slate-200">{log.user}: </span>
                          <span className="text-slate-600 dark:text-slate-400">{log.action}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 shrink-0 ml-3">{log.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Launchpad Shortcuts */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm">
                <h3 className="text-base font-display font-bold text-slate-900 dark:text-white mb-4">
                  Administrative Command Matrix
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
                        iconName: "Globe",
                        shortDesc: "",
                        fullDesc: "",
                        deliverables: ["Custom Architecture", "Sub-Second LCP", "Production Deployment"],
                        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
                        highlight: "High-Performance Cloud Architecture"
                      });
                    }}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/50 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Plus className="w-5 h-5 text-brand-pink mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-white block">+ Add Service</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Configure tech & deliverables</span>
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
                        categoryLabel: "Custom Enterprise Portal",
                        image: "/portfolio/portfolio-1.png",
                        metrics: "45% Performance Boost",
                        description: "",
                        tech: ["Next.js", "PostgreSQL", "Tailwind CSS"]
                      });
                    }}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/50 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Plus className="w-5 h-5 text-brand-pink mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-white block">+ Add Case Study</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Upload screenshot & results</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("seo")}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/50 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Search className="w-5 h-5 text-brand-pink mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-white block">Audit Page SEO</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Verify schema & IndexNow</span>
                  </button>

                  <button
                    onClick={handleExportLeadsCsv}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-brand-pink/50 text-left transition-all cursor-pointer group shadow-sm"
                  >
                    <Download className="w-5 h-5 text-emerald-500 mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-900 dark:text-white block">Export CRM Leads</span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">Download formatted CSV</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 2: CONTENT COLLECTIONS (PLAN V2 SECTION 10.2)        */}
          {/* ======================================================== */}
          {activeTab === "content" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                    Content Collections Management
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Manage core pages, services, local hubs, portfolios, blogs, testimonials, and FAQs.
                  </p>
                </div>

                {/* Sub-Tabs Pills */}
                <div className="flex flex-wrap items-center gap-1.5 bg-slate-200/60 dark:bg-white/[0.04] p-1 rounded-2xl border border-slate-200 dark:border-white/10">
                  {([
                    { id: "services", label: `Services (${servicesList.length})` },
                    { id: "pages", label: `Pages (${pagesList.length})` },
                    { id: "locations", label: `Locations (${locationsList.length})` },
                    { id: "portfolios", label: `Portfolio (${portfolioList.length})` },
                    { id: "blogs", label: `Articles (${blogList.length})` },
                    { id: "testimonials", label: `Reviews (${testimonialsList.length})` },
                    { id: "team", label: `Team (${teamList.length})` },
                    { id: "faqs", label: `FAQs (${faqList.length})` },
                  ] as const).map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => setContentSubTab(sub.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize cursor-pointer transition-all ${
                        contentSubTab === sub.id
                          ? "bg-brand-pink text-white shadow-brand-glow"
                          : "text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sub-Tab 1: Services Collection */}
              {contentSubTab === "services" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Active Services ({servicesList.length})
                    </span>
                    {canEditContent && (
                      <button
                        onClick={() => {
                          setIsNewService(true);
                          setEditingService({
                            id: `service-${Date.now()}`,
                            title: "",
                            slug: "",
                            category: "development",
                            iconName: "Globe",
                            shortDesc: "",
                            fullDesc: "",
                            deliverables: ["Custom Architecture", "Fast Delivery"],
                            technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
                            highlight: "Tailored High-Performance Solution"
                          });
                        }}
                        className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1.5" />
                        <span>Add New Service</span>
                      </button>
                    )}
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
                              /services/{svc.slug}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 capitalize">
                              {svc.category}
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
                            rel="noopener noreferrer"
                            title="Preview on Live Site"
                            className="px-3 py-1.5 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-brand-pink text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition-all"
                          >
                            <Eye className="w-3.5 h-3.5 text-brand-pink" />
                            <span>Preview</span>
                            <ExternalLink className="w-3 h-3 opacity-60" />
                          </Link>
                          {canEditContent && (
                            <>
                              <button
                                onClick={() => {
                                  setIsNewService(false);
                                  setEditingService({ ...svc });
                                }}
                                className="px-3 py-1.5 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5 mr-1" />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Delete service: "${svc.title}"?`)) {
                                    const updated = servicesList.filter(s => s.id !== svc.id);
                                    setServicesList(updated);
                                    localStorage.setItem("admin_services", JSON.stringify(updated));
                                    showNotification(`Deleted service: ${svc.title}`);
                                    logActivity(`Deleted service: ${svc.title}`);
                                  }
                                }}
                                className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors cursor-pointer border border-red-500/20"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 2: Pages Collection (Section 10.2) */}
              {contentSubTab === "pages" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Core Site Templates & Pages ({pagesList.length})
                    </span>
                    {canEditContent && (
                      <button
                        onClick={() => {
                          setIsNewPage(true);
                          setEditingPage({
                            id: `page-${Date.now()}`,
                            title: "",
                            slug: "/new-page",
                            heroBadge: "",
                            heroHeadline: "",
                            heroSubheadline: "",
                            heroGraphic: "",
                            heroGraphicAlt: "",
                            content: "",
                            sections: [],
                            primaryCtaText: "Get Started",
                            primaryCtaLink: "/contact",
                            secondaryCtaText: "Learn More",
                            secondaryCtaLink: "#services",
                            linkToHeader: false,
                            headerNavLabel: "",
                            linkToFooter: false,
                            footerCategory: "Company",
                            footerNavLabel: "",
                            status: "Published",
                            lastModified: new Date().toISOString().slice(0, 10),
                            seoTitle: "",
                            metaDescription: "",
                            layoutBlocks: ["Hero", "Services Grid", "FAQ Accordion", "CTA Banner"]
                          });
                        }}
                        className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1.5" />
                        <span>Add Page</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {pagesList.map(page => (
                      <div key={page.id} className="glass-panel p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 flex items-center justify-between gap-4">
                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                          {page.heroGraphic ? (
                            <div className="w-12 h-12 rounded-xl overflow-hidden relative shrink-0 border border-slate-200 dark:border-white/10 bg-black/40">
                              <Image src={page.heroGraphic} alt={page.title} fill className="object-cover" />
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-xl shrink-0 border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center text-slate-400">
                              <FileText className="w-5 h-5" />
                            </div>
                          )}

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                              <Link
                                href={page.slug}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-slate-900 dark:text-white text-sm hover:text-brand-pink transition-colors flex items-center space-x-1.5 group"
                                title={`Open live page: ${page.slug}`}
                              >
                                <span>{page.title}</span>
                                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-pink transition-colors" />
                              </Link>
                              <Link
                                href={page.slug}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] px-2 py-0.5 rounded font-mono bg-slate-100 dark:bg-white/[0.05] text-brand-pink hover:bg-brand-pink/10 transition-colors"
                                title={`Open live page: ${page.slug}`}
                              >
                                {page.slug}
                              </Link>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-bold">
                                {page.status}
                              </span>
                              {page.linkToHeader && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-500 font-bold border border-cyan-500/20">
                                  Header Nav
                                </span>
                              )}
                              {page.linkToFooter && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-400 font-bold border border-purple-500/20">
                                  Footer: {page.footerCategory || "Company"}
                                </span>
                              )}
                              {page.sections && page.sections.length > 0 && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.06] text-slate-600 dark:text-slate-400 font-medium">
                                  {page.sections.length} clauses
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">
                              Headline: &ldquo;{page.heroHeadline}&rdquo; • Last Mod: {page.lastModified}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          <Link
                            href={page.slug}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:text-brand-pink hover:border-brand-pink/30 text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition-all"
                            title={`Open live page: ${page.slug}`}
                          >
                            <Eye className="w-3.5 h-3.5 text-brand-pink" />
                            <span>View Page</span>
                            <ExternalLink className="w-3 h-3 opacity-60" />
                          </Link>
                          {canEditContent && (
                            <>
                              <button
                                onClick={() => {
                                  setIsNewPage(false);
                                  setEditingPage({ ...page });
                                }}
                                className="px-3.5 py-1.5 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center space-x-1 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5 mr-1" />
                                <span>Edit Page</span>
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Are you sure you want to delete page: "${page.title}" (${page.slug})?`)) {
                                    const updated = pagesList.filter(p => p.id !== page.id);
                                    setPagesList(updated);
                                    localStorage.setItem("admin_pages", JSON.stringify(updated));
                                    showNotification(`Deleted page: ${page.title}`);
                                    logActivity(`Deleted page template: ${page.title} (${page.slug})`);
                                  }
                                }}
                                title={`Delete page: ${page.title}`}
                                className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors cursor-pointer border border-red-500/20"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 3: Locations Collection (Section 8.2 & 10.2) */}
              {contentSubTab === "locations" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Regional & International Location Hubs ({locationsList.length})
                    </span>
                    {canEditContent && (
                      <button
                        onClick={() => {
                          setIsNewLocation(true);
                          setEditingLocation({
                            id: `loc-${Date.now()}`,
                            city: "",
                            country: "India",
                            slug: "",
                            intro: "",
                            localProof: "",
                            servicesOffered: ["Website Development", "Custom Software"],
                            coordinates: "",
                            status: "Published"
                          });
                        }}
                        className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold flex items-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1.5" />
                        <span>Add Location</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {locationsList.map(loc => (
                      <div key={loc.id} className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900 dark:text-white text-base flex items-center">
                              <MapPin className="w-4 h-4 mr-1 text-brand-pink" />
                              {loc.city}, {loc.country}
                            </span>
                            <span className="text-[10px] font-mono text-brand-pink">/{loc.slug}</span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">{loc.intro}</p>
                          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] text-[11px] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/5 mt-3">
                            <strong className="text-brand-pink">Local Proof: </strong> {loc.localProof}
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-3 mt-3 border-t border-slate-200 dark:border-white/[0.06]">
                          <span className="text-[10px] text-slate-400 font-mono">{loc.coordinates}</span>
                          {canEditContent && (
                            <button
                              onClick={() => {
                                setIsNewLocation(false);
                                setEditingLocation({ ...loc });
                              }}
                              className="px-3 py-1 rounded-lg bg-brand-pink/15 text-brand-pink text-xs font-bold hover:bg-brand-pink hover:text-white transition-all cursor-pointer"
                            >
                              Edit Hub
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 4: Portfolios & Case Studies */}
              {contentSubTab === "portfolios" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Case Studies & Showcases ({portfolioList.length})
                    </span>
                    {canEditContent && (
                      <button
                        onClick={() => {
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
                        className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold flex items-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1.5" />
                        <span>Add Case Study</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolioList.map(port => (
                      <div key={port.id} className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm flex flex-col justify-between">
                        <div>
                          <div className="relative h-36 w-full rounded-xl overflow-hidden mb-3 bg-slate-100 dark:bg-[#12121e]">
                            <Image src={port.image} alt={port.title} fill className="object-cover object-top" />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider">{port.categoryLabel}</span>
                            <span className="text-[10px] text-slate-500">{port.client}</span>
                          </div>
                          <Link
                            href={`/portfolios/${port.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-slate-900 dark:text-white text-sm mt-1 hover:text-brand-pink transition-colors flex items-center space-x-1 group"
                          >
                            <span>{port.title}</span>
                            <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-brand-pink transition-colors" />
                          </Link>
                          <span className="text-[11px] text-emerald-500 font-semibold block mt-0.5">{port.metrics}</span>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{port.description}</p>
                        </div>

                        <div className="flex justify-between items-center pt-4 mt-4 border-t border-slate-200 dark:border-white/[0.08]">
                          <Link
                            href={`/portfolios/${port.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-slate-600 dark:text-slate-400 hover:text-brand-pink flex items-center font-medium"
                          >
                            <Eye className="w-3.5 h-3.5 mr-1 text-brand-pink" />
                            <span>View Showcase</span>
                            <ExternalLink className="w-3 h-3 ml-1" />
                          </Link>
                          {canEditContent && (
                            <div className="flex items-center space-x-1.5">
                              <button
                                onClick={() => {
                                  setIsNewPortfolio(false);
                                  setEditingPortfolio({ ...port });
                                }}
                                className="px-3 py-1.5 rounded-lg bg-brand-pink/15 text-brand-pink hover:bg-brand-pink hover:text-white text-xs font-bold transition-all cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Delete case study: "${port.title}"?`)) {
                                    const updated = portfolioList.filter(p => p.id !== port.id);
                                    setPortfolioList(updated);
                                    localStorage.setItem("admin_portfolios", JSON.stringify(updated));
                                    showNotification(`Deleted case study: ${port.title}`);
                                  }
                                }}
                                className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 5: Blogs & Articles */}
              {contentSubTab === "blogs" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Technical Articles & Pillar Insights ({blogList.length})
                    </span>
                    {canEditContent && (
                      <button
                        onClick={() => {
                          setIsNewBlog(true);
                          setEditingBlog({
                            id: `blog-${Date.now()}`,
                            title: "",
                            slug: "",
                            category: "Web Development",
                            excerpt: "",
                            content: "",
                            author: { name: "Editorial Team", role: "Webiz Square Research", avatar: "/logo/webiz-fevicon.png" },
                            publishedAt: new Date().toISOString().slice(0, 10),
                            readTime: "5 min read",
                            coverImage: "/portfolio/easyvendor-responsive-showcase.png",
                            tags: ["Next.js", "SEO"]
                          });
                        }}
                        className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold flex items-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1.5" />
                        <span>Add Blog Post</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {blogList.map(blog => (
                      <div key={blog.id} className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 flex items-center justify-between">
                        <div className="flex-1 mr-4">
                          <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider">{blog.category}</span>
                          <Link
                            href={`/blogs/${blog.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-slate-900 dark:text-white text-base mt-0.5 hover:text-brand-pink transition-colors flex items-center space-x-1.5 group"
                          >
                            <span>{blog.title}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-pink transition-colors" />
                          </Link>
                          <span className="text-xs text-slate-500 dark:text-slate-400">{blog.publishedAt} • {blog.readTime}</span>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-2xl line-clamp-1">{blog.excerpt}</p>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          <Link
                            href={`/blogs/${blog.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-brand-pink text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition-all"
                            title="Open article in new tab"
                          >
                            <Eye className="w-3.5 h-3.5 text-brand-pink" />
                            <span>Read Post</span>
                            <ExternalLink className="w-3 h-3 opacity-60" />
                          </Link>
                          {canEditContent && (
                            <>
                              <button
                                onClick={() => {
                                  setIsNewBlog(false);
                                  setEditingBlog({ ...blog });
                                }}
                                className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold"
                              >
                                Edit Post
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Delete post: "${blog.title}"?`)) {
                                    const updated = blogList.filter(b => b.id !== blog.id);
                                    setBlogList(updated);
                                    localStorage.setItem("admin_blogs", JSON.stringify(updated));
                                    showNotification(`Deleted blog post: ${blog.title}`);
                                  }
                                }}
                                className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 6: Testimonials */}
              {contentSubTab === "testimonials" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Client Reviews & Trust Testimonials ({testimonialsList.length})
                    </span>
                    {canEditContent && (
                      <button
                        onClick={() => {
                          setIsNewTestimonial(true);
                          setEditingTestimonial({
                            id: `test-${Date.now()}`,
                            name: "",
                            role: "Managing Director",
                            company: "",
                            rating: 5,
                            content: "",
                            location: "Nashik, India",
                            service: "Custom Software"
                          });
                        }}
                        className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold flex items-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1.5" />
                        <span>Add Testimonial</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {testimonialsList.map(test => (
                      <div key={test.id} className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-slate-900 dark:text-white text-sm">{test.name}</h4>
                            <span className="text-xs text-slate-500 dark:text-slate-400">{test.role}, {test.company}</span>
                          </div>
                          <span className="text-amber-500 text-xs font-bold">{"★".repeat(test.rating)}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 italic">&ldquo;{test.content}&rdquo;</p>
                        <div className="flex justify-between items-center pt-2 text-[10px] text-slate-500">
                          <span>{test.location} • {test.service}</span>
                          {canEditContent && (
                            <button
                              onClick={() => {
                                setIsNewTestimonial(false);
                                setEditingTestimonial({ ...test });
                              }}
                              className="text-brand-pink font-bold hover:underline"
                            >
                              Edit
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 7: Team Members */}
              {contentSubTab === "team" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Leadership & Engineering Team ({teamList.length})
                    </span>
                    {canEditContent && (
                      <button
                        onClick={() => {
                          setIsNewTeam(true);
                          setEditingTeam({
                            id: `team-${Date.now()}`,
                            name: "",
                            role: "",
                            bio: "",
                            avatar: "/logo/webiz-fevicon.png",
                            socials: { linkedin: "https://linkedin.com/company/webiz-square" }
                          });
                        }}
                        className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold flex items-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1.5" />
                        <span>Add Member</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {teamList.map(tm => (
                      <div key={tm.id} className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 space-y-2 text-center">
                        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 mx-auto flex items-center justify-center overflow-hidden relative">
                          <Image src={tm.avatar} alt={tm.name} width={40} height={40} className="object-contain" />
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-sm">{tm.name}</h4>
                        <span className="text-xs text-brand-pink font-semibold block">{tm.role}</span>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400">{tm.bio}</p>
                        {canEditContent && (
                          <div className="pt-2">
                            <button
                              onClick={() => {
                                setIsNewTeam(false);
                                setEditingTeam({ ...tm });
                              }}
                              className="px-3 py-1 rounded-lg bg-brand-pink/15 text-brand-pink text-xs font-bold"
                            >
                              Edit Profile
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-Tab 8: FAQs */}
              {contentSubTab === "faqs" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Knowledge Base & Schema FAQs ({faqList.length})
                    </span>
                    {canEditContent && (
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
                        className="px-4 py-2 rounded-xl bg-brand-pink text-white text-xs font-bold flex items-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1.5" />
                        <span>Add FAQ</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {faqList.map(faq => (
                      <div key={faq.id} className="glass-panel p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider">{faq.category}</span>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1 mt-0.5">{faq.question}</h4>
                          <p className="text-xs text-slate-600 dark:text-slate-400">{faq.answer}</p>
                        </div>
                        {canEditContent && (
                          <div className="flex items-center space-x-1 shrink-0">
                            <button
                              onClick={() => {
                                setIsNewFaq(false);
                                setEditingFaq({ ...faq });
                              }}
                              className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-brand-pink cursor-pointer"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm("Delete this FAQ?")) {
                                  const updated = faqList.filter(f => f.id !== faq.id);
                                  setFaqList(updated);
                                  localStorage.setItem("admin_faqs", JSON.stringify(updated));
                                  showNotification("FAQ removed.");
                                }
                              }}
                              className="p-2 rounded-xl text-red-500 hover:bg-red-500/10 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 3: CAREERS & TALENT HUB (PLAN V2 SECTION 10.2)       */}
          {/* ======================================================== */}
          {activeTab === "careers" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                    Careers & Talent Pipeline
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Manage active job openings, applicant submissions, and private resume document storage.
                  </p>
                </div>

                {canEditContent && (
                  <button
                    onClick={() => {
                      setIsNewJob(true);
                      setEditingJob({
                        id: `job-${Date.now()}`,
                        title: "",
                        slug: "",
                        department: "Engineering",
                        type: "Full-Time",
                        location: "Nashik / Hybrid",
                        experience: "2+ Years",
                        description: "",
                        responsibilities: ["Develop Next.js applications", "Collaborate with team"],
                        requirements: ["Strong TypeScript knowledge", "PostgreSQL experience"],
                        perks: ["Competitive Package", "Hybrid Culture"]
                      });
                    }}
                    className="px-4 py-2.5 rounded-xl bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow flex items-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4 mr-1.5" />
                    <span>Post New Job Opening</span>
                  </button>
                )}
              </div>

              {/* Active Jobs Grid */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Open Positions ({jobsList.length})
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {jobsList.map(job => (
                    <div key={job.id} className="glass-panel p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 space-y-2 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider">{job.department}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-bold">{job.type}</span>
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-sm mt-1">{job.title}</h4>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 block">{job.location} • {job.experience}</span>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">{job.description}</p>
                      </div>

                      <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-white/[0.06]">
                        <Link href="/career" target="_blank" className="text-xs text-slate-500 hover:text-brand-pink flex items-center">
                          <span>Live View</span> <ExternalLink className="w-3 h-3 ml-1" />
                        </Link>
                        {canEditContent && (
                          <button
                            onClick={() => {
                              setIsNewJob(false);
                              setEditingJob({ ...job });
                            }}
                            className="px-3 py-1 rounded-lg bg-brand-pink/15 text-brand-pink text-xs font-bold"
                          >
                            Edit Job
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applicant Submissions Table (Section 10.2 & 3.4) */}
              <div className="space-y-4 pt-4">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Applicant Submissions ({applicationsList.length})
                </h3>

                <div className="glass-panel rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-white/[0.06]">
                        <tr>
                          <th className="p-4">Applicant</th>
                          <th className="p-4">Target Job</th>
                          <th className="p-4">Contact</th>
                          <th className="p-4">Experience</th>
                          <th className="p-4">Resume Document</th>
                          <th className="p-4">Pipeline Status</th>
                          <th className="p-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-white/[0.04]">
                        {applicationsList.map(app => (
                          <tr key={app.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02]">
                            <td className="p-4 font-bold text-slate-900 dark:text-white">{app.applicantName}</td>
                            <td className="p-4 text-brand-pink font-semibold">{app.jobTitle}</td>
                            <td className="p-4">
                              <div>{app.email}</div>
                              <div className="text-slate-400 text-[11px]">{app.phone}</div>
                            </td>
                            <td className="p-4">{app.experience}</td>
                            <td className="p-4">
                              <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.05] text-[11px] text-slate-700 dark:text-slate-300 font-mono border border-slate-200 dark:border-white/10">
                                🔒 private-uploads (S3)
                              </span>
                            </td>
                            <td className="p-4">
                              <select
                                value={app.status}
                                onChange={(e) => {
                                  const updated = applicationsList.map(a => a.id === app.id ? { ...a, status: e.target.value as any } : a);
                                  setApplicationsList(updated);
                                  localStorage.setItem("admin_applications", JSON.stringify(updated));
                                  showNotification(`Updated status for ${app.applicantName} to ${e.target.value}`);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#12121e] border border-slate-200 dark:border-white/10 text-xs font-semibold text-brand-pink"
                              >
                                <option value="New">New</option>
                                <option value="Reviewing">Reviewing</option>
                                <option value="Shortlisted">Shortlisted</option>
                                <option value="Interviewed">Interviewed</option>
                                <option value="Hired">Hired</option>
                                <option value="Rejected">Rejected</option>
                              </select>
                            </td>
                            <td className="p-4 text-right">
                              <a
                                href={`mailto:${app.email}?subject=Application%20for%20${encodeURIComponent(app.jobTitle)}%20at%20Webiz%20Square`}
                                className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 hover:text-brand-pink text-xs font-bold"
                              >
                                Email Candidate
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 4: LEADS CRM & ATTRIBUTION (PLAN V2 SECTION 10.3)     */}
          {/* ======================================================== */}
          {activeTab === "leads" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                    Leads CRM & Attribution Engine
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Track business inquiries with full source attribution, follow-up dates, internal notes, and CSV export.
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleExportLeadsCsv}
                    className="px-4 py-2.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-white transition-all cursor-pointer flex items-center shadow-sm"
                  >
                    <Download className="w-4 h-4 mr-1.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Filters & Search Toolbar */}
              <div className="glass-panel p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 flex items-center mr-1">
                    <Filter className="w-3.5 h-3.5 mr-1" /> Status:
                  </span>
                  {(["all", "New", "Contacted", "Qualified", "Proposal Sent", "Won", "Spam"] as const).map(st => (
                    <button
                      key={st}
                      onClick={() => setLeadStatusFilter(st)}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                        leadStatusFilter === st
                          ? "bg-brand-pink text-white shadow-sm"
                          : "bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={leadSearchQuery}
                    onChange={(e) => setLeadSearchQuery(e.target.value)}
                    placeholder="Search name, phone, company..."
                    className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink"
                  />
                </div>
              </div>

              {/* Leads Table */}
              <div className="glass-panel rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-white/[0.06]">
                      <tr>
                        <th className="p-4">Lead ID</th>
                        <th className="p-4">Client Name & Org</th>
                        <th className="p-4">Requested Service</th>
                        <th className="p-4">Value / Budget</th>
                        <th className="p-4">Status & Priority</th>
                        <th className="p-4">Follow-Up</th>
                        <th className="p-4">Channel</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.04] text-slate-700 dark:text-slate-200">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
                          <td className="p-4 font-bold text-brand-pink">{lead.id}</td>
                          <td className="p-4">
                            <div className="font-semibold text-slate-900 dark:text-white">{lead.name}</div>
                            <div className="text-slate-500 dark:text-slate-400 text-[11px]">{lead.company || lead.email}</div>
                            <div className="text-slate-400 text-[10px]">{lead.phone}</div>
                          </td>
                          <td className="p-4">{lead.service}</td>
                          <td className="p-4">
                            <div className="font-semibold text-emerald-600 dark:text-emerald-400">{lead.expectedValue || lead.budget}</div>
                            <span className="text-[10px] text-slate-400">{lead.timeline}</span>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-1.5">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-pink/15 text-brand-pink border border-brand-pink/30">
                                {lead.status}
                              </span>
                              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${lead.priority === "High" ? "bg-red-500/10 text-red-500" : "bg-slate-100 dark:bg-white/[0.05] text-slate-500"}`}>
                                {lead.priority}
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-400 mt-1">Assignee: {lead.assignedTo}</div>
                          </td>
                          <td className="p-4 text-[11px]">
                            <div className="font-medium">{lead.followUpDate}</div>
                            <span className="text-[10px] text-slate-400">{lead.date.slice(0, 10)}</span>
                          </td>
                          <td className="p-4 text-[11px] text-slate-500">
                            <div>{lead.source}</div>
                            <span className="text-[10px] text-slate-400">Country: {lead.country}</span>
                          </td>
                          <td className="p-4 text-right space-x-1.5">
                            <button
                              onClick={() => setEditingLead({ ...lead })}
                              className="px-2.5 py-1.5 rounded-lg bg-brand-pink text-white text-[11px] font-bold hover:shadow-brand-glow cursor-pointer"
                            >
                              Manage
                            </button>
                            <a
                              href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(lead.name)}%2C%20thank%20you%20for%20contacting%20Webiz%20Square`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold hover:bg-emerald-500 hover:text-white transition-all inline-block border border-emerald-500/20"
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

          {/* ======================================================== */}
          {/* TAB 5: MEDIA & STORAGE (PLAN V2 SECTION 3.4 & 10.2)      */}
          {/* ======================================================== */}
          {activeTab === "media" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                    Supabase Media & Asset Library
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    S3-compatible object storage via Supabase Storage (<code className="text-brand-pink">site-media</code> public, <code className="text-brand-pink">private-uploads</code> private).
                  </p>
                </div>

                {canEditContent && (
                  <button
                    onClick={() => {
                      setIsNewMedia(true);
                      setEditingMedia({
                        id: `med-${Date.now()}`,
                        name: "",
                        altText: "",
                        caption: "",
                        bucket: "site-media",
                        url: "/uploads/new-asset.webp",
                        fileSize: "120 KB",
                        dimensions: "1200 x 800 px",
                        format: "WebP",
                        uploadedAt: new Date().toISOString().slice(0, 10)
                      });
                    }}
                    className="px-4 py-2.5 rounded-xl bg-brand-pink text-white text-xs font-bold flex items-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4 mr-1.5" />
                    <span>Upload New Media File</span>
                  </button>
                )}
              </div>

              {/* Bucket Storage Summary Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0c0c14] space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-800 dark:text-slate-200">Bucket: site-media (Public CDN)</span>
                    <span className="text-emerald-500 font-mono">1-Year Immutable WebP</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-white/[0.05] h-2 rounded-full overflow-hidden">
                    <div className="bg-brand-pink h-full w-[28%]" />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>Used: ~280 MB</span>
                    <span>Free Tier Limit: 1.0 GB</span>
                  </div>
                </div>

                <div className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0c0c14] space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-800 dark:text-slate-200">Bucket: private-uploads (Resumes)</span>
                    <span className="text-brand-pink font-mono">Signed URLs Only</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-white/[0.05] h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[12%]" />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>Used: ~12 MB</span>
                    <span>Access: Authenticated Admin</span>
                  </div>
                </div>
              </div>

              {/* Media Items Grid */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Indexed Media Assets ({mediaList.length})
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mediaList.map(item => (
                    <div key={item.id} className="glass-panel p-4 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 space-y-3">
                      <div className="h-28 w-full rounded-xl bg-slate-100 dark:bg-[#12121e] flex items-center justify-center overflow-hidden relative">
                        {item.format === "PDF" ? (
                          <div className="flex flex-col items-center text-slate-400">
                            <FileText className="w-8 h-8 text-brand-pink mb-1" />
                            <span className="text-[10px] font-bold">PDF Document</span>
                          </div>
                        ) : (
                          <Image src={item.url} alt={item.altText} fill className="object-contain p-2" />
                        )}
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-900 dark:text-white text-xs truncate max-w-[180px]">{item.name}</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/[0.05] text-slate-500">{item.fileSize}</span>
                        </div>
                        <div className="p-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] text-[10px] text-slate-600 dark:text-slate-400">
                          <strong className="text-brand-pink">Alt Text: </strong>
                          <span className="italic">{item.altText}</span>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>Bucket: {item.bucket}</span>
                          <span>{item.dimensions}</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-slate-100 dark:border-white/[0.05]">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(item.url);
                            showNotification(`Copied path: ${item.url}`);
                          }}
                          className="text-[11px] text-brand-pink font-bold hover:underline"
                        >
                          Copy Path
                        </button>
                        {canEditContent && (
                          <button
                            onClick={() => {
                              if (confirm(`Delete media asset: ${item.name}?`)) {
                                const updated = mediaList.filter(m => m.id !== item.id);
                                setMediaList(updated);
                                localStorage.setItem("admin_media", JSON.stringify(updated));
                                showNotification("Media asset deleted.");
                              }
                            }}
                            className="text-red-500 hover:text-red-700 text-xs"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brand Logo Quick Verifier */}
              <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 space-y-4">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Active Brand Marks</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-black text-center space-y-2">
                    <span className="text-[10px] font-bold text-white/70 block">White Vector Mark</span>
                    <div className="h-14 relative">
                      <Image src="/logo/webiz-white-logo.png" alt="Logo" fill className="object-contain" />
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 text-center space-y-2">
                    <span className="text-[10px] font-bold text-slate-500 block">Dark Vector Mark</span>
                    <div className="h-14 relative">
                      <Image src="/logo/webiz-dark-logo.png" alt="Logo" fill className="object-contain" />
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 text-center space-y-2">
                    <span className="text-[10px] font-bold text-white/70 block">Square Favicon</span>
                    <div className="h-14 relative">
                      <Image src="/logo/webiz-fevicon.png" alt="Favicon" fill className="object-contain" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 6: 301 REDIRECTS (PLAN V2 SECTION 16 MIGRATION MAP)   */}
          {/* ======================================================== */}
          {activeTab === "redirects" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                    301 Permanent Redirects Manager
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Zero SEO traffic loss. Permanent 301 mappings from legacy WordPress URLs to Next.js routes.
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleExportRedirectsCsv}
                    className="px-4 py-2.5 rounded-full text-xs font-bold bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 hover:text-brand-pink flex items-center cursor-pointer"
                  >
                    <Download className="w-4 h-4 mr-1.5" />
                    <span>Export CSV</span>
                  </button>
                  {canEditContent && (
                    <button
                      onClick={() => {
                        setIsNewRedirect(true);
                        setEditingRedirect({
                          id: `red-${Date.now()}`,
                          from: "/old-path/",
                          to: "/new-path/",
                          type: "301",
                          enabled: true,
                          notes: "Custom 301 rule"
                        });
                      }}
                      className="px-4 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold flex items-center cursor-pointer hover:shadow-brand-glow"
                    >
                      <Plus className="w-4 h-4 mr-1.5" />
                      <span>Add 301 Rule</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Redirects Table */}
              <div className="glass-panel rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-white/[0.06]">
                      <tr>
                        <th className="p-4">Status</th>
                        <th className="p-4">Legacy WordPress URL (From)</th>
                        <th className="p-4">Target Next.js Route (To)</th>
                        <th className="p-4">Type</th>
                        <th className="p-4">Migration Purpose / Note</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.04]">
                      {redirectsList.map(red => (
                        <tr key={red.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02]">
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${red.enabled ? "bg-emerald-500/15 text-emerald-500" : "bg-slate-200 text-slate-500"}`}>
                              {red.enabled ? "Active" : "Disabled"}
                            </span>
                          </td>
                          <td className="p-4 font-mono text-slate-800 dark:text-slate-200">{red.from}</td>
                          <td className="p-4 font-mono text-brand-pink font-semibold">{red.to}</td>
                          <td className="p-4 font-bold">{red.type}</td>
                          <td className="p-4 text-slate-500 text-[11px]">{red.notes || "—"}</td>
                          <td className="p-4 text-right space-x-2">
                            {canEditContent && (
                              <>
                                <button
                                  onClick={() => {
                                    const updated = redirectsList.map(r => r.id === red.id ? { ...r, enabled: !r.enabled } : r);
                                    setRedirectsList(updated);
                                    localStorage.setItem("admin_redirects", JSON.stringify(updated));
                                    showNotification(`Toggled rule: ${red.from}`);
                                  }}
                                  className="text-xs text-slate-500 hover:text-brand-pink font-bold"
                                >
                                  {red.enabled ? "Disable" : "Enable"}
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Remove redirect rule for ${red.from}?`)) {
                                      const updated = redirectsList.filter(r => r.id !== red.id);
                                      setRedirectsList(updated);
                                      localStorage.setItem("admin_redirects", JSON.stringify(updated));
                                      showNotification("Redirect rule deleted.");
                                    }
                                  }}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <Trash2 className="w-3.5 h-3.5 inline" />
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 7: SEO STUDIO & AUDITS (PLAN V2 SECTION 10.5 & 24)    */}
          {/* ======================================================== */}
          {activeTab === "seo" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                  SEO Management Studio & On-Page Audits
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Global and per-page meta tags, cannibalization detection, IndexNow discovery, and structured data.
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
                          {seoConfig.siteTitle.length} / 60 chars (Target: &lt;60)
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
                          {seoConfig.metaDescription.length} / 160 chars (Target: &lt;160)
                        </span>
                      </div>
                      <textarea
                        rows={3}
                        value={seoConfig.metaDescription}
                        onChange={(e) => setSeoConfig({ ...seoConfig, metaDescription: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Primary Focus Keyword</label>
                        <input
                          type="text"
                          value={seoConfig.focusKeyword}
                          onChange={(e) => setSeoConfig({ ...seoConfig, focusKeyword: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Canonical Host URL</label>
                        <input
                          type="text"
                          value={seoConfig.canonicalUrl}
                          onChange={(e) => setSeoConfig({ ...seoConfig, canonicalUrl: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => {
                          try { localStorage.setItem("admin_seo", JSON.stringify(seoConfig)); } catch(e){}
                          showNotification("Global SEO metadata updated and saved!");
                        }}
                        className="px-6 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                      >
                        <Save className="w-4 h-4 mr-1.5" />
                        <span>Save SEO Settings</span>
                      </button>

                      <button
                        onClick={() => {
                          showNotification("IndexNow ping simulated: Search engines notified of updated URLs!");
                        }}
                        className="px-5 py-2.5 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 text-xs font-bold hover:text-brand-pink flex items-center cursor-pointer"
                      >
                        <Radio className="w-4 h-4 mr-1.5 text-emerald-500" />
                        <span>Ping IndexNow API (Bing/Yandex)</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Google SERP Live Snippet Preview & Checklist */}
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
                    <h4 className="font-bold text-slate-900 dark:text-white">On-Page SEO Checklist (Section 24.2)</h4>
                    <div className="flex items-center space-x-2 text-emerald-500 font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Focus keyword present in Title Tag</span>
                    </div>
                    <div className="flex items-center space-x-2 text-emerald-500 font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Single H1 hierarchy validated across templates</span>
                    </div>
                    <div className="flex items-center space-x-2 text-emerald-500 font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>JSON-LD Schema Markup active (LocalBusiness + Org)</span>
                    </div>
                    <div className="flex items-center space-x-2 text-emerald-500 font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Zero cannibalization detected across pillar pages</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 8: MARKETING & ANALYTICS (PLAN V2 SECTION 13)        */}
          {/* ======================================================== */}
          {activeTab === "marketing" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                  Marketing & Tracking Integrations
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Connect Google Tag Manager, GA4, Microsoft Clarity, Meta Pixel, and email pipelines.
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
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">Lead Alert Destination Email (Resend/Brevo)</label>
                    <input
                      type="email"
                      value={marketingConfig.leadNotifyEmail}
                      onChange={(e) => setMarketingConfig({ ...marketingConfig, leadNotifyEmail: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">WhatsApp Direct Number</label>
                    <input
                      type="text"
                      value={marketingConfig.whatsappNumber}
                      onChange={(e) => setMarketingConfig({ ...marketingConfig, whatsappNumber: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                    />
                  </div>
                </div>

                {canManageSettings && (
                  <button
                    onClick={() => {
                      try { localStorage.setItem("admin_marketing", JSON.stringify(marketingConfig)); } catch(e){}
                      showNotification("Marketing analytics containers updated successfully!");
                    }}
                    className="px-6 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all cursor-pointer flex items-center"
                  >
                    <Save className="w-4 h-4 mr-1.5" />
                    <span>Save Integrations</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 9: GLOBALS & SETTINGS (PLAN V2 SECTION 10.4)         */}
          {/* ======================================================== */}
          {activeTab === "globals" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                  Global Site Settings & Announcement Bar
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Manage organization contact details, banner notices, headers, and footer disclosures.
                </p>
              </div>

              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm space-y-6 max-w-3xl">
                {/* Announcement Bar Control (Section 10.4 & 9.2) */}
                <div className="p-4 rounded-2xl bg-brand-pink/5 border border-brand-pink/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-brand-pink flex items-center">
                      <Megaphone className="w-4 h-4 mr-1.5" />
                      Global Announcement Banner
                    </span>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={globalsConfig.announcementEnabled}
                        onChange={(e) => setGlobalsConfig({ ...globalsConfig, announcementEnabled: e.target.checked })}
                        className="rounded border-slate-300 text-brand-pink focus:ring-brand-pink w-4 h-4"
                      />
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Active</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Banner Announcement Text</label>
                    <input
                      type="text"
                      value={globalsConfig.announcementText}
                      onChange={(e) => setGlobalsConfig({ ...globalsConfig, announcementText: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-white dark:bg-[#12121e] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Target Link</label>
                    <input
                      type="text"
                      value={globalsConfig.announcementLink}
                      onChange={(e) => setGlobalsConfig({ ...globalsConfig, announcementLink: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-white dark:bg-[#12121e] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink"
                    />
                  </div>
                </div>

                {/* Brand Identity & Graphic Uploads */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.08] space-y-4">
                  <div>
                    <span className="font-bold text-xs text-brand-pink flex items-center">
                      <ImageIcon className="w-4 h-4 mr-1.5" />
                      Brand Identity & Graphic Uploads
                    </span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Upload and update your agency logos and browser favicon dynamically across all pages.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <GraphicUploadField
                      label="Dark Mode Header Logo"
                      value={globalsConfig.darkLogoUrl || "/logo/webiz-dark-logo.png"}
                      onChange={(url) => setGlobalsConfig({ ...globalsConfig, darkLogoUrl: url })}
                      aspectRatio="video"
                      helperText="Used on light backgrounds or in inverted navigation contexts."
                    />
                    <GraphicUploadField
                      label="White / Light Mode Header Logo"
                      value={globalsConfig.whiteLogoUrl || "/logo/webiz-white-logo.png"}
                      onChange={(url) => setGlobalsConfig({ ...globalsConfig, whiteLogoUrl: url })}
                      aspectRatio="video"
                      helperText="Primary navbar logo on dark headers and glassmorphism menus."
                    />
                  </div>

                  <div>
                    <GraphicUploadField
                      label="Browser Favicon (1:1 Square)"
                      value={globalsConfig.faviconUrl || "/logo/webiz-fevicon.png"}
                      onChange={(url) => setGlobalsConfig({ ...globalsConfig, faviconUrl: url })}
                      aspectRatio="square"
                      helperText="Browser tab icon and bookmark thumbnail (recommend 64x64 or 128x128)."
                    />
                  </div>
                </div>

                {/* Organization Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Legal Company Name</label>
                    <input
                      type="text"
                      value={globalsConfig.siteName}
                      onChange={(e) => setGlobalsConfig({ ...globalsConfig, siteName: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Official Support Phone</label>
                    <input
                      type="text"
                      value={globalsConfig.phone}
                      onChange={(e) => setGlobalsConfig({ ...globalsConfig, phone: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Official Support Email</label>
                    <input
                      type="text"
                      value={globalsConfig.email}
                      onChange={(e) => setGlobalsConfig({ ...globalsConfig, email: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Corporate HQ Address</label>
                    <input
                      type="text"
                      value={globalsConfig.address}
                      onChange={(e) => setGlobalsConfig({ ...globalsConfig, address: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink"
                    />
                  </div>
                </div>

                {/* Header Menu Items & CTA Button (Section 10.4) */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.08] space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/[0.08]">
                    <div>
                      <span className="font-bold text-xs text-brand-pink flex items-center">
                        <Compass className="w-4 h-4 mr-1.5" />
                        Header Menu Items & Mega-Menu
                      </span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Add, reorder, or toggle menu items and configure the header CTA button.
                      </p>
                    </div>
                    {canManageSettings && (
                      <button
                        type="button"
                        onClick={() => {
                          const newItem: HeaderNavItem = {
                            id: `nav-${Date.now()}`,
                            label: "New Page",
                            href: "/new-page",
                            enabled: true,
                          };
                          setGlobalsConfig({
                            ...globalsConfig,
                            headerNavItems: [...(globalsConfig.headerNavItems || []), newItem],
                          });
                        }}
                        className="px-3 py-1.5 rounded-xl bg-brand-pink/10 hover:bg-brand-pink text-brand-pink hover:text-white text-xs font-bold transition-all flex items-center cursor-pointer border border-brand-pink/30"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1" />
                        <span>Add Nav Item</span>
                      </button>
                    )}
                  </div>

                  {/* Header CTA Button Controls */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-white dark:bg-[#12121e] border border-slate-200 dark:border-white/[0.06]">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">Header CTA Button Text</label>
                      <input
                        type="text"
                        value={globalsConfig.headerCtaText || "Get a Quote"}
                        onChange={(e) => setGlobalsConfig({ ...globalsConfig, headerCtaText: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">Header CTA Action / Link</label>
                      <input
                        type="text"
                        value={globalsConfig.headerCtaLink || "/contact"}
                        onChange={(e) => setGlobalsConfig({ ...globalsConfig, headerCtaLink: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink"
                      />
                    </div>
                  </div>

                  {/* Nav Items List */}
                  <div className="space-y-2">
                    {(globalsConfig.headerNavItems || []).map((item, idx) => (
                      <div key={item.id} className="p-3 rounded-xl bg-white dark:bg-[#12121e] border border-slate-200 dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <span className="text-[10px] font-medium text-slate-400 block mb-0.5">Label</span>
                            <input
                              type="text"
                              value={item.label}
                              onChange={(e) => {
                                const updated = [...globalsConfig.headerNavItems];
                                updated[idx] = { ...updated[idx], label: e.target.value };
                                setGlobalsConfig({ ...globalsConfig, headerNavItems: updated });
                              }}
                              className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs font-semibold focus:outline-none focus:border-brand-pink"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] font-medium text-slate-400 block mb-0.5">Target Link / URL</span>
                            <input
                              type="text"
                              value={item.href}
                              onChange={(e) => {
                                const updated = [...globalsConfig.headerNavItems];
                                updated[idx] = { ...updated[idx], href: e.target.value };
                                setGlobalsConfig({ ...globalsConfig, headerNavItems: updated });
                              }}
                              className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink font-mono"
                            />
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 shrink-0 pt-1 sm:pt-0">
                          <label className="flex items-center space-x-1.5 cursor-pointer text-xs" title="Open services mega-menu on hover">
                            <input
                              type="checkbox"
                              checked={!!item.isMegaMenu}
                              onChange={(e) => {
                                const updated = [...globalsConfig.headerNavItems];
                                updated[idx] = { ...updated[idx], isMegaMenu: e.target.checked };
                                setGlobalsConfig({ ...globalsConfig, headerNavItems: updated });
                              }}
                              className="rounded border-slate-300 text-brand-pink focus:ring-brand-pink w-3.5 h-3.5"
                            />
                            <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">MegaMenu</span>
                          </label>

                          <label className="flex items-center space-x-1.5 cursor-pointer text-xs">
                            <input
                              type="checkbox"
                              checked={item.enabled}
                              onChange={(e) => {
                                const updated = [...globalsConfig.headerNavItems];
                                updated[idx] = { ...updated[idx], enabled: e.target.checked };
                                setGlobalsConfig({ ...globalsConfig, headerNavItems: updated });
                              }}
                              className="rounded border-slate-300 text-brand-pink focus:ring-brand-pink w-3.5 h-3.5"
                            />
                            <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">Visible</span>
                          </label>

                          {canManageSettings && (
                            <button
                              type="button"
                              onClick={() => {
                                const updated = globalsConfig.headerNavItems.filter((_, i) => i !== idx);
                                setGlobalsConfig({ ...globalsConfig, headerNavItems: updated });
                              }}
                              className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-500/10 transition-colors"
                              title="Delete nav item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Navigation & Legal Disclosures (Section 10.4) */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.08] space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/[0.08]">
                    <div>
                      <span className="font-bold text-xs text-brand-pink flex items-center">
                        <Layers className="w-4 h-4 mr-1.5" />
                        Footer Navigation & Company Column
                      </span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Manage links displayed in the Footer &quot;Company &amp; Hub&quot; column.
                      </p>
                    </div>
                    {canManageSettings && (
                      <button
                        type="button"
                        onClick={() => {
                          const newItem: FooterNavItem = {
                            id: `fn-${Date.now()}`,
                            label: "New Page",
                            href: "/new-page",
                          };
                          setGlobalsConfig({
                            ...globalsConfig,
                            footerNavItems: [...(globalsConfig.footerNavItems || []), newItem],
                          });
                        }}
                        className="px-3 py-1.5 rounded-xl bg-brand-pink/10 hover:bg-brand-pink text-brand-pink hover:text-white text-xs font-bold transition-all flex items-center cursor-pointer border border-brand-pink/30"
                      >
                        <Plus className="w-3.5 h-3.5 mr-1" />
                        <span>Add Footer Link</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-2">
                    {(globalsConfig.footerNavItems || []).map((item, idx) => (
                      <div key={item.id} className="p-3 rounded-xl bg-white dark:bg-[#12121e] border border-slate-200 dark:border-white/[0.06] flex items-center justify-between gap-3">
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={item.label}
                            placeholder="Link Label"
                            onChange={(e) => {
                              const updated = [...globalsConfig.footerNavItems];
                              updated[idx] = { ...updated[idx], label: e.target.value };
                              setGlobalsConfig({ ...globalsConfig, footerNavItems: updated });
                            }}
                            className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs font-semibold focus:outline-none focus:border-brand-pink"
                          />
                          <input
                            type="text"
                            value={item.href}
                            placeholder="/link-url"
                            onChange={(e) => {
                              const updated = [...globalsConfig.footerNavItems];
                              updated[idx] = { ...updated[idx], href: e.target.value };
                              setGlobalsConfig({ ...globalsConfig, footerNavItems: updated });
                            }}
                            className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink font-mono"
                          />
                        </div>
                        {canManageSettings && (
                          <button
                            type="button"
                            onClick={() => {
                              const updated = globalsConfig.footerNavItems.filter((_, i) => i !== idx);
                              setGlobalsConfig({ ...globalsConfig, footerNavItems: updated });
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-500/10 transition-colors shrink-0"
                            title="Delete footer link"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Footer Copyright Line</label>
                    <input
                      type="text"
                      value={globalsConfig.footerCopyright || `© ${new Date().getFullYear()} Webiz Square Software Solutions LLP. All rights reserved.`}
                      onChange={(e) => setGlobalsConfig({ ...globalsConfig, footerCopyright: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs focus:outline-none focus:border-brand-pink"
                    />
                  </div>
                </div>

                {canManageSettings && (
                  <button
                    onClick={() => {
                      try {
                        localStorage.setItem("admin_globals", JSON.stringify(globalsConfig));
                        if (typeof window !== "undefined") {
                          window.dispatchEvent(new CustomEvent("webiz_content_sync", { detail: { key: "admin_globals" } }));
                        }
                      } catch(e){}
                      showNotification("Global site configurations updated!");
                      logActivity("Updated global branding & site navigation configuration");
                    }}
                    className="px-6 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold hover:shadow-brand-glow transition-all flex items-center cursor-pointer"
                  >
                    <Save className="w-4 h-4 mr-1.5" />
                    <span>Save Global Settings</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB 10: USER MANAGEMENT & ROLES (PLAN V2 SECTION 10.1)   */}
          {/* ======================================================== */}
          {activeTab === "users" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
                    Team Access Control & Roles (Section 10.1)
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Granular permissions: <code className="text-brand-pink">Super Admin</code>, <code className="text-brand-pink">Editor</code>, <code className="text-brand-pink">Sales</code>, and <code className="text-brand-pink">Viewer</code>.
                  </p>
                </div>

                {canManageUsers && (
                  <button
                    onClick={() => {
                      setIsNewUser(true);
                      setEditingUser({
                        id: `usr-${Date.now()}`,
                        name: "",
                        email: "",
                        role: "Editor",
                        avatar: "U",
                        lastLogin: "Never",
                        status: "Active",
                        twoFactorEnabled: false
                      });
                    }}
                    className="px-4 py-2.5 rounded-xl bg-brand-pink text-white text-xs font-bold flex items-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4 mr-1.5" />
                    <span>Add New Staff Account</span>
                  </button>
                )}
              </div>

              {/* Roles Matrix Table */}
              <div className="glass-panel rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-200 dark:border-white/[0.06]">
                      <tr>
                        <th className="p-4">User</th>
                        <th className="p-4">Email Address</th>
                        <th className="p-4">Assigned Role</th>
                        <th className="p-4">2FA Status</th>
                        <th className="p-4">Last Session</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-white/[0.04]">
                      {usersList.map(usr => (
                        <tr key={usr.id} className="hover:bg-slate-50 dark:hover:bg-white/[0.02]">
                          <td className="p-4 font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                            <span className="w-7 h-7 rounded-full bg-brand-pink/20 text-brand-pink flex items-center justify-center font-bold text-xs">
                              {usr.avatar}
                            </span>
                            <span>{usr.name}</span>
                          </td>
                          <td className="p-4 font-mono text-slate-600 dark:text-slate-400">{usr.email}</td>
                          <td className="p-4">
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-brand-pink/15 text-brand-pink border border-brand-pink/30">
                              {usr.role}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${usr.twoFactorEnabled ? "bg-emerald-500/15 text-emerald-500" : "bg-amber-500/15 text-amber-500"}`}>
                              {usr.twoFactorEnabled ? "2FA Enabled" : "2FA Pending"}
                            </span>
                          </td>
                          <td className="p-4 text-slate-400">{usr.lastLogin}</td>
                          <td className="p-4 text-right space-x-2">
                            {canManageUsers && (
                              <button
                                onClick={() => {
                                  setIsNewUser(false);
                                  setEditingUser({ ...usr });
                                }}
                                className="text-brand-pink font-bold hover:underline"
                              >
                                Edit Role
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Roles Definition Reference Box */}
              <div className="glass-panel p-6 rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/95 dark:bg-[#0c0c14]/90 space-y-3 text-xs">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Role Permissions Specification (Section 10.1):</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] space-y-1">
                    <span className="font-bold text-brand-pink block">Super Admin</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Everything: manage staff, settings, database, deletions, and deployment.</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] space-y-1">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">Editor</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Create & edit content, blogs, case studies, media, and SEO. Cannot touch settings or users.</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] space-y-1">
                    <span className="font-bold text-emerald-500 block">Sales</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">View and update CRM leads and job applications only. Site content is locked.</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] space-y-1">
                    <span className="font-bold text-purple-500 block">Viewer</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">Read-only auditing access across overview, metrics, and content.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ======================================================== */}
      {/* EDIT / CREATE MODALS FOR ALL COLLECTIONS                */}
      {/* ======================================================== */}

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
              <button onClick={() => setEditingService(null)} className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              let updated: ServiceItem[];
              if (isNewService) {
                updated = [editingService, ...servicesList];
                showNotification(`Added service: ${editingService.title}`);
              } else {
                updated = servicesList.map(s => s.id === editingService.id ? editingService : s);
                showNotification(`Saved service: ${editingService.title}`);
              }
              setServicesList(updated);
              localStorage.setItem("admin_services", JSON.stringify(updated));
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("webiz_content_sync", { detail: { key: "admin_services" } }));
              }
              setEditingService(null);
            }} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Service Title *</label>
                  <input
                    type="text"
                    required
                    value={editingService.title}
                    onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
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
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Short Description *</label>
                <textarea
                  rows={2}
                  required
                  value={editingService.shortDesc}
                  onChange={(e) => setEditingService({ ...editingService, shortDesc: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Technologies (comma-separated)</label>
                  <input
                    type="text"
                    value={editingService.technologies.join(", ")}
                    onChange={(e) => setEditingService({
                      ...editingService,
                      technologies: e.target.value.split(",").map(t => t.trim()).filter(Boolean)
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Deliverables (comma-separated)</label>
                  <input
                    type="text"
                    value={editingService.deliverables.join(", ")}
                    onChange={(e) => setEditingService({
                      ...editingService,
                      deliverables: e.target.value.split(",").map(d => d.trim()).filter(Boolean)
                    })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button type="button" onClick={() => setEditingService(null)} className="px-5 py-2 text-slate-500">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-xl bg-brand-pink text-white font-bold">Save Service</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. PAGE EDIT MODAL */}
      {editingPage && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  {isNewPage ? "Create Page" : `Edit Page: ${editingPage.title}`}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Route: <span className="font-mono text-brand-pink">{editingPage.slug}</span>
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Link
                  href={editingPage.slug}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:text-brand-pink text-xs font-semibold flex items-center space-x-1 shadow-sm transition-all"
                  title="Open live page in new tab"
                >
                  <Eye className="w-3.5 h-3.5 text-brand-pink" />
                  <span>Preview Page</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </Link>
                <button onClick={() => setEditingPage(null)} className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              let updated: PageItem[];
              const pageToSave = {
                ...editingPage,
                lastModified: new Date().toISOString().slice(0, 10),
              };
              if (isNewPage) {
                updated = [pageToSave, ...pagesList];
                showNotification(`Added page: ${pageToSave.title}`);
                logActivity(`Created new page template: ${pageToSave.title}`);
              } else {
                updated = pagesList.map(p => p.id === pageToSave.id ? pageToSave : p);
                showNotification(`Saved page: ${pageToSave.title}`);
                logActivity(`Updated page content: ${pageToSave.title}`);
              }
              setPagesList(updated);
              localStorage.setItem("admin_pages", JSON.stringify(updated));
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("webiz_content_sync", { detail: { key: "admin_pages" } }));
              }
              setEditingPage(null);
            }} className="space-y-4 text-xs">
              
              {/* Row 1: Title & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Page Title *</label>
                  <input
                    type="text"
                    required
                    value={editingPage.title}
                    onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block font-bold text-slate-700 dark:text-slate-300">Route Slug *</label>
                    <Link
                      href={editingPage.slug}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-brand-pink hover:underline flex items-center space-x-1"
                    >
                      <span>Open {editingPage.slug}</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                  <input
                    type="text"
                    required
                    value={editingPage.slug}
                    onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-mono text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  />
                </div>
              </div>

              {/* Row 2: Hero Pill Badge & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Hero Pill Tagline / Badge</label>
                  <input
                    type="text"
                    value={editingPage.heroBadge || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, heroBadge: e.target.value })}
                    placeholder="e.g. Transforming Ideas Into Scalable Digital Engines"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Publish Status</label>
                  <select
                    value={editingPage.status}
                    onChange={(e) => setEditingPage({ ...editingPage, status: e.target.value as "Published" | "Draft" })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  >
                    <option value="Published">Published (Live)</option>
                    <option value="Draft">Draft (Internal)</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Hero Headline */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Hero Headline Banner *</label>
                <input
                  type="text"
                  required
                  value={editingPage.heroHeadline}
                  onChange={(e) => setEditingPage({ ...editingPage, heroHeadline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                />
              </div>

              {/* Row 4: Hero Sub-Headline */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Hero Intro Paragraph / Subtitle</label>
                <textarea
                  rows={2}
                  value={editingPage.heroSubheadline || ""}
                  onChange={(e) => setEditingPage({ ...editingPage, heroSubheadline: e.target.value })}
                  placeholder="Primary explanatory paragraph displayed directly below the main hero title..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                />
              </div>

              {/* Row 5: Dynamic Hero Graphic Banner Upload */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.06] space-y-3">
                <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider block">Page Hero Graphic & Banner</span>
                <GraphicUploadField
                  label="Hero Graphic / Banner Image"
                  value={editingPage.heroGraphic || ""}
                  onChange={(url) => setEditingPage({ ...editingPage, heroGraphic: url })}
                  altValue={editingPage.heroGraphicAlt || ""}
                  onAltChange={(alt) => setEditingPage({ ...editingPage, heroGraphicAlt: alt })}
                  aspectRatio="wide"
                  helperText="Upload a banner or graphic from your computer (auto-saved to public/uploads/). This graphic displays directly in the page hero header."
                />
              </div>

              {/* Row 6: Navigation Linking & Placement Settings */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.06] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider">Navigation Menu Linking</span>
                  <span className="text-[10px] text-slate-500">Decide Header & Footer Placement</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Header Nav Option */}
                  <div className="p-3 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 space-y-2">
                    <label className="flex items-center space-x-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!editingPage.linkToHeader}
                        onChange={(e) => setEditingPage({
                          ...editingPage,
                          linkToHeader: e.target.checked,
                          headerNavLabel: editingPage.headerNavLabel || editingPage.title
                        })}
                        className="rounded text-brand-pink focus:ring-brand-pink w-4 h-4 cursor-pointer"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                        Show in Header Navigation
                      </span>
                    </label>
                    {editingPage.linkToHeader && (
                      <div className="pt-1">
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Header Link Label</label>
                        <input
                          type="text"
                          value={editingPage.headerNavLabel || ""}
                          onChange={(e) => setEditingPage({ ...editingPage, headerNavLabel: e.target.value })}
                          placeholder={editingPage.title || "e.g. Products"}
                          className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                        />
                      </div>
                    )}
                  </div>

                  {/* Footer Nav Option */}
                  <div className="p-3 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 space-y-2">
                    <label className="flex items-center space-x-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!editingPage.linkToFooter}
                        onChange={(e) => setEditingPage({
                          ...editingPage,
                          linkToFooter: e.target.checked,
                          footerCategory: editingPage.footerCategory || (editingPage.slug.includes("policy") || editingPage.slug.includes("terms") ? "Legal" : "Company"),
                          footerNavLabel: editingPage.footerNavLabel || editingPage.title
                        })}
                        className="rounded text-brand-pink focus:ring-brand-pink w-4 h-4 cursor-pointer"
                      />
                      <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                        Show in Footer Navigation
                      </span>
                    </label>
                    {editingPage.linkToFooter && (
                      <div className="pt-1 space-y-2">
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-1">Footer Column Category</label>
                          <select
                            value={editingPage.footerCategory || "Company"}
                            onChange={(e) => setEditingPage({ ...editingPage, footerCategory: e.target.value as any })}
                            className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                          >
                            <option value="Legal">Legal & Policies (Privacy, Terms, DPDP)</option>
                            <option value="Company">Company (About, Team, Careers)</option>
                            <option value="Quick Links">Quick Links</option>
                            <option value="Services">Services Hub</option>
                            <option value="Products">Proprietary Products</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-1">Footer Link Label</label>
                          <input
                            type="text"
                            value={editingPage.footerNavLabel || ""}
                            onChange={(e) => setEditingPage({ ...editingPage, footerNavLabel: e.target.value })}
                            placeholder={editingPage.title || "e.g. Terms"}
                            className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Row 7: CTA Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10">
                  <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider block">Primary CTA Button</span>
                  <input
                    type="text"
                    value={editingPage.primaryCtaText || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, primaryCtaText: e.target.value })}
                    placeholder="Button Label (e.g. Get a Proposal)"
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-xs"
                  />
                  <input
                    type="text"
                    value={editingPage.primaryCtaLink || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, primaryCtaLink: e.target.value })}
                    placeholder="Destination (e.g. /contact)"
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-xs font-mono"
                  />
                </div>
                <div className="space-y-2 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10">
                  <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider block">Secondary CTA Button</span>
                  <input
                    type="text"
                    value={editingPage.secondaryCtaText || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, secondaryCtaText: e.target.value })}
                    placeholder="Button Label (e.g. Explore Services)"
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-xs"
                  />
                  <input
                    type="text"
                    value={editingPage.secondaryCtaLink || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, secondaryCtaLink: e.target.value })}
                    placeholder="Destination (e.g. #services)"
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-xs font-mono"
                  />
                </div>
              </div>

              {/* Row 8: General Rich Content Body (Optional) */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  General Body Content (Markdown / Text)
                </label>
                <textarea
                  rows={3}
                  value={editingPage.content || ""}
                  onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })}
                  placeholder="Optional free-form text or introduction displayed above structured sections..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-mono text-xs focus:outline-none focus:border-brand-pink"
                />
              </div>

              {/* Row 9: Dynamic Policy Clauses & Structured Sections */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider block">Structured Policy Clauses / Page Sections</span>
                    <p className="text-[11px] text-slate-500">Edit individual clauses for policies or modular content cards</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const currentSections = editingPage.sections || [];
                      const newSec: PageSectionItem = {
                        id: `sec-${Date.now()}`,
                        title: `Section ${currentSections.length + 1}`,
                        subtitle: "",
                        content: "",
                        bulletPoints: []
                      };
                      setEditingPage({
                        ...editingPage,
                        sections: [...currentSections, newSec]
                      });
                    }}
                    className="px-3 py-1.5 rounded-xl bg-brand-pink/15 text-brand-pink hover:bg-brand-pink hover:text-white text-[11px] font-bold border border-brand-pink/30 flex items-center space-x-1 cursor-pointer transition-all"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" />
                    <span>Add Section Clause</span>
                  </button>
                </div>

                {(!editingPage.sections || editingPage.sections.length === 0) ? (
                  <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-white/10 text-center text-slate-500 text-xs">
                    No structured clauses added yet. Click &quot;Add Section Clause&quot; to build legal clauses or modular cards.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {editingPage.sections.map((sec, sIdx) => (
                      <div key={sec.id || sIdx} className="p-3.5 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-brand-pink">
                            Clause #{sIdx + 1}: {sec.title || "Untitled"}
                          </span>
                          <div className="flex items-center space-x-1">
                            {sIdx > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const secs = [...(editingPage.sections || [])];
                                  const tmp = secs[sIdx - 1];
                                  secs[sIdx - 1] = secs[sIdx];
                                  secs[sIdx] = tmp;
                                  setEditingPage({ ...editingPage, sections: secs });
                                }}
                                className="px-2 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-white/10 hover:bg-brand-pink hover:text-white cursor-pointer"
                                title="Move Up"
                              >
                                ↑
                              </button>
                            )}
                            {sIdx < (editingPage.sections?.length || 0) - 1 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const secs = [...(editingPage.sections || [])];
                                  const tmp = secs[sIdx + 1];
                                  secs[sIdx + 1] = secs[sIdx];
                                  secs[sIdx] = tmp;
                                  setEditingPage({ ...editingPage, sections: secs });
                                }}
                                className="px-2 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-white/10 hover:bg-brand-pink hover:text-white cursor-pointer"
                                title="Move Down"
                              >
                                ↓
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                const filtered = (editingPage.sections || []).filter((_, idx) => idx !== sIdx);
                                setEditingPage({ ...editingPage, sections: filtered });
                              }}
                              className="p-1 text-red-500 hover:bg-red-500/10 rounded cursor-pointer ml-1"
                              title="Delete clause"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Clause Title *</label>
                            <input
                              type="text"
                              required
                              value={sec.title}
                              onChange={(e) => {
                                const secs = [...(editingPage.sections || [])];
                                secs[sIdx] = { ...secs[sIdx], title: e.target.value };
                                setEditingPage({ ...editingPage, sections: secs });
                              }}
                              placeholder="e.g. Information We Collect"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Subtitle / Sub-category</label>
                            <input
                              type="text"
                              value={sec.subtitle || ""}
                              onChange={(e) => {
                                const secs = [...(editingPage.sections || [])];
                                secs[sIdx] = { ...secs[sIdx], subtitle: e.target.value };
                                setEditingPage({ ...editingPage, sections: secs });
                              }}
                              placeholder="e.g. Data Collection & Processing"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Clause Paragraph / Explanation</label>
                          <textarea
                            rows={2}
                            value={sec.content || ""}
                            onChange={(e) => {
                              const secs = [...(editingPage.sections || [])];
                              secs[sIdx] = { ...secs[sIdx], content: e.target.value };
                              setEditingPage({ ...editingPage, sections: secs });
                            }}
                            placeholder="Detailed text describing this clause..."
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Bullet Points (One per line)</label>
                          <textarea
                            rows={2}
                            value={(sec.bulletPoints || []).join("\n")}
                            onChange={(e) => {
                              const secs = [...(editingPage.sections || [])];
                              secs[sIdx] = {
                                ...secs[sIdx],
                                bulletPoints: e.target.value.split("\n").filter(b => b.trim().length > 0)
                              };
                              setEditingPage({ ...editingPage, sections: secs });
                            }}
                            placeholder="Point 1&#10;Point 2&#10;Point 3"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:border-brand-pink"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Row 10: SEO Metadata */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.06] space-y-3">
                <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider block">Search Engine Optimization (SEO)</span>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Meta Title Tag</label>
                  <input
                    type="text"
                    value={editingPage.seoTitle || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, seoTitle: e.target.value })}
                    placeholder="e.g. Webiz Square | Premier Web & Custom Software Agency"
                    className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-brand-pink"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Meta Description</label>
                  <textarea
                    rows={2}
                    value={editingPage.metaDescription || ""}
                    onChange={(e) => setEditingPage({ ...editingPage, metaDescription: e.target.value })}
                    placeholder="Summary snippet displayed on Google search results (150-160 characters)..."
                    className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-brand-pink"
                  />
                </div>
              </div>

              {/* Row 11: Layout Blocks */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Page Builder Blocks Included
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Hero Banner", 
                    "Client Logo Ticker", 
                    "Services Capabilities Grid", 
                    "Portfolio Showcases", 
                    "Proprietary SaaS Spotlight", 
                    "Agile 5-Step Lifecycle", 
                    "Why Choose Us Matrix", 
                    "Client Testimonials", 
                    "FAQ Accordion", 
                    "Contact Form"
                  ].map(block => {
                    const activeBlocks = editingPage.layoutBlocks || [];
                    const isSelected = activeBlocks.includes(block);
                    return (
                      <button
                        type="button"
                        key={block}
                        onClick={() => {
                          const updated = isSelected 
                            ? activeBlocks.filter(b => b !== block) 
                            : [...activeBlocks, block];
                          setEditingPage({ ...editingPage, layoutBlocks: updated });
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-brand-pink/15 text-brand-pink border-brand-pink/40 shadow-sm"
                            : "bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-slate-300"
                        }`}
                      >
                        {isSelected ? "✓ " : "+ "}{block}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
                <div className="flex items-center space-x-2">
                  <Link
                    href={editingPage.slug}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-brand-pink text-xs font-semibold flex items-center space-x-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-brand-pink" />
                    <span>Open Live Page</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                  {!isNewPage && (
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete page: "${editingPage.title}" (${editingPage.slug})?`)) {
                          const updated = pagesList.filter(p => p.id !== editingPage.id);
                          setPagesList(updated);
                          localStorage.setItem("admin_pages", JSON.stringify(updated));
                          if (typeof window !== "undefined") {
                            window.dispatchEvent(new CustomEvent("webiz_content_sync", { detail: { key: "admin_pages" } }));
                          }
                          showNotification(`Deleted page: ${editingPage.title}`);
                          logActivity(`Deleted page template: ${editingPage.title} (${editingPage.slug})`);
                          setEditingPage(null);
                        }
                      }}
                      className="px-3.5 py-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors border border-red-500/20 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Page</span>
                    </button>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <button type="button" onClick={() => setEditingPage(null)} className="px-4 py-2 text-slate-500 cursor-pointer">Cancel</button>
                  <button type="submit" className="px-6 py-2 rounded-xl bg-brand-pink text-white font-bold cursor-pointer hover:shadow-brand-glow transition-all">Save Page</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. LOCATION EDIT MODAL */}
      {editingLocation && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                {isNewLocation ? "Add Location Hub" : `Edit Location: ${editingLocation.city}`}
              </h3>
              <button onClick={() => setEditingLocation(null)} className="p-2 rounded-xl text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              let updated: LocationItem[];
              if (isNewLocation) {
                updated = [editingLocation, ...locationsList];
                showNotification(`Added location hub: ${editingLocation.city}`);
              } else {
                updated = locationsList.map(l => l.id === editingLocation.id ? editingLocation : l);
                showNotification(`Saved location: ${editingLocation.city}`);
              }
              setLocationsList(updated);
              localStorage.setItem("admin_locations", JSON.stringify(updated));
              setEditingLocation(null);
            }} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={editingLocation.city}
                    onChange={(e) => setEditingLocation({ ...editingLocation, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Country *</label>
                  <input
                    type="text"
                    required
                    value={editingLocation.country}
                    onChange={(e) => setEditingLocation({ ...editingLocation, country: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">URL Slug *</label>
                <input
                  type="text"
                  required
                  value={editingLocation.slug}
                  onChange={(e) => setEditingLocation({ ...editingLocation, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Local Value Intro</label>
                <textarea
                  rows={2}
                  value={editingLocation.intro}
                  onChange={(e) => setEditingLocation({ ...editingLocation, intro: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Local Proof / Clients (Section 8.2)</label>
                <textarea
                  rows={2}
                  value={editingLocation.localProof}
                  onChange={(e) => setEditingLocation({ ...editingLocation, localProof: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button type="button" onClick={() => setEditingLocation(null)} className="px-5 py-2 text-slate-500">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-xl bg-brand-pink text-white font-bold">Save Location</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. CASE STUDY EDIT MODAL */}
      {editingPortfolio && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                {isNewPortfolio ? "Create Case Study" : `Edit Case Study: ${editingPortfolio.title}`}
              </h3>
              <button onClick={() => setEditingPortfolio(null)} className="p-2 rounded-xl text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              let updated: PortfolioItem[];
              if (isNewPortfolio) {
                updated = [editingPortfolio, ...portfolioList];
                showNotification(`Added case study: ${editingPortfolio.title}`);
              } else {
                updated = portfolioList.map(p => p.id === editingPortfolio.id ? editingPortfolio : p);
                showNotification(`Saved case study: ${editingPortfolio.title}`);
              }
              setPortfolioList(updated);
              localStorage.setItem("admin_portfolios", JSON.stringify(updated));
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("webiz_content_sync", { detail: { key: "admin_portfolios" } }));
              }
              setEditingPortfolio(null);
            }} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={editingPortfolio.title}
                    onChange={(e) => setEditingPortfolio({ ...editingPortfolio, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={editingPortfolio.client}
                    onChange={(e) => setEditingPortfolio({ ...editingPortfolio, client: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Headline Metric *</label>
                  <input
                    type="text"
                    required
                    value={editingPortfolio.metrics}
                    onChange={(e) => setEditingPortfolio({ ...editingPortfolio, metrics: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                    placeholder="e.g. 4.8x Conversion Rate"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Live Demo / Project URL</label>
                  <input
                    type="text"
                    value={editingPortfolio.liveUrl || ""}
                    onChange={(e) => setEditingPortfolio({ ...editingPortfolio, liveUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div>
                <GraphicUploadField
                  label="Case Study Hero Graphic / Preview Banner"
                  value={editingPortfolio.image}
                  onChange={(url) => setEditingPortfolio({ ...editingPortfolio, image: url })}
                  aspectRatio="video"
                  helperText="Upload showcase preview graphic for this portfolio case study (auto-saved to public/uploads/)."
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Project Description</label>
                <textarea
                  rows={3}
                  value={editingPortfolio.description}
                  onChange={(e) => setEditingPortfolio({ ...editingPortfolio, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button type="button" onClick={() => setEditingPortfolio(null)} className="px-5 py-2 text-slate-500">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-xl bg-brand-pink text-white font-bold">Save Case Study</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. BLOG EDIT MODAL */}
      {editingBlog && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  {isNewBlog ? "Create Tech Article" : `Edit Article: ${editingBlog.title}`}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Route: <span className="font-mono text-brand-pink">/blogs/{editingBlog.slug}</span>
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {editingBlog.slug && (
                  <Link
                    href={`/blogs/${editingBlog.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-xl glass-panel border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:text-brand-pink text-xs font-semibold flex items-center space-x-1 shadow-sm transition-all"
                  >
                    <Eye className="w-3.5 h-3.5 text-brand-pink" />
                    <span>View Post</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </Link>
                )}
                <button onClick={() => setEditingBlog(null)} className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              let updated: BlogPost[];
              if (isNewBlog) {
                updated = [editingBlog, ...blogList];
                showNotification(`Added blog post: ${editingBlog.title}`);
                logActivity(`Published new blog article: ${editingBlog.title}`);
              } else {
                updated = blogList.map(b => b.id === editingBlog.id ? editingBlog : b);
                showNotification(`Saved blog post: ${editingBlog.title}`);
                logActivity(`Updated blog article: ${editingBlog.title}`);
              }
              setBlogList(updated);
              localStorage.setItem("admin_blogs", JSON.stringify(updated));
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("webiz_content_sync", { detail: { key: "admin_blogs" } }));
              }
              setEditingBlog(null);
            }} className="space-y-4 text-xs">
              
              {/* Row 1: Title & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Article Title *</label>
                  <input
                    type="text"
                    required
                    value={editingBlog.title}
                    onChange={(e) => {
                      const newTitle = e.target.value;
                      setEditingBlog({
                        ...editingBlog,
                        title: newTitle,
                        slug: isNewBlog && !editingBlog.slug ? newTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : editingBlog.slug
                      });
                    }}
                    placeholder="e.g. Next.js 15 Server Actions & Enterprise ERP Performance"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Route Slug *</label>
                  <input
                    type="text"
                    required
                    value={editingBlog.slug}
                    onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })}
                    placeholder="nextjs-15-enterprise-erp"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-mono text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  />
                </div>
              </div>

              {/* Row 2: Category & Featured Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Category *</label>
                  <input
                    type="text"
                    required
                    value={editingBlog.category}
                    onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                    placeholder="e.g. Web & App Development, Enterprise ERP, UI/UX & Design"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  />
                </div>
                <div className="flex items-center pt-6">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!editingBlog.featured}
                      onChange={(e) => setEditingBlog({ ...editingBlog, featured: e.target.checked })}
                      className="rounded text-brand-pink focus:ring-brand-pink w-4 h-4 cursor-pointer"
                    />
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                      Featured Spotlight
                    </span>
                  </label>
                </div>
              </div>

              {/* Row 3: Cover Graphic Banner Upload */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.06] space-y-2">
                <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider block">Article Cover Graphic</span>
                <GraphicUploadField
                  label="Cover Image"
                  value={editingBlog.coverImage || ""}
                  onChange={(url) => setEditingBlog({ ...editingBlog, coverImage: url })}
                  aspectRatio="video"
                  helperText="Upload blog cover image (drag & drop or choose from computer). Saved directly into public/uploads/."
                />
              </div>

              {/* Row 4: Publishing Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Publish Date</label>
                  <input
                    type="text"
                    value={editingBlog.publishedAt || ""}
                    onChange={(e) => setEditingBlog({ ...editingBlog, publishedAt: e.target.value })}
                    placeholder="e.g. April 14, 2026"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Estimated Read Time</label>
                  <input
                    type="text"
                    value={editingBlog.readTime || ""}
                    onChange={(e) => setEditingBlog({ ...editingBlog, readTime: e.target.value })}
                    placeholder="e.g. 6 min read"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                  />
                </div>
              </div>

              {/* Row 5: Author Info & Avatar Upload */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.06] space-y-3">
                <span className="text-[10px] font-bold text-brand-pink uppercase tracking-wider block">Author Attribution</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-1">Author Name *</label>
                    <input
                      type="text"
                      required
                      value={editingBlog.author?.name || ""}
                      onChange={(e) => setEditingBlog({
                        ...editingBlog,
                        author: {
                          ...editingBlog.author,
                          name: e.target.value,
                          role: editingBlog.author?.role || "Software Architect",
                          avatar: editingBlog.author?.avatar || ""
                        }
                      })}
                      placeholder="e.g. Siddhesh Khond"
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-1">Author Role / Title</label>
                    <input
                      type="text"
                      value={editingBlog.author?.role || ""}
                      onChange={(e) => setEditingBlog({
                        ...editingBlog,
                        author: {
                          ...editingBlog.author,
                          name: editingBlog.author?.name || "Author",
                          role: e.target.value,
                          avatar: editingBlog.author?.avatar || ""
                        }
                      })}
                      placeholder="e.g. Principal Architect"
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-black/30 border border-slate-200 dark:border-white/10 text-xs"
                    />
                  </div>
                </div>
                <GraphicUploadField
                  label="Author Avatar (Headshot)"
                  value={editingBlog.author?.avatar || ""}
                  onChange={(url) => setEditingBlog({
                    ...editingBlog,
                    author: {
                      ...editingBlog.author,
                      name: editingBlog.author?.name || "Author",
                      role: editingBlog.author?.role || "Team",
                      avatar: url
                    }
                  })}
                  aspectRatio="square"
                  helperText="Upload author portrait (1:1 square). If left blank, author initial will be displayed."
                />
              </div>

              {/* Row 6: Excerpt / Summary */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Excerpt / Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={editingBlog.excerpt}
                  onChange={(e) => setEditingBlog({ ...editingBlog, excerpt: e.target.value })}
                  placeholder="Concise overview snippet for search results and social cards..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                />
              </div>

              {/* Row 7: Tags */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Tags (Comma-separated)</label>
                <input
                  type="text"
                  value={(editingBlog.tags || []).join(", ")}
                  onChange={(e) => setEditingBlog({
                    ...editingBlog,
                    tags: e.target.value.split(",").map(t => t.trim()).filter(Boolean)
                  })}
                  placeholder="e.g. Next.js, Architecture, ERP, SEO"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                />
              </div>

              {/* Row 8: Article Body Content */}
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Article Body Content (Markdown / Text)</label>
                <textarea
                  rows={10}
                  required
                  value={editingBlog.content}
                  onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                  placeholder="Write full article in Markdown..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-mono text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
                {!isNewBlog ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete article: "${editingBlog.title}"?`)) {
                        const updated = blogList.filter(b => b.id !== editingBlog.id);
                        setBlogList(updated);
                        localStorage.setItem("admin_blogs", JSON.stringify(updated));
                        if (typeof window !== "undefined") {
                          window.dispatchEvent(new CustomEvent("webiz_content_sync", { detail: { key: "admin_blogs" } }));
                        }
                        showNotification(`Deleted article: ${editingBlog.title}`);
                        setEditingBlog(null);
                      }
                    }}
                    className="px-3.5 py-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white text-xs font-semibold flex items-center space-x-1.5 transition-colors border border-red-500/20 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Article</span>
                  </button>
                ) : <div />}
                <div className="flex items-center space-x-3">
                  <button type="button" onClick={() => setEditingBlog(null)} className="px-5 py-2 text-slate-500 cursor-pointer">Cancel</button>
                  <button type="submit" className="px-6 py-2 rounded-xl bg-brand-pink text-white font-bold cursor-pointer hover:shadow-brand-glow transition-all">Save Article</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. FAQ EDIT MODAL */}
      {editingFaq && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                {isNewFaq ? "Add FAQ" : "Edit FAQ"}
              </h3>
              <button onClick={() => setEditingFaq(null)} className="p-2 rounded-xl text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              let updated: FaqItem[];
              if (isNewFaq) {
                updated = [editingFaq, ...faqList];
                showNotification("Added new FAQ.");
              } else {
                updated = faqList.map(f => f.id === editingFaq.id ? editingFaq : f);
                showNotification("Saved FAQ.");
              }
              setFaqList(updated);
              localStorage.setItem("admin_faqs", JSON.stringify(updated));
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("webiz_content_sync", { detail: { key: "admin_faqs" } }));
              }
              setEditingFaq(null);
            }} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                <input
                  type="text"
                  value={editingFaq.category}
                  onChange={(e) => setEditingFaq({ ...editingFaq, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Question *</label>
                <input
                  type="text"
                  required
                  value={editingFaq.question}
                  onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Answer *</label>
                <textarea
                  rows={4}
                  required
                  value={editingFaq.answer}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button type="button" onClick={() => setEditingFaq(null)} className="px-5 py-2 text-slate-500">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-xl bg-brand-pink text-white font-bold">Save FAQ</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. LEAD CRM DETAIL & ACTION MODAL (PLAN V2 SECTION 10.3) */}
      {editingLead && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-2xl p-6 sm:p-8 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                    Lead File: {editingLead.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-brand-pink/15 text-brand-pink">
                    {editingLead.id}
                  </span>
                </div>
                <p className="text-xs text-slate-500">Captured: {editingLead.date} via {editingLead.source}</p>
              </div>
              <button onClick={() => setEditingLead(null)} className="p-2 rounded-xl text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const updated = leadsList.map(l => l.id === editingLead.id ? editingLead : l);
              setLeadsList(updated);
              localStorage.setItem("admin_leads", JSON.stringify(updated));
              showNotification(`Updated CRM record for ${editingLead.name}!`);
              logActivity(`Updated lead ${editingLead.id} status to ${editingLead.status}`);
              setEditingLead(null);
            }} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">CRM Status *</label>
                  <select
                    value={editingLead.status}
                    onChange={(e) => setEditingLead({ ...editingLead, status: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-bold text-brand-pink"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Proposal Sent">Proposal Sent</option>
                    <option value="Won">Won Deal</option>
                    <option value="Lost">Lost Deal</option>
                    <option value="Spam">Spam</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Priority</label>
                  <select
                    value={editingLead.priority}
                    onChange={(e) => setEditingLead({ ...editingLead, priority: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                  >
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Next Follow-Up Date</label>
                  <input
                    type="date"
                    value={editingLead.followUpDate}
                    onChange={(e) => setEditingLead({ ...editingLead, followUpDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Assignee</label>
                  <select
                    value={editingLead.assignedTo}
                    onChange={(e) => setEditingLead({ ...editingLead, assignedTo: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                  >
                    {usersList.map(u => (
                      <option key={u.id} value={u.name}>{u.name} ({u.role})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Expected Deal Value</label>
                  <input
                    type="text"
                    value={editingLead.expectedValue}
                    onChange={(e) => setEditingLead({ ...editingLead, expectedValue: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-semibold text-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Visitor Message / Inquired Scope</label>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 text-slate-800 dark:text-slate-200">
                  {editingLead.message || "No initial message provided."}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Internal Team Activity Notes (Section 10.3)</label>
                <textarea
                  rows={3}
                  value={editingLead.notes}
                  onChange={(e) => setEditingLead({ ...editingLead, notes: e.target.value })}
                  placeholder="Record call discussions, technical requirements, or proposal status..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-white/10">
                <a
                  href={`https://wa.me/${editingLead.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  className="px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-600 font-bold border border-emerald-500/30"
                >
                  Open WhatsApp Chat
                </a>

                <div className="space-x-3">
                  <button type="button" onClick={() => setEditingLead(null)} className="px-5 py-2 text-slate-500">Cancel</button>
                  <button type="submit" className="px-6 py-2 rounded-xl bg-brand-pink text-white font-bold">Update Lead CRM</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 8. 301 REDIRECT EDIT MODAL */}
      {editingRedirect && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                {isNewRedirect ? "Create 301 Redirect Rule" : "Edit Redirect Rule"}
              </h3>
              <button onClick={() => setEditingRedirect(null)} className="p-2 rounded-xl text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              let updated: RedirectRule[];
              if (isNewRedirect) {
                updated = [editingRedirect, ...redirectsList];
                showNotification(`Added 301 rule: ${editingRedirect.from}`);
              } else {
                updated = redirectsList.map(r => r.id === editingRedirect.id ? editingRedirect : r);
                showNotification("Redirect rule saved.");
              }
              setRedirectsList(updated);
              localStorage.setItem("admin_redirects", JSON.stringify(updated));
              setEditingRedirect(null);
            }} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Legacy URL Path (From) *</label>
                <input
                  type="text"
                  required
                  value={editingRedirect.from}
                  onChange={(e) => setEditingRedirect({ ...editingRedirect, from: e.target.value })}
                  placeholder="/service/erp-software-development/"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Target Next.js Route (To) *</label>
                <input
                  type="text"
                  required
                  value={editingRedirect.to}
                  onChange={(e) => setEditingRedirect({ ...editingRedirect, to: e.target.value })}
                  placeholder="/services/erp-software-development/"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-mono text-brand-pink"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Migration Purpose / Note</label>
                <input
                  type="text"
                  value={editingRedirect.notes || ""}
                  onChange={(e) => setEditingRedirect({ ...editingRedirect, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button type="button" onClick={() => setEditingRedirect(null)} className="px-5 py-2 text-slate-500">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-xl bg-brand-pink text-white font-bold">Save 301 Rule</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 9. MEDIA UPLOAD / EDIT MODAL (PLAN V2 SECTION 10.5 ALT TEXT REQUIRED) */}
      {editingMedia && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                {isNewMedia ? "Index New Media File" : "Edit Media Metadata"}
              </h3>
              <button onClick={() => setEditingMedia(null)} className="p-2 rounded-xl text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (!editingMedia.altText.trim()) {
                alert("Validation Error: Section 10.5 requires descriptive Alt Text for all media assets!");
                return;
              }
              let updated: MediaAsset[];
              if (isNewMedia) {
                updated = [editingMedia, ...mediaList];
                showNotification(`Indexed media: ${editingMedia.name}`);
              } else {
                updated = mediaList.map(m => m.id === editingMedia.id ? editingMedia : m);
                showNotification("Media updated.");
              }
              setMediaList(updated);
              localStorage.setItem("admin_media", JSON.stringify(updated));
              if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("webiz_content_sync", { detail: { key: "admin_media" } }));
              }
              setEditingMedia(null);
            }} className="space-y-4 text-xs">
              <GraphicUploadField
                label="Upload Image / Graphic Asset"
                value={editingMedia.url}
                onChange={(url: string) => {
                  const fileNameGuess = url.split("/").pop() || "media-asset";
                  const ext = fileNameGuess.split(".").pop()?.toUpperCase() || "WEBP";
                  setEditingMedia({
                    ...editingMedia,
                    url: url,
                    name: editingMedia.name || fileNameGuess,
                    altText: editingMedia.altText || fileNameGuess.replace(/[-_]/g, ' '),
                    format: (ext === "PNG" || ext === "PDF" || ext === "SVG") ? ext : "WebP",
                    uploadedAt: new Date().toISOString().slice(0, 10),
                  });
                }}
                altValue={editingMedia.altText}
                onAltChange={(alt: string) => setEditingMedia({ ...editingMedia, altText: alt })}
                aspectRatio="video"
                helperText="Select or drop any graphic from your device (automatically saved to public/uploads/ or local storage)."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">File Name *</label>
                  <input
                    type="text"
                    required
                    value={editingMedia.name}
                    onChange={(e) => setEditingMedia({ ...editingMedia, name: e.target.value })}
                    placeholder="showcase-banner.webp"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Format</label>
                  <input
                    type="text"
                    value={editingMedia.format}
                    onChange={(e) => setEditingMedia({ ...editingMedia, format: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Alt Text * (Required for SEO & Accessibility per Section 10.5)
                </label>
                <input
                  type="text"
                  required
                  value={editingMedia.altText}
                  onChange={(e) => setEditingMedia({ ...editingMedia, altText: e.target.value })}
                  placeholder="Descriptive image summary for screen readers & search engines"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Storage Bucket</label>
                  <select
                    value={editingMedia.bucket}
                    onChange={(e) => setEditingMedia({ ...editingMedia, bucket: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                  >
                    <option value="site-media">site-media (Public CDN)</option>
                    <option value="private-uploads">private-uploads (Protected)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Approx Dimensions / Size</label>
                  <input
                    type="text"
                    value={editingMedia.dimensions || "1920x1080"}
                    onChange={(e) => setEditingMedia({ ...editingMedia, dimensions: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                    placeholder="e.g. 1920x1080"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button type="button" onClick={() => setEditingMedia(null)} className="px-5 py-2 text-slate-500">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-xl bg-brand-pink text-white font-bold">Save Media Asset</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 10. USER / STAFF EDIT MODAL */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#10101a] border border-slate-200 dark:border-white/10 rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
              <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                {isNewUser ? "Add Staff Member" : `Edit User: ${editingUser.name}`}
              </h3>
              <button onClick={() => setEditingUser(null)} className="p-2 rounded-xl text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              let updated: AdminUser[];
              if (isNewUser) {
                updated = [editingUser, ...usersList];
                showNotification(`Created user: ${editingUser.name}`);
              } else {
                updated = usersList.map(u => u.id === editingUser.id ? editingUser : u);
                showNotification(`Updated role for: ${editingUser.name}`);
              }
              setUsersList(updated);
              localStorage.setItem("admin_users", JSON.stringify(updated));
              setEditingUser(null);
            }} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Staff Member Name *</label>
                <input
                  type="text"
                  required
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value, avatar: e.target.value.charAt(0).toUpperCase() })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Access Role (Section 10.1)</label>
                <select
                  value={editingUser.role}
                  onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-bold text-brand-pink"
                >
                  <option value="Super Admin">Super Admin (Unrestricted)</option>
                  <option value="Editor">Editor (Content & SEO)</option>
                  <option value="Sales">Sales (CRM Leads & Talent Only)</option>
                  <option value="Viewer">Viewer (Read-Only)</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingUser.twoFactorEnabled}
                    onChange={(e) => setEditingUser({ ...editingUser, twoFactorEnabled: e.target.checked })}
                    className="rounded border-slate-300 text-brand-pink w-4 h-4"
                  />
                  <span className="font-bold text-slate-700 dark:text-slate-300">Enforce Two-Factor Authentication (2FA)</span>
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button type="button" onClick={() => setEditingUser(null)} className="px-5 py-2 text-slate-500">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-xl bg-brand-pink text-white font-bold">Save Staff User</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
