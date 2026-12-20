"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface SidebarProps {
  role: "shopkeeper" | "customer";
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ role, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const shopLinks = [
    { label: "Dashboard", href: "/shop/dashboard" },
    { label: "Transactions", href: "/shop/transactions" },
  ];

  const customerLinks = [
    { label: "Dashboard", href: "/customer/dashboard" },
    { label: "My Udhaar", href: "/customer/udhaar" },
  ];

  const links = role === "shopkeeper" ? shopLinks : customerLinks;

  const handleLogout = () => {
    onClose();
    router.push("/login");
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-900/50 md:hidden"
        />
      )}

      {/* Mota aur saaf Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 shrink-0 bg-[#172554] text-white flex flex-col justify-between transition-transform duration-200 ease-in-out md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between px-6 py-7 border-b border-white/10">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#172554] font-extrabold text-xl">
                DU
              </div>
              <div>
                <span className="block text-lg font-bold tracking-tight">
                  Digital Udhaar
                </span>
                <span className="block text-xs text-slate-300 capitalize">
                  {role} Portal
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="md:hidden rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label="Close sidebar"
            >
              ✕
            </button>
          </div>

          <nav className="px-4 py-6 space-y-2.5">
            {links.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition ${
                    isActive
                      ? "bg-[#2563EB] text-white shadow-sm font-semibold"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EDE9FE]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-white/10">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full rounded-xl bg-white/10 hover:bg-red-600/90 text-white text-base font-medium py-3 px-4 transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
