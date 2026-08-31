"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  type TooltipContentProps,
  XAxis,
  YAxis,
} from "recharts";
import { useActiveClient } from "@/wrappers/ActiveClientProvider";

// FY runs April through March — trendData/resolvedData on each ClientAccount
// line up with these months index-for-index
const fyMonths = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];

const axis = { fontSize: 11, fill: "var(--text3)" };

function IntakeTooltip({ active, payload, label }: TooltipContentProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="relative rounded-app border border-border bg-surface px-3 py-2 shadow-app-md">
      <span className="chart-caret" />
      <div className="text-[12px] font-bold text-text">{label}</div>
      {payload.map((entry) => (
        <div
          key={String(entry.dataKey)}
          className="mt-1.5 flex items-center gap-2 text-[12px] text-text"
        >
          <span
            className="h-3 w-3 shrink-0 rounded-[2px]"
            style={{ background: entry.color }}
          />
          {entry.name}: {entry.value}
        </div>
      ))}
    </div>
  );
}

export default function NoticeIntake() {
  const { client } = useActiveClient();
  const data = fyMonths.map((month, index) => ({
    month,
    received: client.trendData[index],
    resolved: client.resolvedData[index],
  }));

  return (
    <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
      <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wide text-text2">
        <span className="h-2 w-2 rounded-full bg-accent" />
        Notice Intake — FY 2024-25
      </div>

      <div className="mt-3 flex items-center justify-center gap-5 text-[12px] text-text2">
        <span className="flex items-center gap-1.5">
          <span className="h-4 w-4 rounded-[1px] border-[2.5px] border-accent" />
          Notices Received
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-4 w-4 rounded-[1px] border-[2.5px] border-green" />
          Resolved
        </span>
      </div>

      <div className="mt-2 h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 8, right: 8, bottom: 0, left: -18 }}
            accessibilityLayer={false}
          >
            <CartesianGrid stroke="var(--border2)" />
            <XAxis
              dataKey="month"
              tick={axis}
              tickLine={false}
              axisLine={{ stroke: "var(--border2)" }}
            />
            <YAxis
              domain={[0, 25]}
              ticks={[0, 5, 10, 15, 20, 25]}
              tick={axis}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              cursor={{ stroke: "var(--border)" }}
              content={IntakeTooltip}
              offset={14}
              isAnimationActive={false}
            />
            {/* load animation parked for now — drop isAnimationActive to bring it back */}
            <Area
              type="monotone"
              dataKey="received"
              name="Notices Received"
              stroke="var(--accent)"
              strokeWidth={2}
              fill="var(--accent)"
              fillOpacity={0.12}
              dot={{ r: 4, fill: "var(--accent)", fillOpacity: 1, strokeWidth: 0 }}
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="resolved"
              name="Resolved"
              stroke="var(--green)"
              strokeWidth={2}
              fill="var(--green)"
              fillOpacity={0.12}
              dot={{ r: 4, fill: "var(--green)", fillOpacity: 1, strokeWidth: 0 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
