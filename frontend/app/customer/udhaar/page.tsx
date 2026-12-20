"use client";

import React, { useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";

interface UdhaarEntry {
  id: string;
  description: string;
  amount: number;
  paidAmount: number;
  remainingBalance: number;
  dueDate: string;
}

const PREVIEW_CUSTOMER_INFO = {
  customerName: "Ali Ahmad",
  shopName: "Al-Madina General Store",
  shopKeeper: "Usman Tariq",
};

const PREVIEW_UDHAAR_LIST: UdhaarEntry[] = [
  {
    id: "UDH-201",
    description: "Monthly grocery & flour sack (20kg)",
    amount: 12000,
    paidAmount: 4000,
    remainingBalance: 8000,
    dueDate: "2026-12-28",
  },
  {
    id: "UDH-202",
    description: "Cooking oil & sugar pack",
    amount: 4500,
    paidAmount: 1500,
    remainingBalance: 3000,
    dueDate: "2026-12-24",
  },
  {
    id: "UDH-203",
    description: "Tea packs & biscuits",
    amount: 2200,
    paidAmount: 2200,
    remainingBalance: 0,
    dueDate: "2026-12-10",
  },
  {
    id: "UDH-204",
    description: "Rice 5kg & lentils",
    amount: 3300,
    paidAmount: 3300,
    remainingBalance: 0,
    dueDate: "2026-12-01",
  },
];

export default function CustomerUdhaarPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "due" | "paid">("all");

  const filteredEntries = PREVIEW_UDHAAR_LIST.filter((entry) => {
    if (filter === "due") return entry.remainingBalance > 0;
    if (filter === "paid") return entry.remainingBalance === 0;
    return true;
  });

  const totalAmount = filteredEntries.reduce((sum, item) => sum + item.amount, 0);
  const totalPaid = filteredEntries.reduce((sum, item) => sum + item.paidAmount, 0);
  const totalRemaining = filteredEntries.reduce(
    (sum, item) => sum + item.remainingBalance,
    0
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#1E293B]">
      {/* Reusable Sidebar */}
      <Sidebar
        role="customer"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Reusable Topbar */}
        <Topbar
          title="My Udhaar Ledger"
          subtitle={`Credit history with ${PREVIEW_CUSTOMER_INFO.shopName}`}
          userName={PREVIEW_CUSTOMER_INFO.customerName}
          role="customer"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-8 w-full space-y-6">
          {/* Connected Shop Header Card */}
          <div className="rounded-2xl bg-[#172554] text-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-[#EDE9FE] px-3 py-1 text-xs font-semibold text-[#172554] mb-2">
                Connected Shop
              </span>
              <h2 className="text-2xl font-bold">
                {PREVIEW_CUSTOMER_INFO.shopName}
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Shopkeeper: {PREVIEW_CUSTOMER_INFO.shopKeeper} • Customer:{" "}
                {PREVIEW_CUSTOMER_INFO.customerName}
              </p>
            </div>

            <div className="rounded-xl bg-white/10 px-5 py-3 text-left sm:text-right">
              <p className="text-xs text-slate-300">Total Remaining Due</p>
              <p className="text-2xl font-bold text-white">
                Rs. {totalRemaining.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  filter === "all"
                    ? "bg-[#172554] text-white"
                    : "bg-[#FFFFFF] border border-slate-200 text-slate-600 hover:bg-[#EDE9FE]"
                }`}
              >
                All ({PREVIEW_UDHAAR_LIST.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter("due")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  filter === "due"
                    ? "bg-[#2563EB] text-white"
                    : "bg-[#FFFFFF] border border-slate-200 text-slate-600 hover:bg-[#EDE9FE]"
                }`}
              >
                Due Only
              </button>
              <button
                type="button"
                onClick={() => setFilter("paid")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  filter === "paid"
                    ? "bg-emerald-600 text-white"
                    : "bg-[#FFFFFF] border border-slate-200 text-slate-600 hover:bg-[#EDE9FE]"
                }`}
              >
                Paid Only
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Total Billed: <strong className="text-[#172554]">Rs. {totalAmount.toLocaleString()}</strong> • Paid:{" "}
              <strong className="text-emerald-700">Rs. {totalPaid.toLocaleString()}</strong>
            </p>
          </div>

          {/* Customer Udhaar Table */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h3 className="text-base font-bold text-[#172554]">
                Udhaar Breakdown ({filteredEntries.length} items)
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-6">Shop</th>
                    <th className="py-3.5 px-6">Description</th>
                    <th className="py-3.5 px-6">Amount</th>
                    <th className="py-3.5 px-6">Paid Amount</th>
                    <th className="py-3.5 px-6">Remaining Balance</th>
                    <th className="py-3.5 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredEntries.map((item) => {
                    const isPaid = item.remainingBalance === 0;
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-[#EDE9FE]/30 transition"
                      >
                        <td className="py-4 px-6 font-semibold text-[#172554] whitespace-nowrap">
                          {PREVIEW_CUSTOMER_INFO.shopName}
                        </td>
                        <td className="py-4 px-6 text-slate-600">
                          {item.description}
                        </td>
                        <td className="py-4 px-6 font-medium whitespace-nowrap">
                          Rs. {item.amount.toLocaleString()}
                        </td>
                        <td className="py-4 px-6 text-emerald-700 font-medium whitespace-nowrap">
                          Rs. {item.paidAmount.toLocaleString()}
                        </td>
                        <td className="py-4 px-6 font-bold text-[#172554] whitespace-nowrap">
                          Rs. {item.remainingBalance.toLocaleString()}
                        </td>
                        <td className="py-4 px-6 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              isPaid
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-[#EDE9FE] text-[#2563EB]"
                            }`}
                          >
                            {isPaid ? "Paid" : "Due"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Preview Data Notice */}
          {/* <div className="rounded-xl bg-[#EDE9FE]/70 px-4 py-3 text-xs text-[#172554]">
            <strong>Preview Data:</strong> Showing sample Udhaar entries for{" "}
            {PREVIEW_CUSTOMER_INFO.customerName} at {PREVIEW_CUSTOMER_INFO.shopName}. Once backend APIs are ready, real records will load automatically.
          </div> */}
        </main>
      </div>
    </div>
  );
}
