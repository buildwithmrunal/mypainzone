import type { Metadata } from "next";
import { ProductDetailView } from "@/components/ProductDetailView";
import { VaultPreload } from "@/components/VaultPreload";
import { getProductBySlug, getProductMetadata } from "@/lib/content";

const product = getProductBySlug("creatine-monohydrate")!;

export const metadata: Metadata = getProductMetadata("creatine-monohydrate");

export default function CreatineProductPage() {
  return (
    <>
      <VaultPreload assetId={product.pdpAssetId} />
      <ProductDetailView product={product} />
    </>
  );
}
