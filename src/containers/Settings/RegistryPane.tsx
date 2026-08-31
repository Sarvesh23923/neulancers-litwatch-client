"use client";

import Table, { type TableColumn } from "@/components/Table/Table";
import Badge from "@/components/ui/Badge";
import { registry, windowTone, type RegistryEntry } from "./settingsData";

const columns: TableColumn<RegistryEntry>[] = [
  {
    header: "Notice Form",
    render: (entry) => (
      <span className="rounded border border-accent/20 bg-accent-dim px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
        {entry.form}
      </span>
    ),
  },
  {
    header: "Provision",
    render: (entry) => entry.section,
    cellClassName: "whitespace-nowrap text-[11.5px] text-text2",
  },
  {
    header: "Window",
    render: (entry) => `${entry.windowDays} days`,
    cellClassName: (entry) => `whitespace-nowrap font-mono ${windowTone(entry.windowDays)}`,
  },
  {
    header: "Reply In",
    render: (entry) => entry.replyIn,
    cellClassName: "whitespace-nowrap text-[11.5px] text-text",
  },
  {
    header: "What It Is",
    render: (entry) => entry.description,
    cellClassName: "text-[11px] text-text3",
  },
];

export default function RegistryPane() {
  return (
    <div>
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <div className="text-[12.5px] font-bold text-text">
            Registry version <span className="font-mono">2026.07</span>
          </div>
          <div className="mt-0.5 text-[11px] text-text3">
            Reply windows and forms are computed from this table, never
            inferred by the model.
          </div>
        </div>
        <Badge tone="bg-green/10 text-green">Current</Badge>
      </div>

      <Table columns={columns} rows={registry} rowKey={(entry) => entry.form} />

      <div className="mt-3.5 rounded-r-[6px] border-l-[3px] border-gold bg-gold/[0.07] px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
        These are the ordinary statutory periods. Where a notice specifies its
        own period, the notice governs and LitWatch uses that instead.
      </div>
    </div>
  );
}
