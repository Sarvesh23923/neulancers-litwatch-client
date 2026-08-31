"use client";

import { useState } from "react";
import { Flame } from "lucide-react";
import NoticeDrawer from "@/components/NoticeDrawer/NoticeDrawer";
import StateModal from "@/components/StateModal/StateModal";
import {
  rupees,
  type Notice,
  type StateLocation,
} from "@/constants/notices";
import { useClientNotices } from "@/hooks/useClientNotices";

export default function StateWiseHeat() {
  const [selectedState, setSelectedState] = useState<StateLocation | null>(null);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const { locations } = useClientNotices();

  // picking a notice inside the modal swaps it for the notice drawer
  const openNotice = (notice: Notice) => {
    setSelectedState(null);
    setSelectedNotice(notice);
  };

  return (
    <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <Flame className="h-4 w-4 text-accent" strokeWidth={2} />
        <span className="text-[13px] font-bold text-text">State-Wise Heat</span>
        <span className="text-[11px] text-text3">
          {locations.length} GSTIN locations
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {locations.map((state) => (
          <button
            key={state.name}
            type="button"
            onClick={() => setSelectedState(state)}
            className="relative cursor-pointer rounded-app border border-border border-l-[3px] border-l-accent bg-surface px-2.5 py-2 text-left shadow-app transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-accent hover:shadow-app-md"
          >
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-accent" />
            <div className="text-[10px] font-bold text-text2">{state.name}</div>
            <div className={`font-mono text-[16px] font-extrabold ${state.tone}`}>
              {state.count}
            </div>
            <div className={`font-mono text-[10px] ${state.tone}`}>
              {rupees(state.demand)}
            </div>
          </button>
        ))}
      </div>

      <StateModal
        state={selectedState}
        onClose={() => setSelectedState(null)}
        onSelectNotice={openNotice}
      />
      <NoticeDrawer
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
      />
    </div>
  );
}
