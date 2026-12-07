# WhatsApp Message Templates & Product Link Previews — MY PAIN ZONE®

## Architecture Overview: Single Source of Truth

All WhatsApp message templates, URL construction, and Open Graph link previews are centralized:

1. **Templates:** [`src/data/whatsapp-templates.json`](../src/data/whatsapp-templates.json) — every WhatsApp message string lives in this single JSON file, with `{{placeholder}}` support.
2. **URL & Metadata Helpers:** [`src/lib/content.ts`](../src/lib/content.ts)
   - `getWhatsAppMessage(key, vars)` / `buildWhatsAppTemplateUrl(key, vars)` substitutes `{{...}}` placeholders and builds the `https://wa.me/${NEXT_PUBLIC_WHATSAPP_NUMBER}` link.
   - `getProductUrl(slug)` resolves the live product URL from `NEXT_PUBLIC_SITE_URL` / `RENDER_EXTERNAL_URL`.
   - `getProductMetadata(slug)` attaches `openGraph` and `twitter` metadata (pointing `og:image` to `/og/<asset>` so WhatsApp's link preview crawler can fetch the product photo while `/media/*` stays hotlink-protected).

---

## All WhatsApp Message Templates

| Key (`src/data/whatsapp-templates.json`) | Template | Placeholders | Used In |
|---|---|---|---|
| `concierge` | `"Hi MY PAIN ZONE® Team, I have a question and would like assistance."` | — | Mobile Drawer Concierge ([`SiteShell.tsx`](../src/components/SiteShell.tsx)) |
| `creatorsClub` | `"Hi MY PAIN ZONE® Team, I'd like to apply for the Creators Club.\n\n*Instagram / YouTube Handle:* "` | — | Homepage Creators Club CTA ([`page.tsx`](../src/app/page.tsx)) |
| `featuredCreatine` | `"Hi MY PAIN ZONE® Team, I'd like to order:\n*Product:* Micronized Creatine Monohydrate (250g)\n*Link:* {{productUrl}}"` | `{{productUrl}}` | Homepage Featured Creatine CTA ([`page.tsx`](../src/app/page.tsx)) |
| `productOrder` | `"Hi MY PAIN ZONE® Team, I'd like to order:\n*Product:* {{productName}}\n*Price:* {{price}}\n*Link:* {{productUrl}}"` | `{{productName}}`, `{{price}}`, `{{productUrl}}` | Product Detail Pages ([`ProductBuyBox.tsx`](../src/components/ProductBuyBox.tsx)) & Shop Modal ([`ShopCatalog.tsx`](../src/components/ShopCatalog.tsx)) |
| `productOrderWithPromo` | `"Hi MY PAIN ZONE® Team, I'd like to order:\n*Product:* {{productName}}\n*Price:* {{price}}\n*Promo Code:* {{promoCode}}\n*Link:* {{productUrl}}"` | `{{productName}}`, `{{price}}`, `{{promoCode}}`, `{{productUrl}}` | Product Detail Pages when a valid promo code is applied ([`ProductBuyBox.tsx`](../src/components/ProductBuyBox.tsx)) |
| `returnsSupport` | `"Hi MY PAIN ZONE® Support, I need help with a return, replacement, or refund.\n\n*Order ID:* "` | — | Returns, Replacements & Refunds Page ([`returns/page.tsx`](../src/app/returns/page.tsx)) |
| `batchVerify` | `"Hi MY PAIN ZONE® Team, I'd like to verify my product batch code.\n\n*Batch No.:* "` | — | Verify Page ([`verify/page.tsx`](../src/app/verify/page.tsx)) |

---

## How to Update Templates or Phone Number

1. **Edit any message:** Update the template string in [`src/data/whatsapp-templates.json`](../src/data/whatsapp-templates.json) and rebuild (`npm run build`).
2. **Change the WhatsApp number:** Set `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits only with country code, e.g. `919876543210`) in `.env.local` or Render **Environment Variables**, then rebuild.
3. **Amazon-Style WhatsApp Image Previews:** Works automatically on your live HTTPS Render/custom domain (`RENDER_EXTERNAL_URL` or `NEXT_PUBLIC_SITE_URL`). When a user sends a product message containing the live HTTPS link, WhatsApp fetches the page's `og:image` from `/og/`.
