"use client";

import { useRouter } from "next/navigation";
import { Clock, GitCompare, MapPin, RefreshCw } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Table, { type TableColumn } from "@/components/Table/Table";
import { clients, type ClientAccount } from "@/constants/clients";
import {
  allNoticesByClient,
  computeNoticeStats,
  locationsByClient,
  riskTone,
  rupees,
  type Risk,
} from "@/constants/notices";
import { useActiveClient } from "@/wrappers/ActiveClientProvider";

const riskOrder: Risk[] = ["critical", "high", "medium", "low"];

// every client reads with the same accent here, rather than each client's
// own `color` (used elsewhere, e.g. GSTIN Connections) — Client Portfolio is
// a neutral comparison view across clients, so nothing about the palette
// should suggest one client outranks another
const CLIENT_ACCENT = "bg-accent";
const CLIENT_ACCENT_TEXT = "text-accent";

function statsFor(clientKey: string) {
  const notices = allNoticesByClient[clientKey];
  const base = computeNoticeStats(notices);
  const byRisk = riskOrder.reduce(
    (acc, risk) => {
      acc[risk] = notices.filter((notice) => notice.risk === risk).length;
      return acc;
    },
    {} as Record<Risk, number>
  );
  return { ...base, byRisk };
}

// the HQ registration's consultant reads as the client's lead — every
// client's first location is their headquarters state, so this needs no
// extra data
function leadConsultant(clientKey: string) {
  const locations = locationsByClient[clientKey];
  const hq = locations.find((location) => location.city.includes("HQ")) ?? locations[0];
  return hq.consultant;
}

