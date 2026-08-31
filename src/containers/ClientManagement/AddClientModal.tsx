"use client";

import Modal from "@/components/Modal/Modal";

type AddClientModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function AddClientModal({ open, onClose }: AddClientModalProps) {
  if (!open) return null;

  return (
    <Modal>
      <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[14px] border-b border-border bg-surface2 px-[22px] py-[18px]">
        <h2 className="text-[16px] font-bold text-text">Add a Client</h2>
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
          <label className="text-[12.5px] font-semibold text-text">
            Legal name
          </label>
          <input
            type="text"
            placeholder="As per the certificate of registration"
            className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent"
          />
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <label className="text-[12.5px] font-semibold text-text">PAN</label>
          <input
            type="text"
            placeholder="AABCM4321K"
            className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 font-mono text-[12.5px] text-text outline-none focus:border-accent"
          />
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <label className="text-[12.5px] font-semibold text-text">
            Sector
          </label>
          <input
            type="text"
            placeholder="Agri-Input Manufacturing"
            className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent"
          />
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <label className="text-[12.5px] font-semibold text-text">
            First GSTIN
          </label>
          <p className="text-[11px] text-text3">
            More registrations can be added from the client record. You can
            authorise portal access straight after.
          </p>
          <input
            type="text"
            placeholder="27AABCM4321K1Z5"
            className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 font-mono text-[12.5px] text-text outline-none focus:border-accent"
          />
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
            Add client
          </button>
        </div>
      </div>
    </Modal>
  );
}
