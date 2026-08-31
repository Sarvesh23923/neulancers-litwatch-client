"use client";

import { useState } from "react";
import Modal from "@/components/Modal/Modal";
import { clients } from "@/constants/clients";
import { reportSections } from "./reports";

type ReportModalProps = {
  /** the report being generated — null keeps the modal closed */
  report: string | null;
  onClose: () => void;
};

// same form for every report: who it covers, the period, and which sections
// it carries. The report's own name is the only thing that changes.
export default function ReportModal({ report, onClose }: ReportModalProps) {
  const [included, setIncluded] = useState(() =>
    reportSections.filter((section) => section.on).map((section) => section.label)
  );

  if (!report) return null;

  const toggle = (label: string) =>
    setIncluded((sections) =>
      sections.includes(label)
        ? sections.filter((section) => section !== label)
        : [...sections, label]
    );

  return (
    <Modal>
      <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[14px] border-b border-border bg-surface2 px-[22px] py-[18px]">
        <h2 className="text-[16px] font-bold text-text">{report}</h2>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-app border border-border bg-surface text-[16px] text-text2 hover:border-red hover:text-red"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-[18px]">
        <div className="flex flex-col gap-1.5">
          <label className="text-[12.5px] font-semibold text-text">Client</label>
          {/* short names, not legal names — a native select's popup is drawn
              by the browser at the width of its longest option, so a full
              legal name spills past the viewport on a narrow screen */}
          <select className="mt-1 w-full min-w-0 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent">
            <option>All clients</option>
            {clients.map((client) => (
              <option key={client.key}>{client.shortName}</option>
            ))}
          </select>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-[12.5px] font-semibold text-text">From</label>
            <input
              type="date"
              defaultValue="2026-04-01"
              className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[12.5px] font-semibold text-text">To</label>
            <input
              type="date"
              defaultValue="2026-07-26"
              className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <span className="text-[12.5px] font-semibold text-text">Include</span>
          <div className="mt-1 flex flex-col gap-2">
            {reportSections.map((section) => {
              const on = included.includes(section.label);

              return (
                <label
                  key={section.label}
                  className="flex cursor-pointer items-center gap-2.5 text-[12px] text-text2"
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggle(section.label)}
                    className="sr-only"
                  />
                  <span
                    className={`relative h-[19px] w-[34px] shrink-0 rounded-full transition-colors duration-200 ${
                      on ? "bg-accent" : "bg-border"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-[15px] w-[15px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-[left] duration-200 ${
                        on ? "left-[17px]" : "left-0.5"
                      }`}
                    />
                  </span>
                  {section.label}
                </label>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[5px] border border-border bg-surface px-3 py-2 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-app bg-accent px-3 py-2 text-[11px] font-semibold text-white hover:opacity-90"
          >
            Generate
          </button>
        </div>
      </div>
    </Modal>
  );
}
