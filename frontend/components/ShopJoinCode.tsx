"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

type Props = {
  businessId: string;
  joinCode: string;
};

export default function ShopJoinCode({ businessId, joinCode }: Props) {
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function generate() {
      try {
        // QR contains only the join URL and identifiers needed to open the join form.
        const url = new URL("/customer/join-shop", window.location.origin);
        url.searchParams.set("business_id", businessId);
        url.searchParams.set("join_code", joinCode);
        const image = await QRCode.toDataURL(url.toString(), {
          width: 280,
          margin: 2,
          errorCorrectionLevel: "M",
        });
        if (!cancelled) setQrDataUrl(image);
      } catch {
        if (!cancelled) setError("Could not generate the QR code.");
      }
    }
    if (businessId && joinCode) generate();
    return () => { cancelled = true; };
  }, [businessId, joinCode]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(joinCode);
      setError("");
    } catch {
      setError("Copy was unavailable. You can select and copy the code manually.");
    }
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Shop join code</h2>
      <p className="mt-1 text-sm text-slate-600">Share this code or QR with customers who want to connect.</p>
      <div className="mt-4 flex flex-col items-center gap-3">
        {qrDataUrl ? <img src={qrDataUrl} alt="QR code for joining this shop" className="h-56 w-56 rounded-lg border border-slate-100 p-2"/> : <div className="flex h-56 w-56 items-center justify-center rounded-lg bg-slate-50 text-sm text-slate-500">{error || "Preparing QR code…"}</div>}
        <div className="flex items-center gap-3">
          <span className="rounded-lg bg-slate-100 px-4 py-2 font-mono text-xl font-bold tracking-widest text-slate-900">{joinCode || "—"}</span>
          <button type="button" onClick={copyCode} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Copy code</button>
        </div>
      </div>
      {error && <p role="status" className="mt-3 text-xs text-amber-700">{error}</p>}
      <p className="mt-3 text-xs text-slate-500">The QR code contains a join-page link, business ID and join code only. It does not contain balances or transaction details.</p>
    </section>
  );
}
