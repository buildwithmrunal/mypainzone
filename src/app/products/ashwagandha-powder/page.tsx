import type { Metadata } from "next";
import { ProductDetailView } from "@/components/ProductDetailView";
import { VaultPreload } from "@/components/VaultPreload";
import { getProductBySlug } from "@/lib/content";

const product = getProductBySlug("ashwagandha-powder")!;

export const metadata: Metadata = {
  title: product.seo.title,
  description: product.seo.description,
};

export default function AshwagandhaProductPage() {
  return (
    <>
      <VaultPreload assetId={product.pdpAssetId} />
      <ProductDetailView product={product} />
    </>
  );
}
