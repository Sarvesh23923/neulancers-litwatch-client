"use client";

import { History } from "lucide-react";
import Table, { type TableColumn } from "@/components/Table/Table";
import {
  actorDot,
  auditEntries,
  type AuditEntry,
} from "./auditEntries";

const auditColumns: TableColumn<AuditEntry>[] = [
  {
    header: "When",
    render: (entry) => entry.time,
    cellClassName: "whitespace-nowrap font-mono text-[10.5px] text-text3",
  },
  {
    header: "Actor",
    render: (entry) => (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11.5px]">
        <span
          className={`h-[7px] w-[7px] shrink-0 rounded-full ${actorDot(entry.kind)}`}
        />
        {entry.actor}
      </span>
    ),
  },
  {
    header: "Action",
    render: (entry) => entry.action,
    cellClassName: "text-[12px] font-semibold text-text",
  },
  {
    header: "Detail",
    render: (entry) => entry.detail,
    cellClassName: "text-[11px] text-text2",
  },
];

type AuditLogProps = {
  /** dropped into a Settings tab instead of rendered as its own page — skips
   * the page-level background and padding since Settings already provides those */
  embedded?: boolean;
};

// nothing here is stateful — the log is append-only, so the page is a plain
// server component with no "use client"
export default function AuditLog({ embedded = false }: AuditLogProps) {
  return (
    <div className={embedded ? "flex flex-col gap-3" : "flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5"}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <History className="h-4 w-4 text-text2" strokeWidth={2} />
          Audit Log — Append-Only Record
        </div>
        <button
          type="button"
          className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
        >
          Export
        </button>
      </div>

      <div className="rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
        <strong className="text-text">
          This record cannot be edited or deleted.
        </strong>{" "}
        Every pipeline stage, every AI output and every human decision is
        written here permanently — which is what makes a filed reply
        defensible years later.
      </div>

      <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <span className="h-2 w-2 rounded-full bg-purple" />
          Activity Trail
        </div>
        <div className="mt-3">
          <Table
            columns={auditColumns}
            rows={auditEntries}
            rowKey={(entry) => `${entry.time}-${entry.action}`}
          />
        </div>
        <div className="mt-3 text-[11px] text-text3">
          Retained for seven years in line with professional record-keeping.
          Exportable at any time.
        </div>
      </div>
    </div>
  );
}
