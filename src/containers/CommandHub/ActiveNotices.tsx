"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import Table, { type TableColumn } from "@/components/Table/Table";
import Badge from "@/components/ui/Badge";
import Tag from "@/components/ui/Tag";
import NoticeDrawer from "@/components/NoticeDrawer/NoticeDrawer";
import {
  deadlineTone,
  riskTone,
  rupees,
  statusTone,
  surname,
  type Notice,
} from "@/constants/notices";
import { useClientNotices } from "@/hooks/useClientNotices";

const filters = ["All", "Critical", "High"];

const columns: TableColumn<Notice>[] = [
  {
    header: "Notice ID",
    render: (notice) => (
      <span className="rounded border border-accent/20 bg-accent-dim px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
        {notice.id}
      </span>
    ),
  },
  {
    header: "GSTIN",
    render: (notice) => notice.gstin,
    cellClassName: "whitespace-nowrap font-mono text-[10.5px] text-text2",
  },
  {
    header: "Section",
    render: (notice) => <Tag>{notice.section}</Tag>,
    cellClassName: "whitespace-nowrap",
  },
  {
    header: "Type",
    render: (notice) => notice.type,
    cellClassName: "whitespace-nowrap text-[11px] text-text",
  },
  {
    header: "State",
    render: (notice) => notice.state,
    cellClassName: "whitespace-nowrap text-text",
  },
  {
    header: "FY",
    render: (notice) => notice.fy,
    cellClassName: "whitespace-nowrap font-mono text-[11px] text-text",
  },
  {
    header: "Tax Demand",
    render: (notice) => rupees(notice.amount),
    cellClassName: "whitespace-nowrap font-mono font-bold text-gold",
  },
  {
    header: "Consultant",
    render: (notice) => (
      <span className="flex items-center gap-2">
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold text-white ${notice.consultant.color}`}
        >
          {notice.consultant.initials}
        </span>
        <span className="text-text">{surname(notice.consultant.name)}</span>
      </span>
    ),
    cellClassName: "whitespace-nowrap",
  },
  {
    header: "Risk",
    render: (notice) => (
      <span className="flex items-center gap-2">
        <span className="h-1 w-[50px] shrink-0 overflow-hidden rounded-sm bg-border2">
          <span
            className={`block h-full ${
              notice.risk === "critical" ? "w-[90%] bg-red" : "w-[65%] bg-gold"
            }`}
          />
        </span>
        <Badge tone={riskTone(notice.risk)}>{notice.risk}</Badge>
      </span>
    ),
  },
  {
    header: "Status",
    render: (notice) => (
      <Badge tone={statusTone(notice.status)}>{notice.status}</Badge>
    ),
  },
  {
    header: "Deadline",
    render: (notice) => (
      <>
        {Math.abs(notice.dueInDays)}d
        <span className="block text-[10px]">
          {notice.dueInDays < 0 ? "OVERDUE" : "LEFT"}
        </span>
      </>
    ),
    cellClassName: (notice) =>
      `whitespace-nowrap font-mono text-[11px] font-bold ${deadlineTone(
        notice.dueInDays
      )}`,
  },
];

export default function ActiveNotices() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Notice | null>(null);
  const { notices } = useClientNotices();

  const rows =
    filter === "All"
      ? notices
      : notices.filter((notice) => notice.risk === filter.toLowerCase());

  return (
    <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <AlertTriangle className="h-4 w-4 text-text2" strokeWidth={2} />
          Active Notices — Critical &amp; High Priority
        </div>
        <div className="flex gap-2">
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              className={`h-7 cursor-pointer rounded-[5px] border px-2.5 text-[11px] ${
                filter === option
                  ? "border-accent bg-accent-dim text-accent"
                  : "border-border bg-surface text-text3 hover:border-accent hover:text-accent"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3">
        <Table
          columns={columns}
          rows={rows}
          rowKey={(notice) => notice.id}
          onRowClick={setSelected}
        />
      </div>

      <NoticeDrawer notice={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
