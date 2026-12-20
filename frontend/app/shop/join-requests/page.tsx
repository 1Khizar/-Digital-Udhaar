"use client";

import { useCallback, useEffect, useState } from "react";
import JoinRequestList from "@/components/JoinRequestList";
import { supabase } from "@/lib/supabase";

type JoinRequest = {
  id: string;
  customer_id?: string;
  customer_name?: string | null;
  full_name?: string | null;
  phone?: string | null;
  status?: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_URL) throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error("Please log in again.");
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${session.access_token}`,
      ...init.headers,
    },
    cache: "no-store",
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) throw new Error(payload?.detail || payload?.message || "The request failed.");
  return payload as T;
}

function getRows(payload: unknown): JoinRequest[] {
  if (Array.isArray(payload)) return payload as JoinRequest[];
  if (payload && typeof payload === "object") {
    const obj = payload as Record<string, unknown>;
    for (const key of ["requests", "join_requests", "items", "data"]) {
      if (Array.isArray(obj[key])) return obj[key] as JoinRequest[];
    }
  }
  return [];
}

export default function JoinRequestsPage() {
  const [businessId, setBusinessId] = useState("");
  const [requests, setRequests] = useState<JoinRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadRequests = useCallback(async () => {
    setError("");
    const shop = await apiRequest<{ id?: string; business_id?: string }>("/api/businesses/current");
    const id = shop.business_id || shop.id;
    if (!id) throw new Error("The current-shop response did not include an id.");
    setBusinessId(id);
    const payload = await apiRequest<unknown>(`/api/businesses/${encodeURIComponent(id)}/join-requests`);
    setRequests(getRows(payload).filter((item) => !item.status || item.status === "pending"));
  }, []);

  useEffect(() => {
    loadRequests()
      .catch((e) => setError(e instanceof Error ? e.message : "Could not load requests."))
      .finally(() => setLoading(false));
  }, [loadRequests]);

  async function updateRequest(requestId: string, status: "active" | "rejected") {
    setBusyId(requestId);
    setError("");
    setNotice("");
    try {
      await apiRequest(`/api/join-requests/${encodeURIComponent(requestId)}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setNotice(status === "active" ? "Customer approved. They can now access their own Udhaar records." : "Join request rejected.");
      await loadRequests();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not update this request.");
    } finally {
      setBusyId("");
    }
  }

  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mb-6">
        <p className="text-sm font-medium text-blue-700">Shop management</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Join requests</h1>
        <p className="mt-2 text-slate-600">Review customers who want to connect to your shop.</p>
      </div>

      {error && <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {notice && <div role="status" className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</div>}
      {loading ? <p className="rounded-xl border bg-white p-6 text-slate-600">Loading requests…</p> : (
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b p-4">
            <h2 className="font-semibold text-slate-900">Pending requests <span className="ml-1 text-slate-500">({requests.length})</span></h2>
          </div>
          <JoinRequestList
            requests={requests}
            busyId={busyId}
            onApprove={(requestId) => updateRequest(requestId, "active")}
            onReject={(requestId) => updateRequest(requestId, "rejected")}
          />
        </section>
      )}
      {businessId && <p className="mt-4 text-xs text-slate-400">Shop ID: {businessId}</p>}
    </main>
  );
}
