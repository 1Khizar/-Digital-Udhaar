"use client";

import React, { useState } from "react";
import Link from "next/link";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";
import StatCard from "../../../components/StatCard";

interface CustomerUdhaarRecord {
  id: string;
  description: string;
  amount: number;
  paidAmount: number;
  remainingBalance: number;
  date: string;
}

const PREVIEW_CUSTOMER = {
  customerName: "Ali Ahmad",
  connectedShop: "Al-Madina General Store",
  shopOwner: "Usman Tariq",
  totalDue: 11000,
  totalRecords: 3,
};

const PREVIEW_RECENT_UDHAAR: CustomerUdhaarRecord[] = [
  {
    id: "UDH-201",
    description: "Monthly grocery & flour sack (20kg)",
    amount: 12000,
    paidAmount: 4000,
    remainingBalance: 8000,
    date: "2026-12-10",
  },
  {
    id: "UDH-202",
    description: "Cooking oil & sugar pack",
    amount: 4500,
    paidAmount: 1500,
    remainingBalance: 3000,
    date: "2026-12-15",
  },
  {
    id: "UDH-203",
    description: "Tea packs & biscuits",
    amount: 2200,
    paidAmount: 2200,
    remainingBalance: 0,
    date: "2026-12-02",
  },
];

export default function CustomerDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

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
          title="Customer Dashboard"
          subtitle="Track your connected shop & pending Udhaar"
          userName={PREVIEW_CUSTOMER.customerName}
          role="customer"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-8 w-full space-y-8">
          {/* Connected Shop Banner */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-[#EDE9FE] px-3 py-1 text-xs font-semibold text-[#172554] mb-2">
                Connected Shop
              </span>
              <h2 className="text-2xl font-bold text-[#172554]">
                {PREVIEW_CUSTOMER.connectedShop}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Shopkeeper: {PREVIEW_CUSTOMER.shopOwner} • Welcome back,{" "}
                {PREVIEW_CUSTOMER.customerName}
              </p>
            </div>

            <Link
              href="/customer/udhaar"
              className="inline-flex items-center justify-center rounded-xl bg-[#2563EB] hover:bg-[#172554] text-white text-sm font-semibold px-5 py-2.5 shadow-sm transition"
            >
              View Full Udhaar Ledger
            </Link>
          </div>

          {/* Stat Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard
              title="Connected Shop"
              value={PREVIEW_CUSTOMER.connectedShop}
              subtitle="Your active Udhaar store"
              badgeText="Verified"
            />
            <StatCard
              title="Total Due"
              value={`Rs. ${PREVIEW_CUSTOMER.totalDue.toLocaleString()}`}
              subtitle="Remaining balance payable to shop"
              badgeText="Due"
              highlight
            />
            <StatCard
              title="Udhaar Records"
              value={PREVIEW_CUSTOMER.totalRecords}
              subtitle="Total recorded credit entries"
              badgeText="History"
            />
          </div>

          {/* Recent Udhaar Records Table */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#172554]">
                  Recent Udhaar Records
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Your latest credit items at {PREVIEW_CUSTOMER.connectedShop}
                </p>
              </div>
              <Link
                href="/customer/udhaar"
                className="text-sm font-semibold text-[#2563EB] hover:text-[#172554] underline underline-offset-2"
              >
                View all →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-6">Description</th>
                    <th className="py-3.5 px-6">Amount</th>
                    <th className="py-3.5 px-6">Paid Amount</th>
                    <th className="py-3.5 px-6">Remaining Balance</th>
                    <th className="py-3.5 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {PREVIEW_RECENT_UDHAAR.map((item) => {
                    const isPaid = item.remainingBalance === 0;
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-[#EDE9FE]/30 transition"
                      >
                        <td className="py-4 px-6 font-medium text-[#1E293B]">
                          {item.description}
                        </td>
                        <td className="py-4 px-6 font-medium">
                          Rs. {item.amount.toLocaleString()}
                        </td>
                        <td className="py-4 px-6 text-emerald-700 font-medium">
                          Rs. {item.paidAmount.toLocaleString()}
                        </td>
                        <td className="py-4 px-6 font-bold text-[#172554]">
                          Rs. {item.remainingBalance.toLocaleString()}
                        </td>
                        <td className="py-4 px-6">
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
          <div className="rounded-xl bg-[#EDE9FE]/70 px-4 py-3 text-xs text-[#172554]">
            <strong>Preview Data:</strong> Showing sample customer records for{" "}
            {PREVIEW_CUSTOMER.customerName}. Once backend APIs are connected, live customer data will appear here.
          </div>
        </main>
      </div>
    </div>
  );
}
