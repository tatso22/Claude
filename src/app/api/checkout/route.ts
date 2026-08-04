import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getAllProducts } from "@/lib/products";
import { getStripe } from "@/lib/stripe";

interface CheckoutRequestItem {
  productId: string;
  quantity: number;
}

export async function POST(req: NextRequest) {
  let body: { items?: CheckoutRequestItem[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const requestedItems = body.items ?? [];
  if (requestedItems.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const allProducts = getAllProducts();

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const item of requestedItems) {
    const product = allProducts.find((p) => p.id === item.productId);
    if (!product) {
      return NextResponse.json(
        { error: `Unknown product: ${item.productId}` },
        { status: 400 }
      );
    }
    const quantity = Math.max(1, Math.min(item.quantity, product.stock));

    lineItems.push({
      quantity,
      price_data: {
        currency: product.currency.toLowerCase(),
        unit_amount: Math.round(product.price * 100),
        product_data: {
          name: `${product.club} ${product.season} ${product.type} Shirt (Size ${product.size})`,
          description: `${product.brand} · ${product.condition} condition`,
          metadata: { productId: product.id, slug: product.slug },
        },
      },
    });
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    `${req.nextUrl.protocol}//${req.nextUrl.host}`;

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      shipping_address_collection: { allowed_countries: ["US", "CA", "GB", "IE", "AU", "DE", "FR", "ES", "IT", "NL"] },
      success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error", err);
    const message =
      err instanceof Error ? err.message : "Unable to start checkout";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
