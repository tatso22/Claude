"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import ShirtGraphic from "@/components/ShirtGraphic";

export default function CartPage() {
  const { items, removeItem, setQuantity, subtotal } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setError(null);
    setCheckingOut(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Checkout failed");

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setCheckingOut(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-2xl tracking-wide">Your cart is empty</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Browse the archive and find your next shirt.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:opacity-90"
        >
          Shop the archive
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="font-display mb-8 text-2xl tracking-wide">Your cart</h1>

      <div className="flex flex-col gap-4">
        {items.map(({ product, quantity }) => (
          <div
            key={product.id}
            className="flex gap-4 rounded-lg border border-black/10 p-4"
          >
            <Link
              href={`/shop/${product.slug}`}
              className="flex h-20 w-20 flex-none items-center justify-center rounded-md bg-black/[0.03]"
            >
              <ShirtGraphic product={product} className="h-full w-full p-1" />
            </Link>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <Link
                  href={`/shop/${product.slug}`}
                  className="font-display text-base tracking-wide hover:text-[var(--accent)]"
                >
                  {product.club}
                </Link>
                <div className="text-xs text-[var(--muted)]">
                  {product.season} · {product.type} · Size {product.size}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-xs text-[var(--muted)]">Qty</label>
                <select
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(product.id, Number(e.target.value))
                  }
                  className="rounded-md border border-black/10 px-2 py-1 text-sm"
                >
                  {Array.from({ length: product.stock }, (_, i) => i + 1).map(
                    (n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    )
                  )}
                </select>
                <button
                  onClick={() => removeItem(product.id)}
                  className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-alt)] hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="flex-none self-center font-semibold">
              {formatPrice(product.price * quantity)}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-end gap-2 border-t border-black/10 pt-6">
        <div className="flex w-full max-w-xs justify-between text-sm text-[var(--muted)] sm:w-64">
          <span>Subtotal</span>
          <span className="font-semibold text-[var(--foreground)]">
            {formatPrice(subtotal)}
          </span>
        </div>
        <p className="w-full max-w-xs text-right text-xs text-[var(--muted)] sm:w-64">
          Shipping calculated at checkout.
        </p>
        {error && (
          <p className="w-full max-w-xs text-right text-xs text-[var(--accent-alt)] sm:w-64">
            {error}
          </p>
        )}
        <button
          onClick={handleCheckout}
          disabled={checkingOut}
          className="mt-2 w-full max-w-xs rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:opacity-90 disabled:opacity-50 sm:w-64"
        >
          {checkingOut ? "Redirecting…" : "Checkout"}
        </button>
      </div>
    </div>
  );
}
