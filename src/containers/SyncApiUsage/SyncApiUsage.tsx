"use client";

import { Activity } from "lucide-react";
import KpiGrid from "@/components/KpiGrid/KpiGrid";
import Meter from "@/components/Meter/Meter";
import Table, { type TableColumn } from "@/components/Table/Table";
import Badge from "@/components/ui/Badge";
import { billing } from "@/constants/billing";
import { gstinRows } from "@/constants/clients";
import {
  apiCalls,
  syncLog,
  syncStatusLabel,
  syncStatusTone,
  type ApiCall,
  type SyncRun,
} from "./syncData";

const totalCalls = apiCalls.reduce((sum, call) => sum + call.calls, 0);
const foundThisWeek = syncLog.reduce((sum, run) => sum + run.found, 0);
const skippedRuns = syncLog.filter((run) => run.status !== "ok").length;
const activeRegistrations = gstinRows.filter((row) => row.consent === "active").length;

const kpis = [
  {
    label: "Calls This Cycle",
    value: totalCalls.toLocaleString("en-IN"),
    meta: `of ${billing.cap.apiCalls.toLocaleString("en-IN")} included`,
  },
  {
    label: "Session Token",
    value: "Valid",
    tone: "text-green",
    meta: "Expires in 47 min · renews on its own",
  },
  {
    label: "Notices Retrieved",
    value: String(foundThisWeek),
    meta: "Brought in automatically this week",
  },
  {
    label: "Skipped Runs",
    value: String(skippedRuns),
    tone: "text-gold",
    meta: "Authorisation lapsed or absent",
  },
];

const apiCallColumns: TableColumn<ApiCall>[] = [
  {
    header: "Request",
    render: (call) => call.name,
    cellClassName: "text-[11.5px] font-semibold text-text",
  },
  {
    header: "Calls",
    render: (call) => call.calls,
    cellClassName: "whitespace-nowrap font-mono text-text",
  },
  {
    header: "When it runs",
    render: (call) => call.when,
    cellClassName: "text-[11px] text-text3",
  },
];

const syncColumns: TableColumn<SyncRun>[] = [
  {
    header: "Run",
    render: (run) => run.time,
    cellClassName: "whitespace-nowrap font-mono text-[11px] text-text3",
  },
  {
    header: "GSTIN",
    render: (run) => (
      <span className="rounded border border-accent/20 bg-accent-dim px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
        {run.gstin}
      </span>
    ),
  },
  {
    header: "Seen",
    render: (run) => run.seen,
    cellClassName: "whitespace-nowrap font-mono text-text",
  },
  {
    header: "New",
    render: (run) => (run.found ? run.found : "—"),
    cellClassName: (run) =>
      `whitespace-nowrap font-mono ${
        run.found ? "font-bold text-accent" : "text-text3"
      }`,
  },
  {
    header: "Result",
    render: (run) => (
      <Badge tone={syncStatusTone(run.status)}>{syncStatusLabel(run.status)}</Badge>
    ),
    cellClassName: "whitespace-nowrap",
  },
];

export default function SyncApiUsage() {
  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <Activity className="h-4 w-4 text-text2" strokeWidth={2} />
          Sync &amp; API Usage — GST Portal Retrieval
        </div>
        <button
          type="button"
          className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
        >
          Sync all now
        </button>
      </div>

      <KpiGrid items={kpis} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
          <div className="flex items-center gap-2 text-[13px] font-bold text-text">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Where the calls went
          </div>
          <div className="mt-3">
            <Meter
              label="Included allowance"
              used={totalCalls}
              cap={billing.cap.apiCalls}
            />
          </div>
          <div className="mt-3">
            <Table columns={apiCallColumns} rows={apiCalls} rowKey={(call) => call.name} />
          </div>
          <div className="mt-3 rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
            Usage scales with the number of connected registrations, not with
            how much the team uses LitWatch. {activeRegistrations} registrations
            checked daily costs roughly {activeRegistrations * 30} calls a
            month.
          </div>
        </div>

        <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
          <div className="flex items-center gap-2 text-[13px] font-bold text-text">
            <span className="h-2 w-2 rounded-full bg-teal" />
            Retrieval Log
          </div>
          <div className="mt-3">
            <Table
              columns={syncColumns}
              rows={syncLog}
              rowKey={(run) => `${run.time}-${run.gstin}`}
            />
          </div>
          <div className="mt-2.5 text-[11px] text-text3">
            Runs at 08:10 daily. Registrations carrying a 7-day statutory
            window (detention, registration cancellation) are checked again
            at 16:10.
          </div>
        </div>
      </div>
    </div>
  );
}
