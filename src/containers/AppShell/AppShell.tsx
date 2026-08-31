"use client";

import { useState } from "react";
import AiCopilotSheet from "@/components/AiCopilotSheet/AiCopilotSheet";
import Sidebar from "@/containers/Sidebar";
import Header from "@/containers/Header";
import { ActiveClientProvider, useActiveClient } from "@/wrappers/ActiveClientProvider";
import { SettingsTabProvider } from "@/wrappers/SettingsTabProvider";

// the 3-pane frame — Sidebar + Header around whatever page the router hands
// it. Navigation itself lives in the URL (see constants/navigation.ts), this
// just owns the state that isn't route-driven: the mobile drawer's open/close
// and the AI Copilot sheet, which Header's "Ask AI" button toggles.
function AppShellFrame({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const { clientKey } = useActiveClient();

  return (
    <div className="flex h-full w-full">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          onOpenCopilot={() => setCopilotOpen(true)}
        />
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
      {/* keyed on the active client so switching clients starts the copilot's
          conversation over instead of carrying the previous client's chat */}
      <AiCopilotSheet key={clientKey} open={copilotOpen} onClose={() => setCopilotOpen(false)} />
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ActiveClientProvider>
      <SettingsTabProvider>
        <AppShellFrame>{children}</AppShellFrame>
      </SettingsTabProvider>
    </ActiveClientProvider>
  );
}
