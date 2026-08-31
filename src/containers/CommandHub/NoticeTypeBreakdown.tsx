"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  type TooltipContentProps,
  XAxis,
  YAxis,
} from "recharts";
import { useClientNotices } from "@/hooks/useClientNotices";

const axis = { fontSize: 11, fill: "var(--text3)" };

function TypeTooltip({ active, payload, label }: TooltipContentProps) {
  if (!active || !payload?.length) return null;

  const [bar] = payload;

  return (
    <div className="relative rounded-app border border-border bg-surface px-3 py-2 shadow-app-md">
      <span className="chart-caret" />
      <div className="text-[12px] font-bold text-text">{label}</div>
      <div className="mt-1.5 flex items-center gap-2 text-[12px] text-text">
        <span className="h-3 w-3 shrink-0 rounded-[2px] border border-accent/60 bg-accent/30" />
        {bar.name}: {bar.value}
      </div>
    </div>
  );
}

export default function NoticeTypeBreakdown() {
  const { allNotices } = useClientNotices();

  const counts = new Map<string, number>();
  allNotices.forEach((notice) => counts.set(notice.type, (counts.get(notice.type) ?? 0) + 1));
  const data = Array.from(counts, ([type, count]) => ({ type, count }));

  return (
    <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
      <div className="flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-wide text-text2">
        <span className="h-2 w-2 rounded-full bg-gold" />
        Notice Type Breakdown
      </div>

      <div className="mt-3 h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, bottom: 22, left: -22 }}
            accessibilityLayer={false}
          >
            <CartesianGrid stroke="var(--border2)" vertical={false} />
            {/* angled so every type stays labelled — hiding one would orphan its bar */}
            <XAxis
              dataKey="type"
              tick={axis}
              tickLine={false}
              axisLine={{ stroke: "var(--border)" }}
              interval={0}
              angle={-45}
              textAnchor="end"
              height={50}
            />
            <YAxis
              domain={[0, "dataMax + 2"]}
              allowDecimals={false}
              tick={axis}
              tickLine={false}
              axisLine={{ stroke: "var(--border)" }}
            />
            <Tooltip
              content={TypeTooltip}
              cursor={false}
              offset={14}
              isAnimationActive={false}
            />
            {/* load animation parked for now — drop isAnimationActive to bring it back */}
            <Bar
              dataKey="count"
              name="Count"
              fill="var(--accent)"
              fillOpacity={0.3}
              stroke="var(--accent)"
              strokeOpacity={0.6}
              strokeWidth={2}
              radius={[4, 4, 0, 0]}
              maxBarSize={38}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
