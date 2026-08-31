"use client";

import { useState } from "react";
import { Plug } from "lucide-react";
import KpiGrid from "@/components/KpiGrid/KpiGrid";
import Table, { type TableColumn } from "@/components/Table/Table";
import Badge from "@/components/ui/Badge";
import {
  consentLabel,
  consentTone,
  gstinRows,
  type GstinRow,
} from "@/constants/clients";
import GstAuthModal from "./GstAuthModal";

const connectedCount = gstinRows.filter((r) => r.consent === "active").length;
const expiringCount = gstinRows.filter((r) => r.consent === "expiring").length;
const expiredCount = gstinRows.filter((r) => r.consent === "expired").length;
const noneCount = gstinRows.filter((r) => r.consent === "none").length;
const notSyncingCount = expiredCount + noneCount;

const kpis = [
  {
    label: "Connected",
    value: String(connectedCount),
    tone: "text-green",
    meta: "Checked every morning at 08:10",
  },
  {
    label: "Expiring Soon",
    value: String(expiringCount),
    tone: "text-gold",
    meta: "Re-authorise before it lapses",
  },
  {
    label: "Lapsed",
    value: String(expiredCount),
    tone: "text-red",
    meta: "Sync paused for these",
  },
  {
    label: "Never Connected",
    value: String(noneCount),
    tone: "text-text3",
    meta: "Notices must be added by hand",
  },
];

const howItWorks = [
  {
    title: "You enter the GSTIN and portal user ID",
    detail: "LitWatch never asks for or stores the portal password",
  },
  {
    title: "The taxpayer approves with an OTP",
    detail: "Sent by GSTN to the mobile registered against that GSTIN",
  },
  {
    title: "LitWatch checks the portal each morning",
    detail: "Notice list first, then full details and the PDF for anything new",
  },
  {
    title: "Authorisation expires",
    detail: "You are reminded before it lapses; syncing pauses until renewed",
  },
];

const canDo = [
  "Read the list of notices and orders issued to the registration",
  "Download notice PDFs and their annexures",
  "Read replies already filed on the portal",
];

const cannotDo = [
  "File anything on the portal",
  "View or file returns",
  "Make payments or amend the registration",
];

export default function GstinConnections() {
  const [authTarget, setAuthTarget] = useState<GstinRow | null>(null);
  const [authOpen, setAuthOpen] = useState(false);

  const openAuth = (row: GstinRow | null) => {
    setAuthTarget(row);
    setAuthOpen(true);
  };

  const columns: TableColumn<GstinRow>[] = [
    {
      header: "GSTIN",
      render: (row) => (
        <span className="rounded border border-accent/20 bg-accent-dim px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
          {row.gstin}
        </span>
      ),
    },
    {
      header: "Client",
      render: (row) => (
        <span className="flex items-center gap-1.5">
          <span className={`h-4 w-4 shrink-0 rounded ${row.color}`} />
          {row.client}
        </span>
      ),
      cellClassName: "whitespace-nowrap text-[11px] text-text",
    },
    {
      header: "Location",
      render: (row) => (
        <div>
          <div className="text-text2">{row.city}</div>
          <div className="text-[10px] text-text3">
            {row.state} · {row.code}
          </div>
        </div>
      ),
      cellClassName: "whitespace-nowrap",
    },
    {
      header: "Authorisation",
      render: (row) => <Badge tone={consentTone(row.consent)}>{consentLabel(row)}</Badge>,
      cellClassName: "whitespace-nowrap",
    },
    {
      header: "Valid Until",
      render: (row) => row.validUntil,
      cellClassName: (row) =>
        `whitespace-nowrap font-mono text-[11px] ${
          row.consent === "expiring" ? "text-gold" : "text-text3"
        }`,
    },
    {
      header: "Last Checked",
      render: (row) => row.lastChecked,
      cellClassName: "whitespace-nowrap text-[11px] text-text3",
    },
    {
      header: "Notices",
      render: (row) => row.notices,
      cellClassName: "whitespace-nowrap font-mono text-text",
    },
    {
      header: "Action",
      render: (row) =>
        row.consent === "active" ? (
          <button
            type="button"
            onClick={(event) => event.stopPropagation()}
            className="cursor-pointer whitespace-nowrap rounded-[5px] border border-border bg-surface px-2.5 py-2 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Check now
          </button>
        ) : (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              openAuth(row);
            }}
            className="cursor-pointer whitespace-nowrap rounded-app bg-accent px-3 py-1.5 text-[11px] font-semibold text-white hover:opacity-90"
          >
            {row.consent === "none" ? "Connect" : "Re-authorise"}
          </button>
        ),
    },
  ];

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-[13px] font-bold text-text">
          <Plug className="h-4 w-4 text-text2" strokeWidth={2} />
          GSTIN Connections — GST Portal Authorisation
          <span className="text-[11px] font-normal text-text3">
            (read-only access, granted by the taxpayer)
          </span>
        </div>
        <button
          type="button"
          onClick={() => openAuth(null)}
          className="h-7 cursor-pointer rounded-app bg-accent px-2.5 text-[11px] font-semibold text-white hover:opacity-90"
        >
          ＋ Connect GSTIN
        </button>
      </div>

      <KpiGrid items={kpis} />

      {notSyncingCount > 0 && (
        <div className="rounded-r-[6px] border-l-[3px] border-red bg-red/[0.06] px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
          <strong className="text-text">
            {notSyncingCount} registrations are not syncing.
          </strong>{" "}
          Notices issued against them will not appear here unless someone
          uploads them. Re-authorise to resume automatic retrieval.
        </div>
      )}

      <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <span className="h-2 w-2 rounded-full bg-accent" />
          All Registrations ({gstinRows.length})
        </div>
        <div className="mt-3">
          <Table columns={columns} rows={gstinRows} rowKey={(row) => row.gstin} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
          <div className="flex items-center gap-2 text-[13px] font-bold text-text">
            <span className="h-2 w-2 rounded-full bg-teal" />
            How the connection works
          </div>
          <div className="mt-3">
            {howItWorks.map((step, index) => (
              <div
                key={step.title}
                className={`flex gap-2.5 py-2.5 ${
                  index < howItWorks.length - 1 ? "border-b border-border2" : ""
                }`}
              >
                <div className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-accent-dim text-[10.5px] font-bold text-accent">
                  {index + 1}
                </div>
                <div>
                  <div className="text-[12px] font-semibold text-text">
                    {step.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-text3">
                    {step.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
          <div className="flex items-center gap-2 text-[13px] font-bold text-text">
            <span className="h-2 w-2 rounded-full bg-purple" />
            What LitWatch can and cannot do
          </div>
          <div className="mt-3 rounded-app border border-border bg-surface2 p-3.5">
            {canDo.map((item) => (
              <div key={item} className="flex items-start gap-2.5 py-1 text-[11.5px] text-text2">
                <b className="shrink-0 font-mono text-green">✓</b>
                {item}
              </div>
            ))}
          </div>
          <div className="mt-2.5 rounded-app border border-red/20 bg-red/[0.04] p-3.5">
            {cannotDo.map((item) => (
              <div key={item} className="flex items-start gap-2.5 py-1 text-[11.5px] text-text2">
                <b className="shrink-0 font-mono text-red">✕</b>
                {item}
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
            Read-only by design. Replies are filed by your consultant, on the
            portal, from the approved document.
          </div>
        </div>
      </div>

      <GstAuthModal
        open={authOpen}
        target={authTarget}
        onClose={() => setAuthOpen(false)}
      />
    </div>
  );
}
