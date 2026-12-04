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

export function StorefrontView() {
  const {
    user,
    logout,
    isWholesale,
    getEffectivePrice,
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
      <div className="hidden md:block max-w-[1280px] mx-auto px-8 py-6 pb-16">
        {/* Desktop Header */}
        <header className="flex items-center justify-between gap-6 pb-6">
          <div className="flex items-center gap-3.5 shrink-0">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-[#E5E5E7] border border-white shadow-xs">
              <img
                src="/images/avatar-jobby.jpg"
                alt="Jobby"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] font-medium text-neutral-500">
                Hello {user ? user.name : "Jobby"}
              </p>
              <h1 className="text-base font-bold text-[#111111] tracking-tight">
                Good Morning
              </h1>
            </div>
          </div>

          {/* Center Search Bar */}
          <div className="flex items-center gap-2.5 flex-1 max-w-[460px]">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Your needs (iPhone, Mac, AirPods...)"
                className="w-full bg-white rounded-full pl-11 pr-4 py-2.5 text-[13px] font-medium text-[#111111] placeholder:text-neutral-400 border border-neutral-200/70 shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#111111]/10"
              />
            </div>
            <button
              onClick={() => setShowFilters((f) => !f)}
              aria-label="Filter products"
              className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors shrink-0 cursor-pointer ${
                showFilters || priceFilter !== "all"
                  ? "bg-[#111111] text-white border-[#111111]"
                  : "bg-white text-[#111111] border-neutral-200/70 hover:bg-neutral-50"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>

          {/* Right Desktop Nav + Actions */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center bg-white rounded-full p-1 border border-neutral-200/70 shadow-2xs">
              {(["home", "shop", "profile"] as NavTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                    activeTab === tab
                      ? "bg-[#111111] text-white"
                      : "text-neutral-600 hover:text-[#111111]"
                  }`}
                >
                  {tab === "profile" ? "Wishlist" : tab}
                </button>
              ))}
            </div>

            <div className="relative">
              <button
                onClick={() => setShowNotifications((s) => !s)}
                aria-label="Notifications"
                className="w-10 h-10 rounded-full bg-white border border-neutral-200/70 flex items-center justify-center shadow-2xs hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <Bell className="w-[18px] h-[18px] text-[#111111]" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#FF6B35] ring-2 ring-white" />
              </button>

              {showNotifications && (
                <NotificationsPopover />
              )}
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
                  className="flex items-center gap-1.5 px-3.5 h-10 rounded-full bg-white border border-neutral-200/70 text-xs font-bold text-[#111111] hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <Link
                href="/auth"
                className="flex items-center gap-1.5 px-4 h-10 rounded-full bg-[#FF6B35] text-white text-xs font-bold hover:bg-[#e85d2a] transition-colors shadow-2xs"
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Wholesale Login</span>
              </Link>
            )}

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
        </header>

        {showFilters && (
          <div className="mb-5 flex items-center gap-2">
            {[
              { id: "all", label: "All Devices" },
              { id: "under500", label: "Under $500" },
              { id: "topRated", label: "4.9 Rated" },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setPriceFilter(opt.id as typeof priceFilter)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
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

        {activeTab === "profile" ? (
          <section className="space-y-6 animate-fade-up">
            <div className="bg-white rounded-[32px] p-6 border border-neutral-200/60 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src="/images/avatar-jobby.jpg"
                  alt="Jobby"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h2 className="text-lg font-bold text-[#111111]">Jobby</h2>
                  <p className="text-xs text-neutral-500">
                    Apple Retail Member · Express Delivery Enabled
                  </p>
                </div>
              </div>
              {promoApplied && (
                <span className="px-4 py-1.5 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-xs font-bold">
                  APPLE150 Active
                </span>
              )}
            </div>

            <div>
              <h3 className="text-base font-bold text-[#111111] mb-4">
                Saved Devices ({wishlistedProducts.length})
              </h3>
              <div className="grid grid-cols-3 lg:grid-cols-4 gap-5">
                {wishlistedProducts.map((product) => (
                  <ProductGridCard
                    key={product.id}
                    product={product}
                    isWishlisted={true}
                    onToggleWishlist={toggleWishlist}
                  />
                ))}
              </div>
            </div>
          </section>
        ) : (
          <>
            {/* Desktop Bento Hero + Promo Row */}
            {activeTab === "home" && featuredProduct && (
              <section className="grid grid-cols-12 gap-5 mb-7 animate-fade-up">
                {/* Left 7 Cols: Featured Apple Hero Card */}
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
                    className="absolute top-5 left-5 w-11 h-11 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer z-10"
                  >
                    <Heart
                      className={`w-[18px] h-[18px] ${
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

                {/* Right 5 Cols: Black Promo Banner + 2 Quick Apple Tiles */}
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
                        Use <span className="text-white font-bold">APPLE150</span> on AirPods Max & Pro gear.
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
                    {PRODUCTS.slice(2, 4).map((item) => (
                      <Link
                        key={item.id}
                        href={`/product/${item.id}`}
                        className="rounded-[26px] bg-white border border-neutral-200/60 p-3.5 flex flex-col justify-between hover:shadow-md transition-all group"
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
                          ${item.price.toFixed(2)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Category Pills */}
            <section className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#111111] text-white shadow-xs"
                          : "bg-white text-neutral-600 border border-neutral-200/70 hover:text-[#111111]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs text-neutral-500 font-medium">
                Showing {filteredProducts.length} Apple products
              </span>
            </section>

            {/* Desktop Product Grid */}
            <section className="grid grid-cols-3 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <ProductGridCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
            </section>
          </>
        )}
      </div>

      {/* ==================== MOBILE-FOCUSED VIEW (< md) ==================== */}
      <div className="md:hidden relative min-h-dvh bg-[#F7F7F8] pb-28">
        {/* Top Header */}
        <header className="px-5 pt-6 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-[#E5E5E7] border border-white shadow-xs shrink-0">
              <img
                src="/images/avatar-jobby.jpg"
                alt="Jobby"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-[11px] font-medium text-neutral-500 leading-tight">
                Hello {user ? user.name : "Jobby"}
              </p>
              <h1 className="text-[16px] font-bold text-[#111111] tracking-tight leading-tight">
                Good Morning
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {user ? (
              <button
                onClick={logout}
                aria-label="Sign out"
                className="w-9 h-9 rounded-full bg-white border border-neutral-200/70 flex items-center justify-center shadow-2xs cursor-pointer"
              >
                <LogOut className="w-4 h-4 text-[#111111]" />
              </button>
            ) : (
              <Link
                href="/auth"
                className="px-3 h-8 rounded-full bg-[#FF6B35] text-white text-[10px] font-bold flex items-center gap-1 shadow-2xs"
              >
                <Briefcase className="w-3 h-3" />
                Wholesale
              </Link>
            )}
            <div className="relative">
              <button
                onClick={() => setShowNotifications((s) => !s)}
                aria-label="Notifications"
                className="w-10 h-10 rounded-full bg-white border border-neutral-200/70 flex items-center justify-center shadow-2xs cursor-pointer"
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
                  className="flex items-center gap-1.5 px-3.5 h-10 rounded-full bg-white border border-neutral-200/70 text-xs font-bold text-[#111111] hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <Link
                href="/auth"
                className="flex items-center gap-1.5 px-4 h-10 rounded-full bg-[#FF6B35] text-white text-xs font-bold hover:bg-[#e85d2a] transition-colors shadow-2xs"
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Wholesale Login</span>
              </Link>
            )}

            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              className="relative w-10 h-10 rounded-full bg-white border border-neutral-200/70 flex items-center justify-center shadow-2xs cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px] text-[#111111]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF6B35] text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Search & Filter Row */}
        <div className="px-5 mt-2 flex items-center gap-2.5">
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
            className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors shrink-0 cursor-pointer ${
              showFilters || priceFilter !== "all"
                ? "bg-[#111111] text-white border-[#111111]"
                : "bg-white text-[#111111] border-neutral-200/60"
            }`}
          >
            <LayoutGrid className="w-[18px] h-[18px]" />
          </button>
        </div>

        {showFilters && (
          <div className="px-5 mt-3 flex items-center gap-2">
            {[
              { id: "all", label: "All" },
              { id: "under500", label: "Under $500" },
              { id: "topRated", label: "4.9 Rated" },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setPriceFilter(opt.id as typeof priceFilter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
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

        {activeTab === "profile" ? (
          <section className="px-5 mt-5 space-y-5">
            <div className="bg-white rounded-[28px] p-5 border border-neutral-200/60 flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/avatar-jobby.jpg"
                  alt="Jobby"
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <h2 className="text-base font-bold text-[#111111]">
                    {user ? user.name : "Retail Guest"}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    {user ? user.email : "No login required for retail"}
                  </p>
                </div>
              </div>
              {user ? (
                <button
                  onClick={logout}
                  className="px-3.5 py-1.5 rounded-full bg-neutral-100 text-xs font-bold text-[#111111] cursor-pointer"
                >
                  Sign Out
                </button>
              ) : (
                <Link
                  href="/auth"
                  className="px-4 py-2 rounded-full bg-[#FF6B35] text-white text-xs font-bold"
                >
                  Wholesale Login
                </Link>
              )}
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#111111] mb-3">
                Saved Wishlist ({wishlistedProducts.length})
              </h3>
              <div className="grid grid-cols-2 gap-3.5">
                {wishlistedProducts.map((product) => (
                  <ProductGridCard
                    key={product.id}
                    product={product}
                    isWishlisted={true}
                    onToggleWishlist={toggleWishlist}
                  />
                ))}
              </div>
            </div>
          </section>
        ) : (
          <>
            {/* Mobile Promo Banner */}
            {activeTab === "home" && (
              <section className="px-5 mt-4">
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

            {/* Category Pills */}
            <section className="mt-4 pl-5">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pr-5">
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#111111] text-white shadow-xs"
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
              <section className="px-5 mt-4">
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
                    className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-sm z-10 cursor-pointer"
                  >
                    <Heart
                      className={`w-[18px] h-[18px] ${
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
              </section>
            )}

            {/* Mobile Product Grid */}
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
                {gridProducts.map((product) => (
                  <ProductGridCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={toggleWishlist}
                  />
                ))}
              </div>
            </section>
          </>
        )}

        <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />
      </div>
    </div>
  );
}

function NotificationsPopover() {
  return (
    <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-neutral-100 p-3.5 z-40">
      <p className="text-xs font-bold text-[#111111] mb-2">Notifications</p>
      <div className="space-y-2 text-xs">
        <div className="p-2.5 rounded-xl bg-[#F7F7F8]">
          <p className="font-semibold text-[#111111]">Save $150 on Pro Gear</p>
          <p className="text-neutral-500 mt-0.5">
            Use code <span className="font-bold text-[#FF6B35]">APPLE150</span> at checkout.
          </p>
        </div>
        <div className="p-2.5 rounded-xl bg-[#F7F7F8]">
          <p className="font-semibold text-[#111111]">AirPods Max USB-C</p>
          <p className="text-neutral-500 mt-0.5">
            All 4 finishes now in stock for express pickup.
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
    <div className="bg-white rounded-[24px] p-2.5 border border-neutral-200/60 shadow-2xs hover:shadow-md transition-all flex flex-col group">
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
          className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-xs cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 ${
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
