"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[var(--background)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-wide text-[var(--foreground)]">
            TERRACE CLASSICS
          </span>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-[var(--accent)] sm:inline">
            Vintage Football Shirts
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium uppercase tracking-wide sm:flex">
          <Link href="/shop" className="hover:text-[var(--accent)]">
            Shop
          </Link>
          <Link href="/shop?type=Home" className="hover:text-[var(--accent)]">
            Home Kits
          </Link>
          <Link href="/shop?type=Away" className="hover:text-[var(--accent)]">
            Away Kits
          </Link>
          <Link href="/about" className="hover:text-[var(--accent)]">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Cart
            {itemCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-xs font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>
          <button
            className="sm:hidden rounded-md border border-black/10 px-3 py-2 text-sm"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-black/10 px-4 py-3 text-sm font-medium uppercase tracking-wide sm:hidden">
          <Link href="/shop" className="py-2" onClick={() => setMenuOpen(false)}>
            Shop
          </Link>
          <Link href="/shop?type=Home" className="py-2" onClick={() => setMenuOpen(false)}>
            Home Kits
          </Link>
          <Link href="/shop?type=Away" className="py-2" onClick={() => setMenuOpen(false)}>
            Away Kits
          </Link>
          <Link href="/about" className="py-2" onClick={() => setMenuOpen(false)}>
            About
          </Link>
        </nav>
      )}
    </header>
  );
}
