"use client";

import { Check, Copy, Download, Pencil, PenLine } from "lucide-react";
import type { WorkbenchMatter } from "@/constants/workbench";
import { DraftBody } from "../DraftDocument";
import { CheckRow, EmptyState, GateBox, PanelHeader } from "../shared";

type ReviewStageProps = {
  matter: WorkbenchMatter;
  onBackToExtraction: () => void;
  onApprove: () => void;
  onRewrite: () => void;
  onSaveWithoutApproving: () => void;
  onCopy: () => void;
  onDownload: () => void;
  editing: boolean;
  draftText: string | null;
  onChangeDraftText: (text: string) => void;
  onToggleEdit: () => void;
};

// stage 6 — your approval gate. Nothing leaves the app without it; approving
// records the sign-off and unlocks the submission-recording stage.
export default function ReviewStage({
  matter,
  onBackToExtraction,
  onApprove,
  onRewrite,
  onSaveWithoutApproving,
  onCopy,
  onDownload,
  editing,
  draftText,
  onChangeDraftText,
  onToggleEdit,
}: ReviewStageProps) {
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
      <div className="flex flex-col border-border lg:border-r">
        <PanelHeader
          title="Reply for approval"
          right={
            <div className="flex items-center gap-2.5">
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
        <div className="max-h-[560px] overflow-y-auto p-4">
          <DraftBody matter={matter} editing={editing} text={draftText} onChangeText={onChangeDraftText} />
        </div>
      </div>
      <div className="flex flex-col">
        <PanelHeader
          title="Verification and sign-off"
          right={<span className="rounded bg-gold/10 px-2 py-0.5 text-[10.5px] font-bold text-gold">Awaiting you</span>}
        />
        <div className="flex flex-col gap-3 p-4">
          <div className="text-[11px] font-bold uppercase tracking-wide text-text3">Automated verification</div>
          <CheckRow>Every figure traces to a confirmed extraction field or the reconciliation</CheckRow>
          <CheckRow>Both citations resolve to the statute corpus in force for the period</CheckRow>
          <CheckRow>Addressee matches the issuing authority on the notice</CheckRow>
          <CheckRow>Reply is in the correct form — {matter.replyForm}</CheckRow>
          <CheckRow tone="warn">One gap left for you at paragraph 2.4</CheckRow>

          <GateBox title="Approval gate">
            <p className="text-[12px] leading-relaxed text-text2">
              Nothing leaves LitWatch without your approval. Approving records your sign-off against this version and
              renders the reply on your letterhead. <strong>Filing on the portal is done by you</strong> — record the
              acknowledgement afterwards to close the matter.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onApprove}
                className="h-8 cursor-pointer rounded-app bg-accent px-3 text-[11.5px] font-semibold text-white hover:opacity-90"
              >
                Approve and render
              </button>
              <button
                type="button"
                onClick={onRewrite}
                className="h-8 cursor-pointer rounded-[5px] border border-border bg-surface px-3 text-[11px] text-text3 hover:border-accent hover:text-accent"
              >
                Send back for rewrite
              </button>
              <button
                type="button"
                onClick={onSaveWithoutApproving}
                className="h-8 cursor-pointer rounded-[5px] border border-border bg-surface px-3 text-[11px] text-text3 hover:border-accent hover:text-accent"
              >
                Save without approving
              </button>
            </div>
          </GateBox>
          <div className="text-[10.5px] text-text3">
            Your approval, the version approved and any edits you made are written to the permanent record.
          </div>
        </div>
      </div>
    </div>
  );
}
