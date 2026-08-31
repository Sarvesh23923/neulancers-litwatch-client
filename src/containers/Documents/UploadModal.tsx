"use client";

import Modal from "@/components/Modal/Modal";
import { clients } from "@/constants/clients";

type UploadModalProps = {
  open: boolean;
  onClose: () => void;
};

// LitWatch reads the form/section/dates off the notice itself — the only
// decision left to the uploader is which client and role the file belongs to
export default function UploadModal({ open, onClose }: UploadModalProps) {
  if (!open) return null;

  return (
    <Modal>
      <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[14px] border-b border-border bg-surface2 px-[22px] py-[18px]">
        <h2 className="text-[16px] font-bold text-text">Upload a Document</h2>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-app border border-border bg-surface text-[16px] text-text2 hover:border-red hover:text-red"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-[18px]">
        <div className="cursor-pointer rounded-[10px] border-2 border-dashed border-border bg-surface2 p-[30px] text-center hover:border-accent hover:bg-accent-dim">
          <div className="mb-1.5 text-[14px] font-semibold text-text">
            Drop files here
          </div>
          <div className="text-[11.5px] text-text3">
            PDF or a photo of a paper notice. Multiple pages are fine.
          </div>
          <button
            type="button"
            onClick={(event) => event.stopPropagation()}
            className="mt-3 h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Choose files
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <label className="text-[12.5px] font-semibold text-text">
            Which client?
          </label>
          {/* short names keep the browser-drawn option popup inside a narrow
              viewport — see the same note in ReportsExport/ReportModal */}
          <select className="mt-1 w-full min-w-0 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent">
            {clients.map((client) => (
              <option key={client.key}>{client.shortName}</option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex flex-col gap-1.5">
          <label className="text-[12.5px] font-semibold text-text">
            Document role
          </label>
          <select className="mt-1 w-full min-w-0 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent">
            <option>Main notice</option>
            <option>Supporting document</option>
            <option>Filed reply</option>
            <option>Acknowledgement</option>
          </select>
        </div>

        <div className="mt-4 rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
          LitWatch reads the form, section and dates from the notice itself.
          You only pick the client.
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
            Upload
          </button>
        </div>
      </div>
    </Modal>
  );
}
