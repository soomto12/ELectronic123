"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart, type CartProduct } from "@/components/cart-provider";
import { useSession } from "@/lib/auth-client";

export function AddToCartButton({ product }: { product: CartProduct }) {
  const { addItem } = useCart();
  const { data: session } = useSession();
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  async function handleClick() {
    if (!session) {
      router.push("/sign-in");
      return;
    }

    setAdding(true);
    await addItem(product);
    setAdding(false);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={adding}
      className="mt-4 rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-background disabled:opacity-50"
    >
      {added ? "Added ✓" : adding ? "Adding…" : "Add to Cart"}
    </button>
  );
}
