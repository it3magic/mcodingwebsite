import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getCatalog, getCatalogState, saveCatalogState, slugify, validateProduct } from "@/lib/product-catalog";
import { products as builtIn } from "@/app/products/products-data";

export const dynamic = "force-dynamic";
const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });

export async function GET() {
  if (!(await isAuthenticated())) return unauthorized();
  const [products, state] = await Promise.all([getCatalog(), getCatalogState()]);
  return NextResponse.json({ products, hidden: state.hidden, builtIn: builtIn.map((p) => p.slug) });
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) return unauthorized();
  try {
    const body = await request.json();
    const state = await getCatalogState();
    const slug = slugify(String(body.slug || ""));
    const existing = [...builtIn, ...Object.values(state.overrides)].find((p) => p.slug === slug);
    if (body.action === "delete") {
      if (!existing) return NextResponse.json({ error: "Product not found." }, { status: 404 });
      delete state.overrides[slug];
      if (builtIn.some((p) => p.slug === slug) && !state.hidden.includes(slug)) state.hidden.push(slug);
      await saveCatalogState(state);
    } else if (body.action === "restore") {
      if (!builtIn.some((p) => p.slug === slug)) return NextResponse.json({ error: "Original product not found." }, { status: 404 });
      state.hidden = state.hidden.filter((s) => s !== slug);
      delete state.overrides[slug];
      await saveCatalogState(state);
    } else if (body.action === "save") {
      const originalSlug = slugify(String(body.originalSlug || ""));
      const original = originalSlug ? [...builtIn, ...Object.values(state.overrides)].find((p) => p.slug === originalSlug) : undefined;
      if (originalSlug && !original) return NextResponse.json({ error: "Product not found." }, { status: 404 });
      const product = validateProduct(body.product, original);
      if (product.slug !== originalSlug && [...builtIn, ...Object.values(state.overrides)].some((p) => p.slug === product.slug)) return NextResponse.json({ error: "A product already uses this URL slug." }, { status: 409 });
      if (originalSlug && originalSlug !== product.slug) {
        delete state.overrides[originalSlug];
        if (builtIn.some((p) => p.slug === originalSlug) && !state.hidden.includes(originalSlug)) state.hidden.push(originalSlug);
      }
      state.overrides[product.slug] = product;
      state.hidden = state.hidden.filter((s) => s !== product.slug);
      await saveCatalogState(state);
    } else return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
    return NextResponse.json({ products: await getCatalog(), hidden: state.hidden });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save product." }, { status: 400 });
  }
}