function ClientCard({
  client,
  onEnterWorkspace,
}: {
  client: ClientAccount;
  onEnterWorkspace: () => void;
}) {
  const stats = statsFor(client.key);
  const textTone = CLIENT_ACCENT_TEXT;
  const syncing = client.registrations.filter((r) => r.consent === "active").length;

  return (
    <div className="relative overflow-hidden rounded-app-lg border border-border bg-surface p-4 shadow-app transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-app-md sm:p-5">
      <span className={`absolute inset-x-0 top-0 h-[3px] ${CLIENT_ACCENT}`} />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-app-lg text-[16px] font-black text-white ${CLIENT_ACCENT}`}
          >
            {client.dot}
          </div>
          <div>
            <div className="text-[16px] font-bold leading-tight text-text">{client.name}</div>
            <div className="mt-0.5 text-[11px] text-text3">{client.sector}</div>
          </div>
        </div>
        <span className="font-mono text-[10px] text-text3">{client.pan}</span>
      </div>

      <div className="mt-3.5 grid grid-cols-3 gap-2">
        <div className="rounded-app border border-border2 bg-surface2 px-2.5 py-2 text-center">
          <div className={`font-mono text-[17px] font-extrabold ${textTone}`}>{stats.total}</div>
          <div className="mt-0.5 text-[9.5px] uppercase tracking-wide text-text3">Notices</div>
        </div>
        <div className="rounded-app border border-border2 bg-surface2 px-2.5 py-2 text-center">
          <div className="font-mono text-[17px] font-extrabold text-red">{stats.critical}</div>
          <div className="mt-0.5 text-[9.5px] uppercase tracking-wide text-text3">Critical</div>
        </div>
        <div className="rounded-app border border-border2 bg-surface2 px-2.5 py-2 text-center">
          <div className="truncate font-mono text-[13px] font-extrabold text-gold">
            {rupees(stats.totalDemand)}
          </div>
          <div className="mt-0.5 text-[9.5px] uppercase tracking-wide text-text3">Demand</div>
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {riskOrder.map((risk) => (
          <Badge key={risk} tone={riskTone(risk)}>
            {risk}: {stats.byRisk[risk]}
          </Badge>
        ))}
        {stats.overdue > 0 && (
          <Badge tone="bg-red/12 text-red">{stats.overdue} OVERDUE</Badge>
        )}
      </div>

      <div className="mb-4 mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-text3">
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3 w-3" strokeWidth={2} /> {client.registrations.length} states
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3 w-3" strokeWidth={2} /> {stats.dueSoon} due in 7d
        </span>
        <span className="inline-flex items-center gap-1">
          <RefreshCw className="h-3 w-3" strokeWidth={2} /> {syncing} syncing
        </span>
      </div>

      <button
        type="button"
        onClick={onEnterWorkspace}
        className={`flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-app text-[12.5px] font-bold text-white transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:shadow-app-md hover:opacity-90 ${CLIENT_ACCENT}`}
      >
        Enter Workspace → {client.shortName}
      </button>
    </div>
  );
}

// mirrors the mockup's comparison table exactly — metrics as rows, one
// column per client — generalised from its hardcoded 2-client version to
// however many clients() holds; Table's own horizontal scroll (with the
// scroll-hint arrows below 1440px) is what keeps 7 client columns usable
// instead of hardcoding a scroll wrapper here
type ComparisonRow = { metric: string; values: React.ReactNode[] };

function metricRow(
  metric: string,
  valueFor: (client: ClientAccount, stats: ReturnType<typeof statsFor>) => React.ReactNode
): ComparisonRow {
  return {
    metric,
    values: clients.map((client) => valueFor(client, statsFor(client.key))),
  };
}

export default function ClientPortfolio() {
  const router = useRouter();
  const { setClientKey } = useActiveClient();

  const combined = clients.reduce(
    (sum, client) => {
      const stats = statsFor(client.key);
      return {
        notices: sum.notices + stats.total,
        demand: sum.demand + stats.totalDemand,
        overdue: sum.overdue + stats.overdue,
        dueSoon: sum.dueSoon + stats.dueSoon,
      };
    },
    { notices: 0, demand: 0, overdue: 0, dueSoon: 0 }
  );

  const heroStats = [
    { label: "Active Clients", value: String(clients.length), tone: "text-[#7EB3FF]" },
    { label: "Total Notices", value: String(combined.notices), tone: "text-[#FFD580]" },
    { label: "Combined Demand", value: rupees(combined.demand), tone: "text-[#FF8A80]" },
    { label: "Overdue Matters", value: String(combined.overdue), tone: "text-[#FF8A80]" },
    { label: "Due in 7 Days", value: String(combined.dueSoon), tone: "text-[#CE93D8]" },
  ];

  const comparisonRows: ComparisonRow[] = [
    metricRow("Sector", (client) => client.sector),
    metricRow("States / GSTINs", (client) => `${client.registrations.length} states`),
    metricRow("Total Notices", (_client, stats) => stats.total),
    metricRow("Critical Risk", (_client, stats) => stats.byRisk.critical),
    metricRow("High Risk", (_client, stats) => stats.byRisk.high),
    metricRow("Total Tax Demand", (_client, stats) => rupees(stats.totalDemand)),
    metricRow("Overdue Responses", (_client, stats) => stats.overdue),
    metricRow("Due in 7 Days", (_client, stats) => stats.dueSoon),
    metricRow(
      "Registrations Syncing",
      (client) => client.registrations.filter((r) => r.consent === "active").length
    ),
    metricRow("Lead Consultant", (client) => leadConsultant(client.key).name),
  ];

  const comparisonColumns: TableColumn<ComparisonRow>[] = [
    {
      header: "Metric",
      render: (row) => row.metric,
      cellClassName: "whitespace-nowrap text-[11.5px] font-semibold text-text2",
    },
    ...clients.map((client, index) => ({
      header: client.name,
      render: (row: ComparisonRow) => row.values[index],
      headerClassName: CLIENT_ACCENT_TEXT,
      cellClassName: "whitespace-nowrap font-mono font-bold text-text",
    })),
  ];

  const enterWorkspace = (clientKey: string) => {
    setClientKey(clientKey);
    router.push("/command-hub");
  };

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="relative overflow-hidden rounded-app-lg border border-accent/25 bg-gradient-to-br from-[#1A2744] to-[#0D1A38] p-6 shadow-app-md sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-[250px] w-[250px] rounded-full bg-[radial-gradient(circle,rgba(26,111,212,0.15),transparent_70%)]" />

        <div className="relative">
          <div className="text-[10px] font-bold uppercase tracking-[2px] text-white/50">
            LitWatch Intelligence Platform
          </div>
          <h1 className="mt-2 text-[22px] font-extrabold tracking-tight text-white sm:text-[26px]">
            Multi-Client GST Litigation Dashboard
          </h1>
          <p className="mt-1.5 max-w-[520px] text-[13px] leading-relaxed text-white/60">
            Unified view across all client portfolios. Real-time notice tracking,
            AI-powered risk analysis, and deadline intelligence for your entire practice.
          </p>

          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-4 sm:gap-x-8">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div className={`font-mono text-[20px] font-extrabold sm:text-[22px] ${stat.tone}`}>
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[10px] uppercase tracking-wide text-white/50">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {clients.map((client) => (
          <ClientCard
            key={client.key}
            client={client}
            onEnterWorkspace={() => enterWorkspace(client.key)}
          />
        ))}
      </div>

      <div className="rounded-app-lg border border-border bg-surface shadow-app">
        <div className="flex items-center gap-2 border-b border-border bg-surface2 px-4 py-3 text-[13px] font-bold text-text">
          <GitCompare className="h-4 w-4" strokeWidth={2} /> Cross-Client Comparison
        </div>
        <div className="p-3 sm:p-4">
          <Table
            columns={comparisonColumns}
            rows={comparisonRows}
            rowKey={(row) => row.metric}
            rowsPerPage={false}
          />
        </div>
      </div>
    </div>
  );
}
