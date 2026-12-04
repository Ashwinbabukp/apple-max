import React from "react";
import { StorefrontView } from "@/components/StorefrontView";
import { CartDrawer } from "@/components/CartDrawer";

export default function HomePage() {
  return (
    <main className="min-h-dvh w-full bg-[#F7F7F8]">
      <StorefrontView />
      <CartDrawer />
    </main>
  );
}
