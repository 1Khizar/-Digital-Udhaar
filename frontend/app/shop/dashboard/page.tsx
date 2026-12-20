"use client";

import React, { useState } from "react";
import Link from "next/link";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";
import StatCard from "../../../components/StatCard";

interface TransactionItem {
  id: string;
  customerName: string;
  description: string;
  originalAmount: number;
  paidAmount: number;
  remainingBalance: number;
  dueDate: string;
}

const PREVIEW_SHOP = {
  shopName: "Al-Madina General Store",
  ownerName: "Usman Tariq",
  outstandingUdhaar: 48500,
  totalCustomers: 18,
};

const PREVIEW_RECENT_TRANSACTIONS: TransactionItem[] = [
  {
    id: "TXN-101",
    customerName: "Ali Ahmad",
    description: "Monthly grocery & flour sack",
    originalAmount: 12000,
    paidAmount: 4000,
    remainingBalance: 8000,
    dueDate: "2026-12-28",
  },
  {
    id: "TXN-102",
    customerName: "Bilal Hassan",
    description: "Cooking oil, sugar & tea packs",
    originalAmount: 6500,
    paidAmount: 6500,
    remainingBalance: 0,
    dueDate: "2026-12-18",
  },
  {
    id: "TXN-103",
    customerName: "Zainab Bibi",
    description: "Household items & rice 10kg",
    originalAmount: 9500,
    paidAmount: 2500,
    remainingBalance: 7000,
    dueDate: "2026-12-30",
  },
  {
    id: "TXN-104",
    customerName: "Hamza Riaz",
    description: "Dairy products & bakery items",
    originalAmount: 4200,
    paidAmount: 1200,
    remainingBalance: 3000,
    dueDate: "2026-12-24",
  },
];

export default function ShopkeeperDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#1E293B]">
      {/* Reusable Sidebar */}
      <Sidebar
        role="shopkeeper"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Reusable Topbar */}
        <Topbar
          title="Shopkeeper Dashboard"
          subtitle="Overview of your shop credit & customer balances"
          userName={PREVIEW_SHOP.ownerName}
          role="shopkeeper"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-8 w-full space-y-8">
          {/* Shop Name Banner */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-[#EDE9FE] px-3 py-1 text-xs font-semibold text-[#172554] mb-2">
                Active Shop
              </span>
              <h2 className="text-2xl font-bold text-[#172554]">
                {PREVIEW_SHOP.shopName}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Welcome back, {PREVIEW_SHOP.ownerName}. Here is today&apos;s Udhaar summary.
              </p>
            </div>

            <Link
              href="/shop/transactions"
              className="inline-flex items-center justify-center rounded-xl bg-[#2563EB] hover:bg-[#172554] text-white text-sm font-semibold px-5 py-2.5 shadow-sm transition"
            >
              View All Transactions
            </Link>
          </div>

          {/* Stat Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard
              title="Shop Name"
              value={PREVIEW_SHOP.shopName}
              subtitle="Verified Merchant Account"
              badgeText="Shop"
            />
            <StatCard
              title="Outstanding Udhaar"
              value={`Rs. ${PREVIEW_SHOP.outstandingUdhaar.toLocaleString()}`}
              subtitle="Total unpaid balance across customers"
              badgeText="Pending"
              highlight
            />
            <StatCard
              title="Total Customers"
              value={PREVIEW_SHOP.totalCustomers}
              subtitle="Customers with active Udhaar accounts"
              badgeText="Active"
            />
          </div>

          {/* Recent Transactions Section */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#172554]">
                  Recent Transactions
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Latest Udhaar entries recorded in your shop
                </p>
              </div>
              <Link
                href="/shop/transactions"
                className="text-sm font-semibold text-[#2563EB] hover:text-[#172554] underline underline-offset-2"
              >
                See full ledger →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-6">Customer</th>
                    <th className="py-3.5 px-6">Description</th>
                    <th className="py-3.5 px-6">Original</th>
                    <th className="py-3.5 px-6">Remaining</th>
                    <th className="py-3.5 px-6">Due Date</th>
                    <th className="py-3.5 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {PREVIEW_RECENT_TRANSACTIONS.map((txn) => {
                    const isPaid = txn.remainingBalance === 0;
                    return (
                      <tr
                        key={txn.id}
                        className="hover:bg-[#EDE9FE]/30 transition"
                      >
                        <td className="py-4 px-6 font-semibold text-[#172554]">
                          {txn.customerName}
                        </td>
                        <td className="py-4 px-6 text-slate-600">
                          {txn.description}
                        </td>
                        <td className="py-4 px-6 font-medium">
                          Rs. {txn.originalAmount.toLocaleString()}
                        </td>
                        <td className="py-4 px-6 font-bold text-[#172554]">
                          Rs. {txn.remainingBalance.toLocaleString()}
                        </td>
                        <td className="py-4 px-6 text-slate-500">
                          {txn.dueDate}
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              isPaid
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-[#EDE9FE] text-[#2563EB]"
                            }`}
                          >
                            {isPaid ? "Settled" : "Pending"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Preview Data Notice
          <div className="rounded-xl bg-[#EDE9FE]/70 px-4 py-3 text-xs text-[#172554]">
            <strong>Preview Data:</strong> Showing temporary sample data for{" "}
            {PREVIEW_SHOP.shopName}. Once backend APIs are ready, this page will fetch live shop &amp; transaction records.
          </div> */}
        </main>
      </div>
    </div>
  );
}
