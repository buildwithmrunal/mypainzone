import type { Metadata } from "next";
import siteData from "@/data/site.json";
import homepageData from "@/data/homepage.json";
import shopData from "@/data/shop.json";
import productsData from "@/data/products.json";
import returnsData from "@/data/returns.json";
import aboutData from "@/data/about.json";
import ourStoryData from "@/data/our-story.json";
import verifyData from "@/data/verify.json";
import shippingData from "@/data/shipping.json";
import trainingData from "@/data/training.json";
import creatorsClubData from "@/data/creators-club.json";
import whatsappTemplatesData from "@/data/whatsapp-templates.json";
import mediaManifest from "@/data/media-manifest.json";

export interface MediaAssetEntry {
  id: string;
  vaultPath: string;
  mimeType: string;
  width: number;
  height: number;
  bytes: number;
}

export type MediaManifest = Record<string, MediaAssetEntry>;

export interface GalleryPanelData {
  eyebrow: string;
  heading: string;
  items: Array<{ label: string; value: string }>;
}

export interface ProductReviewItem {
  name: string;
  avatarAssetId: string;
  date: string;
  verifiedText: string;
  title: string;
  quote: string;
}

export interface ProductReviewsData {
  heading: string;
  averageRating: string;
  totalRatingsLabel: string;
  distribution: Array<{ stars: string; percent: number }>;
  carouselEyebrow: string;
  initialSlideIndex?: number;
  items: ProductReviewItem[];
}

export interface ProductRecord {
  id: string;
  slug: string;
  hasDetailPage: boolean;
  featuredOrder: number;
  bestSellerRank: number;
  releaseOrder: number;
  shopTitle: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  badge: string | null;
  sizeLabel: string;
  shopAssetId: string;
  shopImageAlt: string;
  whatsappMessage?: string;
  summary?: string;
}

export interface DetailProductRecord extends ProductRecord {
  hasDetailPage: true;
  seo: { title: string; description: string };
  breadcrumbTitle: string;
  taxNote: string;
  rating: string;
  reviewCountLabel: string;
  inStockLabel: string;
  badgeUppercase: string | null;
  promoPlaceholder: string;
  validPromoCodes: Record<string, string>;
  whatsappButtonLabel: string;
  deliveryHighlight: string;
  deliveryDetail: string;
  pdpAssetId: string;
  pdpImageAlt: string;
  pdpThumbAlt: string;
  highlights: Array<{ icon: string; title: string; subtitle: string }>;
  galleryPanels: {
    labTest: GalleryPanelData;
    facts: GalleryPanelData;
    usage: GalleryPanelData;
  };
  scienceVariant: "lab-standard" | "moringa-anatomy" | "root-potency" | "beet-conversion";
  labStandard?: {
    eyebrow: string;
    heading: string;
    description: string;
    verifications: string[];
    footnote: string;
    assetId: string;
    imageAlt: string;
  };
  moringaAnatomy?: {
    pouchAssetId: string;
    pouchAlt: string;
    callouts: Array<{ title: string; line1: string; highlight: string }>;
    brandTag: string;
    productHeading: string;
    bigMetric: string;
    metricSubline: string;
  };
  rootPotency?: {
    headingLine1: string;
    headingLine2: string;
    description: string;
    stats: Array<{ value: string; label: string; accent: boolean }>;
    verifications: string[];
    assetId: string;
    imageAlt: string;
    captionLabel: string;
    captionValue: string;
  };
  beetConversion?: {
    eyebrow: string;
    leftHeadingAccent: string;
    leftHeadingSuffix: string;
    leftAssetId: string;
    leftAlt: string;
    rightHeadingAccent: string;
    rightHeadingSuffix: string;
    description: string;
    rightAssetId: string;
    rightAlt: string;
    verifications: string[];
  };
  nutrientStrip?: {
    eyebrow: string;
    heading: string;
    metrics: Array<{
      value: string;
      unit: string;
      accent: boolean;
      labelLine1: string;
      labelLine2: string;
    }>;
  };
  benefitsSection: {
    kicker: string;
    watermark: string;
    heading: string;
    cards: Array<{
      kicker: string;
      titleLine1: string;
      titleLine2: string;
      assetId: string;
      alt: string;
      imageClass: string;
    }>;
  };
  reviews: ProductReviewsData;
  faqs: Array<{ question: string; answer: string }>;
  trustPillars: Array<{ icon: string; title: string; description: string }>;
}

const ENV_BRAND_NAME = process.env.NEXT_PUBLIC_BRAND_NAME?.trim();
const ENV_WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^\d]/g, "");
const ENV_WHATSAPP_BASE_URL = process.env.NEXT_PUBLIC_WHATSAPP_BASE_URL?.trim();
const ENV_PHONE_DISPLAY = process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY?.trim();
const ENV_PHONE_HREF = process.env.NEXT_PUBLIC_CONTACT_PHONE_HREF?.trim();
const ENV_CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const ENV_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.RENDER_EXTERNAL_URL?.trim();

