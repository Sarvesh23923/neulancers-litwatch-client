"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Users } from "lucide-react";
import KpiGrid from "@/components/KpiGrid/KpiGrid";
import Table, { type TableColumn } from "@/components/Table/Table";
import Badge from "@/components/ui/Badge";
import {
  clients,
  consentLabel,
  consentTone,
  type ClientAccount,
} from "@/constants/clients";
import { rupees } from "@/constants/notices";
import { useActiveClient } from "@/wrappers/ActiveClientProvider";
import AddClientModal from "./AddClientModal";
import { pipeline, type PipelineEntry } from "./pipeline";

const totalNotices = clients.reduce((sum, client) => sum + client.notices, 0);
const totalDemand = clients.reduce((sum, client) => sum + client.demand, 0);
const totalOverdue = clients.reduce((sum, client) => sum + client.overdue, 0);
const totalRegistrations = clients.reduce(
  (sum, client) => sum + client.registrations.length,
  0
);
const activeRegistrations = clients.reduce(
  (sum, client) =>
    sum + client.registrations.filter((r) => r.consent === "active").length,
  0
);

const kpis = [
  {
    label: "Active Engagements",
    value: String(clients.length),
    meta: `${pipeline.length} more in onboarding`,
  },
  {
    label: "GST Registrations",
    value: String(totalRegistrations),
    meta: `${activeRegistrations} syncing with the portal`,
  },
  {
    label: "Combined Exposure",
    value: rupees(totalDemand),
    meta: `${totalNotices} live notices`,
  },
  {
    label: "Needs Attention",
    value: String(totalOverdue),
    tone: "text-red",
    meta: "Overdue across all clients",
  },
];

const pipelineColumns: TableColumn<PipelineEntry>[] = [
  {
    header: "Prospective Client",
    render: (entry) => entry.name,
    cellClassName: "whitespace-nowrap font-semibold text-text",
  },
  {
    header: "Sector",
    render: (entry) => entry.sector,
    cellClassName: "whitespace-nowrap text-[11px] text-text2",
  },
  {
    header: "Stage",
    render: (entry) => <Badge tone="bg-azure/10 text-azure">{entry.stage}</Badge>,
    cellClassName: "whitespace-nowrap",
  },
  {
    header: "Registrations",
    render: (entry) => entry.gstins,
    cellClassName: "whitespace-nowrap font-mono text-text",
  },
  {
    header: "Last Activity",
    render: (entry) => entry.when,
    cellClassName: "whitespace-nowrap text-[11px] text-text3",
  },
  {
    header: "Action",
    render: () => (
      <button
        type="button"
        onClick={(event) => event.stopPropagation()}
        className="cursor-pointer whitespace-nowrap rounded-[5px] border border-border bg-surface px-2.5 py-2 text-[11px] text-text3 hover:border-accent hover:text-accent"
      >
        Continue
      </button>
    ),
  },
];

function ClientCard({
  client,
  isActive,
  onOpenWorkspace,
}: {
  client: ClientAccount;
  isActive: boolean;
  onOpenWorkspace: () => void;
}) {
  const notSyncing = client.registrations.filter(
    (r) => r.consent !== "active"
  ).length;

  return (
    <div className="rounded-app-lg border border-border bg-surface p-3.5 shadow-app sm:p-4">
      <div className="flex flex-wrap items-start gap-3.5">
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-app text-[13px] font-bold text-white ${client.color}`}
        >
          {client.dot}
        </div>
        <div className="min-w-[200px] flex-1">
          <div className="text-[14px] font-bold text-text">{client.name}</div>
          <div className="mt-0.5 text-[11px] text-text3">
            {client.sector} · PAN <span className="font-mono">{client.pan}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/gstin-connections"
            className="flex h-7 cursor-pointer items-center rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Registrations
          </Link>
          <button
            type="button"
            onClick={onOpenWorkspace}
            disabled={isActive}
            className={`h-7 rounded-app px-2.5 text-[11px] font-semibold text-white ${
              isActive
                ? "cursor-default bg-text3"
                : "cursor-pointer bg-accent hover:opacity-90"
            }`}
          >
            {isActive ? "Active workspace ✓" : "Open workspace →"}
          </button>
        </div>
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-wide text-text3">
            Live notices
          </div>
          <div className="mt-0.5 font-mono text-[18px] font-bold text-text">
            {client.notices}
          </div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wide text-text3">
            Exposure
          </div>
          <div className="mt-0.5 font-mono text-[18px] font-bold text-text">
            {rupees(client.demand)}
          </div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wide text-text3">
            Registrations
          </div>
          <div className="mt-0.5 font-mono text-[18px] font-bold text-text">
            {client.registrations.length}
            {notSyncing > 0 && (
              <span className="ml-1 text-[10px] font-bold text-red">
                · {notSyncing} not syncing
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 border-t border-border2 pt-2.5">
        {client.registrations.map((registration) => (
          <div
            key={registration.gstin}
            className="flex flex-wrap items-center gap-2.5 border-b border-border2 py-3 text-[11.5px] last:border-b-0"
          >
            <span className="min-w-[150px] font-mono text-text">
              {registration.gstin}
            </span>
            <span className="flex-1 text-text3">
              {registration.city} · {registration.state}
            </span>
            <span className="font-mono text-text2">
              {registration.notices} notices
            </span>
            <Badge tone={consentTone(registration.consent)}>
              {consentLabel(registration)}
            </Badge>
            {registration.consent !== "active" && (
              <button
                type="button"
                className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
              >
                {registration.consent === "none" ? "Connect" : "Re-authorise"}
              </button>
            )}
          </div>
        ))}
      </div>

      {client.overdue > 0 && (
        <div className="mt-3 rounded-r-[6px] border-l-[3px] border-red bg-red/[0.06] px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
          <strong className="text-text">{client.overdue} overdue.</strong> The
          statutory window has closed on these — a condonation application is
          the route back.
        </div>
      )}
    </div>
  );
}

export default function ClientManagement() {
  const [addingClient, setAddingClient] = useState(false);
  const { clientKey, setClientKey } = useActiveClient();
  const router = useRouter();

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <Users className="h-4 w-4 text-text2" strokeWidth={2} />
          Client Management — Engagements, Registrations &amp; Exposure
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Export roster
          </button>
          <button
            type="button"
            onClick={() => setAddingClient(true)}
            className="h-7 cursor-pointer rounded-app bg-accent px-2.5 text-[11px] font-semibold text-white hover:opacity-90"
          >
            ＋ Add Client
          </button>
        </div>
      </div>

      <KpiGrid items={kpis} />

      <div className="text-[13px] font-bold text-text">Active Engagements</div>

      <div className="flex flex-col gap-3.5">
        {clients.map((client) => (
          <ClientCard
            key={client.key}
            client={client}
            isActive={client.key === clientKey}
            onOpenWorkspace={() => {
              setClientKey(client.key);
              router.push("/command-hub");
            }}
          />
        ))}
      </div>

      <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <span className="h-2 w-2 rounded-full bg-gold" />
          Onboarding Pipeline ({pipeline.length})
        </div>
        <div className="mt-3">
          <Table
            columns={pipelineColumns}
            rows={pipeline}
            rowKey={(entry) => entry.name}
          />
        </div>
      </div>

      <AddClientModal open={addingClient} onClose={() => setAddingClient(false)} />
    </div>
  );
}
