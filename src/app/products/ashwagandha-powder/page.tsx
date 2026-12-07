import type { Metadata } from "next";
import { ProductDetailView } from "@/components/ProductDetailView";
import { VaultPreload } from "@/components/VaultPreload";
import { getProductBySlug, getProductMetadata } from "@/lib/content";

const product = getProductBySlug("ashwagandha-powder")!;

export const metadata: Metadata = getProductMetadata("ashwagandha-powder");

export default function AshwagandhaProductPage() {
  return (
    <>
      <VaultPreload assetId={product.pdpAssetId} />
      <ProductDetailView product={product} />
    </>
  );
}
