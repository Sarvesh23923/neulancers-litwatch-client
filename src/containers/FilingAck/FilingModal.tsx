"use client";

import Modal from "@/components/Modal/Modal";
import type { Filing } from "./filings";

type FilingModalProps = {
  filing: Filing | null;
  onClose: () => void;
};

// records the ARN + acknowledgement for a filing that's been submitted on the
// portal outside LitWatch — closes the matter, doesn't file anything itself
export default function FilingModal({ filing, onClose }: FilingModalProps) {
  if (!filing) return null;

  return (
    <Modal>
      <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[14px] border-b border-border bg-surface2 px-[22px] py-[18px]">
        <h2 className="text-[16px] font-bold text-text">
          Record Filing — {filing.id}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-app border border-border bg-surface text-[16px] text-text2 hover:border-red hover:text-red"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-[18px]">
        <div className="rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
          Enter the ARN issued by the GST portal and attach the
          acknowledgement. This closes the matter and stops its reminders.
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <label className="text-[12.5px] font-semibold text-text">ARN</label>
          <p className="text-[11px] text-text3">
            Acknowledgement Reference Number from the portal
          </p>
          <input
            type="text"
            placeholder="AD270726001284K"
            className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 font-mono text-[12.5px] text-text outline-none focus:border-accent"
          />
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <label className="text-[12.5px] font-semibold text-text">
            Date filed
          </label>
          <input
            type="date"
            defaultValue="2026-07-26"
            className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent"
          />
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <label className="text-[12.5px] font-semibold text-text">
            Acknowledgement
          </label>
          <p className="text-[11px] text-text3">
            PDF downloaded from the portal after submission
          </p>
          <div className="mt-1 cursor-pointer rounded-[10px] border-2 border-dashed border-border bg-surface2 p-[30px] text-center hover:border-accent hover:bg-accent-dim">
            <div className="text-[12px] text-text2">
              Drop the acknowledgement PDF here
            </div>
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
            Record and close matter
          </button>
        </div>
      </div>
    </Modal>
  );
}
