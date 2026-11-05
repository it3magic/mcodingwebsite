"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Loader2, Package, Pencil, Plus, RotateCcw, Save, Search, Trash2, X } from "lucide-react";
import type { Product } from "@/app/products/products-data";

type Form = { name: string; slug: string; category: string; price: string; description: string; fullDescription: string; images: string; features: string; specifications: string; compatibility: string; installation: string; inStock: boolean; featured: boolean };
const blank = (): Form => ({ name: "", slug: "", category: "", price: "", description: "", fullDescription: "", images: "", features: "", specifications: "", compatibility: "", installation: "", inStock: true, featured: false });
const toForm = (p: Product): Form => ({ name: p.name, slug: p.slug, category: p.category, price: p.price, description: p.description, fullDescription: p.fullDescription, images: p.images.join("\n"), features: p.features.join("\n"), specifications: Object.entries(p.specifications).map(([k, v]) => `${k}: ${v}`).join("\n"), compatibility: p.compatibility, installation: p.installation, inStock: p.inStock, featured: p.featured });
const input = "w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-amber-500/70 transition-colors";
const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function ManageProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [hidden, setHidden] = useState<string[]>([]);
  const [builtIn, setBuiltIn] = useState<string[]>([]);
  const [form, setForm] = useState<Form | null>(null);
  const [originalSlug, setOriginalSlug] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/products", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to load products.");
      setProducts(data.products); setHidden(data.hidden); setBuiltIn(data.builtIn);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to load products."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  const visible = useMemo(() => products.filter((p) => `${p.name} ${p.category} ${p.slug}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  const action = async (body: object) => {
    setSaving(true); setError(""); setNotice("");
    try {
      const res = await fetch("/api/admin/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save changes.");
      setProducts(data.products); setHidden(data.hidden); return true;
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save changes."); return false; }
    finally { setSaving(false); }
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!form) return;
    const specifications = Object.fromEntries(form.specifications.split("\n").filter((line) => line.includes(":")).map((line) => { const pos = line.indexOf(":"); return [line.slice(0, pos).trim(), line.slice(pos + 1).trim()]; }));
    const ok = await action({ action: "save", originalSlug, product: { ...form, slug: form.slug || slugify(form.name), images: form.images.split("\n").map((s) => s.trim()).filter(Boolean), features: form.features.split("\n").map((s) => s.trim()).filter(Boolean), specifications } });
    if (ok) { setForm(null); setNotice(originalSlug ? "Product updated on the site." : "Product added to the site."); }
  };
  const remove = async (p: Product) => {
    if (!window.confirm(`Remove “${p.name}” from the website?${builtIn.includes(p.slug) ? " You can restore this original product later." : " This cannot be undone."}`)) return;
    if (await action({ action: "delete", slug: p.slug })) { setForm(null); setNotice("Product removed from the site."); }
  };
  const restore = async (slug: string) => { if (await action({ action: "restore", slug })) setNotice("Original product restored."); };
  return <div className="min-h-screen bg-black pt-20 text-white">
    <header className="border-b border-white/10 bg-zinc-950"><div className="container mx-auto flex flex-wrap items-center justify-between gap-5 px-4 py-9 lg:px-8"><div><div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-amber-400"><Package size={15} /> Catalog control</div><h1 className="text-3xl font-bold sm:text-4xl">Product <span className="text-gradient">Management</span></h1><p className="mt-2 text-sm text-zinc-400">Update your shop without changing website code.</p></div><Link href="/admin" className="flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm hover:bg-white/10"><ArrowLeft size={16} /> Admin dashboard</Link></div></header>
    <main className="container mx-auto px-4 py-8 lg:px-8"><div className="mx-auto max-w-6xl">
      {error && <div role="alert" className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}
      {notice && <div role="status" className="mb-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{notice}</div>}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div className="text-sm text-zinc-400"><strong className="text-white">{products.length}</strong> live products <span className="mx-2 text-zinc-700">/</span> {hidden.length} removed originals</div><button onClick={() => { setForm(blank()); setOriginalSlug(""); setError(""); }} className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-black hover:bg-amber-400"><Plus size={17} /> Add product</button></div>
      {form && <form onSubmit={submit} className="mb-8 rounded-2xl border border-amber-500/30 bg-zinc-950 p-5 sm:p-7"><div className="mb-6 flex items-center justify-between"><div><div className="text-xs font-semibold uppercase tracking-widest text-amber-400">Catalog editor</div><h2 className="mt-1 text-xl font-bold">{originalSlug ? "Edit product" : "New product"}</h2></div><button type="button" onClick={() => setForm(null)} className="rounded-lg p-2 text-zinc-400 hover:bg-white/10 hover:text-white" aria-label="Close editor"><X size={20} /></button></div>
        <div className="grid gap-4 sm:grid-cols-2"><Field label="Product name *"><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value, slug: originalSlug ? form.slug : slugify(e.target.value) })} className={input} placeholder="e.g. BMW retrofit kit" /></Field><Field label="URL slug *"><input required value={form.slug} onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })} className={input} placeholder="bmw-retrofit-kit" /></Field><Field label="Category *"><input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={input} placeholder="Accessories" /></Field><Field label="Display price *"><input required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={input} placeholder="€250 or From €250" /></Field><div className="sm:col-span-2"><Field label="Short description"><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={input} rows={2} /></Field></div><div className="sm:col-span-2"><Field label="Full description"><textarea value={form.fullDescription} onChange={(e) => setForm({ ...form, fullDescription: e.target.value })} className={input} rows={4} /></Field></div><div className="sm:col-span-2"><Field label="Image URLs * — one per line (https:// or existing /public path)"><textarea required value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })} className={input} rows={3} placeholder="https://example.com/product.jpg" /></Field></div><Field label="Features — one per line"><textarea value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} className={input} rows={4} /></Field><Field label="Specifications — Label: value per line"><textarea value={form.specifications} onChange={(e) => setForm({ ...form, specifications: e.target.value })} className={input} rows={4} placeholder="Warranty: 12 months" /></Field><Field label="Compatibility"><textarea value={form.compatibility} onChange={(e) => setForm({ ...form, compatibility: e.target.value })} className={input} rows={2} /></Field><Field label="Installation"><textarea value={form.installation} onChange={(e) => setForm({ ...form, installation: e.target.value })} className={input} rows={2} /></Field></div>
        <div className="mt-5 flex flex-wrap gap-5"><label className="flex items-center gap-2 text-sm text-zinc-300"><input type="checkbox" checked={form.inStock} onChange={(e) => setForm({ ...form, inStock: e.target.checked })} className="h-4 w-4 accent-amber-500" /> In stock</label><label className="flex items-center gap-2 text-sm text-zinc-300"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="h-4 w-4 accent-amber-500" /> Featured</label></div>
        <p className="mt-4 text-xs text-zinc-500">Existing advanced options and variant pricing are retained when editing a product.</p><div className="mt-6 flex gap-3"><button disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-bold text-black hover:bg-amber-400 disabled:opacity-50">{saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />} Save product</button><button type="button" onClick={() => setForm(null)} className="rounded-xl border border-white/15 px-5 py-3 text-sm text-zinc-300 hover:bg-white/5">Cancel</button></div>
      </form>}
      <div className="mb-5 relative"><Search size={18} className="absolute left-4 top-3.5 text-zinc-500" /><input value={query} onChange={(e) => setQuery(e.target.value)} className={`${input} pl-11`} placeholder="Search products, categories, URL slugs..." aria-label="Search products" /></div>
      {loading ? <div className="flex justify-center gap-2 py-20 text-zinc-500"><Loader2 className="animate-spin" /> Loading products...</div> : <div className="space-y-3">{visible.map((p) => <div key={p.slug} className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-zinc-950 p-4 hover:border-white/20 sm:flex-nowrap"><div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-zinc-800">{p.images[0] && <img src={p.images[0]} alt="" className="h-full w-full object-cover" />}</div><div className="min-w-0 flex-1"><div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-amber-400">{p.category} {p.featured && <span className="ml-2 text-emerald-400">Featured</span>}</div><h3 className="truncate font-semibold">{p.name}</h3><p className="truncate text-xs text-zinc-500">/products/{p.slug}</p></div><div className="shrink-0 font-bold">{p.price}</div><div className="flex w-full items-center gap-1 sm:w-auto"><Link href={`/products/${p.slug}`} target="_blank" className="rounded-lg p-2 text-zinc-400 hover:bg-white/10 hover:text-white" aria-label={`View ${p.name}`}><ExternalLink size={17} /></Link><button onClick={() => { setForm(toForm(p)); setOriginalSlug(p.slug); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="rounded-lg p-2 text-zinc-400 hover:bg-white/10 hover:text-amber-400" aria-label={`Edit ${p.name}`}><Pencil size={17} /></button><button disabled={saving} onClick={() => remove(p)} className="rounded-lg p-2 text-zinc-400 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50" aria-label={`Remove ${p.name}`}><Trash2 size={17} /></button></div></div>)}{!visible.length && <div className="rounded-2xl border border-dashed border-white/10 py-16 text-center text-zinc-500">No matching products.</div>}</div>}
      {hidden.length > 0 && <section className="mt-10 rounded-2xl border border-white/10 bg-zinc-950 p-5"><h2 className="mb-1 font-bold">Removed original products</h2><p className="mb-4 text-sm text-zinc-500">These are hidden from the website. Restore them at any time.</p><div className="flex flex-wrap gap-2">{hidden.filter((slug) => builtIn.includes(slug)).map((slug) => <button key={slug} onClick={() => restore(slug)} disabled={saving} className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs text-zinc-300 hover:bg-white/10 disabled:opacity-50"><RotateCcw size={13} /> {slug}</button>)}</div></section>}
    </div></main>
  </div>;
}
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="block text-xs font-semibold text-zinc-400">{label}<span className="mt-1.5 block">{children}</span></label>; }
