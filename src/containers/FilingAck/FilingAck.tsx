"use client";

import { useState } from "react";
import { FileCheck2 } from "lucide-react";
import KpiGrid from "@/components/KpiGrid/KpiGrid";
import Table, { type TableColumn } from "@/components/Table/Table";
import Badge from "@/components/ui/Badge";
import { PORTFOLIO_KEY, useActiveClient } from "@/wrappers/ActiveClientProvider";
import FilingModal from "./FilingModal";
import {
  filingStatusLabel,
  filingStatusTone,
  filings as allFilings,
  type Filing,
} from "./filings";

export default function FilingAck() {
  const [recording, setRecording] = useState<Filing | null>(null);
  const { client, clientKey } = useActiveClient();

  // no client picked yet shows every client's filings — the table already
  // has its own Client column, so nothing else needs to change to make that
  // legible; picking a client narrows it down
  const filings =
    clientKey === PORTFOLIO_KEY
      ? allFilings
      : allFilings.filter((filing) => filing.client === client.shortName);
  const filedCount = filings.filter((f) => f.status === "filed").length;
  const readyCount = filings.filter((f) => f.status === "approved").length;

  const kpis = [
    {
      label: "Approved, Awaiting Filing",
      value: String(readyCount),
      tone: "text-gold",
      meta: "Ready to submit on the portal",
    },
    {
      label: "Filed This Month",
      value: String(filedCount),
      tone: "text-green",
      meta: "Acknowledgements received",
    },
    {
      label: "Appeal Windows Open",
      value: "1",
      tone: "text-text",
      meta: "DRC-07 · closes 04 Oct",
    },
    {
      label: "Average Turnaround",
      value: "4.2 days",
      tone: "text-text",
      meta: "Notice received to reply filed",
    },
  ];

  const columns: TableColumn<Filing>[] = [
    {
      header: "Matter",
      render: (filing) => (
        <div>
          <span className="rounded border border-accent/20 bg-accent-dim px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
            {filing.id}
          </span>
          <div className="mt-0.5 text-[10.5px] text-text3">{filing.type}</div>
        </div>
      ),
    },
    {
      header: "Client",
      render: (filing) => filing.client,
      cellClassName: "whitespace-nowrap text-[11.5px] text-text",
    },
    {
      header: "Reply Form",
      render: (filing) => (
        <Badge tone="bg-azure/10 text-azure">{filing.reply}</Badge>
      ),
      cellClassName: "whitespace-nowrap",
    },
    {
      header: "Status",
      render: (filing) => (
        <Badge tone={filingStatusTone(filing.status)}>
          {filingStatusLabel(filing.status)}
        </Badge>
      ),
      cellClassName: "whitespace-nowrap",
    },
    {
      header: "ARN",
      render: (filing) => filing.arn,
      cellClassName: "whitespace-nowrap font-mono text-[11px] text-text2",
    },
    {
      header: "Filed",
      render: (filing) => filing.filed,
      cellClassName: "whitespace-nowrap text-[11px] text-text3",
    },
    {
      header: "Acknowledgement",
      render: (filing) => filing.ack,
      cellClassName: (filing) =>
        `whitespace-nowrap text-[11px] ${
          filing.status === "filed" ? "text-green" : "text-text3"
        }`,
    },
    {
      header: "Action",
      render: (filing) =>
        filing.status === "approved" ? (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setRecording(filing);
            }}
            className="cursor-pointer whitespace-nowrap rounded-app bg-accent px-3 py-1.5 text-[11px] font-semibold text-white hover:opacity-90"
          >
            Record filing
          </button>
        ) : filing.status === "filed" ? (
          <button
            type="button"
            onClick={(event) => event.stopPropagation()}
            className="cursor-pointer whitespace-nowrap rounded-[5px] border border-border bg-surface px-2.5 py-2 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            View ack
          </button>
        ) : (
          <button
            type="button"
            onClick={(event) => event.stopPropagation()}
            className="cursor-pointer whitespace-nowrap rounded-[5px] border border-border bg-surface px-2.5 py-2 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Draft reply
          </button>
        ),
    },
  ];

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <FileCheck2 className="h-4 w-4 text-text2" strokeWidth={2} />
          Filing &amp; Acknowledgement
        </div>
        <button
          type="button"
          className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
        >
          Export
        </button>
      </div>

      <KpiGrid items={kpis} />

      <div className="rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
        <strong className="text-text">LitWatch does not file on the portal.</strong>{" "}
        Approved replies are downloaded and filed by your team, then the ARN
        and acknowledgement are recorded here to close the matter.
      </div>

      <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Filing Register
        </div>
        <div className="mt-3">
          <Table columns={columns} rows={filings} rowKey={(filing) => filing.id} />
        </div>
      </div>

      <FilingModal filing={recording} onClose={() => setRecording(null)} />
    </div>
  );
}
