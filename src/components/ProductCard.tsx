import Link from "next/link";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/format";
import ShirtGraphic from "./ShirtGraphic";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-black/10 bg-white/40 transition hover:border-[var(--accent)] hover:shadow-md"
    >
      <div className="flex aspect-square items-center justify-center bg-black/[0.03] p-6">
        <ShirtGraphic
          product={product}
          className="h-full w-full max-w-[180px] transition group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <div className="text-xs uppercase tracking-wide text-[var(--muted)]">
          {product.season} · {product.type}
        </div>
        <div className="font-display text-lg leading-tight">{product.club}</div>
        <div className="text-xs text-[var(--muted)]">
          {product.brand} · Size {product.size} · {product.condition}
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          {product.stock <= 1 && (
            <span className="text-xs font-medium text-[var(--accent-alt)]">
              Only 1 left
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