const resolvedEmail = ENV_CONTACT_EMAIL || siteData.contact.email;
const resolvedPhoneDisplay = ENV_PHONE_DISPLAY || siteData.contact.phoneDisplay;
const resolvedPhoneHref =
  ENV_PHONE_HREF ||
  (ENV_WHATSAPP_NUMBER ? `tel:+${ENV_WHATSAPP_NUMBER}` : siteData.contact.phoneHref);
const resolvedWhatsappBaseUrl =
  ENV_WHATSAPP_BASE_URL ||
  (ENV_WHATSAPP_NUMBER
    ? `https://wa.me/${ENV_WHATSAPP_NUMBER}`
    : siteData.contact.whatsappBaseUrl);

export const SITE_CONFIG = {
  siteUrl: ENV_SITE_URL || "https://mypainzone.com",
  whatsappNumber: ENV_WHATSAPP_NUMBER || "",
};

export const MEDIA_MANIFEST: MediaManifest = mediaManifest as MediaManifest;
export const SITE_CONTENT = {
  ...siteData,
  brand: {
    ...siteData.brand,
    name: ENV_BRAND_NAME || siteData.brand.name,
  },
  contact: {
    ...siteData.contact,
    phoneDisplay: resolvedPhoneDisplay,
    phoneHref: resolvedPhoneHref,
    email: resolvedEmail,
    emailHref: `mailto:${resolvedEmail}`,
    whatsappBaseUrl: resolvedWhatsappBaseUrl,
  },
};
export const HOMEPAGE_CONTENT = homepageData;
export const SHOP_CONTENT = shopData;
export const RETURNS_CONTENT = returnsData;
export const ABOUT_CONTENT = aboutData;
export const OUR_STORY_CONTENT = ourStoryData;
export const VERIFY_CONTENT = verifyData;
export const SHIPPING_CONTENT = shippingData;
export const TRAINING_CONTENT = trainingData;
export const CREATORS_CLUB_CONTENT = creatorsClubData;
export const WHATSAPP_TEMPLATES = whatsappTemplatesData;
export type WhatsAppTemplateKey = keyof typeof whatsappTemplatesData;
export const ALL_PRODUCTS: ProductRecord[] = productsData.products as ProductRecord[];

export function getDetailProducts(): DetailProductRecord[] {
  return (productsData.products as ProductRecord[]).filter(
    (p): p is DetailProductRecord => p.hasDetailPage === true
  );
}

export function getProductBySlug(slug: string): DetailProductRecord | undefined {
  return getDetailProducts().find((p) => p.slug === slug);
}

/** Format a product price using Indian locale grouping alongside the currency symbol. */
export function formatPrice(amount: number, currency = "₹"): string {
  return `${currency}${amount.toLocaleString("en-IN")}`;
}

/** Compute savings and discount percentage when a higher original price is configured. */
export function getDiscountSummary(
  price: number,
  compareAtPrice?: number
): { compareAtPrice: number; savings: number; discountPercent: number } | null {
  if (typeof compareAtPrice !== "number" || compareAtPrice <= price) {
    return null;
  }
  const savings = compareAtPrice - price;
  const discountPercent = Math.round((savings / compareAtPrice) * 100);
  return { compareAtPrice, savings, discountPercent };
}

export function buildWhatsAppUrl(message: string): string {
  const base = SITE_CONTENT.contact.whatsappBaseUrl.replace(/\/+$/, "");
  const separator = base === "https://wa.me" ? "/" : "";
  return `${base}${separator}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppMessage(
  key: WhatsAppTemplateKey,
  vars?: Record<string, string>
): string {
  let template: string = WHATSAPP_TEMPLATES[key];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      template = template.replaceAll(`{{${k}}}`, v);
    }
  }
  return template;
}

export function buildWhatsAppTemplateUrl(
  key: WhatsAppTemplateKey,
  vars?: Record<string, string>
): string {
  return buildWhatsAppUrl(getWhatsAppMessage(key, vars));
}

export function buildMailtoUrl(subject?: string): string {
  if (!subject) return SITE_CONTENT.contact.emailHref;
  return `${SITE_CONTENT.contact.emailHref}?subject=${encodeURIComponent(subject)}`;
}

export function getProductUrl(slug: string): string {
  const base = SITE_CONFIG.siteUrl.replace(/\/+$/, "");
  return `${base}/products/${slug}/`;
}

export function getProductMetadata(slug: string): Metadata {
  const product = getProductBySlug(slug);
  if (!product) return {};
  const meta = MEDIA_MANIFEST[product.pdpAssetId] || MEDIA_MANIFEST[product.shopAssetId];
  const ogImagePath = meta ? meta.vaultPath.replace(/^\/media\//, "/og/") : undefined;
  const productUrl = getProductUrl(slug);

  return {
    title: product.seo.title,
    description: product.seo.description,
    openGraph: {
      type: "website",
      title: product.seo.title,
      description: product.seo.description,
      url: productUrl,
      images: ogImagePath && meta
        ? [
            {
              url: ogImagePath,
              width: meta.width,
              height: meta.height,
              alt: product.shopImageAlt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: product.seo.title,
      description: product.seo.description,
      images: ogImagePath ? [ogImagePath] : undefined,
    },
  };
}
