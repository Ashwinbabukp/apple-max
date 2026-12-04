"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ShoppingBag, Minus, Plus, Check, Star } from "lucide-react";
import { Product, StorageOption } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { CartDrawer } from "@/components/CartDrawer";

export function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, cartCount, setIsCartOpen, isWholesale, getEffectivePrice } =
    useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [overrideImage, setOverrideImage] = useState<string | null>(null);
  const [selectedStorage, setSelectedStorage] = useState<StorageOption>(
    product.storageOptions[0] ?? { label: "128GB", price: product.price }
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? "Midnight"
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const galleryImages =
    product.gallery.length > 0 ? product.gallery : [product.image];

  const displayedImage =
    overrideImage ?? galleryImages[activeImage] ?? product.image;

  const handleSelectColor = (colorName: string, colorImg?: string) => {
    setSelectedColor(colorName);
    if (colorImg) {
      setOverrideImage(colorImg);
    }
  };

  const handleSelectThumb = (idx: number) => {
    setOverrideImage(null);
    setActiveImage(idx);
  };

  const handleAddToCart = () => {
    addToCart(
      product,
      selectedStorage.label,
      selectedColor,
      selectedStorage.price,
      quantity
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <main className="min-h-dvh w-full bg-[#F7F7F8]">
      {/* ==================== PC / DESKTOP PDP (md+) ==================== */}
      <div className="hidden md:block max-w-[1140px] mx-auto px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => router.push("/")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-neutral-200/70 text-xs font-bold text-[#111111] hover:bg-neutral-50 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Apple Store
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 px-4 h-10 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 transition-colors cursor-pointer shadow-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Bag</span>
            {cartCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#FF6B35] text-white text-[10px]">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <div className="bg-white rounded-[40px] p-6 lg:p-8 shadow-sm border border-neutral-200/60 grid grid-cols-12 gap-8 items-center">
          {/* Left 7 Cols: Animated Gallery Stage */}
          <div className="col-span-7 relative rounded-[32px] bg-[#ECECED] h-[540px] overflow-hidden">
            <img
              key={displayedImage}
              src={displayedImage}
              alt={product.name}
              className="w-full h-full object-cover object-center animate-fade-up"
            />

            {galleryImages.length > 1 && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 z-10">
                {galleryImages.slice(0, 4).map((imgSrc, idx) => (
                  <button
                    key={`${imgSrc}-${idx}`}
                    onClick={() => handleSelectThumb(idx)}
                    className={`w-14 h-16 rounded-2xl overflow-hidden bg-white p-0.5 shadow-md transition-all cursor-pointer ${
                      !overrideImage && activeImage === idx
                        ? "ring-2 ring-[#111111] scale-105"
                        : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover rounded-[13px]"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right 5 Cols: Details + Signature Bento Configurator */}
          <div className="col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F7F8] border border-neutral-200/70">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold text-[#111111]">
                  {product.rating}
                </span>
                <span className="text-xs text-neutral-400">
                  ({product.reviewsCount} reviews)
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <h1 className="text-2xl lg:text-3xl font-extrabold text-[#111111] tracking-tight">
                  {product.name}
                </h1>
                <div className="text-right shrink-0">
                  <span className="text-2xl font-extrabold text-[#111111]">
                    ${getEffectivePrice(selectedStorage.price).toFixed(2)}
                  </span>
                  {isWholesale && (
                    <span className="block text-xs text-neutral-400 line-through">
                      ${selectedStorage.price.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-neutral-500 leading-relaxed">
                {product.description}
              </p>
            </div>

            <BentoConfigurator
              product={product}
              selectedStorage={selectedStorage}
              setSelectedStorage={setSelectedStorage}
              selectedColor={selectedColor}
              onSelectColor={handleSelectColor}
              quantity={quantity}
              setQuantity={setQuantity}
              justAdded={justAdded}
              onAdd={handleAddToCart}
            />
          </div>
        </div>
      </div>

      {/* ==================== MOBILE-FOCUSED PDP (< md) ==================== */}
      <div className="md:hidden w-full min-h-dvh bg-white flex flex-col justify-between">
        <div className="relative bg-[#ECECED] h-[465px] w-full overflow-hidden">
          <img
            key={displayedImage}
            src={displayedImage}
            alt={product.name}
            className="w-full h-full object-cover object-center animate-fade-up"
          />

          <div className="absolute top-5 inset-x-5 flex items-center justify-between z-10">
            <button
              onClick={() => router.push("/")}
              aria-label="Back to store"
              className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-xs flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 text-[#111111]" />
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Open bag"
              className="relative w-10 h-10 rounded-full bg-white/95 backdrop-blur-xs flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px] text-[#111111]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF6B35] text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {galleryImages.length > 1 && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 z-10">
              {galleryImages.slice(0, 4).map((imgSrc, idx) => (
                <button
                  key={`${imgSrc}-${idx}`}
                  onClick={() => handleSelectThumb(idx)}
                  className={`w-13 h-15 rounded-2xl overflow-hidden bg-white p-0.5 shadow-md transition-all cursor-pointer ${
                    !overrideImage && activeImage === idx
                      ? "ring-2 ring-[#111111] scale-105"
                      : "opacity-85"
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover rounded-[13px]"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 bg-white px-5 pt-5 pb-7 flex flex-col justify-between gap-4">
          <div className="flex items-baseline justify-between gap-3">
            <h1 className="text-[19px] font-bold text-[#111111] tracking-tight">
              {product.name}
            </h1>
            <div className="text-right shrink-0">
              <span className="text-[19px] font-extrabold text-[#111111]">
                ${getEffectivePrice(selectedStorage.price).toFixed(2)}
              </span>
              {isWholesale && (
                <span className="block text-[11px] text-neutral-400 line-through">
                  ${selectedStorage.price.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <BentoConfigurator
            product={product}
            selectedStorage={selectedStorage}
            setSelectedStorage={setSelectedStorage}
            selectedColor={selectedColor}
            onSelectColor={handleSelectColor}
            quantity={quantity}
            setQuantity={setQuantity}
            justAdded={justAdded}
            onAdd={handleAddToCart}
          />
        </div>
      </div>

      <CartDrawer />
    </main>
  );
}

function BentoConfigurator({
  product,
  selectedStorage,
  setSelectedStorage,
  selectedColor,
  onSelectColor,
  quantity,
  setQuantity,
  justAdded,
  onAdd,
}: {
  product: Product;
  selectedStorage: StorageOption;
  setSelectedStorage: (s: StorageOption) => void;
  selectedColor: string;
  onSelectColor: (name: string, img?: string) => void;
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
  justAdded: boolean;
  onAdd: () => void;
}) {
  return (
    <div className="grid grid-cols-12 gap-3 items-stretch">
      <div className="col-span-8 grid grid-cols-2 gap-3">
        {/* Select Storage Variable */}
        <div className="rounded-[20px] bg-[#F7F7F8] border border-neutral-200/60 p-3 flex flex-col justify-between gap-2">
          <span className="text-[11px] font-medium text-neutral-500">
            {product.optionLabel}
          </span>
          <div className="flex items-center gap-1 flex-wrap">
            {product.storageOptions.map((opt) => {
              const active = selectedStorage.label === opt.label;
              return (
                <button
                  key={opt.label}
                  onClick={() => setSelectedStorage(opt)}
                  className={`px-2 h-7 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#FF6B35] text-white shadow-xs"
                      : "bg-white text-[#111111] hover:bg-neutral-100"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quantity Stepper */}
        <div className="rounded-[20px] bg-[#F7F7F8] border border-neutral-200/60 p-3 flex items-center justify-between">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="w-7 h-7 rounded-full border border-neutral-300 bg-white flex items-center justify-center text-neutral-700 hover:bg-neutral-100 cursor-pointer"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="text-sm font-bold text-[#111111]">
            {quantity.toString().padStart(2, "0")}
          </span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="w-7 h-7 rounded-full bg-[#FF6B35] text-white flex items-center justify-center hover:opacity-90 cursor-pointer"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>

        {/* Select Finish / Color */}
        <div className="rounded-[20px] bg-[#F7F7F8] border border-neutral-200/60 p-3 flex flex-col justify-between gap-2">
          <span className="text-[11px] font-medium text-neutral-500">
            Select Finish
          </span>
          <div className="flex items-center gap-2">
            {product.colors.map((color) => {
              const active = selectedColor === color.name;
              return (
                <button
                  key={color.name}
                  onClick={() => onSelectColor(color.name, color.image)}
                  title={color.name}
                  aria-label={`Finish ${color.name}`}
                  style={{ backgroundColor: color.hex }}
                  className={`w-5 h-5 rounded-full transition-all cursor-pointer ${
                    active
                      ? "ring-2 ring-offset-2 ring-[#111111] scale-110"
                      : "opacity-85 hover:opacity-100"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Material / Chip */}
        <div className="rounded-[20px] bg-[#F7F7F8] border border-neutral-200/60 p-3 flex flex-col justify-between gap-1">
          <span className="text-[11px] font-medium text-neutral-500">
            Material
          </span>
          <span className="text-[13px] font-bold text-[#111111] leading-tight">
            {product.material}
          </span>
        </div>
      </div>

      {/* Tall Vertical Black Add Button */}
      <button
        onClick={onAdd}
        className="col-span-4 rounded-[24px] bg-[#0D0D0F] text-white flex flex-col items-center justify-center gap-2 py-4 hover:bg-neutral-800 active:scale-[0.98] transition-all shadow-md cursor-pointer"
      >
        <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center">
          {justAdded ? (
            <Check className="w-4 h-4 text-[#FF6B35]" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
        </div>
        <span className="text-xs font-bold tracking-wide">
          {justAdded ? "Added" : "Add"}
        </span>
      </button>
    </div>
  );
}
