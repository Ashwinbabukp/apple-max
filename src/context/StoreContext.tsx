"use client";

import React, { createContext, useContext, useState } from "react";
import { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  unitPrice: number;
  quantity: number;
}

export type AccountType = "retail" | "wholesale";

export interface AuthUser {
  name: string;
  email: string;
  accountType: AccountType;
  companyName?: string;
}

interface StoreContextValue {
  user: AuthUser | null;
  login: (
    email: string,
    name?: string,
    accountType?: AccountType,
    companyName?: string
  ) => void;
  logout: () => void;
  isWholesale: boolean;
  getEffectivePrice: (basePrice: number) => number;
  cart: CartItem[];
  wishlist: string[];
  promoApplied: boolean;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    size: string,
    color: string,
    unitPrice: number,
    quantity: number
  ) => void;
  updateQuantity: (productId: string, size: string, color: string, delta: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  cartCount: number;
  subtotal: number;
  discount: number;
  total: number;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(["iphone-18-pro-max"]);
  const [promoApplied, setPromoApplied] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const login = (
    email: string,
    name?: string,
    accountType: AccountType = "wholesale",
    companyName?: string
  ) => {
    const derivedName =
      name?.trim() || email.split("@")[0]?.replace(/[._-]/g, " ") || "Jobby";
    const formatted =
      derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
    setUser({ name: formatted, email, accountType, companyName });
  };

  const logout = () => setUser(null);
  const isWholesale = user?.accountType === "wholesale";
  const getEffectivePrice = (basePrice: number) =>
    isWholesale ? Number((basePrice * 0.8).toFixed(2)) : basePrice;

  const addToCart = (
    product: Product,
    size: string,
    color: string,
    unitPrice: number,
    quantity: number
  ) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === color
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, size, color, unitPrice, quantity }];
    });
  };

  const updateQuantity = (
    productId: string,
    size: string,
    color: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId &&
          item.size === size &&
          item.color === color
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.size === size &&
            item.color === color
          )
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === "APPLE150" || normalized === "STYLE50") {
      setPromoApplied(true);
      return true;
    }
    return false;
  };

  const removePromoCode = () => setPromoApplied(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + getEffectivePrice(item.unitPrice) * item.quantity,
    0
  );
  const discount = promoApplied ? Math.min(subtotal * 0.15, 150) : 0;
  const total = Math.max(0, subtotal - discount);

  return (
    <StoreContext.Provider
      value={{
        user,
        login,
        logout,
        isWholesale,
        getEffectivePrice,
        cart,
        wishlist,
        promoApplied,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        applyPromoCode,
        removePromoCode,
        cartCount,
        subtotal,
        discount,
        total,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
