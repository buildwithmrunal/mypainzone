import type { Metadata } from "next";
import { ProductDetailView } from "@/components/ProductDetailView";
import { VaultPreload } from "@/components/VaultPreload";
import { getProductBySlug, getProductMetadata } from "@/lib/content";

const product = getProductBySlug("beet-root-powder")!;

export const metadata: Metadata = getProductMetadata("beet-root-powder");

export default function BeetRootProductPage() {
  return (
    <>
      <VaultPreload assetId={product.pdpAssetId} />
      <ProductDetailView product={product} />
    </>
  );
}
