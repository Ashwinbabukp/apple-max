"use client";

import React from "react";
import { Home, Store, Heart } from "lucide-react";

export type NavTab = "home" | "shop" | "wishlist";

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const TABS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "shop", label: "Catalog", icon: Store },
  { id: "wishlist", label: "Saved", icon: Heart },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  const activeIndex = Math.max(
    0,
    TABS.findIndex((t) => t.id === activeTab)
  );

  return (
    <div className="fixed bottom-5 inset-x-0 z-30 flex justify-center pointer-events-none px-4">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto relative grid grid-cols-3 items-center bg-white/95 backdrop-blur-md p-1.5 rounded-full shadow-[0_12px_36px_rgba(0,0,0,0.14)] border border-neutral-200/70"
      >
        {/* Smooth sliding active pill */}
        <span
          aria-hidden="true"
          style={{
            transform: `translateX(${activeIndex * 100}%)`,
          }}
          className="absolute top-1.5 left-1.5 w-11 h-11 rounded-full bg-[#111111] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        />

        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onSelectTab(id)}
              aria-label={label}
              className={`relative z-10 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer ${
                isActive
                  ? "text-white scale-105"
                  : "text-neutral-500 hover:text-[#111111]"
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={2.2} />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
