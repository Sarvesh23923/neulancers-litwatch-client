"use client";

import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { clients, type ClientAccount } from "@/constants/clients";

// sentinel clientKey meaning "no client chosen yet" — distinct from any real
// client.key, so Sidebar/Header/ActiveClientDropdown (and any casework
// screen that reads it, like ReviewQueue/FilingAck/Documents) can tell
// "still on Client Portfolio, never picked one" apart from "picked a
// client" by reading clientKey itself. That stays true no matter which page
// a client-agnostic nav item (Review Queue, Documents, ...) navigates to —
// it only changes when something actually calls setClientKey with a real key
export const PORTFOLIO_KEY = "portfolio";

// persisted so a refresh keeps whatever client (or the portfolio view) the
// user had active, instead of always snapping back to PORTFOLIO_KEY
const STORAGE_KEY = "lexops.activeClientKey";

function readStoredClientKey(): string {
  if (typeof window === "undefined") return PORTFOLIO_KEY;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return PORTFOLIO_KEY;
    // guard against a stale/tampered value pointing at a client that no
    // longer exists
    if (stored !== PORTFOLIO_KEY && !clients.some((c) => c.key === stored)) {
      return PORTFOLIO_KEY;
    }
    return stored;
  } catch {
    return PORTFOLIO_KEY;
  }
}

type ActiveClientContextValue = {
  clientKey: string;
  client: ClientAccount;
  setClientKey: (key: string) => void;
};

const ActiveClientContext = createContext<ActiveClientContextValue | null>(null);

export function ActiveClientProvider({ children }: { children: ReactNode }) {
  const [clientKey, setClientKeyState] = useState<string>(PORTFOLIO_KEY);
  // stays false for the one tick between mount and the layout effect below
  // resolving localStorage — used to hold the whole tree back behind a
  // loading state rather than let it render (even briefly) against the
  // PORTFOLIO_KEY default and then swap, which is what caused the flash
  const [ready, setReady] = useState(false);

  // read localStorage after mount rather than during initial render so
  // server-rendered and first-client-render markup match (avoids a
  // hydration mismatch), then sync in whatever was persisted. Runs as a
  // layout effect (before paint) rather than a regular effect (after
  // paint) so this resolves before the browser paints anything at all.
  useLayoutEffect(() => {
    setClientKeyState(readStoredClientKey());
    setReady(true);
  }, []);

  const setClientKey = (key: string) => {
    setClientKeyState(key);
    try {
      window.localStorage.setItem(STORAGE_KEY, key);
    } catch {
      // storage unavailable (private browsing, quota, etc.) — state still
      // updates for this session, it just won't survive a refresh
    }
  };

  // no client is genuinely active while clientKey is the sentinel — this
  // fallback exists so screens that read `client` unconditionally (they're
  // only reachable once a client is actually picked, via the full sidebar)
  // never see undefined, not to pretend a client is chosen
  const client = clients.find((candidate) => candidate.key === clientKey) ?? clients[0];

  return (
    <ActiveClientContext.Provider value={{ clientKey, client, setClientKey }}>
      {ready ? children : <ActiveClientLoading />}
    </ActiveClientContext.Provider>
  );
}

// shown for the single tick before the layout effect above resolves which
// client (if any) was active — replaces what would otherwise be a flash of
// the portfolio-default UI immediately swapping to the real one
function ActiveClientLoading() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-ghost-white">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-light-blue border-t-primary" />
    </div>
  );
}

export function useActiveClient() {
  const ctx = useContext(ActiveClientContext);
  if (!ctx) {
    throw new Error("useActiveClient must be used within an ActiveClientProvider");
  }
  return ctx;
}