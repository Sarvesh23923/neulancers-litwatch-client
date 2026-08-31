"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, ScrollText, Users } from "lucide-react";
import NewNoticeModal from "@/containers/Header/NewNoticeModal";
import { rupees, type Notice } from "@/constants/notices";
import { useActiveClient } from "@/wrappers/ActiveClientProvider";
import { recentClients, recentNotices } from "./recentActivity";
import SectionTimelineTable from "./SectionTimelineTable";
import TimelineCalendar from "./TimelineCalendar";

const RISK_BG: Record<Notice["risk"], string> = {
  critical: "bg-red",
  high: "bg-gold",
  medium: "bg-accent",
  low: "bg-green",
};

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// stand-in for the signed-in user until this reads off a real session
const CURRENT_USER = "Naveen";

function greetingWord(hour: number) {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17 && hour < 21) return "Good evening";
  return "Good night";
}

function ClientTile({
  client,
  onOpen,
}: {
  client: (typeof recentClients)[number];
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-full items-center gap-2.5 rounded-app px-2 py-2.5 text-left transition-colors hover:bg-surface2"
    >
      <div
        className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-app text-[11.5px] font-bold text-white ${client.color}`}
      >
        {client.dot}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[12.5px] font-bold text-text">{client.name}</div>
        <div className="truncate text-[10.5px] text-text3">
          {client.states.join(" · ")}
          {client.moreStates > 0 ? ` +${client.moreStates} more` : ""} ·{" "}
          {client.openMatters} open matter{client.openMatters === 1 ? "" : "s"}
        </div>
      </div>
      <div className="shrink-0 text-right">
        <div className="font-mono text-[12px] font-bold text-text">{rupees(client.exposure)}</div>
        <div className="mt-0.5 whitespace-nowrap text-[9.5px] text-text3">{client.lastActivity}</div>
      </div>
      <ChevronRight className="h-[15px] w-[15px] shrink-0 text-text3 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-accent" />
    </button>
  );
}

function NoticeTile({
  notice,
  onOpen,
}: {
  notice: (typeof recentNotices)[number];
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex w-full items-center gap-2.5 rounded-app px-2 py-2.5 text-left transition-colors hover:bg-surface2"
    >
      <div
        className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-app text-[11.5px] font-bold text-white ${RISK_BG[notice.risk]}`}
      >
        {notice.type.slice(0, 2).toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[12.5px] font-bold text-text">{notice.clientName}</div>
        <div className="truncate text-[10.5px] text-text3">
          {notice.id} · {notice.type} · {notice.label}
        </div>
      </div>
      <div className="shrink-0 text-right">
        <div className="font-mono text-[12px] font-bold text-text">{rupees(notice.amount)}</div>
        <div className="mt-0.5 whitespace-nowrap text-[9.5px] text-text3">Filed {notice.filed}</div>
      </div>
      <ChevronRight className="h-[15px] w-[15px] shrink-0 text-text3 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-accent" />
    </button>
  );
}

export default function LitigationDashboard() {
  const router = useRouter();
  const { setClientKey } = useActiveClient();
  const [newNoticeOpen, setNewNoticeOpen] = useState(false);
  const now = new Date();
  const eyebrow = `${WEEKDAYS[now.getDay()]} · ${now.getDate()} ${SHORT_MONTHS[now.getMonth()]} ${now.getFullYear()}`;
  const asOf = `${String(now.getDate()).padStart(2, "0")} ${SHORT_MONTHS[now.getMonth()]} ${now.getFullYear()}`;

  function openClient(clientKey: string) {
    setClientKey(clientKey);
    router.push("/command-hub");
  }

  return (
    <div className="flex flex-col gap-4 bg-bg p-3 sm:gap-5 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-text3">
            {eyebrow}
          </div>
          <h1 className="text-[19px] font-bold tracking-tight text-accent sm:text-[24px]">
            {greetingWord(now.getHours())}, {CURRENT_USER}
          </h1>
          <p className="mt-1 text-[12px] text-text3">
            A single view of active clients, live notices, upcoming dates and the statutory clock.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-[11px] font-semibold text-text2">
            <span className="h-1.5 w-1.5 rounded-full bg-green" />
            As of {asOf}
          </div>
          <button
            type="button"
            onClick={() => setNewNoticeOpen(true)}
            className="flex h-[34px] cursor-pointer items-center gap-1.5 rounded-app bg-accent px-4 text-[12.5px] font-bold text-white shadow-app-md transition-[opacity,transform] duration-150 hover:-translate-y-px hover:opacity-90"
          >
            <span className="text-[14px] leading-none">+</span>
            Add Notice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-app-lg border border-border bg-surface p-4 shadow-app">
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-[13.5px] font-bold text-text">
              <Users className="h-4 w-4 text-accent" strokeWidth={1.7} />
              Top 3 Recent Clients
            </h3>
            <Link
              href="/client-portfolio"
              className="flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline"
            >
              View all clients
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
          <div>
            {recentClients.map((client) => (
              <ClientTile key={client.key} client={client} onOpen={() => openClient(client.key)} />
            ))}
          </div>
        </div>

        <div className="rounded-app-lg border border-border bg-surface p-4 shadow-app">
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-[13.5px] font-bold text-text">
              <ScrollText className="h-4 w-4 text-accent" strokeWidth={1.7} />
              Top 3 Recent Notices
            </h3>
            <Link
              href="/notice-register"
              className="flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline"
            >
              View all notices
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
          <div>
            {recentNotices.map((notice) => (
              <NoticeTile key={notice.id} notice={notice} onOpen={() => openClient(notice.clientKey)} />
            ))}
          </div>
        </div>
      </div>

      <TimelineCalendar />

      <SectionTimelineTable />

      <NewNoticeModal open={newNoticeOpen} onClose={() => setNewNoticeOpen(false)} />
    </div>
  );
}
