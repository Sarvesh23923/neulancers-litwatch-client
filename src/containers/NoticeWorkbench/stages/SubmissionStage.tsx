"use client";

import { useState } from "react";
import type { WorkbenchMatter } from "@/constants/workbench";
import { PanelHeader } from "../shared";

type SubmissionStageProps = {
  matter: WorkbenchMatter;
  onDownload: () => void;
  onAttach: () => void;
  onRecordFiling: () => void;
};

// stage 7 — the app never files on the portal itself; this stage just
// tracks the handoff and records the acknowledgement once you have
export default function SubmissionStage({ matter, onDownload, onAttach, onRecordFiling }: SubmissionStageProps) {
  const [arn, setArn] = useState("");
  const [dateFiled, setDateFiled] = useState("");

  return (
    <div className="flex flex-col">
      <PanelHeader
        title="Portal submission"
        right={
          <span className="rounded border border-border2 bg-surface2 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-text3">
            filed by you, recorded here
          </span>
        }
      />
      <div className="flex flex-col gap-4 p-4">
        <div className="rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
          <strong>LitWatch does not file on the portal.</strong> The approved reply is downloaded and filed by you on
          the GST portal. Recording the acknowledgement here closes the matter and stops its reminders.
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col">
            <div className="mb-1 text-[11px] font-bold uppercase tracking-wide text-text3">Steps</div>
            <Step done title="Reply approved and rendered" detail={`${matter.replyForm} on your letterhead · PDF ready`} />
            <Step done title="Download the reply">
              <button type="button" onClick={onDownload} className="text-[11px] text-accent hover:underline">
                {matter.replyForm}_{matter.id}.pdf
              </button>
            </Step>
            <Step n={3} title="File on the GST portal" detail="Services → User Services → View Additional Notices and Orders" />
            <Step n={4} title="Record the acknowledgement here" detail="ARN and acknowledgement PDF" />
          </div>

          <div className="flex flex-col gap-3">
            <div className="text-[11px] font-bold uppercase tracking-wide text-text3">Record the filing</div>
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-text2">ARN</span>
              <span className="text-[10.5px] text-text3">Issued by the portal on submission</span>
              <input
                value={arn}
                onChange={(e) => setArn(e.target.value)}
                placeholder="AD270726001284K"
                className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 font-mono text-[12px] text-text outline-none focus:border-accent"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-text2">Date filed</span>
              <input
                type="date"
                value={dateFiled}
                onChange={(e) => setDateFiled(e.target.value)}
                className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12px] text-text outline-none focus:border-accent"
              />
            </label>
            <div>
              <span className="text-[11px] font-semibold text-text2">Acknowledgement</span>
              <button
                type="button"
                onClick={onAttach}
                className="mt-1 flex w-full items-center justify-center rounded-app border border-dashed border-border2 bg-surface2 px-4 py-3.5 text-[11.5px] text-text2 hover:border-accent"
              >
                Drop the acknowledgement PDF
              </button>
            </div>
            <button
              type="button"
              onClick={onRecordFiling}
              className="h-9 cursor-pointer rounded-app bg-accent text-[11.5px] font-semibold text-white hover:opacity-90"
            >
              Record filing and close matter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step({
  n,
  done,
  title,
  detail,
  children,
}: {
  n?: number;
  done?: boolean;
  title: string;
  detail?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2.5 py-2">
      <div
        className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
          done ? "bg-green text-white" : "bg-surface2 text-text3"
        }`}
      >
        {done ? "✓" : n}
      </div>
      <div>
        <div className="text-[12px] font-semibold text-text">{title}</div>
        {detail && <div className="mt-0.5 text-[11px] text-text3">{detail}</div>}
        {children}
      </div>
    </div>
  );
}
