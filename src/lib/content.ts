import siteData from "@/data/site.json";
import homepageData from "@/data/homepage.json";
import shopData from "@/data/shop.json";
import productsData from "@/data/products.json";
import returnsData from "@/data/returns.json";
import verifyData from "@/data/verify.json";
import shippingData from "@/data/shipping.json";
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
  currency: string;
  badge: string | null;
  sizeLabel: string;
  shopAssetId: string;
  shopImageAlt: string;
  whatsappMessage: string;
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

export const MEDIA_MANIFEST: MediaManifest = mediaManifest as MediaManifest;
export const SITE_CONTENT = siteData;
export const HOMEPAGE_CONTENT = homepageData;
export const SHOP_CONTENT = shopData;
export const RETURNS_CONTENT = returnsData;
export const VERIFY_CONTENT = verifyData;
export const SHIPPING_CONTENT = shippingData;
export const ALL_PRODUCTS: ProductRecord[] = productsData.products as ProductRecord[];

export function getDetailProducts(): DetailProductRecord[] {
  return (productsData.products as ProductRecord[]).filter(
    (p): p is DetailProductRecord => p.hasDetailPage === true
  );
}

export function getProductBySlug(slug: string): DetailProductRecord | undefined {
  return getDetailProducts().find((p) => p.slug === slug);
}

export function buildWhatsAppUrl(message: string): string {
  return `${SITE_CONTENT.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
