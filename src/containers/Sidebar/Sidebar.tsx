"use client";

import { usePathname } from "next/navigation";
import NavItem from "@/components/Sidebar/NavItem";
import ActiveClientDropdown from "@/components/Sidebar/ActiveClientDropdown";
import AccountMenu from "@/components/Sidebar/AccountMenu";
import { navSections, portfolioNavSections } from "@/constants/navigation";
import { devPageComponents } from "@/constants/devPages";
import { PORTFOLIO_KEY, useActiveClient } from "@/wrappers/ActiveClientProvider";

type SidebarProps = {
  open?: boolean;
  onClose?: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { clientKey } = useActiveClient();
  const isDev = pathname === "/dev" || pathname.startsWith("/dev/");
  // no client picked yet — reads off clientKey (not the route), so this
  // stays true after navigating to a client-agnostic page like Review Queue
  // or Documents from Client Portfolio's reduced sidebar, instead of
  // reverting to the full per-client nav the instant the URL changes
  const onPortfolio = clientKey === PORTFOLIO_KEY;

  // in /dev, only list items that actually have a container to render —
  // AI Copilot (a sheet, not a page) and the not-yet-built items (Notice
  // Workbench, Litigation Spine, ...) are left off so every link works
  const rawSections = isDev
    ? navSections
        .map((section) => ({
          ...section,
          items: section.items.filter((item) => item.href.slice(1) in devPageComponents),
        }))
        .filter((section) => section.items.length > 0)
    : onPortfolio
      ? portfolioNavSections
      // PRACTICE (Client Management, GSTIN Connections, Sync & API Usage) is
      // practice-wide, not this client's workspace — it stays reachable from
      // Client Portfolio's reduced sidebar, but drops out once a client is
      // picked so it doesn't clutter their per-client nav
      : navSections.filter((section) => section.title !== "PRACTICE");

  // ACCOUNT (Subscription, Notifications, Reports & Export, Audit Log, Help
  // & Support, Settings, AI Copilot) moves out of the scrollable nav list —
  // except in /dev, which lists every section flatly so nothing is hidden
  // from that preview. In production, only Settings reaches AccountMenu's
  // footer popover; the rest live as tabs inside the Settings page itself
  const accountSection = rawSections.find((section) => section.title === "ACCOUNT");
  const sections = isDev
    ? rawSections
    : rawSections.filter((section) => section.title !== "ACCOUNT");

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-full w-sidebar-w flex-col border-r border-border bg-surface transition-transform duration-200 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
      {/* same height as the header so the two bottom borders line up */}
      <div className="flex h-header-h shrink-0 items-center gap-2.5 border-b border-border px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-app bg-accent text-[13px] font-semibold text-white">
          Lw
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-1.5 text-[14px] font-semibold text-text">
            LitWatch
            {isDev && (
              <span className="rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-bold text-white">
                DEV
              </span>
            )}
          </div>
          <div className="text-[10px] font-medium tracking-wide text-text3">
            GST LITIGATION AI
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-app text-text3 hover:bg-surface2 lg:hidden"
        >
          <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
            <path
              d="M4 4l8 8M12 4l-8 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <ActiveClientDropdown />

      <nav className="flex-1 overflow-y-auto py-3">
        {sections.map((section) => (
          <div key={section.title} className="mb-4">
            <div className="px-4 pb-1.5 text-[10px] font-medium tracking-wide text-text3">
              {section.title}
            </div>
            <div className="flex flex-col gap-0.5">
              {/* ACCOUNT never reaches this loop in production — it's
                  filtered out of `sections` below and only Settings makes it
                  into AccountMenu's footer popover instead */}
              {section.items.map(({ label, icon, href, hidden }) => {
                const linkHref = isDev ? `/dev${href}` : href;
                return (
                  <NavItem
                    key={label}
                    label={label}
                    icon={icon}
                    href={linkHref}
                    active={pathname === linkHref}
                    badge={isDev && hidden ? "HIDDEN" : undefined}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {isDev ? (
        <div className="flex items-center gap-2.5 border-t border-border px-4 py-3">
          <div className="relative shrink-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-white">
              NR
            </span>
            <span className="absolute -bottom-px -right-px h-2 w-2 rounded-full border-2 border-surface bg-green" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12px] font-medium text-text">
              CA Naveen Raj
            </div>
            <div className="truncate text-[11px] text-text3">GST Consultant</div>
          </div>
        </div>
      ) : (
        <AccountMenu
          items={accountSection?.items.filter((item) => item.label === "Settings") ?? []}
        />
      )}
      </aside>
    </>
  );
}
