"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  ShoppingBag,
  Search,
  Heart,
  Star,
  LayoutGrid,
  Check,
  ArrowUpRight,
  LogOut,
  Briefcase,
} from "lucide-react";
import { CATEGORIES, PRODUCTS, Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { BottomNav, NavTab } from "./BottomNav";
import { SparkleIcon } from "./OnboardingView";
import { RevealOnScroll } from "./RevealOnScroll";

export function StorefrontView() {
  const {
    user,
    logout,
    isWholesale,
    wishlist,
    toggleWishlist,
    cartCount,
    setIsCartOpen,
    applyPromoCode,
    promoApplied,
  } = useStore();

  const [activeTab, setActiveTab] = useState<NavTab>("home");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL IPHONES");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [priceFilter, setPriceFilter] = useState<"all" | "under500" | "topRated">("all");
  const [showNotifications, setShowNotifications] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat =
        activeTab === "shop" ? true : p.tags.includes(selectedCategory);
      const matchesQuery =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.storageOptions.some((s) =>
          s.label.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesPrice =
        priceFilter === "all"
          ? true
          : priceFilter === "under500"
          ? p.price < 500
          : p.rating >= 4.9;
      return matchesCat && matchesQuery && matchesPrice;
    });
  }, [activeTab, selectedCategory, searchQuery, priceFilter]);

  const featuredProduct = filteredProducts[0] ?? PRODUCTS[0];
  const gridProducts =
    activeTab === "home" ? filteredProducts.slice(1) : filteredProducts;
  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleShopPromo = () => {
    applyPromoCode("APPLE150");
    setSelectedCategory("18 SERIES");
    setActiveTab("shop");
  };

  return (
    <div className="min-h-dvh bg-[#F7F7F8]">
      {/* ==================== PC / DESKTOP VIEW (md+) ==================== */}
      <div className="hidden md:block">
        {/* Sticky Responsive Frosted-Glass Navbar */}
        <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#F7F7F8]/85 border-b border-neutral-200/60">
          <div className="max-w-[1280px] mx-auto px-8 py-4 flex items-center justify-between gap-6">
            {/* APPLE MAX Brand */}
            <button
              onClick={() => setActiveTab("home")}
              className="flex items-center gap-2.5 shrink-0 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                <SparkleIcon className="w-4 h-4 text-[#FF6B35]" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-[#111111]">
                APPLE MAX
              </span>
            </button>

            {/* Center Search Bar */}
            <div className="flex items-center gap-2.5 flex-1 max-w-[440px]">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search iPhone 6s to 18 Pro Max, Mac..."
                  className="w-full bg-white rounded-full pl-11 pr-4 py-2.5 text-[13px] font-medium text-[#111111] placeholder:text-neutral-400 border border-neutral-200/70 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#111111]/10 transition-shadow"
                />
              </div>
              <button
                onClick={() => setShowFilters((f) => !f)}
                aria-label="Filter products"
                className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-200 active:scale-90 shrink-0 cursor-pointer ${
                  showFilters || priceFilter !== "all"
                    ? "bg-[#111111] text-white border-[#111111]"
                    : "bg-white text-[#111111] border-neutral-200/70 hover:bg-neutral-50"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>

            {/* Right Desktop Nav + Wholesale + Bag */}
            <div className="flex items-center gap-2.5">
              <div className="flex items-center bg-white rounded-full p-1 border border-neutral-200/70 shadow-2xs">
                {(
                  [
                    { id: "home", label: "Home" },
                    { id: "shop", label: "Catalog" },
                    { id: "wishlist", label: "Saved" },
                  ] as { id: NavTab; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 active:scale-95 cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-[#111111] text-white shadow-xs"
                        : "text-neutral-600 hover:text-[#111111]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <button
                  onClick={() => setShowNotifications((s) => !s)}
                  aria-label="Notifications"
                  className="w-10 h-10 rounded-full bg-white border border-neutral-200/70 flex items-center justify-center shadow-2xs hover:bg-neutral-50 active:scale-90 transition-all cursor-pointer"
                >
                  <Bell className="w-[18px] h-[18px] text-[#111111]" />
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#FF6B35] ring-2 ring-white" />
                </button>

                {showNotifications && <NotificationsPopover />}
              </div>

              {user ? (
                <div className="flex items-center gap-2">
                  {isWholesale && (
                    <span className="px-2.5 py-1 rounded-full bg-[#FF6B35]/15 text-[#FF6B35] text-[10px] font-extrabold tracking-wide">
                      WHOLESALE · 20% OFF
                    </span>
                  )}
                  <button
                    onClick={logout}
                    className="flex items-center gap-1.5 px-3.5 h-10 rounded-full bg-white border border-neutral-200/70 text-xs font-bold text-[#111111] hover:bg-neutral-50 active:scale-95 transition-all cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/auth"
                  className="flex items-center gap-1.5 px-4 h-10 rounded-full bg-[#FF6B35] text-white text-xs font-bold hover:bg-[#e85d2a] active:scale-95 transition-all shadow-2xs"
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Wholesale Login</span>
                </Link>
              )}

              <button
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2 px-4 h-10 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Bag</span>
                {cartCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#FF6B35] text-white text-[10px] animate-pop-spring">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-[1280px] mx-auto px-8 py-6 pb-16">
          {showFilters && (
            <div className="mb-5 flex items-center gap-2 animate-fade-up">
              {[
                { id: "all", label: "All Devices" },
                { id: "under500", label: "Under $500" },
                { id: "topRated", label: "4.9 Rated" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setPriceFilter(opt.id as typeof priceFilter)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                    priceFilter === opt.id
                      ? "bg-[#FF6B35] text-white"
                      : "bg-white text-neutral-600 border border-neutral-200/70"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {activeTab === "wishlist" ? (
            <section className="space-y-5 animate-fade-up">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-[#111111] tracking-tight">
                  Saved Devices ({wishlistedProducts.length})
                </h2>
                <button
                  onClick={() => setActiveTab("shop")}
                  className="text-xs font-bold text-[#FF6B35] hover:underline cursor-pointer"
                >
                  Browse All →
                </button>
              </div>
              {wishlistedProducts.length === 0 ? (
                <div className="bg-white rounded-[28px] p-12 text-center text-sm text-neutral-500 border border-neutral-200/60">
                  Tap the heart icon on any Apple device to save it here.
                </div>
              ) : (
                <div className="grid grid-cols-3 lg:grid-cols-4 gap-5">
                  {wishlistedProducts.map((product, idx) => (
                    <RevealOnScroll key={product.id} delayMs={idx * 45}>
                      <ProductGridCard
                        product={product}
                        isWishlisted={true}
                        onToggleWishlist={toggleWishlist}
                      />
                    </RevealOnScroll>
                  ))}
                </div>
              )}
            </section>
          ) : (
            <>
              {/* Desktop Bento Hero + Promo Row */}
              {activeTab === "home" && featuredProduct && (
                <section className="grid grid-cols-12 gap-5 mb-7 animate-fade-up">
                  <div className="col-span-7 relative rounded-[36px] bg-[#ECECED] overflow-hidden h-[430px] shadow-xs group">
                    <Link
                      href={`/product/${featuredProduct.id}`}
                      className="block w-full h-full"
                    >
                      <img
                        src={featuredProduct.image}
                        alt={featuredProduct.name}
                        className="w-full h-full object-cover object-center animate-ken-burns"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                      <div className="absolute inset-x-0 bottom-7 px-7 flex items-end justify-between">
                        <p className="text-[54px] leading-none font-extrabold tracking-tight text-white/95">
                          {featuredProduct.badgeText ?? featuredProduct.name}
                        </p>
                        <span className="px-5 py-2.5 rounded-full bg-white text-[#111111] text-xs font-bold inline-flex items-center gap-1.5 shadow-lg group-hover:bg-[#FF6B35] group-hover:text-white transition-colors">
                          Configure <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>

                    <button
                      onClick={() => toggleWishlist(featuredProduct.id)}
                      aria-label="Toggle wishlist"
                      className="absolute top-5 left-5 w-11 h-11 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-sm hover:scale-105 active:scale-90 transition-transform cursor-pointer z-10"
                    >
                      <Heart
                        className={`w-[18px] h-[18px] transition-colors ${
                          wishlist.includes(featuredProduct.id)
                            ? "fill-red-500 text-red-500"
                            : "text-neutral-700"
                        }`}
                      />
                    </button>

                    <div className="absolute top-5 right-5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-xs flex items-center gap-1.5 shadow-sm z-10">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs font-bold text-[#111111]">
                        {featuredProduct.rating}
                      </span>
                    </div>
                  </div>

                  <div className="col-span-5 flex flex-col gap-5 h-[430px]">
                    <div className="relative overflow-hidden rounded-[32px] bg-[#0D0D0F] text-white p-7 flex-1 flex items-center justify-between shadow-md">
                      <div className="relative z-10 max-w-[58%] space-y-3.5">
                        <div className="flex items-start gap-1.5">
                          <h2 className="text-[28px] leading-[1.1] font-bold tracking-tight">
                            Save $150
                            <br />
                            with code
                          </h2>
                          <SparkleIcon className="w-4 h-4 text-white/90 mt-1 shrink-0" />
                        </div>
                        <p className="text-xs text-white/60">
                          Use <span className="text-white font-bold">APPLE150</span> on AirPods Max &amp; Pro gear.
                        </p>
                        <button
                          onClick={handleShopPromo}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#111111] text-xs font-bold hover:bg-neutral-100 active:scale-95 transition-all cursor-pointer"
                        >
                          {promoApplied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#FF6B35]" />
                              Code Active
                            </>
                          ) : (
                            "Shop Now"
                          )}
                        </button>
                      </div>

                      <div className="absolute -right-5 -bottom-4 w-[195px] h-[195px] animate-float-slow pointer-events-none">
                        <img
                          src="/images/apple/airpods-max-midnight-1.jpg"
                          alt="AirPods Max"
                          className="w-full h-full object-cover rounded-3xl opacity-95"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 h-[175px]">
                      {PRODUCTS.slice(1, 3).map((item) => (
                        <Link
                          key={item.id}
                          href={`/product/${item.id}`}
                          className="rounded-[26px] bg-white border border-neutral-200/60 p-3.5 flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 transition-all group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#111111] truncate">
                              {item.name}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#FF6B35] transition-colors shrink-0" />
                          </div>
                          <div className="h-22 rounded-2xl bg-[#ECECED] overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <span className="text-xs font-extrabold text-[#111111]">
                            From ${item.price.toFixed(0)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {/* Category Pills */}
              <section className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                  {CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide whitespace-nowrap transition-all duration-200 active:scale-95 cursor-pointer ${
                          isActive
                            ? "bg-[#111111] text-white shadow-xs scale-[1.02]"
                            : "bg-white text-neutral-600 border border-neutral-200/70 hover:text-[#111111]"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-neutral-500 font-medium shrink-0 ml-4">
                  Showing {filteredProducts.length} Apple products
                </span>
              </section>

              {/* Desktop Product Grid with Scroll Reveal */}
              <section className="grid grid-cols-3 lg:grid-cols-4 gap-5">
                {filteredProducts.map((product, idx) => (
                  <RevealOnScroll key={product.id} delayMs={(idx % 4) * 50}>
                    <ProductGridCard
                      product={product}
                      isWishlisted={wishlist.includes(product.id)}
                      onToggleWishlist={toggleWishlist}
                    />
                  </RevealOnScroll>
                ))}
              </section>
            </>
          )}
        </div>
      </div>

      {/* ==================== MOBILE-FOCUSED VIEW (< md) ==================== */}
      <div className="md:hidden relative min-h-dvh bg-[#F7F7F8] pb-28">
        {/* Sticky Mobile Navbar with APPLE MAX Text */}
        <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#F7F7F8]/90 px-5 pt-4 pb-3 flex items-center justify-between border-b border-neutral-200/40">
          <button
            onClick={() => setActiveTab("home")}
            className="flex items-center gap-2 cursor-pointer active:scale-95 transition-transform"
          >
            <div className="w-8 h-8 rounded-full bg-[#111111] flex items-center justify-center">
              <SparkleIcon className="w-3.5 h-3.5 text-[#FF6B35]" />
            </div>
            <span className="text-[17px] font-extrabold tracking-tight text-[#111111]">
              APPLE MAX
            </span>
          </button>

          <div className="flex items-center gap-1.5">
            {user ? (
              <button
                onClick={logout}
                aria-label="Sign out"
                className="w-9 h-9 rounded-full bg-white border border-neutral-200/70 flex items-center justify-center shadow-2xs active:scale-90 transition-transform cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-[#111111]" />
              </button>
            ) : (
              <Link
                href="/auth"
                className="px-3 h-8 rounded-full bg-[#FF6B35] text-white text-[10px] font-bold flex items-center gap-1 shadow-2xs active:scale-95 transition-transform"
              >
                <Briefcase className="w-3 h-3" />
                Wholesale
              </Link>
            )}

            <div className="relative">
              <button
                onClick={() => setShowNotifications((s) => !s)}
                aria-label="Notifications"
                className="w-9 h-9 rounded-full bg-white border border-neutral-200/70 flex items-center justify-center shadow-2xs active:scale-90 transition-transform cursor-pointer"
              >
                <Bell className="w-4 h-4 text-[#111111]" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FF6B35] ring-2 ring-white" />
              </button>

              {showNotifications && <NotificationsPopover />}
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              className="relative w-9 h-9 rounded-full bg-white border border-neutral-200/70 flex items-center justify-center shadow-2xs active:scale-90 transition-transform cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#111111]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#FF6B35] text-white text-[10px] font-bold flex items-center justify-center animate-pop-spring">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Search & Filter Row */}
        <div className="px-5 mt-3 flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Your needs"
              className="w-full bg-white rounded-full pl-11 pr-4 py-3 text-[13px] font-medium text-[#111111] placeholder:text-neutral-400 border border-neutral-200/60 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#111111]/10"
            />
          </div>
          <button
            onClick={() => setShowFilters((f) => !f)}
            aria-label="Filter products"
            className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-200 active:scale-90 shrink-0 cursor-pointer ${
              showFilters || priceFilter !== "all"
                ? "bg-[#111111] text-white border-[#111111]"
                : "bg-white text-[#111111] border-neutral-200/60"
            }`}
          >
            <LayoutGrid className="w-[18px] h-[18px]" />
          </button>
        </div>

        {/* Smooth Expandable Filter Toggle */}
        <div
          className={`px-5 overflow-hidden transition-all duration-300 ease-out ${
            showFilters ? "max-h-14 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"
          }`}
        >
          <div className="flex items-center gap-2">
            {[
              { id: "all", label: "All" },
              { id: "under500", label: "Under $500" },
              { id: "topRated", label: "4.9 Rated" },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setPriceFilter(opt.id as typeof priceFilter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                  priceFilter === opt.id
                    ? "bg-[#FF6B35] text-white"
                    : "bg-white text-neutral-600 border border-neutral-200/70"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "wishlist" ? (
          <section className="px-5 mt-5 space-y-4 animate-fade-up">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#111111]">
                Saved Wishlist ({wishlistedProducts.length})
              </h2>
              {isWholesale && (
                <span className="px-2.5 py-1 rounded-full bg-[#FF6B35]/15 text-[#FF6B35] text-[10px] font-bold">
                  WHOLESALE 20% OFF
                </span>
              )}
            </div>
            {wishlistedProducts.length === 0 ? (
              <div className="bg-white rounded-[24px] p-8 text-center text-xs text-neutral-500 border border-neutral-200/60">
                Tap the heart icon on any iPhone or Mac to save it here.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3.5">
                {wishlistedProducts.map((product, idx) => (
                  <RevealOnScroll key={product.id} delayMs={idx * 45}>
                    <ProductGridCard
                      product={product}
                      isWishlisted={true}
                      onToggleWishlist={toggleWishlist}
                    />
                  </RevealOnScroll>
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Mobile Promo Banner */}
            {activeTab === "home" && (
              <section className="px-5 mt-4 animate-fade-up">
                <div className="relative overflow-hidden rounded-[28px] bg-[#0D0D0F] text-white px-5 py-6 flex items-center justify-between min-h-[146px] shadow-md">
                  <div className="relative z-10 max-w-[58%] space-y-3">
                    <div className="flex items-start gap-1.5">
                      <h2 className="text-[22px] leading-[1.12] font-bold tracking-tight">
                        Save $150
                        <br />
                        with code
                      </h2>
                      <SparkleIcon className="w-4 h-4 text-white/90 mt-1 shrink-0" />
                    </div>
                    <button
                      onClick={handleShopPromo}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#111111] text-xs font-bold active:scale-95 transition-all cursor-pointer"
                    >
                      {promoApplied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#FF6B35]" />
                          Code Active
                        </>
                      ) : (
                        "Shop Now"
                      )}
                    </button>
                  </div>

                  <div className="absolute -right-4 -top-3 w-[160px] h-[160px] animate-float-slow pointer-events-none">
                    <img
                      src="/images/apple/airpods-max-midnight-1.jpg"
                      alt="AirPods Max"
                      className="w-full h-full object-cover rounded-2xl opacity-95"
                    />
                  </div>
                </div>
              </section>
            )}

            {/* Category Pills with Smooth Toggle */}
            <section className="mt-4 pl-5">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pr-5">
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-wide whitespace-nowrap transition-all duration-250 active:scale-90 cursor-pointer ${
                        isActive
                          ? "bg-[#111111] text-white shadow-xs scale-[1.03]"
                          : "bg-white text-neutral-600 border border-neutral-200/70"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Featured Hero Product Card */}
            {activeTab === "home" && featuredProduct && (
              <RevealOnScroll className="px-5 mt-4">
                <div className="relative rounded-[32px] bg-[#ECECED] overflow-hidden h-[340px] shadow-xs group">
                  <Link
                    href={`/product/${featuredProduct.id}`}
                    className="block w-full h-full"
                  >
                    <img
                      src={featuredProduct.image}
                      alt={featuredProduct.name}
                      className="w-full h-full object-cover object-center animate-ken-burns"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-12 px-4 pointer-events-none select-none">
                      <p className="text-[48px] leading-none font-extrabold tracking-tight text-white/95 truncate">
                        {featuredProduct.badgeText ?? featuredProduct.name}
                      </p>
                    </div>
                  </Link>

                  <button
                    onClick={() => toggleWishlist(featuredProduct.id)}
                    aria-label="Toggle wishlist"
                    className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-sm z-10 active:scale-90 transition-transform cursor-pointer"
                  >
                    <Heart
                      className={`w-[18px] h-[18px] transition-colors ${
                        wishlist.includes(featuredProduct.id)
                          ? "fill-red-500 text-red-500"
                          : "text-neutral-700"
                      }`}
                    />
                  </button>

                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-xs flex items-center gap-1 shadow-sm z-10">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-[#111111]">
                      {featuredProduct.rating}
                    </span>
                  </div>
                </div>
              </RevealOnScroll>
            )}

            {/* Mobile Product Grid with Scroll Reveal */}
            <section className="px-5 mt-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-[#111111] tracking-tight">
                  {activeTab === "shop" ? "All Apple Devices" : "Explore Lineup"}
                </h2>
                <span className="text-xs text-neutral-500 font-medium">
                  {filteredProducts.length} items
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                {gridProducts.map((product, idx) => (
                  <RevealOnScroll key={product.id} delayMs={(idx % 2) * 55}>
                    <ProductGridCard
                      product={product}
                      isWishlisted={wishlist.includes(product.id)}
                      onToggleWishlist={toggleWishlist}
                    />
                  </RevealOnScroll>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Centered Mobile Floating Pill Footer */}
        <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />
      </div>
    </div>
  );
}

function NotificationsPopover() {
  return (
    <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-neutral-100 p-3.5 z-40 animate-fade-up">
      <p className="text-xs font-bold text-[#111111] mb-2">Notifications</p>
      <div className="space-y-2 text-xs">
        <div className="p-2.5 rounded-xl bg-[#F7F7F8]">
          <p className="font-semibold text-[#111111]">Save $150 on Pro Gear</p>
          <p className="text-neutral-500 mt-0.5">
            Use code <span className="font-bold text-[#FF6B35]">APPLE150</span> at checkout.
          </p>
        </div>
        <div className="p-2.5 rounded-xl bg-[#F7F7F8]">
          <p className="font-semibold text-[#111111]">iPhone 6s–18 Pro Max</p>
          <p className="text-neutral-500 mt-0.5">
            All storage tiers now in stock for retail &amp; wholesale.
          </p>
        </div>
      </div>
    </div>
  );
}

function ProductGridCard({
  product,
  isWishlisted,
  onToggleWishlist,
}: {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
}) {
  const { isWholesale, getEffectivePrice } = useStore();
  return (
    <div className="bg-white rounded-[24px] p-2.5 border border-neutral-200/60 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col group">
      <div className="relative rounded-[18px] bg-[#ECECED] overflow-hidden aspect-[4/4.6]">
        <Link href={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        <button
          onClick={() => onToggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-xs active:scale-90 transition-transform cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
              isWishlisted ? "fill-red-500 text-red-500" : "text-neutral-600"
            }`}
          />
        </button>
        <div className="absolute top-2.5 right-2.5 px-2 py-1 rounded-full bg-white/90 backdrop-blur-xs flex items-center gap-1 shadow-xs">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="text-[11px] font-bold text-[#111111]">
            {product.rating}
          </span>
        </div>
      </div>

      <Link href={`/product/${product.id}`} className="px-1.5 pt-3 pb-1">
        <p className="text-[13px] font-bold text-[#111111] truncate">
          {product.name}
        </p>
        <p className="text-[10px] font-medium text-neutral-400 truncate mt-0.5">
          {product.storageOptions.map((s) => s.label).join(" · ")}
        </p>
        <div className="flex items-center justify-between mt-1.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[13px] font-extrabold text-[#111111]">
              From ${getEffectivePrice(product.price).toFixed(0)}
            </span>
            {isWholesale && (
              <span className="text-[10px] text-neutral-400 line-through">
                ${product.price.toFixed(0)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                style={{ backgroundColor: c.hex }}
                className="w-2.5 h-2.5 rounded-full border border-black/10"
              />
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
}
