"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Upload, X } from "lucide-react";
import type { WorkbenchMatter } from "@/constants/workbench";
import { formatFileSize } from "@/utils/formatFileSize";
import { CheckRow, EmptyState, GateBox, MiniNote, PanelHeader } from "../shared";

type AnalysisStageProps = {
  matter: WorkbenchMatter;
  onContinue: () => void;
  uploadedDocs: File[];
  onUpload: (files: File[]) => void;
  onRemoveDoc: (index: number) => void;
};

// drag-drop-or-browse dropzone for the reconciliation evidence backing this
// stage's analysis — reconciliation statements, GSTR-2A/2B extracts, ledgers
function UploadDropzone({ onFiles }: { onFiles: (files: File[]) => void }) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(event) => {
        event.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragOver(false);
        if (event.dataTransfer.files.length) onFiles(Array.from(event.dataTransfer.files));
      }}
      className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[10px] border-2 border-dashed p-4 text-center transition-colors ${
        dragOver ? "border-accent bg-accent-dim" : "border-border bg-surface2 hover:border-accent hover:bg-accent-dim"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,image/*,.xlsx,.xls,.csv"
        className="hidden"
        onChange={(event) => {
          if (event.target.files?.length) onFiles(Array.from(event.target.files));
          event.target.value = "";
        }}
      />
      <Upload className="h-6 w-6 shrink-0 text-text3" strokeWidth={1.6} />
      <span className="text-[11.5px] font-semibold text-text">Drop files or click to browse</span>
      <span className="text-[10.5px] text-text3">PDF, image, or spreadsheet</span>
    </div>
  );
}

// stage 4 — reconciles what the notice alleges against the client's own
// returns and filing history. Not every notice type needs this; when it
// doesn't, the stage says so and lets you move straight to drafting.
export default function AnalysisStage({
  matter,
  onContinue,
  uploadedDocs,
  onUpload,
  onRemoveDoc,
}: AnalysisStageProps) {
  const analysis = matter.analysis;

  if (!analysis) {
    return (
      <EmptyState icon={CheckCircle2} title="No additional data required">
        <p className="max-w-[360px] text-[12px] text-text3">
          This notice type does not depend on return reconciliation. Proceed to drafting.
        </p>
        <button
          type="button"
          onClick={onContinue}
          className="h-8 cursor-pointer rounded-app bg-accent px-3 text-[11.5px] font-semibold text-white hover:opacity-90"
        >
          Continue to drafting
        </button>
      </EmptyState>
    );
  }

  return (
    <div className="flex flex-col">
      <PanelHeader
        title="Analysis — the client's own data"
        right={<span className="text-[11px] text-text3">{analysis.source}</span>}
      />
      <div className="flex flex-col gap-5 p-4">
        <MiniNote>
          The notice states what the officer alleges. This stage checks it against the client&apos;s own returns and
          filing history, which is what the reply argues from.
        </MiniNote>

        <div>
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-text3">{analysis.title}</div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[11.5px]">
              <thead>
                <tr>
                  {analysis.columns.map((column, i) => (
                    <th
                      key={column}
                      className={`border-b border-border2 pb-1.5 font-bold text-text2 ${i ? "text-right" : "text-left"}`}
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {analysis.rows.map((row, ri) => (
                  <tr key={ri} className={row.total ? "font-bold" : ""}>
                    {row.cells.map((cell, ci) => (
                      <td
                        key={ci}
                        className={`border-b border-border2/60 py-1.5 ${ci ? "text-right font-mono" : ""} ${
                          ci && row.negative ? "text-red" : ""
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-text3">Findings</div>
          <div className="flex flex-col gap-2">
            {analysis.findings.map((finding, i) => (
              <div
                key={i}
                className={`rounded-app border-l-[3px] bg-surface2 p-2.5 text-[11.5px] leading-relaxed text-text2 ${
                  finding.tone === "good" ? "border-l-green" : finding.tone === "warn" ? "border-l-gold" : "border-l-border2"
                }`}
              >
                <strong className="text-text">{finding.lead}</strong> {finding.text}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-text3">Filing history</div>
            {analysis.history.map((h, i) => (
              <CheckRow key={i} tone={h.ok ? "ok" : "warn"}>
                {h.text}
              </CheckRow>
            ))}
          </div>
          <div>
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-text3">Related matters</div>
            {analysis.priorMatters.map((prior) => (
              <div key={prior.id} className="flex items-start gap-2 py-1.5 text-[12px] text-text2">
                <span className="text-text3">·</span>
                <div>
                  <strong className="text-text">{prior.id}</strong> — {prior.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-text3">
            Supporting documents
          </div>
          <UploadDropzone onFiles={onUpload} />
          {uploadedDocs.length > 0 && (
            <div className="mt-2 flex flex-col gap-1.5">
              {uploadedDocs.map((file, i) => (
                <div
                  key={`${file.name}-${i}`}
                  className="flex items-center justify-between gap-2 rounded-app border border-border bg-surface2 px-3 py-2 text-[11.5px]"
                >
                  <span className="truncate text-text2">{file.name}</span>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="text-text3">{formatFileSize(file.size)}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveDoc(i)}
                      aria-label={`Remove ${file.name}`}
                      className="cursor-pointer text-text3 hover:text-red"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <GateBox title="What goes into the reply">
          <p className="text-[12px] leading-relaxed text-text2">{analysis.conclusion}</p>
          <button
            type="button"
            onClick={onContinue}
            className="mt-3 h-8 cursor-pointer rounded-app bg-accent px-3 text-[11.5px] font-semibold text-white hover:opacity-90"
          >
            Continue to drafting
          </button>
        </GateBox>
      </div>
    </div>
  );
}
