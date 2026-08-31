"use client";

import { useState } from "react";
import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  type TooltipContentProps,
} from "recharts";
import { useClientNotices } from "@/hooks/useClientNotices";

export default function RiskDistribution() {
  const { allNotices } = useClientNotices();
  const [activeLabel, setActiveLabel] = useState<string | null>(null);

  const countOf = (risk: string) =>
    allNotices.filter((notice) => notice.risk === risk).length;

  const risks = [
    { label: "Critical", count: countOf("critical"), fill: "var(--red)" },
    { label: "High", count: countOf("high"), fill: "var(--gold)" },
    { label: "Medium", count: countOf("medium"), fill: "var(--accent)" },
    { label: "Low", count: countOf("low"), fill: "var(--green)" },
  ];

  function RiskTooltip({ active, payload }: TooltipContentProps) {
    if (!active || !payload?.length) return null;

    const [slice] = payload;
    const risk = risks.find((item) => item.label === slice.name);

    return (
      <div className="relative rounded-app border border-border bg-surface px-3 py-2 shadow-app-md">
        <span className="chart-caret" />
        <div className="text-[12px] font-bold text-text">{slice.name}</div>
        <div className="mt-1.5 flex items-center gap-2 text-[12px] text-text">
          <span
            className="h-3 w-3 shrink-0 rounded-[2px]"
            style={{ background: risk?.fill }}
          />
          {slice.value}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
      <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wide text-text2">
        <span className="h-2 w-2 rounded-full bg-red" />
        Risk Distribution
      </div>

      <div className="mt-3 h-[230px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart accessibilityLayer={false}>
            {/* load animation parked for now — drop isAnimationActive to bring it back */}
            <Pie
              data={risks}
              dataKey="count"
              nameKey="label"
              innerRadius={60}
              outerRadius={92}
              paddingAngle={2}
              stroke="none"
              isAnimationActive={false}
              onMouseEnter={(_, index) => setActiveLabel(risks[index].label)}
              onMouseLeave={() => setActiveLabel(null)}
            />
            <Tooltip content={RiskTooltip} offset={14} isAnimationActive={false} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3">
        {risks.map((risk) => {
          const active = activeLabel === risk.label;
          const dimmed = activeLabel !== null && !active;

          return (
            <div
              key={risk.label}
              className={`-mx-2 flex items-center gap-2 rounded-app px-2 py-1.5 text-[12px] transition-all duration-200 ease-out ${
                active ? "bg-surface2 opacity-100" : dimmed ? "opacity-40" : "opacity-100"
              }`}
            >
              <span
                className={`rounded-[2px] transition-all duration-200 ease-out ${
                  active ? "h-3 w-3" : "h-2.5 w-2.5"
                }`}
                style={{ background: risk.fill }}
              />
              <span
                className={`flex-1 transition-all duration-200 ease-out ${
                  active ? "font-semibold text-text" : "text-text2"
                }`}
              >
                {risk.label}
              </span>
              <span
                className={`font-mono transition-all duration-200 ease-out ${
                  active ? "font-bold text-text" : "font-semibold text-text2"
                }`}
              >
                {risk.count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
