"use client";
import { useEffect, useState } from "react";

const KEY = "demoshop_cart";
export type Cart = Record<string, number>;

export function readCart(): Cart {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
export function writeCart(c: Cart) {
  localStorage.setItem(KEY, JSON.stringify(c));
  window.dispatchEvent(new Event("cart-updated"));
}
export function useCart() {
  const [cart, setCart] = useState<Cart>({});
  useEffect(() => {
    const f = () => setCart(readCart());
    f();
    window.addEventListener("cart-updated", f);
    return () => window.removeEventListener("cart-updated", f);
  }, []);
  return cart;
}
