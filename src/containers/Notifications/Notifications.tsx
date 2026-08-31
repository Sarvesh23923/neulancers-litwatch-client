"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import Badge from "@/components/ui/Badge";
import {
  alertRules,
  notificationIcon,
  notifications,
} from "./notificationItems";

type NotificationsProps = {
  /** dropped into a Settings tab instead of rendered as its own page — skips
   * the page-level background and padding since Settings already provides those */
  embedded?: boolean;
};

export default function Notifications({ embedded = false }: NotificationsProps) {
  // the fixture's flags are the starting point only — read state is held here
  // rather than mutated on the module, so it survives a re-render without
  // leaking between mounts. Opening a notification doesn't clear it; "Mark all
  // read" is the only thing that does
  const [unreadIds, setUnreadIds] = useState(() =>
    notifications.filter((item) => item.unread).map((item) => item.id)
  );

  return (
    <div className={embedded ? "flex flex-col gap-3" : "flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5"}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <Bell className="h-4 w-4 text-text2" strokeWidth={2} />
          Notifications
        </div>
        <button
          type="button"
          onClick={() => setUnreadIds([])}
          disabled={unreadIds.length === 0}
          className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent disabled:cursor-default disabled:opacity-50 disabled:hover:border-border disabled:hover:text-text3"
        >
          Mark all read
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
          <div className="flex flex-wrap items-center gap-2 text-[13px] font-bold text-text">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Recent
            {unreadIds.length > 0 && (
              <Badge tone="bg-azure/10 text-azure">
                {unreadIds.length} unread
              </Badge>
            )}
          </div>

          <div className="mt-2">
            {notifications.map((item) => {
              const { icon: Icon, tone } = notificationIcon(item.kind);
              const unread = unreadIds.includes(item.id);

              return (
                <div
                  key={item.id}
                  title="Click to open the related matter"
                  className={`flex cursor-pointer gap-3 border-b border-border2 py-3.5 last:border-b-0 ${
                    unread
                      ? "-mx-3 bg-accent-dim px-3 sm:-mx-4 sm:px-4"
                      : "hover:bg-accent/5"
                  }`}
                >
                  <div
                    className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-app ${tone}`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[12.5px] font-semibold text-text">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-text3">
                      {item.detail}
                    </div>
                  </div>
                  <div className="whitespace-nowrap font-mono text-[10.5px] text-text3">
                    {item.time}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
          <div className="flex items-center gap-2 text-[13px] font-bold text-text">
            <span className="h-2 w-2 rounded-full bg-teal" />
            What you are alerted about
          </div>

          <div className="mt-2">
            {alertRules.map(([rule, when]) => (
              <div
                key={rule}
                className="border-b border-border2 py-3 last:border-b-0"
              >
                <div className="text-[12.5px] font-semibold text-text">
                  {rule}
                </div>
                <div className="mt-0.5 text-[11px] text-text3">{when}</div>
              </div>
            ))}
          </div>

          {/* pointless once this is already rendered inside Settings itself */}
          {!embedded && (
            <Link
              href="/settings"
              className="mt-3 inline-flex h-7 items-center rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
            >
              Notification settings
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
