export interface AdminModuleDefinition {
  id: string;
  label: string;
  href: string;
  description: string;
  badge?: string;
}

/**
 * Modular Admin Portal Registry.
 * Add new admin sections here alongside a matching Next.js route under admin/src/app/.
 */
export const ADMIN_MODULES: AdminModuleDefinition[] = [
  {
    id: "overview",
    label: "Overview",
    href: "/",
    description: "Live KPIs, order velocity, and Firebase connection health",
  },
  {
    id: "orders",
    label: "Orders",
    href: "/orders/",
    description: "Track and update WhatsApp & direct orders in Firestore",
  },
  {
    id: "products",
    label: "Products",
    href: "/products/",
    description: "Manage SKU pricing, stock state, and catalog publishing",
  },
  {
    id: "inquiries",
    label: "Inquiries & Leads",
    href: "/inquiries/",
    description: "Newsletter signups, concierge requests, and Creators Club leads",
  },
  {
    id: "content",
    label: "CMS & WhatsApp",
    href: "/content/",
    description: "Manage announcement strip and WhatsApp templates in Firestore",
  },
  {
    id: "settings",
    label: "Security & DNS",
    href: "/settings/",
    description: "Admin access verification, subdomain routing, and Firebase config",
  },
];
