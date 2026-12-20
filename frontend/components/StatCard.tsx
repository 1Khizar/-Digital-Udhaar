import React from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  badgeText?: string;
  highlight?: boolean;
}

export default function StatCard({
  title,
  value,
  subtitle,
  badgeText,
  highlight = false,
}: StatCardProps) {
  return (
    <div
      className={`rounded-2xl p-7 border shadow-sm transition flex flex-col justify-between min-h-[175px] ${
        highlight
          ? "bg-[#172554] text-white border-[#172554]"
          : "bg-[#FFFFFF] text-[#1E293B] border-slate-200"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <p
          className={`text-sm font-semibold ${
            highlight ? "text-slate-200" : "text-slate-600"
          }`}
        >
          {title}
        </p>

        {badgeText && (
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
              highlight
                ? "bg-[#EDE9FE] text-[#172554]"
                : "bg-[#EDE9FE] text-[#2563EB]"
            }`}
          >
            {badgeText}
          </span>
        )}
      </div>

      <p
        className={`my-3 text-2xl sm:text-3xl font-bold tracking-tight leading-snug ${
          highlight ? "text-white" : "text-[#172554]"
        }`}
      >
        {value}
      </p>

      {subtitle && (
        <p
          className={`text-xs leading-relaxed ${
            highlight ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
