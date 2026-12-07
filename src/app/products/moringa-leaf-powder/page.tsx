import type { Metadata } from "next";
import { ProductDetailView } from "@/components/ProductDetailView";
import { VaultPreload } from "@/components/VaultPreload";
import { getProductBySlug, getProductMetadata } from "@/lib/content";

const product = getProductBySlug("moringa-leaf-powder")!;

export const metadata: Metadata = getProductMetadata("moringa-leaf-powder");

export default function MoringaProductPage() {
  return (
    <>
      <VaultPreload assetId={product.pdpAssetId} />
      <ProductDetailView product={product} />
    </>
  );
}
