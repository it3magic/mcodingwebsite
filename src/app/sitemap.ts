import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/product-catalog";
import { blogPosts } from "./blog/blog-data";

export const dynamic = "force-dynamic";

const baseUrl = "https://m-coding.ie";
const publicPages = [
  "/",
  "/about",
  "/services",
  "/performance",
  "/products",
  "/blog",
  "/bmw-registration",
  "/contact",
  "/troubleshooting",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getCatalog();

  return [
    ...publicPages.map((pathname) => ({ url: `${baseUrl}${pathname}` })),
    ...products.map(({ slug }) => ({ url: `${baseUrl}/products/${slug}` })),
    ...blogPosts.map(({ slug, lastModified }) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified,
    })),
  ];
}
