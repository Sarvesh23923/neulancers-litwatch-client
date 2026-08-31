"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Briefcase } from "lucide-react";
import { clients } from "@/constants/clients";
import { PORTFOLIO_KEY, useActiveClient } from "@/wrappers/ActiveClientProvider";

export default function ActiveClientDropdown() {
  const [open, setOpen] = useState(false);
  const { client, clientKey, setClientKey } = useActiveClient();
  const router = useRouter();
  // no client picked yet — the trigger reads Portfolio View until something
  // actually calls setClientKey, regardless of which page that's true on
  const onPortfolio = clientKey === PORTFOLIO_KEY;

  return (
    <div className="border-b border-border px-4 py-3">
      <div className="text-[10px] font-medium tracking-wide text-text3">
        ACTIVE CLIENT
      </div>

      {/* the panel hangs off this wrapper, not the section — anchoring it to
          the trigger keeps it aligned whatever height the label above ends up
          at, instead of a fixed offset measured at one screen size */}
      <div className="relative mt-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-app border border-border px-2.5 py-2 text-left hover:bg-surface2"
        >
          <div
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-app text-[11px] font-semibold text-white ${
              onPortfolio ? "bg-text3" : client.color
            }`}
          >
            {onPortfolio ? <Briefcase className="h-3.5 w-3.5" strokeWidth={2} /> : client.dot}
          </div>
          <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-text">
            {onPortfolio ? "Portfolio View" : client.shortName}
          </span>
          <span
            className={`shrink-0 text-[16px] font-bold text-text3 transition-transform duration-150 ${
              open ? "rotate-180" : ""
            }`}
          >
            ▾
          </span>
        </button>

        {/* stays mounted and just fades/slides rather than popping in and out
            instantly — same technique as AiCopilotSheet's slide-out, scaled
            down to a dropdown's fade + slight rise instead of a full slide */}
        <div
          className={`fixed inset-0 z-10 ${open ? "" : "pointer-events-none"}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-x-0 top-full z-20 mt-1.5 max-h-[min(320px,50vh)] overflow-y-auto rounded-app-lg border border-border bg-surface shadow-app-md transition-[opacity,transform] duration-200 ease-out ${
            open
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-1.5 opacity-0"
          }`}
        >
          {clients.map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => {
                setClientKey(option.key);
                setOpen(false);
                // picking a client from Client Portfolio has nowhere else
                // to land it — this is what "Enter Workspace" on that
                // client's card does too
                if (onPortfolio) router.push("/command-hub");
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 px-3 py-2.5 text-left hover:bg-surface2"
            >
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-app text-[11px] font-semibold text-white ${option.color}`}
              >
                {option.dot}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium text-text">
                  {option.name}
                </div>
                <div className="truncate text-[11px] text-text3">
                  {option.notices} notices · {option.sector}
                </div>
              </div>
              {!onPortfolio && option.key === client.key && (
                <span className="shrink-0 text-[12px] font-bold text-accent">✓</span>
              )}
            </button>
          ))}
          <div className="border-t border-border">
            <Link
              href="/litigation-dashboard"
              onClick={() => {
                setOpen(false);
                // leaving this client's workspace — reset to the sentinel so
                // Sidebar/Header switch back to the reduced "no client" state
                // instead of staying keyed on whichever client was active
                setClientKey(PORTFOLIO_KEY);
              }}
              className="flex w-full cursor-pointer items-center gap-2 px-3 py-2.5 text-left text-[12px] font-medium text-accent hover:bg-surface2"
            >
              Litigation Dashboard
            </Link>
            <Link
              href="/client-portfolio"
              onClick={() => {
                setOpen(false);
                setClientKey(PORTFOLIO_KEY);
              }}
              className="flex w-full cursor-pointer items-center gap-2 border-t border-border px-3 py-2.5 text-left text-[12px] font-medium text-accent hover:bg-surface2"
            >
              View Client Portfolio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
