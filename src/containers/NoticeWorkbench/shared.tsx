"use client";

import type { LucideIcon } from "lucide-react";

// small presentational helpers shared across the seven workbench stage
// panels — pulled out here rather than duplicated seven times over

export function PanelHeader({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border2 bg-surface2 px-4 py-2.5">
      <span className="text-[12px] font-bold text-text">{title}</span>
      {right}
    </div>
  );
}

export function CheckRow({
  tone = "ok",
  children,
}: {
  tone?: "ok" | "warn";
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2 py-1.5 text-[12px] leading-relaxed text-text2">
      <b className={`shrink-0 ${tone === "ok" ? "text-green" : "text-gold"}`}>{tone === "ok" ? "✓" : "!"}</b>
      <div>{children}</div>
    </div>
  );
}

export function MiniNote({
  tone,
  children,
}: {
  tone?: "red";
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-r-[6px] border-l-[3px] px-3 py-2.5 text-[11.5px] leading-relaxed text-text2 ${
        tone === "red" ? "border-red bg-red/[0.06]" : "border-accent bg-accent-dim"
      }`}
    >
      {children}
    </div>
  );
}

export function GateBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-app border border-gold/30 bg-gold/[0.06] p-3.5">
      <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-gold">{title}</div>
      {children}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 p-10 text-center">
      <Icon className="h-[34px] w-[34px] opacity-30" strokeWidth={1.5} />
      <h4 className="text-[14px] font-bold text-text2">{title}</h4>
      {children}
    </div>
  );
}
