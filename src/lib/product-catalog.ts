import { getStore } from "@netlify/blobs";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { products as builtIn, type Product } from "@/app/products/products-data";
import { regionChangeOptions, regionChangeStartingPrice } from "@/lib/region-change";

export type CatalogState = { overrides: Record<string, Product>; hidden: string[] };
const key = "managed-products-v1";
const fallback = path.join(os.tmpdir(), "mcoding-managed-products.json");
const empty = (): CatalogState => ({ overrides: {}, hidden: [] });

export async function getCatalogState(): Promise<CatalogState> {
  let raw: string | null = null;
  try { raw = await getStore("site-data").get(key, { type: "text" }); }
  catch { try { raw = await fs.readFile(fallback, "utf8"); } catch { /* no local edits */ } }
  if (!raw) return empty();
  try {
    const data = JSON.parse(raw);
    return { overrides: data.overrides && typeof data.overrides === "object" && !Array.isArray(data.overrides) ? data.overrides : {}, hidden: Array.isArray(data.hidden) ? data.hidden.filter((s: unknown) => typeof s === "string") : [] };
  } catch { return empty(); }
}

export async function saveCatalogState(state: CatalogState): Promise<void> {
  try { await getStore("site-data").set(key, JSON.stringify(state)); }
  catch { await fs.writeFile(fallback, JSON.stringify(state), "utf8"); }
}

export async function getCatalog(): Promise<Product[]> {
  const state = await getCatalogState();
  const existing = builtIn.map((product) => state.overrides[product.slug] || product);
  const added = Object.values(state.overrides).filter((product) => !builtIn.some((entry) => entry.slug === product.slug));
  return [...existing, ...added]
    .filter((product) => !state.hidden.includes(product.slug))
    .map((product) => product.slug === "region-change"
      ? { ...product, price: regionChangeStartingPrice, hasOptions: true, options: regionChangeOptions }
      : product
    );
}

const text = (value: unknown, limit = 5000) => typeof value === "string" ? value.trim().slice(0, limit) : "";
export const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100);
const lines = (value: unknown, limit = 30) => Array.isArray(value) ? value.filter((s): s is string => typeof s === "string").map((s) => s.trim().slice(0, 500)).filter(Boolean).slice(0, limit) : [];
const safeImage = (value: string) => (value.startsWith("/") && !value.startsWith("//")) || /^https:\/\//i.test(value);

export function validateProduct(input: unknown, existing?: Product): Product {
  if (!input || typeof input !== "object") throw new Error("Invalid product data.");
  const data = input as Record<string, unknown>;
  const name = text(data.name, 150);
  const slug = slugify(text(data.slug || name, 100));
  const images = lines(data.images, 12).filter(safeImage);
  const price = text(data.price, 60);
  if (!name || !slug || !text(data.category, 80) || !price || !images.length) throw new Error("Name, slug, category, price and at least one valid image URL are required.");
  const specs = data.specifications && typeof data.specifications === "object" && !Array.isArray(data.specifications)
    ? Object.fromEntries(Object.entries(data.specifications).slice(0, 40).map(([k, v]) => [text(k, 100), text(v, 500)]).filter(([k]) => Boolean(k))) : {};
  return {
    ...(existing || {}), id: existing?.id ?? Math.floor(Date.now() + Math.random() * 1000),
    slug, name, category: text(data.category, 80), price, images,
    description: text(data.description, 800), fullDescription: text(data.fullDescription, 20000),
    features: lines(data.features, 40), specifications: specs,
    compatibility: text(data.compatibility, 4000), installation: text(data.installation, 4000),
    inStock: data.inStock === true, featured: data.featured === true,
    ...(!existing ? { hasOptions: false } : {}),
  };
}
