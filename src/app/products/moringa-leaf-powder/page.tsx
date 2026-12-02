import type { Metadata } from "next";
import { ProductDetailView } from "@/components/ProductDetailView";
import { VaultPreload } from "@/components/VaultPreload";
import { getProductBySlug } from "@/lib/content";

const product = getProductBySlug("moringa-leaf-powder")!;

export const metadata: Metadata = {
  title: product.seo.title,
  description: product.seo.description,
};

export default function MoringaProductPage() {
  return (
    <>
      <VaultPreload assetId={product.pdpAssetId} />
      <ProductDetailView product={product} />
    </>
  );
}
