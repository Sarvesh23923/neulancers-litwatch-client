"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import NavItem from "./NavItem";
import type { NavItem as NavItemData } from "@/constants/navigation";

type AccountMenuProps = {
  items: NavItemData[];
};

// the sidebar's status footer doubles as the trigger for a small popover —
// just Settings, in production. Subscription, Notifications, Reports &
// Export, Audit Log and Help & Support live as tabs inside Settings itself
// rather than as separate links here. Same "stays mounted, fades + rises"
// technique as ActiveClientDropdown's panel.
export default function AccountMenu({ items }: AccountMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="relative border-t border-border">
      <div
        className={`fixed inset-0 z-10 ${open ? "" : "pointer-events-none"}`}
        onClick={() => setOpen(false)}
      />
      <div
        className={`absolute inset-x-2 bottom-full z-20 mb-1.5 overflow-hidden rounded-app-lg border border-border bg-surface py-1.5 shadow-app-md transition-[opacity,transform] duration-200 ease-out ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-1.5 opacity-0"
        }`}
      >
        {items.map((item) => (
          <NavItem
            key={item.label}
            label={item.label}
            icon={item.icon}
            href={item.href}
            active={pathname === item.href}
            onNavigate={() => setOpen(false)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-3 text-left hover:bg-surface2"
      >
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
        <span
          className={`shrink-0 text-[16px] font-bold text-text3 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        >
          ▾
        </span>
      </button>
    </div>
  );
}
