"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { addToCart as addToCartAction } from "@/app/cart/actions";

export type CartProduct = {
  id: string;
  name: string;
  price: string;
  image?: string;
};

type CartItem = CartProduct & { quantity: number };

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  status: "idle" | "loading" | "error";
  error: string | null;
  addItem: (product: CartProduct, quantity?: number) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [status, setStatus] = useState<CartContextValue["status"]>("idle");
  const [error, setError] = useState<string | null>(null);

  const addItem = useCallback(async (product: CartProduct, quantity = 1) => {
    setStatus("loading");
    setError(null);

    setItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...current, { ...product, quantity }];
    });

    try {
      await addToCartAction(product.id, quantity);
      setStatus("idle");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "Could not add item to cart.",
      );
      setItems((current) =>
        current
          .map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity - quantity }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    }
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const totalPrice = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0,
      ),
    [items],
  );

  const value = useMemo(
    () => ({ items, totalItems, totalPrice, status, error, addItem }),
    [items, totalItems, totalPrice, status, error, addItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
