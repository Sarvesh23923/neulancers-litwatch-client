"use client";

import { useState } from "react";
import { IndianRupee } from "lucide-react";
import KpiGrid, { type KpiCardData } from "@/components/KpiGrid/KpiGrid";
import Table, { type TableColumn } from "@/components/Table/Table";
import Tag from "@/components/ui/Tag";
import PaymentDrawer from "./PaymentDrawer";
import {
  aggregateSummary,
  buildPaymentRecords,
  outstandingTone,
  paymentSummary,
  rupeesCompact,
  type PaymentRecord,
} from "./paymentData";
import { useClientNotices } from "@/hooks/useClientNotices";
import { useActiveClient } from "@/wrappers/ActiveClientProvider";

const filters = ["All", "Outstanding", "Cleared"];

const columns: TableColumn<PaymentRecord>[] = [
  {
    header: "Notice ID",
    render: (record) => (
      <span className="rounded border border-accent/20 bg-accent-dim px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
        {record.noticeId}
      </span>
    ),
  },
  {
    header: "GSTIN",
    render: (record) => record.gstin,
    cellClassName: "whitespace-nowrap font-mono text-[10.5px] text-text2",
  },
  {
    header: "Type",
    render: (record) => <Tag>{record.type}</Tag>,
    cellClassName: "whitespace-nowrap",
  },
  {
    header: "FY",
    render: (record) => record.fy,
    cellClassName: "whitespace-nowrap font-mono text-[11px] text-text",
  },
  {
    header: "Payment Ref",
    render: (record) => record.reference,
    cellClassName: "whitespace-nowrap font-mono text-[10.5px] text-text2",
  },
  {
    header: "Demand (₹)",
    render: (record) => rupeesCompact(paymentSummary(record).demand),
    cellClassName: "whitespace-nowrap font-mono font-bold text-text",
  },
  {
    header: "Paid (₹)",
    render: (record) => rupeesCompact(paymentSummary(record).paid),
    cellClassName: "whitespace-nowrap font-mono text-green",
  },
  {
    header: "Balance (₹)",
    render: (record) => rupeesCompact(paymentSummary(record).balance),
    cellClassName: (record) =>
      `whitespace-nowrap font-mono font-bold ${
        paymentSummary(record).balance > 0 ? "text-red" : "text-green"
      }`,
  },
  {
    header: "Outstanding %",
    render: (record) => {
      const { outstandingPct } = paymentSummary(record);
      return (
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-16 overflow-hidden rounded-full border border-border2 bg-surface2">
            <div
              className={`h-full rounded-full ${outstandingTone(outstandingPct)}`}
              style={{ width: `${outstandingPct}%` }}
            />
          </div>
          <span className="font-mono text-[10.5px] text-text2">{outstandingPct}%</span>
        </div>
      );
    },
    cellClassName: "whitespace-nowrap",
  },
];

export default function PaymentRegister() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<PaymentRecord | null>(null);
  const { client } = useActiveClient();
  const { allNotices } = useClientNotices();

  const allRecords = buildPaymentRecords(allNotices);

  const rows = allRecords.filter((record) => {
    const { balance } = paymentSummary(record);
    if (filter === "Outstanding") return balance > 0;
    if (filter === "Cleared") return balance === 0;
    return true;
  });

  const totals = aggregateSummary(allRecords);
  const kpis: KpiCardData[] = [
    { label: "Total Demand", value: rupeesCompact(totals.demand), meta: `${allRecords.length} notices` },
    { label: "Total Recovered", value: rupeesCompact(totals.paid), meta: "Voluntary + protest + pre-deposit", tone: "text-green" },
    {
      label: "Outstanding Balance",
      value: rupeesCompact(totals.balance),
      meta: totals.balance > 0 ? "Still due" : "Fully cleared",
      tone: totals.balance > 0 ? "text-red" : "text-green",
    },
    { label: "Recovery Rate", value: `${totals.paidPct}%`, meta: "Of total demand", tone: "text-accent" },
  ];

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <IndianRupee className="h-4 w-4 text-text2" strokeWidth={2} />
          Payment Register — {client.name}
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

      <KpiGrid items={kpis} />

      <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
        <Table
          columns={columns}
          rows={rows}
          rowKey={(record) => record.noticeId}
          onRowClick={setSelected}
          rowTitle="Click to view payment breakdown"
        />
      </div>

      <PaymentDrawer record={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
