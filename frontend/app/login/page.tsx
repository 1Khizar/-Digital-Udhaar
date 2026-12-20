"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfoMessage("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      // TEMPORARY PREVIEW MODE:
      // Backend APIs aur Supabase keys milne ke baad yahan real login lagega.
      await new Promise((resolve) => setTimeout(resolve, 600));

      if (email.toLowerCase().includes("customer")) {
        router.push("/customer/dashboard");
      } else {
        router.push("/shop/dashboard");
      }
    } catch {
      setError("Login failed. Please check your credentials and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setError("");
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter your email address first to reset your password.");
      return;
    }
    setInfoMessage(
      `Password reset link preview: Once Supabase Auth is connected, a reset email will be sent to ${email}.`
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4 py-12 text-[#1E293B]">
      <div className="w-full max-w-lg min-h-[650px] flex flex-col justify-between bg-[#FFFFFF] rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        {/* Top Navy Header */}
        <div className="bg-[#172554] px-8 py-7 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#EDE9FE] text-[#172554] font-bold text-xl mb-3">
            DU
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Digital Udhaar
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Sign in to manage your shop credit &amp; payments
          </p>
        </div>

        {/* Form Body */}
        <div className="p-8">
          <h2 className="text-xl font-semibold text-[#172554] text-center mb-6">
            Welcome Back
          </h2>

          {/* Error Alert */}
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Forgot Password Info Message */}
          {infoMessage && (
            <div
              role="status"
              className="mb-5 rounded-lg bg-[#EDE9FE] border border-[#2563EB]/30 px-4 py-3 text-sm text-[#172554]"
            >
              {infoMessage}
            </div>
          )}

          <form onSubmit={handleLogin} noValidate className="space-y-7">
            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[#1E293B] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email ID"
                className="w-full rounded-lg border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#1E293B] placeholder-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition"
              />
            </div>

            {/* Password Input + Forgot Password Right Side Below Box */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-[#1E293B] mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#1E293B] placeholder-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition"
              />
              <div className="mt-1.5 flex justify-end">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-xs font-semibold text-[#2563EB] hover:text-[#172554] underline underline-offset-2 cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#2563EB] hover:bg-[#172554] disabled:opacity-60 text-white font-semibold py-2.5 px-4 text-sm shadow-sm transition duration-200 cursor-pointer"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

{/*           
          <div className="mt-5 rounded-lg bg-[#EDE9FE]/70 px-3.5 py-2.5 text-xs text-[#172554]">
            <strong>Preview Mode:</strong> Use any email to test Shopkeeper login, or include{" "}
            <code className="font-mono font-semibold">customer</code> (e.g.,{" "}
            <code className="font-mono">customer@test.com</code>) for Customer login.
          </div> */}

          {/* Link to Signup */}
          <p className="mt-6 text-center text-sm text-slate-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-semibold text-[#2563EB] hover:text-[#172554] underline underline-offset-2"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
