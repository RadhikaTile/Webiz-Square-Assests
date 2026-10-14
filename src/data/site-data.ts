export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  category: "development" | "enterprise" | "marketing" | "design" | "cloud";
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  technologies: string[];
  highlight: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: "web" | "erp" | "branding" | "packaging";
  categoryLabel: string;
  image: string;
  metrics: string;
  description: string;
  tech: string[];
  liveUrl?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  stats: { label: string; value: string }[];
  image: string;
  demoUrl?: string;
  badge: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  content: string;
  location: string;
  service: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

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

export const LOCATIONS: LocationItem[] = [
  {
    id: "loc-nashik",
    city: "Nashik",
    country: "India",
    slug: "nashik",
    intro: "Premier web development, custom software, and enterprise ERP solutions engineered for Nashik's manufacturing and business leaders.",
    localProof: "Over 120+ projects delivered across Ambad MIDC, Satpur, and Sinnar industrial corridors.",
    servicesOffered: ["Custom Website Development", "Enterprise ERP Software", "GST Billing Systems", "Local SEO & Digital Marketing"],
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
    servicesOffered: ["Full-Stack Next.js Portals", "Mobile Apps (Flutter & React Native)", "Cloud Architectures", "UI/UX Design Systems"],
    coordinates: "18.5204° N, 73.8567° E",
    status: "Published"
  },
  {
    id: "loc-mumbai",
    city: "Mumbai",
    country: "India",
    slug: "mumbai",
    intro: "High-performance enterprise software and digital transformation pipelines tailored for Mumbai's corporate leaders.",
    localProof: "Powering corporate portals and export management systems across BKC, Andheri, and Navi Mumbai.",
    servicesOffered: ["Enterprise ERP & CRM", "E-Commerce Portals", "High-Throughput APIs", "Performance Marketing"],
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
    servicesOffered: ["Custom Business Software", "B2B E-Commerce", "Supply Chain ERP", "SEO Strategy"],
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

export interface BlogCategory {
  name: string;
  slug: string;
  description: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    name: "Business Strategy",
    slug: "business",
    description: "Digital transformation blueprints, ROI calculation, and technology adoption strategies for modern enterprises."
  },
  {
    name: "UI/UX & Design",
    slug: "design",
    description: "Design systems, human-centered UI/UX prototyping, brand identity, and packaging aesthetics."
  },
  {
    name: "SEO & Digital Marketing",
    slug: "seo-marketing",
    description: "Search engine optimization, entity SEO, Google Business Profile ranking, and conversion rate optimization."
  },
  {
    name: "Web & App Development",
    slug: "web-and-app-development",
    description: "Next.js App Router engineering, React architectures, mobile apps, and high-performance cloud hosting."
  },
  {
    name: "ERP & Enterprise Software",
    slug: "erp-software",
    description: "Custom ERP development, GST e-invoicing pipelines, warehouse tracking, and business process automation."
  }
];

export interface PageSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  graphic?: string;
  bulletPoints?: string[];
}

export interface PageItem {
  id: string;
  title: string;
  slug: string;
  heroBadge?: string;
  heroHeadline: string;
  heroSubheadline?: string;
  heroGraphic?: string;
  heroGraphicAlt?: string;
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  content?: string;
  sections?: PageSectionItem[];
  linkToHeader?: boolean;
  headerNavLabel?: string;
  linkToFooter?: boolean;
  footerCategory?: "Quick Links" | "Company" | "Services" | "Legal" | "Products";
  footerNavLabel?: string;
  seoTitle: string;
  metaDescription?: string;
  status: "Published" | "Draft";
  lastModified: string;
  layoutBlocks?: string[];
}

