"use client";

import { useState } from "react";
import { Calendar, CalendarClock, CircleAlert, type LucideIcon, Zap } from "lucide-react";
import NoticeDrawer from "@/components/NoticeDrawer/NoticeDrawer";
import Table, { type TableColumn } from "@/components/Table/Table";
import Badge from "@/components/ui/Badge";
import {
  amountTone,
  deadlineLabel,
  deadlineTone,
  dueDate,
  riskTone,
  rupees,
  statusTone,
  surname,
  type Notice,
} from "@/constants/notices";
import { useClientNotices } from "@/hooks/useClientNotices";

type Section = {
  title: string;
  icon: LucideIcon;
  border: string;
  dot: string;
  include: (notice: Notice) => boolean;
};

const sections: Section[] = [
  {
    title: "Overdue — Immediate Action Required",
    icon: CircleAlert,
    border: "border-l-red",
    dot: "bg-red",
    include: (notice) => notice.dueInDays < 0 && notice.status !== "Resolved",
  },
  {
    title: "Due in 7 Days — High Urgency",
    icon: Zap,
    border: "border-l-gold",
    dot: "bg-gold",
    include: (notice) => notice.dueInDays >= 0 && notice.dueInDays <= 7,
  },
  {
    title: "Due in 8–30 Days",
    icon: Calendar,
    border: "border-l-accent",
    dot: "bg-accent",
    include: (notice) => notice.dueInDays > 7 && notice.dueInDays <= 30,
  },
];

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
    header: "State",
    render: (notice) => notice.state,
    cellClassName: "whitespace-nowrap text-text",
  },
  {
    header: "Type",
    render: (notice) => notice.type,
    cellClassName: "whitespace-nowrap text-[11px] text-text",
  },
  {
    header: "Demand",
    render: (notice) => rupees(notice.amount),
    cellClassName: (notice) =>
      `whitespace-nowrap font-mono font-bold ${amountTone(notice.amount)}`,
  },
  {
    header: "Due Date",
    render: (notice) => dueDate(notice.dueInDays),
    cellClassName: "whitespace-nowrap text-[11px] text-text2",
  },
  {
    header: "Days",
    render: (notice) => (
      <span
        className={`font-mono text-[11px] font-bold ${deadlineTone(
          notice.dueInDays
        )}`}
      >
        {deadlineLabel(notice.dueInDays)}
      </span>
    ),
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
  {
    header: "Action",
    render: () => (
      <button
        type="button"
        onClick={(event) => event.stopPropagation()}
        className="h-6.5 cursor-pointer whitespace-nowrap rounded-app bg-accent px-2.5 text-[10.5px] font-semibold text-white hover:opacity-90"
      >
        Draft Reply
      </button>
    ),
  },
];

export default function DeadlineTracker() {
  const [selected, setSelected] = useState<Notice | null>(null);
  const { allNotices } = useClientNotices();

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex items-center gap-2 text-[13px] font-bold text-text">
        <CalendarClock className="h-4 w-4 text-text2" strokeWidth={2} />
        Deadline Tracker — Upcoming Response Windows
      </div>

      {sections.map((section) => {
        const items = allNotices
          .filter(section.include)
          .sort((a, b) => a.dueInDays - b.dueInDays)
          .slice(0, 8);

        if (items.length === 0) return null;

        return (
          <div
            key={section.title}
            className={`rounded-app-lg border border-border border-l-[3px] ${section.border} bg-surface p-3 shadow-app sm:p-4`}
          >
            <div className="flex items-center gap-2 text-[13px] font-bold text-text">
              <span className={`h-2 w-2 rounded-full ${section.dot}`} />
              <section.icon className="h-3.5 w-3.5" strokeWidth={2} />
              {section.title} ({items.length})
            </div>

            <div className="mt-3">
              <Table
                columns={columns}
                rows={items}
                rowKey={(notice) => notice.id}
                onRowClick={setSelected}
                rowTitle="Click to view case detail"
              />
            </div>
          </div>
        );
      })}

      <NoticeDrawer notice={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
