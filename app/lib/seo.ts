import type { Metadata } from "next";
import { launchHreflang } from "@/app/(en)/en/_en/lib/seo-launch";
import { shareImages } from "./share-images";

export const siteUrl = "https://dewank.com";
export const siteName = "ديوانك | Dewank";
export const organizationId = `${siteUrl}/#organization`;
export const defaultDescription =
  "ديوانك شركة تسويق رقمي واستوديو نمو للشركات في السعودية والخليج، يجمع استراتيجية البراند وتصميم المواقع والحملات وأتمتة واتساب وCRM في منظومة واحدة.";

const organizationImage = `${siteUrl}/brand/dewank-organization-1200.png`;

const socialImage = `${siteUrl}/dewank-social-preview-2026-07.png`;

export function createMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  socialImagePath,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  socialImagePath?: string;
}): Metadata {
  const canonical = new URL(path, siteUrl).toString();
  // The page's own picture (share-images.ts) wins over an older socialImagePath, then the general one.
  const sharePicture = shareImages[path];
  const picturePath = sharePicture ?? socialImagePath;
  const pageSocialImage = picturePath ? new URL(picturePath, siteUrl).toString() : socialImage;
  const socialTitle = title.split("|")[0].trim();

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: {
      canonical,
      // Before the English launch (and always in preview) this is the existing Arabic-only output. After approval,
      // genuine equivalent pages get reciprocal English alternates (see seo-launch.ts).
      languages: launchHreflang(path) ?? {
        ar: canonical,
        "x-default": canonical,
      },
    },
    openGraph: {
      type: "website",
      locale: "ar_SA",
      url: canonical,
      siteName,
      title,
      description,
      images: [
        {
          url: pageSocialImage,
          secureUrl: pageSocialImage,
          width: 1200,
          height: 630,
          type: sharePicture ? "image/jpeg" : "image/png",
          alt: `${socialTitle} — ديوانك`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [pageSocialImage],
    },
  };
}

// ---------------------------------------------------------------------------
// Canonical entity graph (V2-08). One Organization + one WebSite, server-rendered
// from app/layout.tsx. Every other schema node references them by @id.
// ---------------------------------------------------------------------------
export const websiteId = `${siteUrl}/#website`;
export const organizationName = "ديوانك";
export const organizationAlternateName = "Dewank";
export const organizationRef = { "@id": organizationId };
export const instagramUrl = "https://www.instagram.com/dewank_marketing";
export const linkedinUrl = "https://www.linkedin.com/company/dewank/";

// Markets with public evidence on the site: السعودية والخليج copy, /about (البحرين والإمارات),
// and the BITHAN case study (قطر). Kuwait/Oman are covered only by the generic "GCC" entry
// until the site publicly names them.
// Business location confirmed by the owner (2026-11-19): Riyadh, Saudi Arabia. No street address is published.
export const organizationAddress = { "@type": "PostalAddress", addressLocality: "Riyadh", addressRegion: "Riyadh Province", addressCountry: "SA" };

export const servedMarkets = [
  { "@type": "Country", name: "Saudi Arabia" },
  { "@type": "Country", name: "Bahrain" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "Qatar" },
  { "@type": "Place", name: "GCC" },
];

export const serviceId = (path: string) => `${siteUrl}${path}#service`;

// Canonical Service names, identical to the name each service page already publishes.
// Used by catalog pages (/about, /services) so one @id never carries two different names.
export const canonicalServiceNames: Record<string, string> = {
  "/branding": "استراتيجية البراند وتصميم الهوية البصرية",
  "/services/brand-naming": "خدمة اقتراح أسماء تجارية وفحص العلامة والدومين",
  "/services/social-media-content": "إدارة السوشيال ميديا وصناعة المحتوى",
  "/digital-marketing": "خدمات التسويق الرقمي وصناعة المحتوى",
  "/paid-ads": "إدارة Google Ads وMeta Ads في السعودية",
  "/website-design": "شركة تصميم مواقع وخدمات تطوير المواقع في السعودية",
  "/offers/landing-page-package": "تصميم صفحة هبوط احترافية",
  "/seo-aeo": "شركة سيو وخدمات SEO وAEO في السعودية",
  "/whatsapp-automation": "أتمتة واتساب مع CRM للشركات",
  "/ai-automation": "أتمتة الأعمال بالذكاء الاصطناعي",
};

export const organizationSchema = {
  "@type": "Organization",
  "@id": organizationId,
  name: organizationName,
  alternateName: organizationAlternateName,
  url: siteUrl,
  logo: {
    "@type": "ImageObject",
    url: organizationImage,
    contentUrl: organizationImage,
    width: 1200,
    height: 1200,
  },
  image: organizationImage,
  description: defaultDescription,
  email: "hello@dewank.com",
  telephone: "+97339066649",
  address: organizationAddress,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+97339066649",
    contactType: "sales",
    availableLanguage: ["Arabic", "English"],
    areaServed: servedMarkets,
  },
  areaServed: servedMarkets,
  sameAs: [instagramUrl, linkedinUrl],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": websiteId,
  url: siteUrl,
  name: organizationName,
  alternateName: organizationAlternateName,
  inLanguage: "ar",
  publisher: organizationRef,
};

export const entityGraph = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, websiteSchema],
};

// JSON for an inline <script type="application/ld+json">; "<" is escaped so content can never close the tag.
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

// English identity. Same @id values as the Arabic graph, so both languages describe one organization and one website.
// Only facts already published on the site are used: the English homepage description, the shared contact details,
// the social profile, and the two languages the business works in. No Gulf-only geography is stated for English pages.
const englishDescription =
  "Dewank provides branding, digital marketing, web development, and automation services for businesses across international markets.";

export const englishOrganizationSchema = {
  "@type": "Organization",
  "@id": organizationId,
  name: organizationAlternateName,
  alternateName: organizationName,
  url: siteUrl,
  logo: {
    "@type": "ImageObject",
    url: organizationImage,
    contentUrl: organizationImage,
    width: 1200,
    height: 1200,
  },
  image: organizationImage,
  description: englishDescription,
  email: "hello@dewank.com",
  telephone: "+97339066649",
  address: organizationAddress,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+97339066649",
    contactType: "sales",
    availableLanguage: ["English", "Arabic"],
  },
  sameAs: [instagramUrl, linkedinUrl],
};

export const englishWebsiteSchema = {
  "@type": "WebSite",
  "@id": websiteId,
  url: siteUrl,
  name: organizationAlternateName,
  alternateName: organizationName,
  inLanguage: "en",
  publisher: organizationRef,
};

export const englishEntityGraph = {
  "@context": "https://schema.org",
  "@graph": [englishOrganizationSchema, englishWebsiteSchema],
};