export const DEFAULT_PAGES: PageItem[] = [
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
    heroHeadline: "Privacy Policy & Data Protection Framework", 
    heroSubheadline: "Our statutory commitments to data privacy, client source code confidentiality, and Indian DPDP Act 2023 compliance.",
    heroGraphic: "/logo/webiz-white-logo.png",
    heroGraphicAlt: "Webiz Square Privacy and Data Protection Shield",
    primaryCtaText: "Contact Grievance Officer",
    primaryCtaLink: "/privacy-policy#grievance",
    secondaryCtaText: "Terms of Service",
    secondaryCtaLink: "/terms-conditions",
    linkToHeader: false,
    headerNavLabel: "Privacy Policy",
    linkToFooter: true,
    footerCategory: "Legal",
    footerNavLabel: "Privacy Policy",
    status: "Published", 
    lastModified: "2026-04-12", 
    seoTitle: "Privacy Policy | Webiz Square Software Solutions",
    metaDescription: "Privacy policy and DPDP Act compliance documentation for Webiz Square Software Solutions LLP.",
    sections: [
      {
        id: "sec-privacy-1",
        title: "1. Information We Collect",
        subtitle: "Technical specifications, correspondence, and project parameters",
        content: "When you engage with Webiz Square via our quote modal, contact forms, cost estimators, or project onboarding portals, we collect only necessary personal and corporate data required to scope, architect, and deliver our services.",
        bulletPoints: [
          "Contact Data: Full name, business email address, phone number, and physical company address.",
          "Project Requirements: Architecture briefs, system workflow documentation, database schemas, and feature requirements.",
          "Automated Telemetry: Non-identifying device metadata, browser user-agent, operating system, and IP address for security logging and DDoS mitigation.",
          "Payment Records: Transaction identification tokens, GST invoicing details, and milestone payment verifications (we do not store raw credit card numbers)."
        ]
      },
      {
        id: "sec-privacy-2",
        title: "2. How We Use and Process Your Information",
        subtitle: "Lawful bases for service delivery and system reliability",
        content: "All collected data is utilized strictly for executing software contracts, communicating project milestones, and delivering requested technical services.",
        bulletPoints: [
          "Engineering & Deployment: Developing customized Next.js platforms, mobile apps, and enterprise cloud ERP modules.",
          "Statutory & Tax Compliance: Generating valid GST tax invoices and regulatory compliance reporting under Indian taxation laws.",
          "Service Communications: Project sprint updates, deployment notifications, and automated transactional receipts.",
          "Infrastructure Security: Proactive monitoring of server endpoints against fraudulent requests, botnet intrusion, and unauthorized API queries."
        ]
      },
      {
        id: "sec-privacy-3",
        title: "3. Absolute Client Confidentiality & Source Code NDA",
        subtitle: "100% intellectual property protection and confidentiality",
        content: "We enforce an uncompromising protocol regarding client confidentiality. All source code, database architectures, proprietary business algorithms, and intellectual assets remain the exclusive, confidential property of the client.",
        bulletPoints: [
          "Zero Data Brokerage: We NEVER sell, lease, monetize, or disclose client data or project scopes to third-party marketing brokers.",
          "Bilateral Non-Disclosure: All employees, contractors, and solution architects operate under legally binding, perpetual confidentiality agreements.",
          "Isolated Code Repositories: Each client project resides in private, access-restricted repositories with multi-factor authentication enforced."
        ]
      },
      {
        id: "sec-privacy-4",
        title: "4. Infrastructure Security & Encryption Standards",
        subtitle: "Bank-grade cryptographic standards at rest and in transit",
        content: "Webiz Square employs modern cybersecurity practices across all development pipelines, staging environments, and production hosting architectures.",
        bulletPoints: [
          "Transit Encryption: Strict TLS 1.3 encryption across all public web endpoints with automated SSL certificate rotation.",
          "At-Rest Encryption: Database volumes and object storage buckets are encrypted utilizing AES-256 standard cryptographic algorithms.",
          "Automated Snapshots: Daily off-site database backups with point-in-time recovery to safeguard against catastrophic data loss."
        ]
      },
      {
        id: "sec-privacy-5",
        title: "5. Rights Under India's DPDP Act 2023 & GDPR",
        subtitle: "Statutory rights regarding your personal information",
        content: "Under the Digital Personal Data Protection (DPDP) Act 2023 and European General Data Protection Regulation (GDPR), you hold complete sovereignty over your personal data.",
        bulletPoints: [
          "Right of Access: Request a verified digital extract of all personal information held in our records.",
          "Right of Correction: Promptly update or rectify any outdated or inaccurate personal details.",
          "Right of Erasure ('Right to be Forgotten'): Request the permanent deletion of non-statutory personal records upon contract closure.",
          "Right to Withdraw Consent: Revoke consent for non-essential digital marketing communications at any time."
        ]
      },
      {
        id: "sec-privacy-6",
        title: "6. Grievance Redressal & Statutory Contact Officer",
        subtitle: "Direct contact line for privacy inquiries and data requests",
        content: "In compliance with Rule 5(9) of the Information Technology Rules, any privacy queries, grievance notices, or data erasure requests should be addressed directly to our designated Grievance Officer:",
        bulletPoints: [
          "Designated Officer: Grievance Redressal Cell, Webiz Square Software Solutions LLP",
          "Official Email: grievance@webizsquare.com (CC: info@webizsquare.com)",
          "Registered Postal Address: Webiz Square Software Solutions LLP, Nashik, Maharashtra, India - 422009",
          "Statutory SLA: Formal acknowledgement within 24 hours; complete resolution within 15 working days."
        ]
      }
    ],
    layoutBlocks: ["Hero", "Policy Sections", "Grievance Contact Details"]
  },
  { 
    id: "page-10", 
    title: "Terms & Conditions", 
    slug: "/terms-conditions", 
    heroBadge: "Contractual Agreements & SLAs",
    heroHeadline: "Terms of Service & Client Engagement Agreements", 
    heroSubheadline: "Governing software development contracts, milestone deliverables, warranty periods, and 100% intellectual property transfers.",
    heroGraphic: "/logo/webiz-white-logo.png",
    heroGraphicAlt: "Webiz Square Professional Services Contract Terms",
    primaryCtaText: "Contact Legal Team",
    primaryCtaLink: "/contact",
    secondaryCtaText: "Privacy Policy",
    secondaryCtaLink: "/privacy-policy",
    linkToHeader: false,
    headerNavLabel: "Terms of Service",
    linkToFooter: true,
    footerCategory: "Legal",
    footerNavLabel: "Terms & Conditions",
    status: "Published", 
    lastModified: "2026-04-12", 
    seoTitle: "Terms of Service | Webiz Square",
    metaDescription: "Contractual terms of service, milestone deliverables, warranty, and code ownership policies for Webiz Square.",
    sections: [
      {
        id: "sec-terms-1",
        title: "1. Scope of Engagement & Formal Statement of Work",
        subtitle: "Transparent project specifications and sprint milestones",
        content: "All software engineering, UI/UX design, custom ERP implementation, and digital consultancy services provided by Webiz Square Software Solutions LLP are governed by a mutually executed Statement of Work (SOW) or digital project proposal.",
        bulletPoints: [
          "Technical Specifications: Development commences strictly based on agreed architectural blueprints, wireframes, and feature checklists.",
          "Agile Sprint Delivery: Projects proceed through distinct sprint phases (Discovery, Wireframing, Engineering, Staging QA, Production Deployment).",
          "Scope Change Requests: Any feature modifications outside the approved SOW will be evaluated and billed via a separate Change Request (CR) estimate."
        ]
      },
      {
        id: "sec-terms-2",
        title: "2. Intellectual Property Rights & 100% Code Transfer",
        subtitle: "Unrestricted client ownership of bespoke deliverables",
        content: "We believe clients should completely own what they pay for. Upon receipt of full and final milestone compensation, Webiz Square conveys 100% complete intellectual property rights to the bespoke code.",
        bulletPoints: [
          "Full Codebase Handover: Complete Git repository access, documentation, and deployment scripts transferred to client cloud accounts.",
          "No Proprietary Vendor Lock-In: Custom applications are engineered using standard open-source technologies (Next.js, TypeScript, PostgreSQL) to allow seamless maintenance by any engineering team.",
          "Pre-Existing Libraries: Open-source frameworks (MIT/Apache licensed) incorporated remain subject to their respective licenses."
        ]
      },
      {
        id: "sec-terms-3",
        title: "3. Milestone Payments & Invoicing Structure",
        subtitle: "Fair, transparent progress billing tied to demonstrable outcomes",
        content: "To guarantee operational focus and technical rigor, projects are billed on structured milestone achievements rather than arbitrary timelines.",
        bulletPoints: [
          "Retainer / Kickoff Payment: Required prior to sprint planning and infrastructure provisioning.",
          "Staging Verification: Milestone payments become due only after the client inspects and approves demonstrable software modules on our live staging server.",
          "Taxes: All invoices are denominated in INR (or USD for international clients) and subject to applicable GST under Indian laws."
        ]
      },
      {
        id: "sec-terms-4",
        title: "4. 30-Day Post-Launch Warranty & Maintenance SLA",
        subtitle: "Comprehensive zero-cost bug resolution guarantee",
        content: "Every production software deployment by Webiz Square comes with a complimentary 30-day post-launch warranty period to guarantee absolute operational peace of mind.",
        bulletPoints: [
          "Defect Rectification: Any functional bugs or rendering anomalies identified within 30 days of launch are resolved promptly at zero additional cost.",
          "Uptime Monitoring: Real-time health monitoring of edge deployments and database instances during the transition window.",
          "Extended AMC Options: Comprehensive annual maintenance contracts (AMC) available for continuous feature updates, security patches, and database optimization."
        ]
      },
      {
        id: "sec-terms-5",
        title: "5. Limitation of Liability & Force Majeure",
        subtitle: "Standard contractual protections under the Indian Contract Act",
        content: "Neither party shall be liable for indirect, incidental, or consequential damages resulting from downtime of third-party cloud hosts, domain registrars, or payment gateways beyond our reasonable operational control.",
        bulletPoints: [
          "Maximum Liability: Our cumulative contractual liability is strictly capped at the total professional fees received under the specific SOW.",
          "Third-Party Services: We are not responsible for outages or policy shifts initiated by external providers (e.g., AWS, Supabase, Google, WhatsApp API).",
          "Force Majeure: Neither party is liable for delivery delays caused by acts of God, governmental directives, severe telecommunication blackouts, or civil unrest."
        ]
      },
      {
        id: "sec-terms-6",
        title: "6. Dispute Resolution & Legal Jurisdiction",
        subtitle: "Amicable settlement and Nashik court jurisdiction",
        content: "These terms and all software agreements shall be governed by and construed in accordance with the substantive laws of the Republic of India.",
        bulletPoints: [
          "Amicable Discussion: The parties agree to attempt good-faith executive negotiation for a period of thirty (30) days prior to legal proceedings.",
          "Arbitration: Unresolved disputes shall be submitted to arbitration under the Arbitration and Conciliation Act, 1996, in Nashik, Maharashtra.",
          "Exclusive Court Jurisdiction: The courts of competent jurisdiction located in Nashik, Maharashtra, India, shall hold exclusive territorial jurisdiction."
        ]
      }
    ],
    layoutBlocks: ["Hero", "Contract Terms", "Dispute Resolution", "Legal Entity"]
  }
];

export const SITE_CONFIG = {
  name: "Webiz Square Software Solutions LLP",
  shortName: "Webiz Square",
  tagline: "Innovating Code. Engineering Global Digital Growth.",
  description: "Webiz Square is a premier software development and digital transformation agency in Nashik, India. We build high-performance websites, custom ERPs, mobile apps, and scalable digital marketing engines for global enterprises.",
  url: "https://webizsquare.com",
  phone: "+91 91729 44434",
  phoneDisplay: "+91 91729 44434",
  email: "info@webizsquare.com",
  whatsapp: "919172944434",
  address: "Nashik, Maharashtra, India - 422009",
  workingHours: "Monday - Saturday: 9:30 AM - 7:00 PM IST",
  socials: {
    linkedin: "https://www.linkedin.com/company/webiz-square/",
    facebook: "https://www.facebook.com/webizsquare",
    instagram: "https://www.instagram.com/webizsquare",
    github: "https://github.com/webizsquare",
  },
  stats: [
    { value: "150+", label: "Projects Delivered" },
    { value: "99.4%", label: "Client Satisfaction" },
    { value: "12+", label: "Countries Served" },
    { value: "< 1.2s", label: "Average Page Speed" },
  ]
};

export interface HeaderNavItem {
  id: string;
  label: string;
  href: string;
  isMegaMenu?: boolean;
  badge?: string;
  enabled: boolean;
}

export interface FooterNavItem {
  id: string;
  label: string;
  href: string;
}

