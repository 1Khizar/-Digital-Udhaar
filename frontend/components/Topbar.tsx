"use client";

import React from "react";

interface TopbarProps {
  title: string;
  subtitle?: string;
  userName?: string;
  role: "shopkeeper" | "customer";
  onMenuClick: () => void;
}

export default function Topbar({
  title,
  subtitle,
  userName = "Preview User",
  role,
  onMenuClick,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-20 bg-[#FFFFFF] border-b border-slate-200 px-4 sm:px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Hamburger button for mobile screens */}
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden rounded-lg border border-slate-200 p-2 text-[#172554] hover:bg-[#EDE9FE] transition cursor-pointer"
          aria-label="Open menu"
        >
          ☰
        </button>

        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#172554]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Right User Pill */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:block text-right">
          <p className="text-sm font-semibold text-[#1E293B]">{userName}</p>
          <p className="text-xs text-slate-500 capitalize">{role}</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDE9FE] text-[#172554] font-bold text-sm border border-[#2563EB]/20">
          {userName.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}
