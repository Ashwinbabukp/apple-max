"use client";

import React from "react";
import { Home, Store, User } from "lucide-react";

export type NavTab = "home" | "shop" | "profile";

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30">
      <nav
        aria-label="Primary navigation"
        className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-2.5 py-2 rounded-full shadow-[0_12px_36px_rgba(0,0,0,0.14)] border border-neutral-200/70"
      >
        <button
          onClick={() => onSelectTab("home")}
          aria-label="Home"
          className={`w-11 h-11 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            activeTab === "home"
              ? "bg-[#111111] text-white shadow-sm"
              : "text-neutral-500 hover:text-[#111111] hover:bg-neutral-100"
          }`}
        >
          <Home className="w-[18px] h-[18px]" strokeWidth={2.2} />
        </button>
        <button
          onClick={() => onSelectTab("shop")}
          aria-label="Catalog"
          className={`w-11 h-11 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            activeTab === "shop"
              ? "bg-[#111111] text-white shadow-sm"
              : "text-neutral-500 hover:text-[#111111] hover:bg-neutral-100"
          }`}
        >
          <Store className="w-[18px] h-[18px]" strokeWidth={2.2} />
        </button>
        <button
          onClick={() => onSelectTab("profile")}
          aria-label="Profile"
          className={`w-11 h-11 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            activeTab === "profile"
              ? "bg-[#111111] text-white shadow-sm"
              : "text-neutral-500 hover:text-[#111111] hover:bg-neutral-100"
          }`}
        >
          <User className="w-[18px] h-[18px]" strokeWidth={2.2} />
        </button>
      </nav>
    </div>
  );
}
