"use client";

import { Check, Copy, Download, Pencil, PenLine } from "lucide-react";
import type { WorkbenchMatter } from "@/constants/workbench";
import DocPane from "../DocPane";
import { DraftBody } from "../DraftDocument";
import { EmptyState, PanelHeader } from "../shared";

type DraftStageProps = {
  matter: WorkbenchMatter;
  docIndex: number;
  onSelectDoc: (index: number) => void;
  onBackToExtraction: () => void;
  onContinue: () => void;
  onRewrite: () => void;
  onSaveDraft: () => void;
  onCopy: () => void;
  onDownload: () => void;
  editing: boolean;
  draftText: string | null;
  onChangeDraftText: (text: string) => void;
  onToggleEdit: () => void;
};

// stage 5 — the generated reply, gated behind confirmed extraction fields
export default function DraftStage({
  matter,
  docIndex,
  onSelectDoc,
  onBackToExtraction,
  onContinue,
  onRewrite,
  onSaveDraft,
  onCopy,
  onDownload,
  editing,
  draftText,
  onChangeDraftText,
  onToggleEdit,
}: DraftStageProps) {
  if (matter.stage === "review") {
    return (
      <EmptyState icon={PenLine} title="Resolve the flagged fields first">
        <p className="max-w-[420px] text-[12px] text-text3">
          Drafting starts from confirmed figures. Settle the flagged extraction fields, then the reply is generated
          against the {matter.playbook} playbook.
        </p>
        <button
          type="button"
          onClick={onBackToExtraction}
          className="h-8 cursor-pointer rounded-app bg-accent px-3 text-[11.5px] font-semibold text-white hover:opacity-90"
        >
          Back to extraction
        </button>
      </EmptyState>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr]">
      <DocPane matter={matter} docIndex={docIndex} onSelectDoc={onSelectDoc} />
      <div className="flex flex-col">
        <PanelHeader
          title={`Reply · Form ${matter.replyForm}`}
          right={
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] text-text3">version 2</span>
              <button
                type="button"
                onClick={onToggleEdit}
                className={`flex h-6.5 cursor-pointer items-center gap-1 rounded-[5px] border px-2 text-[10.5px] font-semibold ${
                  editing
                    ? "border-accent bg-accent-dim text-accent"
                    : "border-accent bg-accent text-white hover:opacity-90"
                }`}
              >
                {editing ? <Check className="h-3 w-3" strokeWidth={2} /> : <Pencil className="h-3 w-3" strokeWidth={2} />}
                {editing ? "Save" : "Edit"}
              </button>
              <button
                type="button"
                onClick={onCopy}
                className="flex h-6.5 cursor-pointer items-center gap-1 rounded-[5px] border border-accent bg-accent px-2 text-[10.5px] font-semibold text-white hover:opacity-90"
              >
                <Copy className="h-3 w-3" strokeWidth={2} />
                Copy
              </button>
              <button
                type="button"
                onClick={onDownload}
                className="flex h-6.5 cursor-pointer items-center gap-1 rounded-[5px] border border-accent bg-accent px-2 text-[10.5px] font-semibold text-white hover:opacity-90"
              >
                <Download className="h-3 w-3" strokeWidth={2} />
                Download
              </button>
            </div>
          }
        />
        <div className="flex flex-col gap-3 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10.5px] text-text3">Playbook</span>
            <select
              defaultValue={matter.playbook}
              className="h-7 min-w-[200px] rounded-app border border-border bg-surface px-2 text-[11.5px] text-text outline-none focus:border-accent"
            >
              <option>{matter.playbook}</option>
              <option>DRC-06 · generic reply</option>
              <option>Request for adjournment</option>
            </select>
          </div>

          <div className="max-h-[440px] overflow-y-auto rounded-app border border-border2 bg-surface2 p-4">
            <DraftBody matter={matter} editing={editing} text={draftText} onChangeText={onChangeDraftText} />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onContinue}
              className="h-8 cursor-pointer rounded-app bg-accent px-3 text-[11.5px] font-semibold text-white hover:opacity-90"
            >
              Continue to review
            </button>
            <button
              type="button"
              onClick={onRewrite}
              className="h-8 cursor-pointer rounded-[5px] border border-border bg-surface px-3 text-[11px] text-text3 hover:border-accent hover:text-accent"
            >
              Rewrite with instructions
            </button>
            <button
              type="button"
              onClick={onSaveDraft}
              className="h-8 cursor-pointer rounded-[5px] border border-border bg-surface px-3 text-[11px] text-text3 hover:border-accent hover:text-accent"
            >
              Save draft
            </button>
          </div>

          <div className="text-[10.5px] leading-relaxed text-text3">
            Grounded in 2 statutory extracts, 1 earlier reply of yours, and the reconciliation from the analysis
            stage.
          </div>
        </div>
      </div>
    </div>
  );
}
