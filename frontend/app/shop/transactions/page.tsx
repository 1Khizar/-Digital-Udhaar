"use client";

import React, { useState } from "react";
import Sidebar from "../../../components/Sidebar";
import Topbar from "../../../components/Topbar";

interface ShopTransaction {
  id: string;
  customer: string;
  description: string;
  originalAmount: number;
  paidAmount: number;
  remainingBalance: number;
  dueDate: string;
}

const PREVIEW_TRANSACTIONS: ShopTransaction[] = [
  {
    id: "TXN-101",
    customer: "Ali Ahmad",
    description: "Monthly grocery & flour sack (20kg)",
    originalAmount: 12000,
    paidAmount: 4000,
    remainingBalance: 8000,
    dueDate: "2026-12-28",
  },
  {
    id: "TXN-102",
    customer: "Bilal Hassan",
    description: "Cooking oil, sugar & tea packs",
    originalAmount: 6500,
    paidAmount: 6500,
    remainingBalance: 0,
    dueDate: "2026-12-18",
  },
  {
    id: "TXN-103",
    customer: "Zainab Bibi",
    description: "Household items & basmati rice 10kg",
    originalAmount: 9500,
    paidAmount: 2500,
    remainingBalance: 7000,
    dueDate: "2026-12-30",
  },
  {
    id: "TXN-104",
    customer: "Hamza Riaz",
    description: "Dairy products & bakery items",
    originalAmount: 4200,
    paidAmount: 1200,
    remainingBalance: 3000,
    dueDate: "2026-12-24",
  },
  {
    id: "TXN-105",
    customer: "Ayesha Siddiqui",
    description: "Spices, pulses & cleaning supplies",
    originalAmount: 7800,
    paidAmount: 3800,
    remainingBalance: 4000,
    dueDate: "2027-01-05",
  },
  {
    id: "TXN-106",
    customer: "Usman Ghani",
    description: "Cold drinks & snacks carton",
    originalAmount: 5000,
    paidAmount: 5000,
    remainingBalance: 0,
    dueDate: "2026-12-15",
  },
];

export default function ShopTransactionsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "paid">("all");

  const filteredTransactions = PREVIEW_TRANSACTIONS.filter((txn) => {
    const matchesSearch =
      txn.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      txn.description.toLowerCase().includes(searchTerm.toLowerCase());

    if (statusFilter === "pending") {
      return matchesSearch && txn.remainingBalance > 0;
    }
    if (statusFilter === "paid") {
      return matchesSearch && txn.remainingBalance === 0;
    }
    return matchesSearch;
  });

  const totalRemaining = filteredTransactions.reduce(
    (sum, item) => sum + item.remainingBalance,
    0
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#1E293B]">
      <Sidebar
        role="shopkeeper"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title="Shop Transactions"
          subtitle="Complete Udhaar ledger for Al-Madina General Store"
          userName="Usman Tariq"
          role="shopkeeper"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-8 w-full space-y-6">
          <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 p-5 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="w-full md:w-80">
              <label htmlFor="searchTxn" className="sr-only">
                Search customer or description
              </label>
              <input
                id="searchTxn"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by customer or item..."
                className="w-full rounded-xl border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#1E293B] placeholder-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStatusFilter("all")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  statusFilter === "all"
                    ? "bg-[#172554] text-white"
                    : "bg-[#F8FAFC] text-slate-600 hover:bg-[#EDE9FE]"
                }`}
              >
                All ({PREVIEW_TRANSACTIONS.length})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter("pending")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  statusFilter === "pending"
                    ? "bg-[#2563EB] text-white"
                    : "bg-[#F8FAFC] text-slate-600 hover:bg-[#EDE9FE]"
                }`}
              >
                Pending
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter("paid")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  statusFilter === "paid"
                    ? "bg-emerald-600 text-white"
                    : "bg-[#F8FAFC] text-slate-600 hover:bg-[#EDE9FE]"
                }`}
              >
                Paid
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h2 className="text-base font-bold text-[#172554]">
                Customer Udhaar Records ({filteredTransactions.length})
              </h2>
              <p className="text-xs font-medium text-slate-600">
                Filtered Remaining Balance:{" "}
                <span className="font-bold text-[#172554]">
                  Rs. {totalRemaining.toLocaleString()}
                </span>
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-6">Customer</th>
                    <th className="py-3.5 px-6">Description</th>
                    <th className="py-3.5 px-6">Original Amount</th>
                    <th className="py-3.5 px-6">Paid Amount</th>
                    <th className="py-3.5 px-6">Remaining Balance</th>
                    <th className="py-3.5 px-6">Due Date</th>
                    <th className="py-3.5 px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="py-8 px-6 text-center text-slate-500"
                      >
                        No matching transactions found.
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map((txn) => {
                      const isPaid = txn.remainingBalance === 0;
                      return (
                        <tr
                          key={txn.id}
                          className="hover:bg-[#EDE9FE]/30 transition"
                        >
                          <td className="py-4 px-6 font-semibold text-[#172554] whitespace-nowrap">
                            {txn.customer}
                          </td>
                          <td className="py-4 px-6 text-slate-600">
                            {txn.description}
                          </td>
                          <td className="py-4 px-6 font-medium whitespace-nowrap">
                            Rs. {txn.originalAmount.toLocaleString()}
                          </td>
                          <td className="py-4 px-6 text-emerald-700 font-medium whitespace-nowrap">
                            Rs. {txn.paidAmount.toLocaleString()}
                          </td>
                          <td className="py-4 px-6 font-bold text-[#172554] whitespace-nowrap">
                            Rs. {txn.remainingBalance.toLocaleString()}
                          </td>
                          <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                            {txn.dueDate}
                          </td>
                          <td className="py-4 px-6 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                isPaid
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-[#EDE9FE] text-[#2563EB]"
                              }`}
                            >
                              {isPaid ? "Paid" : "Pending"}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* <div className="rounded-xl bg-[#EDE9FE]/70 px-4 py-3 text-xs text-[#172554]">
            <strong>Preview Data:</strong> Displaying temporary shop transactions. Once backend APIs are connected, this table will load live shop transactions.
          </div> */}
        </main>
      </div>
    </div>
  );
}
