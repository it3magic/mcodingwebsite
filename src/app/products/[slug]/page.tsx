import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/product-catalog";
import ProductDetailClient from "./product-detail-client";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const products = await getCatalog();
  const product = products.find((entry) => entry.slug === slug);
  if (!product) notFound();
  return <ProductDetailClient product={product} products={products} />;
}
