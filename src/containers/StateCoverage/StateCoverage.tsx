"use client";

import { useState } from "react";
import { Map, MapPin } from "lucide-react";
import NoticeDrawer from "@/components/NoticeDrawer/NoticeDrawer";
import StateModal from "@/components/StateModal/StateModal";
import Badge from "@/components/ui/Badge";
import ConsultantCard from "@/components/ui/ConsultantCard";
import {
  riskBorder,
  riskTone,
  rupees,
  type Notice,
  type StateLocation,
} from "@/constants/notices";
import { useClientNotices } from "@/hooks/useClientNotices";

export default function StateCoverage() {
  const [selectedState, setSelectedState] = useState<StateLocation | null>(null);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const { locations } = useClientNotices();

  const openNotice = (notice: Notice) => {
    setSelectedState(null);
    setSelectedNotice(notice);
  };

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2 text-[13px] font-bold text-text">
        <Map className="h-4 w-4 text-text2" strokeWidth={2} />
        State Coverage — GSTIN & Litigation by Jurisdiction
        <span className="text-[11px] font-normal text-text3">
          (click any state for details)
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((location) => (
          <button
            key={location.name}
            type="button"
            onClick={() => setSelectedState(location)}
            className={`cursor-pointer rounded-app-lg border border-border border-l-[3px] ${riskBorder(
              location.risk
            )} bg-surface p-3 text-left shadow-app transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-app-md sm:p-4`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[13px] font-bold text-text">
                  {location.name}
                </div>
                <div className="mt-0.5 flex items-center gap-1 text-[10.5px] text-text3">
                  <MapPin className="h-3 w-3" strokeWidth={2} />
                  {location.city}
                </div>
              </div>
              <Badge tone={riskTone(location.risk)}>{location.risk}</Badge>
            </div>

            <div className="mb-2 mt-2 font-mono text-[10.5px] text-accent">
              {location.gstin}
            </div>

            <div className="mb-2.5 grid grid-cols-2 gap-1.5">
              <div className="rounded-[5px] border border-border2 bg-surface2 px-2.5 py-1.5 text-center">
                <div
                  className={`font-mono text-[18px] font-extrabold ${location.tone}`}
                >
                  {location.count}
                </div>
                <div className="mt-px text-[9.5px] uppercase text-text3">
                  Notices
                </div>
              </div>
              <div className="rounded-[5px] border border-border2 bg-surface2 px-2.5 py-1.5 text-center">
                <div className="font-mono text-[11px] font-extrabold text-gold">
                  {rupees(location.demand)}
                </div>
                <div className="mt-px text-[9.5px] uppercase text-text3">
                  Demand
                </div>
              </div>
            </div>

            <ConsultantCard consultant={location.consultant} compact />

            <div className="mt-2 text-[10px] font-semibold text-accent">
              → Click to view all {location.count} notices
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
