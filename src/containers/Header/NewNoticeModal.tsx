"use client";

import { useRef, useState } from "react";
import Modal from "@/components/Modal/Modal";
import { clients } from "@/constants/clients";
import { formatFileSize } from "@/utils/formatFileSize";

type NewNoticeModalProps = {
  open: boolean;
  onClose: () => void;
};

type EntryMode = "upload" | "manual";

const today = new Date().toISOString().slice(0, 10);

export default function NewNoticeModal({ open, onClose }: NewNoticeModalProps) {
  const [mode, setMode] = useState<EntryMode>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  function reset() {
    setMode("upload");
    setFile(null);
    setDragOver(false);
  }

  function handleClose() {
    reset();
    onClose();
  }

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  return (
    <Modal>
      <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[14px] border-b border-border bg-surface2 px-[22px] py-[18px]">
        <h2 className="text-[16px] font-bold text-text">New Notice</h2>
        <button
          type="button"
          onClick={handleClose}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-app border border-border bg-surface text-[16px] text-text2 hover:border-red hover:text-red"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-[18px]">
        {/* Upload / Manual toggle disabled for now — only upload flow is supported */}
        {/* <div className="flex gap-1.5">
          {(["upload", "manual"] as EntryMode[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              className={`h-8 flex-1 cursor-pointer rounded-app border text-[12px] font-semibold capitalize ${
                mode === option
                  ? "border-accent bg-accent-dim text-accent"
                  : "border-border bg-surface text-text3 hover:border-accent hover:text-accent"
              }`}
            >
              {option}
            </button>
          ))}
        </div> */}

        {mode === "upload" ? (
          <div
            onClick={openFilePicker}
            onDragOver={(event) => {
              event.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragOver(false);
              const dropped = event.dataTransfer.files?.[0];
              if (dropped) setFile(dropped);
            }}
            className={`mt-4 cursor-pointer rounded-[10px] border-2 border-dashed p-[30px] text-center ${
              dragOver
                ? "border-accent bg-accent-dim"
                : "border-border bg-surface2 hover:border-accent hover:bg-accent-dim"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,image/*"
              className="hidden"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />

            {file ? (
              <>
                <div className="mb-1.5 truncate text-[14px] font-semibold text-text">
                  {file.name}
                </div>
                <div className="text-[11.5px] text-text3">
                  {formatFileSize(file.size)} — click or drop to replace
                </div>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setFile(null);
                  }}
                  className="mt-3 h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-red hover:text-red"
                >
                  Remove
                </button>
              </>
            ) : (
              <>
                <div className="mb-1.5 text-[14px] font-semibold text-text">
                  Drop the notice here
                </div>
                <div className="text-[11.5px] text-text3">
                  PDF or a photo of a paper notice. Multiple pages are fine.
                </div>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    openFilePicker();
                  }}
                  className="mt-3 h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
                >
                  Choose file
                </button>
              </>
            )}
          </div>
        ) : (
          // Manual entry disabled for now — upload is the only supported flow
          // <div className="mt-4 flex flex-col gap-1.5">
          //   <label className="text-[12.5px] font-semibold text-text">
          //     Notice ID
          //   </label>
          //   <input
          //     type="text"
          //     placeholder="ASMT-10"
          //     className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 font-mono text-[12.5px] text-text outline-none focus:border-accent"
          //   />
          // </div>
          null
        )}

        <div className="mt-4 flex flex-col gap-1.5">
          <label className="text-[12.5px] font-semibold text-text">
            Which client?
          </label>
          <select className="mt-1 w-full min-w-0 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent">
            {clients.map((client) => (
              <option key={client.key}>{client.shortName}</option>
            ))}
          </select>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-[12.5px] font-semibold text-text">
              Notice issue date
            </label>
            <input
              type="date"
              className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12.5px] font-semibold text-text">
              Notice due date
            </label>
            <input
              type="date"
              className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12.5px] font-semibold text-text">
              Notice upload date
            </label>
            <input
              type="date"
              defaultValue={today}
              className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={handleClose}
            className="cursor-pointer rounded-[5px] border border-border bg-surface px-3 py-2 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleClose}
            className="cursor-pointer rounded-app bg-accent px-3 py-2 text-[11px] font-semibold text-white hover:opacity-90"
          >
            {mode === "upload" ? "Upload notice" : "Add notice"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
