import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <div>
      <section className="border-b border-black/10 bg-[var(--foreground)] text-[var(--background)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-20 sm:px-6 sm:py-28">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
            Est. for collectors, by collectors
          </span>
          <h1 className="font-display max-w-2xl text-4xl leading-tight tracking-wide sm:text-6xl">
            Vintage football shirts with real history on them.
          </h1>
          <p className="max-w-lg text-[var(--background)]/70">
            Every shirt in our archive is hand-sourced, graded for
            condition, and sold as a one-off. No reprints, no reissues —
            just the real terrace classics.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/shop"
              className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:opacity-90"
            >
              Shop the archive
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-[var(--background)]/30 px-6 py-3 text-sm font-semibold uppercase tracking-wide hover:border-[var(--background)]"
            >
              Our story
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl tracking-wide">
              Featured pieces
            </h2>
            <p className="text-sm text-[var(--muted)]">
              A handful of standouts from the current archive.
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden text-sm font-semibold uppercase tracking-wide text-[var(--accent)] hover:underline sm:inline"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 sm:hidden">
          <Link
            href="/shop"
            className="text-sm font-semibold uppercase tracking-wide text-[var(--accent)] hover:underline"
          >
            View all →
          </Link>
        </div>
      </section>

      <section className="border-t border-black/10 bg-black/[0.02]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:grid-cols-3 sm:px-6">
          <div>
            <div className="font-display text-lg">Every shirt authenticated</div>
            <p className="mt-2 text-sm text-[var(--muted)]">
              We check tagging, print detail, and construction against the
              original season before it goes on sale.
            </p>
          </div>
          <div>
            <div className="font-display text-lg">Honest condition grading</div>
            <p className="mt-2 text-sm text-[var(--muted)]">
              From Mint to Fair, we grade every piece clearly so there are
              no surprises when it arrives.
            </p>
          </div>
          <div>
            <div className="font-display text-lg">One-off pieces</div>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Most shirts in the archive exist in a single size and
              quantity. Once it&apos;s gone, it&apos;s gone.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
