"use client";

import { useState } from "react";
import { FolderKanban } from "lucide-react";
import { useToast } from "@/components/Toast/useToast";
import { WB_MATTERS, WSTAGES } from "@/constants/workbench";
import { PORTFOLIO_KEY, useActiveClient } from "@/wrappers/ActiveClientProvider";
import { draftToPlainText } from "./DraftDocument";
import RewriteModal from "./RewriteModal";
import StageStepper from "./StageStepper";
import ApiCheckStage from "./stages/ApiCheckStage";
import AnalysisStage from "./stages/AnalysisStage";
import DraftStage from "./stages/DraftStage";
import ExtractionStage from "./stages/ExtractionStage";
import ReviewStage from "./stages/ReviewStage";
import SubmissionStage from "./stages/SubmissionStage";
import ValidationStage from "./stages/ValidationStage";

const allMatters = Object.values(WB_MATTERS);

export default function NoticeWorkbench() {
  const { clientKey } = useActiveClient();
  const { toastNode, showToast } = useToast();

  // no client picked yet (still on Client Portfolio) shows every client's
  // matters, each already labelled by client in the picker — same pattern
  // as ReviewQueue/FilingAck
  const matters = clientKey === PORTFOLIO_KEY ? allMatters : allMatters.filter((m) => m.clientKey === clientKey);

  const [matterId, setMatterId] = useState<string>(matters[0]?.id ?? allMatters[0].id);
  const matter = WB_MATTERS[matterId] ?? matters[0] ?? allMatters[0];

  const [stage, setStage] = useState(1);
  const [docIndex, setDocIndex] = useState(0);
  const [fixes, setFixes] = useState<Record<string, string>>({});
  const [analysisDocs, setAnalysisDocs] = useState<File[]>([]);
  const [rewriteOpen, setRewriteOpen] = useState(false);
  const [editingDraft, setEditingDraft] = useState(false);
  const [draftText, setDraftText] = useState<string | null>(null);

  function selectMatter(id: string) {
    setMatterId(id);
    setDocIndex(0);
    setFixes({});
    setAnalysisDocs([]);
    setEditingDraft(false);
    setDraftText(null);
    setStage(1);
  }

  if (!matter) {
    return (
      <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
        <div className="rounded-app-lg border border-border bg-surface p-8 text-center text-[12px] text-text3 shadow-app">
          No matters in the workbench for this client.
        </div>
      </div>
    );
  }

  // "review" matters haven't cleared extraction yet — the stepper only
  // shows them as far as validation. "draft" matters already have a
  // generated reply, so the stepper reads all the way to review.
  const reached = matter.stage === "review" ? 3 : 6;
  const urgent = matter.daysLeft <= 7;

  function copyDraft() {
    const text = draftText ?? draftToPlainText(matter);
    navigator.clipboard.writeText(text).then(() => showToast("Reply copied to clipboard"));
  }

  function toggleEditDraft() {
    if (editingDraft) {
      setEditingDraft(false);
      showToast("Draft updated");
    } else {
      setDraftText((prev) => prev ?? draftToPlainText(matter));
      setEditingDraft(true);
    }
  }

  function downloadDraft() {
    const text = draftText ?? draftToPlainText(matter);
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${matter.replyForm}_${matter.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast("Reply downloaded");
  }

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2 text-[13px] font-bold text-text">
        <FolderKanban className="h-4 w-4 text-text2" strokeWidth={2} />
        Notice Workbench
        <span className="text-[11px] font-normal text-text3">Document · Extraction · Reply</span>
      </div>

      <div className="overflow-hidden rounded-app-lg border border-border bg-surface shadow-app">
        <div className="flex flex-wrap items-center gap-3 border-b border-border bg-surface2 px-4 py-3">
          <select
            value={matter.id}
            onChange={(e) => selectMatter(e.target.value)}
            className="h-8 rounded-app border border-border bg-surface px-2.5 text-[12px] text-text outline-none focus:border-accent"
          >
            {matters.map((m) => (
              <option key={m.id} value={m.id}>
                {m.form} · {m.provision} · {m.clientShort}
              </option>
            ))}
          </select>
          <span className="font-mono text-[11px] text-text3">{matter.id}</span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-2 py-0.5 text-[10.5px] font-bold ${
                urgent ? "bg-red/10 text-red" : "bg-gold/10 text-gold"
              }`}
            >
              <span className="h-[5px] w-[5px] rounded-full bg-current" />
              {matter.daysLeft} day{matter.daysLeft === 1 ? "" : "s"} to reply · due {matter.due}
            </span>
            <span className="whitespace-nowrap text-[11px] text-text3">
              {matter.windowDays}-day window · reply in {matter.replyForm}
            </span>
          </div>
        </div>

        <StageStepper stage={stage} reached={reached} onSelect={setStage} />

        {stage === 1 && <ApiCheckStage matter={matter} docIndex={docIndex} onSelectDoc={setDocIndex} />}
        {stage === 2 && (
          <ExtractionStage
            matter={matter}
            fixes={fixes}
            docIndex={docIndex}
            onSelectDoc={setDocIndex}
            onApplyFix={(label, value) => {
              setFixes((prev) => ({ ...prev, [label]: value }));
              showToast(`${label} corrected — logged against this matter`);
            }}
          />
        )}
        {stage === 3 && <ValidationStage matter={matter} />}
        {stage === 4 && (
          <AnalysisStage
            matter={matter}
            onContinue={() => setStage(5)}
            uploadedDocs={analysisDocs}
            onUpload={(files) => {
              setAnalysisDocs((prev) => [...prev, ...files]);
              showToast(`${files.length} file${files.length === 1 ? "" : "s"} attached`);
            }}
            onRemoveDoc={(index) => setAnalysisDocs((prev) => prev.filter((_, i) => i !== index))}
          />
        )}
        {stage === 5 && (
          <DraftStage
            matter={matter}
            docIndex={docIndex}
            onSelectDoc={setDocIndex}
            onBackToExtraction={() => setStage(2)}
            onContinue={() => setStage(6)}
            onRewrite={() => setRewriteOpen(true)}
            onSaveDraft={() => showToast("Saved as version 3")}
            onCopy={copyDraft}
            onDownload={downloadDraft}
            editing={editingDraft}
            draftText={draftText}
            onChangeDraftText={setDraftText}
            onToggleEdit={toggleEditDraft}
          />
        )}
        {stage === 6 && (
          <ReviewStage
            matter={matter}
            onBackToExtraction={() => setStage(2)}
            onApprove={() => {
              setStage(7);
              showToast("Approved — rendered on your letterhead");
            }}
            onRewrite={() => setRewriteOpen(true)}
            onSaveWithoutApproving={() => showToast("Saved — no approval recorded")}
            onCopy={copyDraft}
            onDownload={downloadDraft}
            editing={editingDraft}
            draftText={draftText}
            onChangeDraftText={setDraftText}
            onToggleEdit={toggleEditDraft}
          />
        )}
        {stage === 7 && (
          <SubmissionStage
            matter={matter}
            onDownload={() => showToast("Reply PDF downloaded")}
            onAttach={() => showToast("Acknowledgement attached")}
            onRecordFiling={() => showToast("Filing recorded — matter closed, reminders stopped")}
          />
        )}
      </div>

      <div className="text-[10px] text-text3">
        {WSTAGES.length} stages · document retrieval and validation run without a model; extraction, analysis and
        drafting do, and nothing is filed without your approval.
      </div>

      <RewriteModal
        open={rewriteOpen}
        onClose={() => setRewriteOpen(false)}
        onRewrite={() => {
          setRewriteOpen(false);
          showToast("Rewritten — showing changes against the previous version");
        }}
      />

      {toastNode}
    </div>
  );
}
