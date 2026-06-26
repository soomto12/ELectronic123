"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";

export function CartIndicator() {
  const { totalItems } = useCart();

  return (
    <Link
      href="/cart"
      className="rounded-full border border-gold/40 px-5 py-2 text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-background"
    >
      Cart ({totalItems})
    </Link>
  );
}
