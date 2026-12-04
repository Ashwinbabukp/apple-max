"use client";

import React from "react";

interface OnboardingViewProps {
  onStart: () => void;
}

export function SparkleIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 0C16.8 9.2 22.8 15.2 32 16C22.8 16.8 16.8 22.8 16 32C15.2 22.8 9.2 16.8 0 16C9.2 15.2 15.2 9.2 16 0Z" />
    </svg>
  );
}

export function OnboardingView({ onStart }: OnboardingViewProps) {
  return (
    <>
      {/* MOBILE-FOCUSED VIEW (< md): Exact 1:1 design from reference */}
      <div className="md:hidden relative w-full min-h-dvh overflow-hidden bg-[#0D0D0F] flex flex-col justify-end">
        <img
          src="/images/apple/hero-iphone-pro.jpg"
          alt="iPhone Pro — Pro Never Stops"
          className="absolute inset-0 w-full h-full object-cover object-center animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />

        <div className="relative z-10 px-6 pb-9 pt-12 flex flex-col gap-6 animate-fade-up">
          <div className="space-y-2">
            <SparkleIcon className="w-9 h-9 text-white mb-2" />
            <h1 className="text-[48px] leading-[1.02] font-extrabold tracking-tight text-white">
              Pro
              <br />
              Never
              <br />
              Stops
            </h1>
          </div>

          <button
            onClick={onStart}
            className="w-full py-4 rounded-full bg-white text-[#111111] text-[15px] font-bold tracking-tight shadow-lg hover:bg-neutral-100 active:scale-[0.98] transition-all cursor-pointer"
          >
            Let&apos;s Start
          </button>
        </div>
      </div>

      {/* PC / DESKTOP VIEW (md+): Dedicated full-width Apple Retail Hero */}
      <div className="hidden md:flex min-h-dvh w-full items-center justify-center p-6 lg:p-10 bg-[#F2F2F4]">
        <div className="w-full max-w-[1200px] min-h-[680px] rounded-[40px] bg-[#0D0D0F] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.18)] grid grid-cols-12 relative">
          {/* Left Typography & CTA */}
          <div className="col-span-6 p-12 lg:p-16 flex flex-col justify-between z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white">
                <SparkleIcon className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-white/70">
                Apple Retail Store
              </span>
            </div>

            <div className="space-y-6 my-auto">
              <SparkleIcon className="w-10 h-10 text-white" />
              <h1 className="text-[64px] lg:text-[76px] leading-[0.98] font-extrabold tracking-tight text-white">
                Pro
                <br />
                Never
                <br />
                Stops
              </h1>
              <p className="text-base text-white/70 max-w-[380px] leading-relaxed">
                Explore the latest iPhone Pro, MacBook Pro with M4 silicon, and
                lossless AirPods Max in one minimalist storefront.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={onStart}
                className="px-10 py-4 rounded-full bg-white text-[#111111] text-[15px] font-bold tracking-tight shadow-xl hover:bg-neutral-100 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                Let&apos;s Start
              </button>
              <span className="text-xs font-medium text-white/50">
                Free Express Delivery · Trade-In Ready
              </span>
            </div>
          </div>

          {/* Right Animated Apple Showcase */}
          <div className="col-span-6 relative overflow-hidden bg-[#141417]">
            <img
              src="/images/apple/hero-iphone-pro.jpg"
              alt="iPhone Pro Showcase"
              className="absolute inset-0 w-full h-full object-cover object-center animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F] via-transparent to-transparent" />
            <div className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-4 flex items-center gap-3.5 text-white shadow-2xl">
              <img
                src="/images/apple/airpods-max-midnight-1.jpg"
                alt="AirPods Max"
                className="w-14 h-14 rounded-2xl object-cover"
              />
              <div>
                <p className="text-xs font-bold">New Arrivals</p>
                <p className="text-[11px] text-white/70">
                  iPhone Pro · AirPods Max
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
