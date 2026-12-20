"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type UserRole = "shopkeeper" | "customer";

export default function SignupPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("shopkeeper");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (!trimmedName) {
      setError("Please enter your full name.");
      return;
    }
    if (trimmedName.split(/\s+/).length < 2) {
      setError("Please enter your complete full name (first and last name).");
      return;
    }
    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError("Please enter a valid email address (e.g. name@example.com).");
      return;
    }
    if (!password) {
      setError("Please create a password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));

      if (role === "customer") {
        router.push("/customer/dashboard");
      } else {
        router.push("/shop/dashboard");
      }
    } catch {
      setError("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4 py-12 text-[#1E293B]">
      <div className="w-full max-w-lg min-h-[650px] flex flex-col justify-between bg-[#FFFFFF] rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="bg-[#172554] px-8 py-7 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#EDE9FE] text-[#172554] font-bold text-xl mb-3">
            DU
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Digital Udhaar
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Create your account to get started
          </p>
        </div>

        <div className="p-8">
          <h2 className="text-xl font-semibold text-[#172554] text-center mb-6">
            Create Account
          </h2>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSignup} noValidate className="space-y-7">
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-[#1E293B] mb-1.5"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Full Name"
                className="w-full rounded-lg border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#1E293B] placeholder-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition"
              />
            </div>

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
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Email ID"
                className="w-full rounded-lg border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#1E293B] placeholder-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition"
              />
            </div>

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
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                placeholder="At least 6 characters"
                className="w-full rounded-lg border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#1E293B] placeholder-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1E293B] mb-2">
                Select Your Role
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("shopkeeper")}
                  className={`rounded-xl border p-3.5 text-left transition cursor-pointer ${
                    role === "shopkeeper"
                      ? "border-[#2563EB] bg-[#EDE9FE] text-[#172554] ring-2 ring-[#2563EB]/20"
                      : "border-slate-200 bg-[#FFFFFF] text-[#1E293B] hover:border-slate-300"
                  }`}
                >
                  <div className="text-sm font-semibold">Shopkeeper</div>
                  <div className="text-xs text-slate-600 mt-0.7">
                    
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setRole("customer")}
                  className={`rounded-xl border p-3.5 text-left transition cursor-pointer ${
                    role === "customer"
                      ? "border-[#2563EB] bg-[#EDE9FE] text-[#172554] ring-2 ring-[#2563EB]/20"
                      : "border-slate-200 bg-[#FFFFFF] text-[#1E293B] hover:border-slate-300"
                  }`}
                >
                  <div className="text-sm font-semibold">Customer</div>
                  <div className="text-xs text-slate-600 mt-0.7">
                    
                  </div>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#2563EB] hover:bg-[#172554] disabled:opacity-60 text-white font-semibold py-2.5 px-4 text-sm shadow-sm transition duration-200 cursor-pointer"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#2563EB] hover:text-[#172554] underline underline-offset-2"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