export const DEFAULT_HEADER_NAV: HeaderNavItem[] = [
  { id: "nav-home", label: "Home", href: "/", enabled: true },
  { id: "nav-services", label: "Services", href: "/services", isMegaMenu: true, enabled: true },
  { id: "nav-portfolio", label: "Portfolio", href: "/portfolios", enabled: true },
  { id: "nav-products", label: "Products", href: "/products", badge: "ERP", enabled: true },
  { id: "nav-about", label: "About", href: "/about", enabled: true },
  { id: "nav-blogs", label: "Blogs", href: "/blogs", enabled: true },
  { id: "nav-careers", label: "Careers", href: "/career", enabled: true },
  { id: "nav-contact", label: "Contact", href: "/contact", enabled: true },
];

export const DEFAULT_FOOTER_NAV: FooterNavItem[] = [
  { id: "fn-products", label: "Webiz Square One ERP", href: "/products" },
  { id: "fn-portfolios", label: "Case Studies & Work", href: "/portfolios" },
  { id: "fn-about", label: "About Our Studio", href: "/about" },
  { id: "fn-blogs", label: "Tech Blog & Guides", href: "/blogs" },
  { id: "fn-careers", label: "Career Openings", href: "/career" },
  { id: "fn-erp", label: "ERP Pricing Plans", href: "/erp-subscription" },
  { id: "fn-contact", label: "Contact Solutions Team", href: "/contact" },
  { id: "fn-admin", label: "Admin Dashboard", href: "/admin" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "web-dev",
    title: "Custom Website Development",
    slug: "website-development",
    category: "development",
    iconName: "Globe",
    shortDesc: "Ultra-fast, responsive web applications engineered with Next.js, React, and modern TypeScript.",
    fullDesc: "We build bespoke, lightning-fast web applications designed for conversion and global search rankings. Zero bloat, maximum performance, and custom-tailored UX.",
    deliverables: ["Custom App Router Architecture", "100% Mobile-First Responsive UI", "SEO-Engineered Semantic Code", "Lighthouse 95+ Performance"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    highlight: "Sub-Second LCP Speed"
  },
  {
    id: "erp-dev",
    title: "Enterprise ERP & Custom Software",
    slug: "erp-software-development",
    category: "enterprise",
    iconName: "Cpu",
    shortDesc: "End-to-end bespoke ERP, CRM, inventory, and automated billing software built to scale your business operations.",
    fullDesc: "Transform operational chaos into streamlined automated workflows. We build robust enterprise ERP solutions covering inventory, finance, multi-branch billing, and supply chain.",
    deliverables: ["Role-Based Access Control", "GST & Invoice Automation", "Inventory & Warehouse Tracking", "Custom Analytics Dashboards"],
    technologies: ["PostgreSQL", "Node.js", "Python", "React", "Docker", "Supabase"],
    highlight: "Zero Licensing Lock-in"
  },
  {
    id: "ecommerce-dev",
    title: "E-Commerce Web Solutions",
    slug: "ecommerce-development",
    category: "development",
    iconName: "ShoppingBag",
    shortDesc: "High-converting online stores with instantaneous checkout, payment gateway integrations, and real-time inventory.",
    fullDesc: "Scale your direct-to-consumer or B2B sales with high-performance storefronts. Optimized for peak traffic loads, frictionless checkout, and high retention.",
    deliverables: ["Custom Cart & 1-Click Checkout", "Payment Gateway Integration", "Automated Order Notifications", "Omnichannel Inventory Sync"],
    technologies: ["Next.js Commerce", "Razorpay / Stripe", "PostgreSQL", "Tailwind"],
    highlight: "+45% Higher Conversion Rate"
  },
  {
    id: "mobile-apps",
    title: "Mobile App Development",
    slug: "application-development",
    category: "development",
    iconName: "Smartphone",
    shortDesc: "Cross-platform iOS and Android applications delivering native performance and fluid 60 FPS interactions.",
    fullDesc: "Deliver delightful mobile experiences on both App Store and Google Play from a single clean codebase. Offline-ready, push notifications enabled, and cloud synchronized.",
    deliverables: ["iOS & Android Unified Codebase", "Offline Data Sync & Storage", "Push Notification Pipelines", "Biometric Authentication"],
    technologies: ["Flutter", "React Native", "Firebase", "Node.js REST / GraphQL"],
    highlight: "Native 60 FPS Performance"
  },
  {
    id: "uiux-design",
    title: "UI/UX Design & Brand Identity",
    slug: "graphics-designing",
    category: "design",
    iconName: "Palette",
    shortDesc: "Human-centric digital product interfaces, brand systems, typography, and interactive design prototypes.",
    fullDesc: "We craft captivating visual identities, design systems, interactive prototypes, and packaging solutions that elevate your brand value in crowded markets.",
    deliverables: ["Interactive Figma Prototypes", "Comprehensive Design Systems", "Packaging & Print Collaterals", "Brand Identity & Guidelines"],
    technologies: ["Figma", "Adobe Illustrator", "Photoshop", "After Effects"],
    highlight: "Award-Caliber Aesthetics"
  },
  {
    id: "seo-marketing",
    title: "SEO & Performance Growth",
    slug: "search-engine-optimization",
    category: "marketing",
    iconName: "TrendingUp",
    shortDesc: "Data-driven organic search engine ranking, content clustering, technical SEO, and Google Ads management.",
    fullDesc: "Dominate Google search results for commercial-intent keywords. We combine technical audits, schema implementation, authoritative backlinks, and conversion rate optimization.",
    deliverables: ["Comprehensive Technical Audit", "Keyword Clustering & Content Plan", "Entity Schema & Local SEO", "Conversion Rate Optimization"],
    technologies: ["Google Search Console", "GA4", "Schema.org", "SEMrush", "Google Ads"],
    highlight: "Top 3 Ranking Strategies"
  },
  {
    id: "bulk-sms-whatsapp",
    title: "Bulk SMS & WhatsApp Business API",
    slug: "bulk-sms-whatsapp-api",
    category: "marketing",
    iconName: "MessageSquare",
    shortDesc: "Automated customer broadcast campaigns, verified green-badge WhatsApp chatbots, and OTP verification pipelines.",
    fullDesc: "Engage your customers where they are with 98% open rates. Official WhatsApp Cloud API integration, automated CRM triggers, and high-volume transactional SMS delivery.",
    deliverables: ["Official WhatsApp Business API", "Automated Drip Sequences", "High-Speed OTP SMS Gateway", "Interactive Chatbot Flows"],
    technologies: ["Meta Cloud API", "SMS Gateway", "Webhooks", "Node.js"],
    highlight: "98% Message Open Rate"
  },
  {
    id: "cloud-hosting",
    title: "Cloud Infrastructure & Maintenance",
    slug: "website-hosting",
    category: "cloud",
    iconName: "ShieldCheck",
    shortDesc: "Managed cloud hosting, automated SSL, daily encrypted backups, uptime monitoring, and 24/7 security hardening.",
    fullDesc: "Never worry about downtime, server crashes, or security vulnerabilities. We manage and protect your digital assets with enterprise-grade cloud reliability.",
    deliverables: ["99.9% Uptime SLA", "Automated Daily Backups", "WAF & DDoS Mitigation", "Continuous Security Patches"],
    technologies: ["AWS", "Vercel", "Cloudflare", "Supabase", "Docker"],
    highlight: "99.9% Guaranteed Uptime"
  },
  {
    id: "custom-software",
    title: "Custom Software Development",
    slug: "software-development",
    category: "development",
    iconName: "Cpu",
    shortDesc: "Bespoke full-stack business software, REST/GraphQL APIs, microservices, and database engineering.",
    fullDesc: "We engineer resilient, custom software architectures built to replace clunky legacy workflows. Clean code, scalable databases, and automated CI/CD pipelines.",
    deliverables: ["Custom Business Logic Architecture", "Scalable API & Microservices", "Automated Testing & CI/CD", "100% Code Ownership"],
    technologies: ["Node.js", "Python", "TypeScript", "PostgreSQL", "Docker", "Next.js"],
    highlight: "100% Code Ownership"
  },
  {
    id: "smo-marketing",
    title: "Social Media Optimization (SMO)",
    slug: "social-media-optimization",
    category: "marketing",
    iconName: "TrendingUp",
    shortDesc: "Strategic brand presence, creative content calendars, social audience engagement, and multi-channel campaign management.",
    fullDesc: "Elevate your digital footprint across LinkedIn, Instagram, Facebook, and X. We combine creative brand storytelling with data-backed audience growth strategies.",
    deliverables: ["Channel Strategy & Positioning", "High-Converting Creative Collateral", "Community & Audience Growth", "Monthly ROI & Analytics Reports"],
    technologies: ["Meta Business Suite", "LinkedIn Campaign Manager", "Canva", "Figma", "GA4"],
    highlight: "Organic Reach Amplification"
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "easyvendor",
    title: "EasyVendor B2B Multi-Vendor Platform",
    client: "EasyVendor Global",
    category: "web",
    categoryLabel: "Web & E-Commerce",
    image: "/portfolio/easyvendor-responsive-showcase.png",
    metrics: "+280% GMV Growth",
    description: "Enterprise multi-vendor procurement and wholesale marketplace with automated vendor settlements, real-time RFQ bidding, and multi-currency billing.",
    tech: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "Redis"]
  },
  {
    id: "egr59foods",
    title: "EGR59 Gourmet Food Showcase & Store",
    client: "EGR59 Foods Pvt Ltd",
    category: "web",
    categoryLabel: "E-Commerce",
    image: "/portfolio/egr59foods-responsive-showcase.png",
    metrics: "1.1s Load Time",
    description: "Ultra-fast headless food ordering experience with live kitchen dispatch tracking, recipe discovery, and streamlined 1-click mobile checkout.",
    tech: ["Next.js App Router", "Stripe / Razorpay", "Tailwind", "Supabase"]
  },
  {
    id: "eternaldevalaya",
    title: "Eternal Devalaya Cultural Portal",
    client: "Eternal Devalaya Trust",
    category: "web",
    categoryLabel: "Digital Experience",
    image: "/portfolio/eternaldevalaya-responsive-showcase.png",
    metrics: "45k+ Monthly Visitors",
    description: "Immersive spiritual and cultural heritage portal with 3D temple walkthrough previews, live donation processing, and multilingual content delivery.",
    tech: ["React", "Next.js", "Cloudflare CDN", "Tailwind CSS"]
  },
  {
    id: "theavocompany",
    title: "The Avo Company DTC Superfood Brand",
    client: "The Avocado Co.",
    category: "web",
    categoryLabel: "Brand & E-Commerce",
    image: "/portfolio/theavocompany-responsive-showcase.png",
    metrics: "4.8x ROI on Ads",
    description: "Vibrant direct-to-consumer superfood brand experience with custom subscription billing, influencer referral tracking, and interactive nutrition guides.",
    tech: ["Headless E-Commerce", "Next.js", "Figma", "Tailwind"]
  },
  {
    id: "mechmoto",
    title: "Mech Moto Automotive Service Hub",
    client: "Mech Moto Automotives",
    category: "web",
    categoryLabel: "Service Platform",
    image: "/portfolio/mech-moto-responsive-showcase.png",
    metrics: "+190% Lead Inquiries",
    description: "Comprehensive vehicle diagnostics booking, emergency breakdown dispatch, and doorstep automobile servicing web platform.",
    tech: ["React", "Node.js", "Google Maps API", "Tailwind"]
  },
  {
    id: "polymercrafts",
    title: "Polymer Crafts Industrial Showcase",
    client: "Polymer Crafts Inc.",
    category: "web",
    categoryLabel: "Industrial Web",
    image: "/portfolio/polymercrafts-responsive-showcase.png",
    metrics: "Top 3 Google Ranking",
    description: "SEO-optimized technical product catalog for advanced polymer manufacturing, RFQ generators, and technical datasheet downloads.",
    tech: ["Next.js", "Technical SEO", "Tailwind CSS", "TypeScript"]
  },
  {
    id: "photofactory",
    title: "Photo Factory Studio & Booking",
    client: "Photo Factory Studios",
    category: "web",
    categoryLabel: "Creative Web",
    image: "/portfolio/photofactory-responsive-showcase.png",
    metrics: "100% Automated Bookings",
    description: "High-resolution photography portfolio and client proofing gallery with automated calendar slot booking and digital delivery.",
    tech: ["React", "Next.js", "Figma UI/UX", "Tailwind"]
  },
  {
    id: "dadashri-farms",
    title: "Dadashri Organic Farms Brand Identity",
    client: "Dadashri Agro Farms",
    category: "branding",
    categoryLabel: "Brand Identity",
    image: "/graphics/logo-and-business-card-for-dadashri-farms.png",
    metrics: "Complete Brand Ecosystem",
    description: "Organic farm branding package including minimalist agricultural emblem logo, premium business stationery, and eco-friendly packaging vectors.",
    tech: ["Figma", "Adobe Illustrator", "Brand Strategy"]
  },
  {
    id: "marvel-foods",
    title: "Marvel Foods Packaging & Brochure Design",
    client: "Marvel Gourmet Foods",
    category: "packaging",
    categoryLabel: "Packaging & Print",
    image: "/graphics/brochure-design-for-marvel-foods.png",
    metrics: "Retail Shelf Ready",
    description: "Modern food packaging line and corporate multi-page product brochure design crafted for domestic supermarket launch and export markets.",
    tech: ["Adobe Illustrator", "Photoshop", "Print Pre-Press"]
  },
  {
    id: "women-empowerment",
    title: "Women Empowerment Social Campaign",
    client: "Community Impact Campaign",
    category: "branding",
    categoryLabel: "Campaign Design",
    image: "/graphics/Women Empowerment_1_Instagram Post.jpg.jpeg",
    metrics: "250k+ Impressions",
    description: "Viral social media visual campaign series highlighting grassroots female entrepreneurs and community leadership initiatives.",
    tech: ["Visual Storytelling", "Social Media Graphics", "Figma"]
  }
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "webiz-square-one",
    name: "Webiz Square One",
    tagline: "The Unified All-in-One Cloud ERP & Business OS",
    description: "Empower your entire enterprise with seamless inventory management, multi-branch GST invoicing, sales pipeline tracking, and real-time financial reporting.",
    badge: "Flagship Enterprise ERP",
    image: "/products/bachat-gat-online-logo.png",
    features: [
      "Real-time Multi-Warehouse Inventory & Batch Tracking",
      "One-Click Automated GST Invoicing & e-Way Bill Generation",
      "Role-Based Security & Granular Staff Access Control",
      "Comprehensive P&L, Balance Sheet, and Cashflow Analytics",
      "Supplier Procurement & Automated Reorder Workflows"
    ],
    stats: [
      { label: "Active Business Users", value: "2,500+" },
      { label: "Invoices Processed", value: "1.2M+" },
      { label: "Admin Time Saved", value: "65%" }
    ]
  },
  {
    id: "bachat-gat-online",
    name: "Bachat Gat Online",
    tagline: "India's #1 Cloud Platform for Self-Help Groups (SHG)",
    description: "A comprehensive digital ecosystem built to digitize micro-savings, monthly member contributions, interest calculations, and bank loan distribution for Bachat Gats.",
    badge: "Community Finance SaaS",
    image: "/graphics/bachat-gat-online-logo.png",
    features: [
      "Individual Member Passbooks with Automated SMS Alerts",
      "Transparent Monthly Contribution & Penalty Calculators",
      "Internal Loan Disbursement & EMI Amortization Schedules",
      "Instant Audit-Ready PDF Reports & Government Compliance",
      "Regional Language Support (Marathi, Hindi, English)"
    ],
    stats: [
      { label: "Registered Groups", value: "450+" },
      { label: "Women Empowered", value: "6,000+" },
      { label: "Ledger Accuracy", value: "100%" }
    ]
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Solution Blueprint",
    desc: "We analyze your business objectives, target audience, competitive landscape, and technical requirements to design an airtight architecture plan.",
    deliverable: "Technical Specification & Architecture Blueprint"
  },
  {
    step: "02",
    title: "UI/UX Prototyping & Design",
    desc: "Our design team crafts human-centered interactive wireframes and Figma high-fidelity prototypes following modern glassmorphic aesthetics.",
    deliverable: "Interactive Design System & Clickable Prototype"
  },
  {
    step: "03",
    title: "Agile Sprint Development",
    desc: "We write clean, modular, and type-safe code in bi-weekly agile sprints. You receive staging preview links to inspect progress at every stage.",
    deliverable: "Production-Ready Next.js & API Modules"
  },
  {
    step: "04",
    title: "Rigorous QA, Security & CWV Audit",
    desc: "Automated end-to-end testing, responsive cross-device testing, OWASP vulnerability scanning, and Lighthouse 95+ Core Web Vitals optimization.",
    deliverable: "QA Certification & Performance Scorecard"
  },
  {
    step: "05",
    title: "Zero-Downtime Launch & Growth",
    desc: "Seamless deployment on high-speed CDN infrastructure, search engine indexing submission, analytics configuration, and 24/7 post-launch support.",
    deliverable: "Live Deployment & 24/7 SLA Support"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "1",
    name: "Rajendra Deshmukh",
    role: "Managing Director",
    company: "Deshmukh Agro Exports",
    rating: 5,
    content: "Webiz Square engineered our global export portal and custom inventory ERP. Our export inquiries tripled within 60 days of launch, and the loading speed on international mobile networks is astounding.",
    location: "Nashik, Maharashtra",
    service: "Custom ERP & Web Platform"
  },
  {
    id: "2",
    name: "Pooja Patil",
    role: "Founder & Creative Director",
    company: "Sweet Affairs Confectioneries",
    rating: 5,
    content: "The team at Webiz Square transformed our branding and e-commerce store. The dark aesthetic, fluid product transitions, and 1-click checkout increased our direct online revenue by over 240%.",
    location: "Pune, India",
    service: "E-Commerce & Branding"
  },
  {
    id: "3",
    name: "Vikram Mehta",
    role: "Operations Head",
    company: "Polymer Crafts Manufacturing",
    rating: 5,
    content: "We replaced our sluggish legacy software with Webiz Square One. The automated GST billing and real-time inventory tracking saved our accounts team over 25 hours every week. Highly recommended!",
    location: "Mumbai, India",
    service: "Enterprise ERP Software"
  },
  {
    id: "4",
    name: "Dr. Aniket Joshi",
    role: "Chief Medical Officer",
    company: "LifeCare Dental & Healthcare",
    rating: 5,
    content: "Their SEO strategy ranked our clinic #1 across Nashik for high-intent dental search terms. We receive consistent daily appointment bookings directly through the automated WhatsApp integration.",
    location: "Nashik, India",
    service: "SEO & WhatsApp Integration"
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "1",
    question: "How long does it take to develop a custom website or software?",
    answer: "A standard high-performance marketing website or e-commerce storefront typically takes 2 to 4 weeks. Custom enterprise ERP software or multi-module applications take between 4 to 8 weeks depending on scope and integrations. We operate in bi-weekly agile sprints so you see tangible progress every week.",
    category: "General"
  },
  {
    id: "2",
    question: "Why should we choose Next.js and custom code over WordPress or page builders?",
    answer: "WordPress and heavy page builders often suffer from code bloat, slow mobile speeds, plugin vulnerability risks, and high maintenance costs. Our Next.js App Router solution delivers instant pre-rendered HTML, 95+ mobile Lighthouse scores, bank-grade security, and superior Google SEO rankings.",
    category: "Technology"
  },
  {
    id: "3",
    question: "Can we manage content and updates without coding knowledge?",
    answer: "Yes, 100%! We provide an intuitive, modern headless CMS admin dashboard where your team can easily create, edit, draft, and publish pages, blogs, case studies, client logos, and SEO meta tags with live preview capabilities.",
    category: "Management"
  },
  {
    id: "4",
    question: "How do you handle website migration from our existing site without losing SEO rankings?",
    answer: "We follow a strict 10-step zero-loss migration protocol: complete URL inventory crawling, 1-to-1 301 redirect mapping, preserving existing search metadata, JSON-LD schema preservation, and instant XML sitemap updates to ensure your Google rankings are preserved and enhanced.",
    category: "SEO"
  },
  {
    id: "5",
    question: "Do you provide post-launch support and maintenance?",
    answer: "Yes! Every project includes complimentary 30-day post-launch warranty support. We also offer ongoing monthly maintenance packages covering cloud server monitoring, daily encrypted backups, security patch updates, and feature enhancements.",
    category: "Support"
  },
  {
    id: "6",
    question: "How does the project pricing work?",
    answer: "We offer transparent, milestone-based pricing tailored to your project scope. After our initial discovery call, you receive a detailed proposal with fixed deliverables, clear sprint timelines, and no hidden surprises.",
    category: "Pricing"
  }
];

