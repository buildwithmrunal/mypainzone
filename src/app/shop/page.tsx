import type { Metadata } from "next";
import { ShopCatalog } from "@/components/ShopCatalog";
import { VaultPreload } from "@/components/VaultPreload";
import { SHOP_CONTENT } from "@/lib/content";

export const metadata: Metadata = {
  title: SHOP_CONTENT.seo.title,
  description: SHOP_CONTENT.seo.description,
};

export default function ShopPage() {
  return (
    <>
      <VaultPreload assetId="shop-creatine-jar" />
      <ShopCatalog />
    </>
  );
}
