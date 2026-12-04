"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Building2,
  FileBadge2,
  CheckCircle2,
  ArrowRight,
  Briefcase,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

type AuthMode = "login" | "signup" | "forgot";

export default function WholesaleAuthPage() {
  const router = useRouter();
  const { login } = useStore();

  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [taxId, setTaxId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError("");
    setResetSent(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid business email address.");
      return;
    }

    if (mode === "forgot") {
      if (password && password.length < 6) {
        setError("New password must be at least 6 characters.");
        return;
      }
      setResetSent(true);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (mode === "signup") {
      if (!name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (!companyName.trim()) {
        setError("Please enter your store or company name.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    login(
      email.trim(),
      mode === "signup" ? name.trim() : undefined,
      "wholesale",
      companyName.trim() || undefined
    );
    router.push("/");
  };

  return (
    <main className="min-h-dvh w-full bg-[#F7F7F8] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[450px]">
        {/* Top Back Button */}
        <div className="flex items-center justify-between mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-neutral-200/70 text-xs font-bold text-[#111111] shadow-2xs hover:bg-neutral-50 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Store
          </Link>

          <div className="flex items-center gap-1.5 text-xs font-bold text-[#111111]">
            <Briefcase className="w-4 h-4 text-[#FF6B35]" />
            <span>Wholesale Sellers</span>
          </div>
        </div>

        {/* Wholesale Auth Card */}
        <div className="bg-white rounded-[36px] p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)] border border-neutral-200/60 animate-fade-up">
          {/* Mode Tabs (Login / Sign Up) */}
          {mode !== "forgot" && (
            <div className="grid grid-cols-2 gap-1.5 bg-[#F7F7F8] p-1.5 rounded-full mb-6">
              <button
                type="button"
                onClick={() => switchMode("login")}
                className={`py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  mode === "login"
                    ? "bg-[#111111] text-white shadow-xs"
                    : "text-neutral-500 hover:text-[#111111]"
                }`}
              >
                Seller Login
              </button>
              <button
                type="button"
                onClick={() => switchMode("signup")}
                className={`py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  mode === "signup"
                    ? "bg-[#111111] text-white shadow-xs"
                    : "text-neutral-500 hover:text-[#111111]"
                }`}
              >
                Partner Sign Up
              </button>
            </div>
          )}

          {/* Heading */}
          <div className="mb-5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] text-[10px] font-bold uppercase tracking-wider mb-2">
              20% B2B Partner Pricing
            </span>
            <h1 className="text-2xl font-extrabold text-[#111111] tracking-tight">
              {mode === "forgot"
                ? "Reset Seller Password"
                : mode === "login"
                ? "Wholesale Seller Portal"
                : "Register Wholesale Store"}
            </h1>
            <p className="text-xs text-neutral-500 mt-1">
              {mode === "forgot"
                ? "Enter your business email to receive a reset link or set a new password."
                : "Exclusive login for wholesale sellers. Retail customers can shop directly without signing in."}
            </p>
          </div>

          {resetSent ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#FF6B35]/15 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7 text-[#FF6B35]" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#111111]">
                  Reset Instructions Sent
                </h2>
                <p className="text-xs text-neutral-500 mt-1 max-w-[280px] mx-auto">
                  We&apos;ve sent a recovery link to{" "}
                  <span className="font-semibold text-[#111111]">{email}</span>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="w-full py-3.5 rounded-full bg-[#111111] text-white text-xs font-bold hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Back to Seller Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === "signup" && (
                <>
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-500 mb-1.5 pl-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jobby Appleseed"
                        className="w-full bg-[#F7F7F8] rounded-full pl-11 pr-4 py-3 text-xs font-medium text-[#111111] placeholder:text-neutral-400 border border-neutral-200/60 focus:outline-none focus:ring-2 focus:ring-[#111111]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-500 mb-1.5 pl-1">
                      Company / Store Name
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Apex Mobile Distribution"
                        className="w-full bg-[#F7F7F8] rounded-full pl-11 pr-4 py-3 text-xs font-medium text-[#111111] placeholder:text-neutral-400 border border-neutral-200/60 focus:outline-none focus:ring-2 focus:ring-[#111111]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-500 mb-1.5 pl-1">
                      Business Tax / GST ID (Optional)
                    </label>
                    <div className="relative">
                      <FileBadge2 className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={taxId}
                        onChange={(e) => setTaxId(e.target.value)}
                        placeholder="GSTIN / EIN"
                        className="w-full bg-[#F7F7F8] rounded-full pl-11 pr-4 py-3 text-xs font-medium text-[#111111] placeholder:text-neutral-400 border border-neutral-200/60 focus:outline-none focus:ring-2 focus:ring-[#111111]/10"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-[11px] font-semibold text-neutral-500 mb-1.5 pl-1">
                  Business Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seller@company.com"
                    className="w-full bg-[#F7F7F8] rounded-full pl-11 pr-4 py-3 text-xs font-medium text-[#111111] placeholder:text-neutral-400 border border-neutral-200/60 focus:outline-none focus:ring-2 focus:ring-[#111111]/10"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5 px-1">
                  <label className="text-[11px] font-semibold text-neutral-500">
                    {mode === "forgot" ? "New Password (Optional)" : "Password"}
                  </label>
                  {mode === "login" && (
                    <button
                      type="button"
                      onClick={() => switchMode("forgot")}
                      className="text-[11px] font-bold text-[#FF6B35] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-[#F7F7F8] rounded-full pl-11 pr-11 py-3 text-xs font-medium text-[#111111] placeholder:text-neutral-400 border border-neutral-200/60 focus:outline-none focus:ring-2 focus:ring-[#111111]/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {mode === "signup" && (
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-500 mb-1.5 pl-1">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm password"
                      className="w-full bg-[#F7F7F8] rounded-full pl-11 pr-11 py-3 text-xs font-medium text-[#111111] placeholder:text-neutral-400 border border-neutral-200/60 focus:outline-none focus:ring-2 focus:ring-[#111111]/10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#111111] transition-colors cursor-pointer"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <p className="text-xs font-medium text-red-500 px-2">{error}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#FF6B35] hover:bg-[#e85d2a] text-white text-xs font-bold tracking-wide active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer mt-2"
              >
                <span>
                  {mode === "forgot"
                    ? "Send Reset Link"
                    : mode === "login"
                    ? "Sign In as Wholesale Seller"
                    : "Register Wholesale Partner"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {mode === "forgot" && (
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className="w-full py-2 text-xs font-bold text-neutral-500 hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Back to Seller Login
                </button>
              )}
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
