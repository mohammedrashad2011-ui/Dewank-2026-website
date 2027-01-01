import type { MetadataRoute } from "next";
import { namePath, pageNames, publicNames } from "@/app/lib/name-gift/public";
import { siteUrl } from "./lib/seo";
import { englishLaunchActive, englishSitemapPaths } from "@/app/(en)/en/_en/lib/seo-launch";
import { isPreviewBuild } from "./lib/site-environment";
import { pageLastModified } from "./lib/page-lastmod";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },

    // Core service hub and service pages
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/analytics-conversion-tracking", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/branding", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/brand-naming", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/services/social-media-content", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/digital-marketing", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/paid-ads", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/website-design", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/seo-aeo", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/whatsapp-automation", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/ai-automation", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/conversion-rate-optimization", priority: 0.85, changeFrequency: "monthly" as const },

    // Offers hub and offer landing pages
    { path: "/offers", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/offers/30-day-content-package", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/ai-video-production", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/landing-page-package", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/seo-audit", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/brand-naming", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/claude-code-marketing", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/whatsapp-automation-starter", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/visual-identity", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/name-identity", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/google-ads-launch", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/instagram-14-day-upgrade", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/small-business-website", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/online-store", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/offers/ai-product-photography", priority: 0.85, changeFrequency: "weekly" as const },

    // Trust and company pages
    { path: "/work", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/work/bithan", priority: 0.82, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },

    // Independent professional service
    { path: "/ats-cv", priority: 0.75, changeFrequency: "monthly" as const },

    // Growth guides hub and articles
    { path: "/guides", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/guides/marketing-plan-template", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/marketing-kpis", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/analyze-search-console-ga4-with-ai", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/google-ads-cost-saudi-arabia", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/google-ads-vs-meta-ads", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/google-ads-clicks-no-leads", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/branding-identity-cost-saudi-arabia", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/how-to-choose-brand-name-saudi-arabia", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/gifts", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/gifts/ai-team-guide", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/tools/brand-name-check", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/tools/claude-md-generator", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/products", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/products/arabic-name-gift", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/website-design-cost-saudi-arabia", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/why-website-does-not-generate-leads", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/choose-digital-marketing-company-saudi-arabia", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/digital-marketing-cost-saudi-arabia", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/social-media-management-cost-saudi-arabia", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/social-media-not-generating-leads", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/seo-vs-aeo", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/whatsapp-crm-automation", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/whatsapp-crm-automation-cost-saudi-arabia", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/best-crm-whatsapp-saudi-arabia", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/ad-to-whatsapp-booking-journey", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/guides/ai-agent-vs-workflow-automation", priority: 0.75, changeFrequency: "monthly" as const },
  ];

  // The legacy English Riyadh page is indexable on production (as it is on main) and never in a preview build.
  if (!isPreviewBuild) {
    pages.push({ path: "/en/riyadh-marketing-agency", priority: 0.85, changeFrequency: "monthly" as const });
  }

  // English pages join the sitemap only with the approved launch. Until then they are noindex and stay out.
  if (englishLaunchActive) {
    for (const path of englishSitemapPaths) {
      pages.push({ path, priority: 0.8, changeFrequency: "monthly" as const });
    }
    for (const { slug } of pageNames) pages.push({ path: namePath(slug), priority: 0.6, changeFrequency: "monthly" as const });
  }

  // The product pages do not exist until the owner has approved at least one name.
  const listed = publicNames.length ? pages : pages.filter(({ path }) => !/\/(products|names-in-arabic)(\/|$)/.test(path));
  return listed.map(({ path, priority, changeFrequency }) => {
    const lastModified = pageLastModified(path);
    return {
      url: `${siteUrl}${path}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency,
      priority,
    };
  });
}
