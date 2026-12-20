"use client";

import { Suspense, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function JoinShopForm() {
  const params = useSearchParams();
  const [joinCode, setJoinCode] = useState("");
  const [businessId, setBusinessId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setJoinCode(params.get("join_code") || "");
    setBusinessId(params.get("business_id") || "");
  }, [params]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!joinCode.trim() || !businessId.trim()) {
      setError("Enter the shop join code and business ID. If you opened a shop QR link, these may already be filled in.");
      return;
    }
    if (!API_URL) {
      setError("NEXT_PUBLIC_API_URL is not configured.");
      return;
    }
    setSubmitting(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) throw new Error("Please log in as a customer before requesting to join.");
      const response = await fetch(`${API_URL}/api/businesses/${encodeURIComponent(businessId.trim())}/join-requests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ join_code: joinCode.trim() }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok) throw new Error(payload?.detail || payload?.message || "Could not send your join request.");
      setMessage("Request sent. Wait for the shopkeeper to approve it.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-xl p-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-medium text-blue-700">Customer account</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Join a shop</h1>
        <p className="mt-2 text-slate-600">Enter the join details shared by your shopkeeper.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="joinCode" className="mb-1 block text-sm font-medium text-slate-700">Shop join code</label>
            <input id="joinCode" value={joinCode} onChange={(e) => setJoinCode(e.target.value)} placeholder="e.g. ABC123" autoCapitalize="characters" required className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"/>
          </div>
          <div>
            <label htmlFor="businessId" className="mb-1 block text-sm font-medium text-slate-700">Business ID</label>
            <input id="businessId" value={businessId} onChange={(e) => setBusinessId(e.target.value)} placeholder="Provided in the shop QR link or by the shopkeeper" required className="w-full rounded-lg border border-slate-300 px-3 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"/>
            <p className="mt-1 text-xs text-slate-500">The current API contract requires this ID in the request URL. Ask the shopkeeper for it if it is not prefilled.</p>
          </div>
          <button type="submit" disabled={submitting} className="w-full rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50">
            {submitting ? "Sending request…" : "Join shop"}
          </button>
        </form>
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
        <p className="mt-5 text-xs leading-5 text-slate-500">Your shopkeeper must approve your request before you can access shop-related Udhaar records.</p>
      </div>
    </main>
  );
}

export default function JoinShopPage() {
  return <Suspense fallback={<main className="p-6 text-slate-600">Loading join form…</main>}><JoinShopForm /></Suspense>;
}
