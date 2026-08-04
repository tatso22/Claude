"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";

export default function AddToCartPanel({ product }: { product: Product }) {
  const { addItem, items } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  const inCart = items.find((i) => i.product.id === product.id)?.quantity ?? 0;
  const soldOut = product.stock <= inCart;

  function handleAdd() {
    if (soldOut) return;
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  function handleBuyNow() {
    if (!soldOut) addItem(product, 1);
    router.push("/cart");
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-3">
        <button
          onClick={handleAdd}
          disabled={soldOut}
          className="flex-1 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {soldOut ? "Sold out" : added ? "Added ✓" : "Add to cart"}
        </button>
        <button
          onClick={handleBuyNow}
          disabled={soldOut}
          className="flex-1 rounded-full border border-[var(--foreground)] px-6 py-3 text-sm font-semibold uppercase tracking-wide transition hover:bg-[var(--foreground)] hover:text-[var(--background)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Buy now
        </button>
      </div>
      {inCart > 0 && !soldOut && (
        <p className="text-xs text-[var(--muted)]">
          {inCart} already in your cart.
        </p>
      )}
    </div>
  );
}
