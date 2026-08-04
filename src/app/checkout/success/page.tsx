"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <div className="font-display text-3xl tracking-wide">
        Thanks for your order
      </div>
      <p className="mt-4 text-sm text-[var(--muted)]">
        Your payment was successful. A confirmation has been sent to your
        email, and your shirt will ship within 2–3 business days.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-block rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:opacity-90"
      >
        Keep browsing
      </Link>
    </div>
  );
}
