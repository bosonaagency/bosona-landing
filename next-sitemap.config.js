/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://bosona.agency",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,
  exclude: ["/thank-you", "/404"],
  robotsTxtOptions: {
    additionalSitemaps: ["https://bosona.agency/sitemap-images.xml"],
    policies: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: ["/api/", "/thank-you"] },
    ],
  },
};
