"use client";

import { useState } from "react";
import Modal from "@/components/Modal/Modal";

type RewriteModalProps = {
  open: boolean;
  onClose: () => void;
  onRewrite: () => void;
};

const defaultInstructions =
  "Press harder on the section 74 point — the notice records no finding of suppression at all. Keep paragraph 2.2 as it is.";

export default function RewriteModal({ open, onClose, onRewrite }: RewriteModalProps) {
  const [instructions, setInstructions] = useState(defaultInstructions);
  if (!open) return null;

  return (
    <Modal widthClassName="max-w-[520px]">
      <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[14px] border-b border-border bg-surface2 px-[22px] py-[18px]">
        <h2 className="text-[16px] font-bold text-text">Rewrite with instructions</h2>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-app border border-border bg-surface text-[16px] text-text2 hover:border-red hover:text-red"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-[18px]">
        <textarea
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          rows={4}
          className="w-full rounded-app border border-border bg-surface px-3 py-2.5 text-[12px] text-text outline-none focus:border-accent"
        />
        <div className="mt-3 rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
          Facts and figures stay locked to the confirmed extraction. Instructions change the argument and the
          tone, never the numbers.
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-8 cursor-pointer rounded-[5px] border border-border bg-surface px-3 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onRewrite}
            className="h-8 cursor-pointer rounded-app bg-accent px-3 text-[11px] font-semibold text-white hover:opacity-90"
          >
            Rewrite
          </button>
        </div>
      </div>
    </Modal>
  );
}