export const CLIENT_LOGOS = [
  { name: "Client 1", src: "/clients/1.png" },
  { name: "Client 2", src: "/clients/2.png" },
  { name: "Client 3", src: "/clients/3.png" },
  { name: "Client 4", src: "/clients/4.png" },
  { name: "Client 5", src: "/clients/5.png" },
  { name: "Client 6", src: "/clients/6.png" },
  { name: "Client 7", src: "/clients/7.png" },
  { name: "Client 8", src: "/clients/8.png" },
  { name: "Client 9", src: "/clients/9.png" },
  { name: "Client 10", src: "/clients/10.png" },
  { name: "Client 11", src: "/clients/11.png" },
  { name: "Client 12", src: "/clients/12.png" },
];

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string;
  coverImage: string;
  tags: string[];
  featured?: boolean;
}

export interface JobOpening {
  id: string;
  title: string;
  slug: string;
  department: string;
  type: "Full-Time" | "Part-Time" | "Remote" | "Hybrid";
  location: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  perks: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  socials: {
    linkedin?: string;
    github?: string;
    twitter?: string;
  };
}

export const TECH_STACK = [
  { name: "Next.js 15", category: "Frontend" },
  { name: "React 19", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Supabase", category: "Cloud DB" },
  { name: "Python", category: "AI & Backend" },
  { name: "Flutter", category: "Mobile" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS / Vercel", category: "Cloud" },
  { name: "Figma", category: "Design" },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Why Modern Businesses are Migrating from WordPress to Next.js in 2026",
    slug: "why-businesses-migrate-wordpress-to-nextjs",
    category: "Web Development",
    excerpt: "Discover how Next.js App Router delivers sub-second load speeds, ironclad security, and superior SEO rankings compared to traditional monolithic CMS platforms.",
    coverImage: "/portfolio/easyvendor-responsive-showcase.png",
    publishedAt: "2026-03-15",
    readTime: "6 min read",
    author: {
      name: "Siddhesh Khond",
      role: "Lead Solutions Architect",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["Next.js", "Performance", "Web Architecture", "SEO"],
    content: `
# Why Modern Businesses are Migrating from WordPress to Next.js

In today's hyper-competitive digital economy, website performance directly dictates search visibility and bottom-line revenue. While WordPress powered the web for over two decades, modern enterprises are experiencing severe bottlenecks with plugin vulnerabilities, slow server response times, and difficult maintenance cycles.

## 1. Sub-Second Performance & Core Web Vitals
Google's ranking algorithms heavily favor websites that score 95+ on mobile Lighthouse audits. Next.js App Router pre-renders static HTML and automatically optimizes images, font subsets, and JavaScript bundles.

- **Instant LCP (Largest Contentful Paint):** Sub-second visual load times across all 4G/5G mobile networks.
- **Zero Layout Shifts:** Static sizing and optimized containers prevent cumulative layout shift (CLS).
- **Edge CDN Distribution:** Global distribution via Vercel edge nodes ensures low TTFB globally.

## 2. Bank-Grade Security (Zero Plugin Vulnerability)
Traditional WordPress installations require 20+ third-party plugins for SEO, caching, forms, and security. Each plugin introduces potential SQL injection and cross-site scripting (XSS) attack vectors. Next.js creates static, immutable bundles without exposed database query endpoints.

## 3. Custom Headless CMS Integration
Migrating to Next.js does not mean losing editor control. With modern headless CMS solutions like Payload CMS and Supabase, marketing teams maintain full drag-and-drop editorial control while engineering teams enjoy strict type-safety and automated CI/CD pipelines.

### Key Takeaway
If your business depends on organic search traffic and high conversion rates, transitioning to a Next.js architecture provides unmatched competitive advantage.
    `
  },
  {
    id: "2",
    title: "The Ultimate Guide to Custom ERP Development for Manufacturing & SME",
    slug: "custom-erp-development-guide-manufacturing-sme",
    category: "Enterprise Software",
    excerpt: "Learn how tailor-made ERP systems streamline multi-branch inventory, automated GST invoicing, and supply chain transparency without recurring per-user fees.",
    coverImage: "/portfolio/polymercrafts-responsive-showcase.png",
    publishedAt: "2026-03-02",
    readTime: "8 min read",
    author: {
      name: "Webiz Square Engineering",
      role: "Enterprise Systems Team",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["ERP", "Manufacturing", "PostgreSQL", "Business Automation"],
    content: `
# The Ultimate Guide to Custom ERP Development for Manufacturing & SMEs

Off-the-shelf ERP platforms often force growing businesses into rigid workflows and expensive per-user monthly subscription tiers. A custom enterprise ERP gives you 100% ownership of your business logic and data.

## Why Off-The-Shelf Software Falls Short
1. **Excessive Licensing Fees:** Per-seat monthly costs multiply exponentially as your workforce expands.
2. **Feature Overload & Complexity:** 70% of built-in modules in generic ERPs remain unused.
3. **Inability to Adapt:** Modifying proprietary vendor workflows requires expensive consultant retainers.

## Core Modules of a Tailored ERP Architecture
- **Automated Inventory & Warehouse Management:** Real-time stock alerts, batch/serial tracking, and automated vendor purchase orders.
- **GST Invoicing & e-Way Bill Automation:** Direct integration with GST portals for 1-click compliant tax invoices.
- **Role-Based Access & Security:** Granular access permissions across accounts, dispatch, sales, and executive management.
- **Executive BI Dashboards:** Visualized real-time gross profit margins, cash flow projections, and inventory turnover ratios.
    `
  },
  {
    id: "3",
    title: "10-Step Zero-Downtime Website Migration Checklist for SEO Protection",
    slug: "zero-downtime-website-migration-seo-checklist",
    category: "Technical SEO",
    excerpt: "Step-by-step technical strategy to migrate legacy URLs, schema markup, and backlinks without losing search traffic or rankings during platform overhauls.",
    coverImage: "/portfolio/eternaldevalaya-responsive-showcase.png",
    publishedAt: "2026-02-18",
    readTime: "7 min read",
    author: {
      name: "SEO Growth Team",
      role: "Search Strategy Specialists",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["SEO", "Migration", "301 Redirects", "Google Search Console"],
    content: `
# 10-Step Zero-Downtime Website Migration Checklist for SEO Protection

Replatforming a website is an exciting milestone, but improper execution can result in devastating organic search traffic drops. Here is our battle-tested migration protocol.

## Step 1: Complete URL Inventory Crawl
Before writing a single line of code, execute a comprehensive crawl using Screaming Frog and Google Search Console performance data to record every indexed URL.

## Step 2: 1-to-1 301 Permanent Redirect Mapping
Map every legacy URL to its exact replacement slug. Never redirect all legacy pages to the homepage, as Google treats blanket redirects as soft 404s.

## Step 3: Schema Markup & Entity Continuity
Ensure Organization, LocalBusiness, and BreadcrumbList JSON-LD schema structures remain intact across all new templates.

## Step 4: Staging Validation & Instant IndexNow Ping
Keep the staging environment password-protected with \`noindex\` headers. On launch day, switch DNS records, deploy the dynamic sitemap, and ping Google Search Console and IndexNow API endpoints for immediate indexing.
    `
  },
  {
    id: "4",
    title: "The Strategic Importance of a Modern Business Website in 2026",
    slug: "importance-of-a-business-website",
    category: "Business Strategy",
    excerpt: "Why a lightning-fast, high-converting digital storefront is the single most valuable sales and trust asset for modern B2B and retail enterprises.",
    coverImage: "/portfolio/easyvendor-responsive-showcase.png",
    publishedAt: "2026-03-10",
    readTime: "5 min read",
    author: {
      name: "Siddhesh Khond",
      role: "Lead Solutions Architect",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["Business Growth", "Web Design", "Conversion Rate", "Digital Identity"],
    content: `
# The Strategic Importance of a Modern Business Website in 2026

Your website is no longer a static digital brochure—it is your company's round-the-clock sales engine, reputation hub, and primary conversion catalyst.

## 1. 24/7 Global Credibility & First Impressions
Over 87% of B2B and commercial buyers research vendors online before ever making initial phone contact. A clunky, outdated website instantly erodes trust, whereas a sleek, ultra-fast modern portal positions your firm as an industry leader.

## 2. Automated Pipeline Generation
With integrated CRM lead capture, dynamic WhatsApp click-to-chat triggers, and automated inquiry routing, your website systematically converts passive traffic into qualified sales conversations.

## 3. Measurable ROI Across Search & Ads
Unlike traditional print or outdoor marketing, digital platforms provide real-time attribution analytics via Google Analytics 4. You know precisely which service pages and campaigns deliver paying clients.
    `
  },
  {
    id: "5",
    title: "Why Dental Clinics & Healthcare Providers Need an Optimized Digital Portal",
    slug: "importance-of-a-dentist-website",
    category: "Business Strategy",
    excerpt: "Discover how modern dental and medical clinics attract high-value patient appointments through local SEO, treatment galleries, and automated WhatsApp booking.",
    coverImage: "/portfolio/photofactory-responsive-showcase.png",
    publishedAt: "2026-03-08",
    readTime: "5 min read",
    author: {
      name: "Healthcare Digital Team",
      role: "Medical Practice Consultants",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["Healthcare", "Local SEO", "Patient Booking", "Medical Practice"],
    content: `
# Why Dental Clinics & Healthcare Providers Need an Optimized Digital Portal

In modern healthcare, patients search Google for trusted local practitioners before booking appointments. A tailored medical website establishes authority and simplifies patient acquisition.

## 1. Frictionless Mobile Appointment Scheduling
Patients expect instant, mobile-friendly consultation booking. Offering direct WhatsApp integration and calendar scheduling captures emergency and elective patients immediately.

## 2. Showcasing Before-and-After Clinical Results
Visual proof of successful treatments—smile makeovers, dental implants, orthodontic corrections—builds immense patient confidence and sets you apart from competitors.

## 3. Dominating Local "Near Me" Searches
With localized schema markup and Google Business Profile synergy, your clinic consistently ranks in the top 3 Google Maps pack for high-intent search queries.
    `
  },
  {
    id: "6",
    title: "How Electrical Contractors & Industrial Engineers Win High-Value RFQs Online",
    slug: "importance-of-an-electrical-website",
    category: "Business Strategy",
    excerpt: "Learn how commercial electrical engineers, substation contractors, and panel manufacturers secure corporate industrial tenders with technical showcases.",
    coverImage: "/portfolio/polymercrafts-responsive-showcase.png",
    publishedAt: "2026-03-05",
    readTime: "6 min read",
    author: {
      name: "Industrial B2B Team",
      role: "Commercial Enterprise Specialists",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["Industrial", "Electrical Contracting", "B2B Lead Gen", "Manufacturing"],
    content: `
# How Electrical Contractors & Industrial Engineers Win High-Value RFQs Online

Procurement heads and factory managers no longer rely solely on word-of-mouth when commissioning multi-crore electrical contracts and substation installations.

## 1. Technical Capability Sheets & Compliance Proof
Corporate clients verify ISO certifications, CEA compliance standards, and past execution capacities before issuing RFQ invitations. A dedicated industrial website provides instant technical validation.

## 2. Interactive Project Portfolios
Showcasing completed turnkey projects—high-voltage cabling, industrial automation panels, solar grid synchronization—demonstrates verifiable execution capability.

## 3. Dedicated B2B Request-For-Quote (RFQ) Funnels
Streamlined quotation forms capturing factory load capacities, specifications, and project timelines allow estimation teams to respond rapidly with accurate proposals.
    `
  },
  {
    id: "7",
    title: "Seamlessly Transition Your Digital Home: Complete Website Migration Guide",
    slug: "website-migration-service",
    category: "Web & App Development",
    excerpt: "The comprehensive architectural playbook for zero-loss website replatforming, database migration, and SEO rank preservation.",
    coverImage: "/portfolio/eternaldevalaya-responsive-showcase.png",
    publishedAt: "2026-02-28",
    readTime: "7 min read",
    author: {
      name: "Siddhesh Khond",
      role: "Lead Solutions Architect",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["Migration", "Architecture", "DevOps", "Database"],
    content: `
# Seamlessly Transition Your Digital Home: Complete Website Migration Guide

Replatforming from legacy monoliths or bloated CMS installations to modern Next.js edge architectures requires strict planning to protect accumulated organic authority.

## 1. Pre-Migration Asset Inventory
Catalogue all historical URLs, media uploads, customer records, and indexed schema. Use automated crawler outputs to build comprehensive 1-to-1 mapping matrices.

## 2. Maintaining Stable Image & Media Paths
Ensure legacy media assets remain accessible through edge rewrites (e.g. \`/wp-content/uploads/\` to high-speed cloud storage) to prevent broken links across external referrers.

## 3. Continuous Monitoring & 301 Health Verification
Deploy rigorous automated tests following DNS cutover to ensure zero 404 response codes and maintain uninterrupted organic visibility.
    `
  },
  {
    id: "8",
    title: "Unveiling the Digital Canvas: The Transformative Power of Graphic Design & Branding",
    slug: "power-of-graphics-designing",
    category: "UI/UX & Design",
    excerpt: "How cohesive visual brand identities, packaging design, and design systems translate directly into premium pricing power and customer loyalty.",
    coverImage: "/graphics/brochure-design-for-marvel-foods.png",
    publishedAt: "2026-02-24",
    readTime: "5 min read",
    author: {
      name: "Creative Direction Team",
      role: "Brand Identity Studio",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["Brand Identity", "Packaging", "Figma", "Visual Design"],
    content: `
# Unveiling the Digital Canvas: The Transformative Power of Graphic Design & Branding

Design is not merely aesthetic decoration—it is the unspoken visual language that communicates quality, reliability, and enterprise prestige.

## 1. Creating Cohesive Brand Systems
From minimalist vector logos to typography hierarchies, a unified visual identity ensures your brand remains instantly recognizable across billboards, packaging, and mobile viewports.

## 2. Packaging That Commands Retail Shelf Space
In competitive FMCG and retail markets, packaging design is the final salesperson. Thoughtful color palettes, tactile finishes, and structured typographic hierarchy drive spontaneous purchasing decisions.

## 3. High-Converting Digital Collateral
Custom social media graphics, investor pitch decks, and technical brochures crafted with rigorous brand guidelines generate higher audience engagement and trust.
    `
  },
  {
    id: "9",
    title: "Navigating the Digital Highway: The Decisive Importance of SEO in Business Growth",
    slug: "importance-of-seo-in-business-growth",
    category: "SEO & Digital Marketing",
    excerpt: "Demystifying technical SEO, content clustering, and entity authority to drive predictable inbound commercial opportunities without permanent ad spend.",
    coverImage: "/portfolio/polymercrafts-responsive-showcase.png",
    publishedAt: "2026-02-20",
    readTime: "6 min read",
    author: {
      name: "SEO Growth Team",
      role: "Search Strategy Specialists",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["SEO", "Organic Traffic", "Content Clusters", "Google Rankings"],
    content: `
# Navigating the Digital Highway: The Decisive Importance of SEO in Business Growth

Paid advertising stops producing leads the moment you stop paying. Organic search engine optimization builds a permanent digital asset that compounds value month after month.

## 1. Capturing High-Intent Buyers at the Zero Moment of Truth
When enterprise procurement managers search for "ERP software development company in India", they possess active commercial purchasing intent. Ranking on Page 1 positions your company directly in front of active buyers.

## 2. Technical SEO as the Modern Foundation
Sub-second load times, semantic HTML5 tags, mobile responsiveness, and comprehensive JSON-LD schema markup give search engine crawlers crystal-clear signals about your domain's relevance and authority.

## 3. Topic Clusters Over Isolated Keywords
Modern search algorithms reward depth of expertise. Structuring your content into pillar pages supported by contextual cluster articles establishes definitive topical authority.
    `
  },
  {
    id: "10",
    title: "Elevate Your Social Presence: The Comprehensive Guide to Social Media Optimization (SMO)",
    slug: "social-media-optimization-guide",
    category: "SEO & Digital Marketing",
    excerpt: "Master multi-channel audience building, viral content creation, and B2B LinkedIn positioning to turn followers into active business evangelists.",
    coverImage: "/graphics/Women Empowerment_1_Instagram Post.jpg.jpeg",
    publishedAt: "2026-02-15",
    readTime: "5 min read",
    author: {
      name: "Social Strategy Team",
      role: "Audience Growth Specialists",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["SMO", "LinkedIn B2B", "Instagram Growth", "Brand Building"],
    content: `
# Elevate Your Social Presence: The Comprehensive Guide to Social Media Optimization (SMO)

Having social media handles is not enough—active optimization ensures your messaging reaches the right decision-makers at scale.

## 1. Channel-Specific Value Propositions
Tailor your content strategy to platform strengths: in-depth case studies and thought leadership for LinkedIn, behind-the-scenes engineering culture for Instagram, and real-time updates for X.

## 2. Consistent Visual & Editorial Cadence
Audience algorithms reward consistency. Developing monthly thematic content calendars paired with branded templates keeps your business top-of-mind.

## 3. Interactive Engagement & Community Cultivation
Prompting audience discussion through polls, technical breakdowns, and responding within hours turns passive social viewers into active brand advocates.
    `
  },
  {
    id: "11",
    title: "From Concept to Reality: The Engineering Journey of Mobile Application Development",
    slug: "application-development-journey",
    category: "Web & App Development",
    excerpt: "A practical walkthrough of prototyping, cross-platform Flutter engineering, API integration, and App Store publishing for high-performance apps.",
    coverImage: "/portfolio/theavocompany-responsive-showcase.png",
    publishedAt: "2026-02-10",
    readTime: "7 min read",
    author: {
      name: "Mobile Engineering Team",
      role: "App Architecture Specialists",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["Flutter", "Mobile Apps", "iOS", "Android", "Cross-Platform"],
    content: `
# From Concept to Reality: The Engineering Journey of Mobile Application Development

Building a world-class mobile app requires transitioning from an abstract user need to a polished 60 FPS experience on both iOS and Android.

## 1. Wireframing & User Journey Mapping
Before writing code, interactive Figma wireframes map out every micro-interaction, ensuring intuitive navigation and minimal user cognitive load.

## 2. Unified Cross-Platform Codebases
Modern frameworks like Flutter allow engineering single, high-performance codebases that compile natively for iOS and Android, drastically reducing time-to-market and maintenance overhead.

## 3. Resilient Offline-First Architecture
Enterprise mobile apps must function flawlessly even in low-connectivity environments. Local caching with SQLite/Hive synchronized automatically to PostgreSQL guarantees uninterrupted user productivity.
    `
  },
  {
    id: "12",
    title: "Empowering Business Efficiency: Tailored ERP Software Development for Modern Enterprises",
    slug: "erp-software-development-for-business",
    category: "ERP & Enterprise Software",
    excerpt: "How bespoke ERP and automated workflow solutions eliminate operational chaos, synchronize inventory, and accelerate multi-branch financial accounting.",
    coverImage: "/portfolio/easyvendor-responsive-showcase.png",
    publishedAt: "2026-02-05",
    readTime: "8 min read",
    author: {
      name: "Webiz Square Engineering",
      role: "Enterprise Systems Team",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["ERP", "Automation", "GST Invoicing", "Supply Chain"],
    content: `
# Empowering Business Efficiency: Tailored ERP Software Development for Modern Enterprises

Growing enterprises frequently outgrow disconnected spreadsheets and entry-level accounting tools. Custom ERP software unifies operations into a single source of truth.

## 1. Unified Multi-Branch Inventory Tracking
Track raw materials, finished stock, batch expiration dates, and inter-branch transfers in real time across multiple warehouse locations.

## 2. 1-Click Automated GST Compliance
Eliminate manual reconciliation headaches with automated e-Invoicing, e-Way bill generation, and GST-compliant billing directly integrated into the sales order pipeline.

## 3. Executive Decision Analytics
Real-time dashboards present gross margin analytics, operational bottleneck alerts, and automated reorder triggers directly to leadership teams.
    `
  },
  {
    id: "13",
    title: "Beyond Hosting: The Essentials of High-Availability Cloud Infrastructure & Maintenance",
    slug: "website-hosting-essentials",
    category: "Web & App Development",
    excerpt: "Why modern websites require managed cloud edge distribution, automated SSL rotation, encrypted off-site backups, and proactive security monitoring.",
    coverImage: "/portfolio/polymercrafts-responsive-showcase.png",
    publishedAt: "2026-01-28",
    readTime: "6 min read",
    author: {
      name: "Cloud DevOps Team",
      role: "Site Reliability Engineers",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["Cloud Hosting", "Security", "DevOps", "Uptime SLA"],
    content: `
# Beyond Hosting: The Essentials of High-Availability Cloud Infrastructure & Maintenance

Shared cPanel hosting is inadequate for modern business applications. Enterprise-grade digital presence demands serverless scalability and resilient edge distribution.

## 1. Global CDN & Edge Caching
Serving pre-rendered static assets from globally distributed edge nodes ensures visitors experience sub-second load times regardless of geographic location.

## 2. Automated Backups & Disaster Recovery
Daily off-site database snapshots and automated media bucket replication ensure rapid restoration capability in the event of hardware failures or operational anomalies.

## 3. Proactive DDoS & Vulnerability Hardening
Edge web application firewalls (WAF), rate limiting, and automated SSL certificate rotation safeguard client data against evolving cyber threats.
    `
  },
  {
    id: "14",
    title: "Coding Dreams into Reality: The Lifecycle of Custom Software Development",
    slug: "custom-software-development-journey",
    category: "ERP & Enterprise Software",
    excerpt: "From technical blueprinting to agile deployment: how structured engineering teams build scalable, proprietary software architectures tailored to unique workflows.",
    coverImage: "/portfolio/eternaldevalaya-responsive-showcase.png",
    publishedAt: "2026-01-20",
    readTime: "7 min read",
    author: {
      name: "Siddhesh Khond",
      role: "Lead Solutions Architect",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["Custom Software", "Agile", "TypeScript", "PostgreSQL"],
    content: `
# Coding Dreams into Reality: The Lifecycle of Custom Software Development

When off-the-shelf software fails to accommodate unique business logic, bespoke software engineering provides the ultimate operational competitive advantage.

## 1. Discovery & Technical Blueprinting
Thorough analysis of workflows, user roles, data schemas, and integration points prevents scope ambiguity and establishes clear sprint milestones.

## 2. Agile Iterations with Live Staging Previews
Bi-weekly development cycles with transparent staging access ensure stakeholders test functional software modules early and frequently.

## 3. Clean, Maintainable, Type-Safe Codebases
Leveraging modern TypeScript, normalized PostgreSQL schemas, and modular architecture ensures software remains maintainable and extendable for years to come.
    `
  },
  {
    id: "15",
    title: "Unlocking Local Business Success: The Power of Google Business Profile & Local Search",
    slug: "google-business-profile-for-local-business",
    category: "SEO & Digital Marketing",
    excerpt: "How local businesses in Nashik and tier-1 Indian hubs dominate Google Maps packs, attract phone calls, and drive footfall through review management and local SEO.",
    coverImage: "/portfolio/photofactory-responsive-showcase.png",
    publishedAt: "2026-01-12",
    readTime: "5 min read",
    author: {
      name: "Local Search Team",
      role: "Google Business Specialists",
      avatar: "/logo/webiz-fevicon.png"
    },
    tags: ["Google Maps", "Local Business", "Reviews", "Nashik SEO"],
    content: `
# Unlocking Local Business Success: The Power of Google Business Profile & Local Search

For regional businesses, dominating local search results is the fastest path to phone calls, physical visits, and high-margin client engagements.

## 1. Optimizing Primary Categories & Service Attributes
Carefully selecting primary and secondary categories aligned with actual search query volumes establishes baseline algorithmic relevance.

## 2. Review Velocity & Reputation Management
Systematically requesting reviews from satisfied clients and responding within 24 hours provides powerful social proof and algorithmic ranking boosts.

## 3. Cohesive NAP Consistency
Ensuring identical Name, Address, and Phone numbers across all web directories, footer schemas, and official listings establishes verified entity trustworthiness with Google.
    `
  }
];

export const CAREER_JOBS: JobOpening[] = [
  {
    id: "job-1",
    title: "Senior Next.js / Full-Stack Engineer",
    slug: "senior-nextjs-fullstack-engineer",
    department: "Engineering",
    type: "Full-Time",
    location: "Nashik / Hybrid",
    experience: "3+ Years",
    description: "We are seeking a talented Full-Stack Engineer proficient in Next.js 15 App Router, TypeScript, React 19, and PostgreSQL to lead high-impact client builds and enterprise SaaS modules.",
    responsibilities: [
      "Architect and engineer scalable, ultra-fast web applications using Next.js App Router and Tailwind CSS.",
      "Design normalized database schemas in PostgreSQL / Supabase and develop secure REST / Server Action endpoints.",
      "Conduct automated Lighthouse performance audits and Core Web Vitals optimization.",
      "Collaborate directly with UI/UX designers to implement pixel-perfect glassmorphic interfaces."
    ],
    requirements: [
      "Proven production experience with React, Next.js, and TypeScript.",
      "Solid understanding of relational databases (PostgreSQL), Prisma/Drizzle ORM, and Supabase.",
      "Experience with Tailwind CSS, Framer Motion, and modern responsive design patterns.",
      "Strong debugging, git workflow, and performance profiling skills."
    ],
    perks: [
      "Competitive Salary & Annual Performance Bonuses",
      "Flexible Hybrid Work Culture",
      "Continuous Learning Allowance & Certification Sponsorships",
      "High-Impact Projects for Global Enterprise Clients"
    ]
  },
  {
    id: "job-2",
    title: "UI/UX & Brand Identity Designer",
    slug: "ui-ux-brand-designer",
    department: "Design",
    type: "Full-Time",
    location: "Nashik / Hybrid",
    experience: "2+ Years",
    description: "Join our creative studio to design award-caliber digital experiences, brand identity systems, Figma design libraries, and interactive prototypes.",
    responsibilities: [
      "Craft modern, sleek web and mobile interfaces using Figma, auto-layout, and interactive components.",
      "Build comprehensive design systems with typography scales, tokenized color palettes, and component libraries.",
      "Create high-converting visual assets, logo emblems, and marketing collateral."
    ],
    requirements: [
      "Proficiency in Figma, Adobe Illustrator, and Photoshop.",
      "A strong portfolio showcasing clean typography, dark-mode aesthetics, and modern layout composition.",
      "Understanding of frontend responsive grids, CSS flexbox, and developer handoff processes."
    ],
    perks: [
      "Creative Autonomy on Top Tier Projects",
      "Latest Design Hardware & Software Licenses",
      "Collaborative & Fast-Paced Studio Environment"
    ]
  },
  {
    id: "job-3",
    title: "Technical SEO & Growth Specialist",
    slug: "technical-seo-growth-specialist",
    department: "Marketing",
    type: "Full-Time",
    location: "Nashik / Remote",
    experience: "2+ Years",
    description: "Lead technical search engine optimization, content clustering strategies, GTM/GA4 tracking architectures, and organic conversion funnels for our client portfolio.",
    responsibilities: [
      "Perform technical SEO audits, keyword gap analysis, and competitive landscape research.",
      "Implement advanced JSON-LD structured data and internal linking clusters.",
      "Setup and maintain GA4 custom conversion events, Google Tag Manager containers, and Looker Studio dashboards."
    ],
    requirements: [
      "Hands-on expertise with Google Search Console, GA4, GTM, SEMrush, and Ahrefs.",
      "Clear understanding of Core Web Vitals, HTML semantics, and crawl budget optimization.",
      "Strong copywriting and editorial strategy skills for B2B technology niches."
    ],
    perks: [
      "Performance-Linked Revenue Bonuses",
      "Access to Premium SEO & Analytics Tooling",
      "Direct Leadership Exposure"
    ]
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "team-1",
    name: "Siddhesh Khond",
    role: "Founder & Chief Solutions Architect",
    bio: "Passionate technologist with a decade of expertise in full-stack engineering, cloud architecture, and custom enterprise software development.",
    avatar: "/logo/webiz-fevicon.png",
    socials: {
      linkedin: "https://www.linkedin.com/company/webiz-square/",
      github: "https://github.com/webizsquare"
    }
  },
  {
    id: "team-2",
    name: "Webiz Square Design Studio",
    role: "Creative Direction & UI/UX",
    bio: "Crafting human-centered digital experiences, brand identity design systems, and glassmorphic user interfaces that drive conversions.",
    avatar: "/logo/webiz-fevicon.png",
    socials: {
      linkedin: "https://www.linkedin.com/company/webiz-square/"
    }
  },
  {
    id: "team-3",
    name: "Webiz Square Enterprise Labs",
    role: "Cloud & ERP Engineering Team",
    bio: "Specialists in high-throughput PostgreSQL databases, automated GST pipelines, cross-platform mobile apps, and Next.js platforms.",
    avatar: "/logo/webiz-fevicon.png",
    socials: {
      github: "https://github.com/webizsquare"
    }
  }
];

