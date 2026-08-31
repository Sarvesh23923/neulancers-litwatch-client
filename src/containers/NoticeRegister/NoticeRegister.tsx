"use client";

import { useState } from "react";
import { ScrollText } from "lucide-react";
import NoticeDrawer from "@/components/NoticeDrawer/NoticeDrawer";
import Table, { type TableColumn } from "@/components/Table/Table";
import Badge from "@/components/ui/Badge";
import Tag from "@/components/ui/Tag";
import {
  amountTone,
  deadlineTone,
  riskTone,
  rupees,
  statusTone,
  surname,
  type Notice,
} from "@/constants/notices";
import { useClientNotices } from "@/hooks/useClientNotices";
import { useActiveClient } from "@/wrappers/ActiveClientProvider";

const filters = ["All", "Pending", "Resolved"];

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
    header: "Demand (₹)",
    render: (notice) => rupees(notice.amount),
    cellClassName: (notice) =>
      `whitespace-nowrap font-mono font-bold ${amountTone(notice.amount)}`,
  },
  {
    header: "Filed Date",
    render: (notice) => notice.filed,
    cellClassName: "whitespace-nowrap text-[11px] text-text2",
  },
  {
    header: "Due Date",
    render: (notice) =>
      notice.dueInDays < 0
        ? `${Math.abs(notice.dueInDays)}d ago`
        : `${notice.dueInDays}d left`,
    cellClassName: (notice) =>
      `whitespace-nowrap font-mono text-[11px] font-bold ${deadlineTone(
        notice.dueInDays
      )}`,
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
    render: (notice) => <Badge tone={riskTone(notice.risk)}>{notice.risk}</Badge>,
  },
  {
    header: "Status",
    render: (notice) => (
      <Badge tone={statusTone(notice.status)}>{notice.status}</Badge>
    ),
  },
];

export default function NoticeRegister() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Notice | null>(null);
  const { client } = useActiveClient();
  const { allNotices } = useClientNotices();

  // earliest due date first — most overdue at the top, upcoming ones at the bottom
  const byDueDate = [...allNotices].sort((a, b) => a.dueInDays - b.dueInDays);

  const rows = byDueDate.filter((notice) => {
    if (filter === "Resolved") return notice.status === "Resolved";
    if (filter === "Pending") return notice.status !== "Resolved";
    return true;
  });

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <ScrollText className="h-4 w-4 text-text2" strokeWidth={2} />
          Full Notice Register — {client.name}
        </div>
        <div className="flex flex-wrap gap-2">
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
          <button
            type="button"
            className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Export
          </button>
        </div>
      </div>

      <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
        <Table
          columns={columns}
          rows={rows}
          rowKey={(notice) => notice.id}
          onRowClick={setSelected}
          rowTitle="Click to view case detail"
        />
      </div>

      <NoticeDrawer notice={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
