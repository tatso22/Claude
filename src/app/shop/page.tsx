import {
  getAllProducts,
  getClubs,
  getEras,
  getSizes,
  getTypes,
} from "@/lib/products";
import ShopClient from "@/components/ShopClient";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;

  return (
    <ShopClient
      products={getAllProducts()}
      clubs={getClubs()}
      eras={getEras()}
      sizes={getSizes()}
      types={getTypes()}
      initialType={type}
    />
  );
}
