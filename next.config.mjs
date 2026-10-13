/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // 1. Pages & Service Hubs (Section 16.1 of Development Plan)
      { source: '/service', destination: '/services', permanent: true },
      { source: '/service/all-it-services', destination: '/services', permanent: true },
      { source: '/service/:slug', destination: '/services/:slug', permanent: true },
      { source: '/messages', destination: '/services/bulk-sms-whatsapp-api', permanent: true },

      // 2. Legacy WordPress Blog Posts (Section 16.1)
      { source: '/importance-of-a-business-website-with-webiz-square', destination: '/blogs/importance-of-a-business-website', permanent: true },
      { source: '/importance-of-a-dentist-website-with-webiz-square', destination: '/blogs/importance-of-a-dentist-website', permanent: true },
      { source: '/importance-of-an-electrical-website-with-webiz-square', destination: '/blogs/importance-of-an-electrical-website', permanent: true },
      { source: '/seamlessly-transition-your-digital-home-webiz-squares-website-migration-service', destination: '/blogs/website-migration-service', permanent: true },
      { source: '/unveiling-the-digital-canvas-the-power-of-graphics-designing-by-webiz-square', destination: '/blogs/power-of-graphics-designing', permanent: true },
      { source: '/navigating-the-digital-highway-the-importance-of-seo-in-business-growth', destination: '/blogs/importance-of-seo-in-business-growth', permanent: true },
      { source: '/elevate-your-social-presence-unraveling-social-media-optimization-with-webiz-square', destination: '/blogs/social-media-optimization-guide', permanent: true },
      { source: '/from-concept-to-reality-the-journey-of-application-development-with-webiz-square', destination: '/blogs/application-development-journey', permanent: true },
      { source: '/empowering-business-efficiency-unveiling-erp-software-development-with-webiz-square', destination: '/blogs/erp-software-development-for-business', permanent: true },
      { source: '/beyond-hosting-unraveling-the-essentials-of-website-hosting-with-webiz-square', destination: '/blogs/website-hosting-essentials', permanent: true },
      { source: '/coding-dreams-into-reality-the-journey-of-software-development-with-webiz-square', destination: '/blogs/custom-software-development-journey', permanent: true },
      { source: '/unlocking-local-business-success-the-power-of-google-business-listing-with-webiz-square', destination: '/blogs/google-business-profile-for-local-business', permanent: true },

      // 3. Consolidated Categories (Section 16.1)
      { source: '/category/business', destination: '/blogs/category/business', permanent: true },
      { source: '/category/ui-ux-design', destination: '/blogs/category/design', permanent: true },
      { source: '/category/seo', destination: '/blogs/category/seo-marketing', permanent: true },
      { source: '/category/smo', destination: '/blogs/category/seo-marketing', permanent: true },
      { source: '/category/google-services', destination: '/blogs/category/seo-marketing', permanent: true },
      { source: '/category/application-development', destination: '/blogs/category/web-and-app-development', permanent: true },
      { source: '/category/hosting', destination: '/blogs/category/web-and-app-development', permanent: true },
      { source: '/category/erp', destination: '/blogs/category/erp-software', permanent: true },
      { source: '/category/software-development', destination: '/blogs/category/erp-software', permanent: true },

      // 4. Tag Archives (Section 16.1)
      { source: '/tag/website-development', destination: '/services/website-development', permanent: true },
      { source: '/tag/application-development', destination: '/services/application-development', permanent: true },
      { source: '/tag/software-development', destination: '/services/software-development', permanent: true },
      { source: '/tag/erp-software-development', destination: '/services/erp-software-development', permanent: true },
      { source: '/tag/seo', destination: '/services/search-engine-optimization', permanent: true },
      { source: '/tag/social-media-optimization', destination: '/services/social-media-optimization', permanent: true },
      { source: '/tag/graphic-design', destination: '/services/graphics-designing', permanent: true },
      { source: '/tag/website-hosting', destination: '/services/website-hosting', permanent: true },
      { source: '/tag/google-business-listing', destination: '/blogs/category/seo-marketing', permanent: true },
      { source: '/tag/website-migration', destination: '/blogs/website-migration-service', permanent: true },
      { source: '/tag/electrical', destination: '/blogs/importance-of-an-electrical-website', permanent: true },
      { source: '/tag/dentist', destination: '/blogs/importance-of-a-dentist-website', permanent: true },
      { source: '/tag/medical-website', destination: '/blogs/importance-of-a-dentist-website', permanent: true },

      // 5. Legacy Sitemaps
      { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/page-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/post-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/service-sitemap.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/category-sitemap.xml', destination: '/sitemap.xml', permanent: true },
    ];
  },
};

export default nextConfig;
