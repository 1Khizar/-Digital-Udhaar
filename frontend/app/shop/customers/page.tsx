"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Customer = {
  id: string;
  full_name?: string | null;
  name?: string | null;
  phone?: string | null;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function apiRequest<T>(path: string): Promise<T> {
  if (!API_URL) throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error("Please log in again.");

  const response = await fetch(`${API_URL}${path}`, {
    headers: { Authorization: `Bearer ${session.access_token}` },
    cache: "no-store",
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) throw new Error(payload?.detail || payload?.message || "Could not load customers.");
  return payload as T;
}

function getRows(payload: unknown): Customer[] {
  if ( Array.isArray(payload) ) return payload as Customer[];
  if (payload && typeof payload === "object") {
    const obj = payload as Record<string, unknown>;
    for (const key of ["customers", "items", "data"]) {
      if (Array.isArray(obj[key])) return obj[key] as Customer[];
    }
  }
  return [];
}

export default function ShopCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [businessId, setBusinessId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setError("");
        // The PDF specifies /businesses/current for the shopkeeper's shop.
        const shop = await apiRequest<{ id?: string; business_id?: string }>("/api/businesses/current");
        const id = shop.business_id || shop.id;
        if (!id) throw new Error("The current-shop response did not include an id.");
        const rows = await apiRequest<unknown>(`/api/businesses/${encodeURIComponent(id)}/customers`);
        if (active) {
          setBusinessId(id);
          setCustomers(getRows(rows));
        }
      } catch (e) {
        if (active) setError(e instanceof Error ? e.message : "Something went wrong.");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mb-6">
        <p className="text-sm font-medium text-blue-700">Shop management</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Customers</h1>
        <p className="mt-2 text-slate-600">Customers who have been approved to connect with your shop.</p>
      </div>

      {error && <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {loading ? (
        <p className="rounded-xl border bg-white p-6 text-slate-600">Loading customers…</p>
      ) : (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="font-semibold text-slate-900">Active customers</h2>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">{customers.length} total</span>
          </div>
          {customers.length === 0 ? (
            <p className="p-8 text-center text-slate-500">No active customers yet. Share your shop join code to get started.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {customers.map((customer) => (
                <div key={customer.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
                  <div>
                    <p className="font-medium text-slate-900">{customer.full_name || customer.name || "Unnamed customer"}</p>
                    <p className="text-sm text-slate-500">{customer.phone || "Phone number not provided"}</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Active</span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
      {businessId && <p className="mt-4 text-xs text-slate-400">Shop ID: {businessId}</p>}
    </main>
  );
}
