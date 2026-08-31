"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell } from "lucide-react";
import { navLabelForPath } from "@/constants/navigation";
import { computeNoticeStats } from "@/constants/notices";
import { useClientNotices } from "@/hooks/useClientNotices";
import { PORTFOLIO_KEY, useActiveClient } from "@/wrappers/ActiveClientProvider";
import { useSettingsTab } from "@/wrappers/SettingsTabProvider";
import NewNoticeModal from "./NewNoticeModal";

type HeaderProps = {
  onMenuClick?: () => void;
  onOpenCopilot?: () => void;
};

export default function Header({ onMenuClick, onOpenCopilot }: HeaderProps) {
  const pathname = usePathname();
  const activeItem = navLabelForPath(pathname);
  const { tabLabel } = useSettingsTab();
  const { client, clientKey } = useActiveClient();
  const { allNotices } = useClientNotices();
  const stats = computeNoticeStats(allNotices);
  const [newNoticeOpen, setNewNoticeOpen] = useState(false);
  // no client picked yet — reads off clientKey (not the route), so the
  // crumb/pill/button stay in the "no client" state on every page reachable
  // from Client Portfolio's reduced sidebar, not just /client-portfolio itself
  const onPortfolio = clientKey === PORTFOLIO_KEY;

  return (
    <header className="flex h-header-h shrink-0 items-center justify-between border-b border-border bg-surface px-3 sm:px-5">
      <div className="flex items-center gap-1.5 text-[13px]">
        <button
          type="button"
          onClick={onMenuClick}
          className="mr-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-app text-text3 hover:bg-surface2 lg:hidden"
        >
          <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
            <path
              d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <span className="hidden text-text3 sm:inline">
          {onPortfolio ? "LitWatch" : client.shortName}
        </span>
        <span className="hidden text-text3 sm:inline">›</span>
        <span className={tabLabel ? "text-text3" : "font-semibold text-text"}>
          {activeItem}
        </span>
        {tabLabel && (
          <>
            <span className="hidden text-text3 sm:inline">›</span>
            <span className="font-semibold text-text">{tabLabel}</span>
          </>
        )}
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {!onPortfolio && (stats.overdue > 0 || stats.dueSoon > 0) && (
          <div className="hidden items-center gap-1.5 rounded-full border border-red/20 bg-red/10 px-3 py-1.5 text-[12px] font-medium text-red md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-red" />
            {stats.overdue} overdue, {stats.dueSoon} due soon
          </div>
        )}

        <div className="flex items-center gap-2 rounded-app border border-border px-2 py-1.5 text-text3 md:px-3">
          <span className="text-[13px]">⌕</span>
          <span className="hidden text-[12px] md:inline">Search</span>
        </div>

        <Link
          href={
            pathname.startsWith("/dev")
              ? "/dev/settings?tab=notify"
              : "/settings?tab=notify"
          }
          title="Notifications"
          className="flex items-center gap-1.5 rounded-app border border-border px-3 py-1.5 text-text hover:bg-surface2"
        >
          <Bell className="h-4 w-4" strokeWidth={2} />
        </Link>

        <button
          type="button"
          onClick={onOpenCopilot}
          className="flex cursor-pointer items-center gap-1.5 rounded-app border border-border px-3 py-1.5 text-[12px] font-medium text-text hover:bg-surface2"
        >
          <span className="text-[13px]">✦</span>
          <span className="hidden md:inline">Ask AI</span>
        </button>

        {onPortfolio ? (
          <Link
            href="/client-portfolio"
            className="flex items-center gap-1.5 rounded-app bg-accent px-3 py-1.5 text-[12px] font-medium text-white hover:opacity-90"
          >
            View Portfolio
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setNewNoticeOpen(true)}
            className="flex cursor-pointer items-center gap-1.5 rounded-app bg-accent px-3 py-1.5 text-[12px] font-medium text-white hover:opacity-90"
          >
            <span className="text-[13px]">＋</span>
            <span className="hidden sm:inline">New Notice</span>
          </button>
        )}
      </div>

      <NewNoticeModal open={newNoticeOpen} onClose={() => setNewNoticeOpen(false)} />
    </header>
  );
}
