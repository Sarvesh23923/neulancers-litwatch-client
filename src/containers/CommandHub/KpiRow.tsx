"use client";

import { AlertTriangle, Clock, Inbox, IndianRupee, Zap } from "lucide-react";
import { computeNoticeStats, rupees } from "@/constants/notices";
import { capitalize } from "@/utils/capitalize";
import { useClientNotices } from "@/hooks/useClientNotices";

// tailwind only picks up class names it can read in the source, so the variants
// are spelled out here rather than built from the colour name at runtime
const tones = {
  accent: { bar: "bg-accent", value: "text-accent", hover: "hover:border-accent" },
  red: { bar: "bg-red", value: "text-red", hover: "hover:border-red" },
  gold: { bar: "bg-gold", value: "text-gold", hover: "hover:border-gold" },
  purple: { bar: "bg-purple", value: "text-purple", hover: "hover:border-purple" },
};

export default function KpiRow() {
  const { allNotices } = useClientNotices();
  const stats = computeNoticeStats(allNotices);

  const kpis = [
    {
      label: "Total Active Notices",
      value: String(stats.total),
      meta: "live across all registrations",
      tone: "accent",
      icon: Inbox,
    },
    {
      label: "Critical Risk",
      value: String(stats.critical),
      meta: "need immediate action",
      tone: "red",
      icon: AlertTriangle,
    },
    {
      label: "Total Tax Demand",
      value: rupees(stats.totalDemand),
      meta: "FY 2024–25",
      tone: "gold",
      icon: IndianRupee,
    },
    {
      label: "Overdue Responses",
      value: String(stats.overdue),
      meta: "awaiting response",
      tone: "red",
      icon: Clock,
    },
    {
      label: "Due in 7 Days",
      value: String(stats.dueSoon),
      meta: "requires attention",
      tone: "purple",
      icon: Zap,
    },
  ] as const;

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      {kpis.map((kpi) => {
        const tone = tones[kpi.tone];
        const Icon = kpi.icon;

        return (
          <div
            key={kpi.label}
            className={`relative overflow-hidden rounded-app-lg border border-border bg-surface px-3 py-3 shadow-app transition-[border-color,box-shadow] duration-200 hover:shadow-app-md sm:px-4 sm:py-3.5 ${tone.hover}`}
          >
            <span className={`absolute inset-x-0 top-0 h-[3px] ${tone.bar}`} />
            <Icon className="absolute right-3.5 top-3.5 h-[22px] w-[22px] opacity-10" strokeWidth={2} />

            <div className="text-[9px] font-bold uppercase tracking-wide text-text3 sm:text-[10px]">
              {kpi.label}
            </div>
            {/* the tax demand value is the long one (₹26,89,81,050) — scale with the
                viewport so it can't outgrow the card at any width */}
            <div
              className={`mt-1.5 font-mono text-[clamp(16px,1.5vw,26px)] font-extrabold tracking-tight ${tone.value}`}
            >
              {kpi.value}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-text3">
              {capitalize(kpi.meta)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
