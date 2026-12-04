"use client";

import React, { useState } from "react";
import { X, Minus, Plus, ShoppingBag, CheckCircle2, Tag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function CartDrawer() {
  const {
    cart,
    isWholesale,
    getEffectivePrice,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    promoApplied,
    applyPromoCode,
    removePromoCode,
    subtotal,
    discount,
    total,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = applyPromoCode(promoInput);
    if (!ok) {
      setPromoError(true);
    } else {
      setPromoError(false);
      setPromoInput("");
    }
  };

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setCheckedOut(false);
      setIsCartOpen(false);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-xs p-0 sm:p-4">
      <div className="w-full max-w-[430px] bg-white rounded-t-[32px] sm:rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[88dvh] animate-in fade-in slide-in-from-bottom-6 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-neutral-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-[#111111]" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight text-[#111111]">
                Your Bag
              </h2>
              <p className="text-xs text-neutral-500">
                {cart.reduce((s, i) => s + i.quantity, 0)} items selected
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 text-[#111111]" />
          </button>
        </div>

        {/* Body */}
        {checkedOut ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#FF6B35]/15 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-[#FF6B35]" />
            </div>
            <h3 className="text-xl font-bold text-[#111111]">Order Confirmed</h3>
            <p className="text-sm text-neutral-500 mt-1.5 max-w-[260px]">
              Thank you, Jobby! Your pieces are being prepared for dispatch.
            </p>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-14 h-14 rounded-full bg-neutral-100 flex items-center justify-center mb-3">
              <ShoppingBag className="w-6 h-6 text-neutral-400" />
            </div>
            <p className="text-sm font-semibold text-[#111111]">
              Your bag is empty
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Explore new arrivals and add your favorite pieces.
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex gap-3.5 p-3 rounded-2xl bg-[#F7F7F8]"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-24 rounded-xl object-cover bg-[#ECECED] shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-[#111111] truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          Size {item.size} · {item.color}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          removeFromCart(item.product.id, item.size, item.color)
                        }
                        aria-label="Remove item"
                        className="text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-bold text-[#111111]">
                        ${(getEffectivePrice(item.unitPrice) * item.quantity).toFixed(2)}
                      </span>
                      <div className="flex items-center gap-2 bg-white rounded-full px-2 py-1 border border-neutral-200/80">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              -1
                            )
                          }
                          className="w-5 h-5 rounded-full flex items-center justify-center text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">
                          {item.quantity.toString().padStart(2, "0")}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.size,
                              item.color,
                              1
                            )
                          }
                          className="w-5 h-5 rounded-full bg-[#FF6B35] text-white flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo & Summary */}
            <div className="px-6 pt-3 pb-6 border-t border-neutral-100 bg-white space-y-3">
              {isWholesale && (
                <div className="bg-[#FF6B35]/10 text-[#FF6B35] px-3.5 py-2 rounded-full text-xs font-bold text-center">
                  Wholesale B2B Partner: 20% Off Applied
                </div>
              )}
              {!promoApplied ? (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromoError(false);
                      }}
                      placeholder="Promo code (try APPLE150)"
                      className="w-full bg-[#F7F7F8] rounded-full pl-9 pr-3 py-2 text-xs font-medium text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#111111]/10"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between bg-[#FF6B35]/10 text-[#FF6B35] px-3.5 py-2 rounded-full text-xs font-semibold">
                  <span>Code APPLE150 applied (up to $150 off)</span>
                  <button
                    onClick={removePromoCode}
                    className="underline hover:opacity-80 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}
              {promoError && (
                <p className="text-[11px] text-red-500 px-2">
                  Invalid code. Try <span className="font-bold">APPLE150</span>.
                </p>
              )}

              <div className="space-y-1.5 text-xs pt-1">
                <div className="flex justify-between text-neutral-500">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-[#FF6B35] font-medium">
                    <span>Promo (50% off)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-[#111111] pt-1">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3.5 rounded-full bg-[#111111] text-white text-sm font-bold hover:bg-neutral-800 active:scale-[0.99] transition-all cursor-pointer"
              >
                Checkout · ${total.toFixed(2)}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
