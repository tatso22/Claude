import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import ShirtGraphic from "@/components/ShirtGraphic";
import AddToCartPanel from "@/components/AddToCartPanel";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getAllProducts()
    .filter((p) => p.id !== product.id && p.club === product.club)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav className="mb-6 text-xs uppercase tracking-wide text-[var(--muted)]">
        <Link href="/shop" className="hover:text-[var(--accent)]">
          Shop
        </Link>{" "}
        / {product.club}
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex items-center justify-center rounded-lg border border-black/10 bg-black/[0.03] p-10">
          <ShirtGraphic product={product} className="w-full max-w-sm" />
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <div className="text-xs uppercase tracking-wide text-[var(--muted)]">
              {product.season} · {product.type} · {product.country}
            </div>
            <h1 className="font-display text-3xl tracking-wide">
              {product.club}
            </h1>
          </div>

          <div className="text-2xl font-semibold">
            {formatPrice(product.price)}
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <Badge label={`Size ${product.size}`} />
            <Badge label={product.condition} />
            <Badge label={product.brand} />
          </div>

          <p className="text-sm leading-relaxed text-[var(--foreground)]/80">
            {product.description}
          </p>

          <ul className="flex flex-col gap-1 text-sm text-[var(--muted)]">
            {product.details.map((detail) => (
              <li key={detail} className="flex gap-2">
                <span className="text-[var(--accent)]">•</span>
                {detail}
              </li>
            ))}
          </ul>

          <div className="mt-2">
            <AddToCartPanel product={product} />
          </div>

          <p className="mt-2 text-xs text-[var(--muted)]">
            One-off piece — {product.stock} in stock. Ships in protective
            packaging within 2–3 business days.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display mb-4 text-xl tracking-wide">
            More from {product.club}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Badge({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-black/10 px-3 py-1 font-medium uppercase tracking-wide text-[var(--foreground)]/70">
      {label}
    </span>
  );
}
