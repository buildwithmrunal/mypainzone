import type { Metadata } from "next";
import { ProductDetailView } from "@/components/ProductDetailView";
import { VaultPreload } from "@/components/VaultPreload";
import { getProductBySlug } from "@/lib/content";

const product = getProductBySlug("creatine-monohydrate")!;

export const metadata: Metadata = {
  title: product.seo.title,
  description: product.seo.description,
};

export default function CreatineProductPage() {
  return (
    <>
      <VaultPreload assetId={product.pdpAssetId} />
      <ProductDetailView product={product} />
    </>
  );
}
