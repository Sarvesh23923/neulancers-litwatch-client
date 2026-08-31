"use client";

import Modal from "@/components/Modal/Modal";
import type { ReviewItem } from "./reviewItems";

type ReviewModalProps = {
  item: ReviewItem | null;
  onClose: () => void;
};

export default function ReviewModal({ item, onClose }: ReviewModalProps) {
  if (!item) return null;

  return (
    <Modal widthClassName="max-w-[560px]">
      <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[14px] border-b border-border bg-surface2 px-[22px] py-[18px]">
        <h2 className="text-[16px] font-bold text-text">
          Review — {item.type}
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
        <div className="rounded-r-[6px] border-l-[3px] border-red bg-red/[0.06] px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
          {item.why}
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          {item.flags.map((flag) => (
            <div
              key={flag.label}
              className="rounded-app border border-border bg-surface2 p-3"
            >
              <div className="mb-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[1px] text-text3">
                {flag.label}
              </div>
              <div className="text-[12px] leading-relaxed text-text2">
                {flag.detail}
              </div>
              <div className="mt-2.5 flex gap-1.5">
                <input
                  type="text"
                  placeholder="Corrected value"
                  className="w-[190px] max-w-full rounded-app border border-border bg-surface px-2.5 py-1.5 font-mono text-[12px] text-text outline-none focus:border-accent"
                />
                <button
                  type="button"
                  className="cursor-pointer rounded-app border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
                >
                  Save
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3.5 rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
          Your corrections are logged against this matter and feed the
          accuracy measurement.
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-8 cursor-pointer rounded-[5px] border border-border bg-surface px-3 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Later
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-8 cursor-pointer rounded-app bg-accent px-3 text-[11px] font-semibold text-white hover:opacity-90"
          >
            Confirm and draft
          </button>
        </div>
      </div>
    </Modal>
  );
}
