"use client";

import { useState } from "react";
import { rupees } from "@/constants/notices";
// import { confidenceTone } from "@/constants/workbench"; // used by the commented-out confidence % badges below
import { type WorkbenchField, type WorkbenchMatter } from "@/constants/workbench";
import DocPane from "../DocPane";
import { MiniNote, PanelHeader } from "../shared";

type ExtractionStageProps = {
  matter: WorkbenchMatter;
  fixes: Record<string, string>;
  docIndex: number;
  onSelectDoc: (index: number) => void;
  onApplyFix: (label: string, value: string) => void;
};

// stage 2 — what was classified and read off the document itself, with
// inline correction for anything that fell below the confidence threshold
export default function ExtractionStage({ matter, fixes, docIndex, onSelectDoc, onApplyFix }: ExtractionStageProps) {
  const needFix = matter.fields.filter((f) => f.needsFix).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr]">
      <DocPane matter={matter} docIndex={docIndex} onSelectDoc={onSelectDoc} />
      <div className="flex flex-col">
        <PanelHeader
          title="Classification and extraction"
          // confidence % badge hidden — uncomment to restore
          // right={
          //   <span className={`rounded px-2 py-0.5 text-[10.5px] font-bold ${confidenceTone(matter.confidence)}`}>
          //     {Math.round(matter.confidence * 100)}%
          //   </span>
          // }
        />
        <div className="flex flex-col gap-3 p-3.5">
          <div className="flex items-start gap-2 text-[12px] leading-relaxed text-text2">
            <b className="shrink-0 text-green">✓</b>
            <div>
              Classified as <strong>{matter.form}</strong> under <strong>{matter.provision}</strong> — matches the
              portal alert code
            </div>
          </div>

          {needFix ? (
            <MiniNote tone="red">
              <strong>
                {needFix} field{needFix === 1 ? "" : "s"} below the confidence threshold.
              </strong>{" "}
              Resolve before drafting.
            </MiniNote>
          ) : (
            <MiniNote>
              All fields cleared the threshold. Confidence comes from agreement between two reading passes plus
              deterministic validation.
            </MiniNote>
          )}

          <div className="flex flex-col">
            {matter.fields.map((field) => (
              <FieldCard
                key={field.label}
                field={field}
                fixValue={fixes[field.label]}
                onApplyFix={(value) => onApplyFix(field.label, value)}
              />
            ))}
          </div>

          <div className="text-[11px] font-bold uppercase tracking-wide text-text3">
            Grounds raised — from the notice body
          </div>
          <div className="flex flex-col gap-2">
            {matter.issues.map((issue) => (
              <div key={issue.category} className="rounded-app border border-border bg-surface2 p-3">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-text2">{issue.category}</span>
                  <span className="font-mono text-[11.5px] font-bold text-text">{rupees(issue.amount)}</span>
                </div>
                <p className="text-[11.5px] leading-relaxed text-text2">{issue.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldCard({
  field,
  fixValue,
  onApplyFix,
}: {
  field: WorkbenchField;
  fixValue?: string;
  onApplyFix: (value: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const displayValue = fixValue ?? field.value;
  const edgeTone = !field.needsFix ? "border-l-transparent" : field.confidence < 0.6 ? "border-l-red" : "border-l-gold";

  return (
    <div
      className={`border-b border-border2 py-2 ${edgeTone} ${
        field.needsFix ? (field.confidence < 0.6 ? "border-l-2 border-red bg-red/[0.05] pl-3" : "border-l-2 border-gold bg-gold/[0.05] pl-3") : ""
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] text-text3">{field.label}</span>
        {/* confidence % badge hidden — uncomment to restore
        <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${confidenceTone(field.confidence)}`}>
          {Math.round(field.confidence * 100)}%
        </span>
        */}
      </div>
      <div className="mt-1 font-mono text-[12px] text-text">{displayValue}</div>
      <div className="mt-0.5 text-[9.5px] text-text3">
        {field.source}
        {field.check ? ` · ${field.check}` : ""}
      </div>
      {field.note && <div className="mt-1.5 text-[11px] leading-relaxed text-text2">{field.note}</div>}
      {field.needsFix && (
        <div className="mt-2 flex flex-wrap items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Corrected value"
            className="w-[170px] rounded-app border border-border bg-surface px-2 py-1 font-mono text-[11px] text-text outline-none focus:border-accent"
          />
          <button
            type="button"
            onClick={() => {
              if (!draft.trim()) return;
              onApplyFix(draft.trim());
              setDraft("");
            }}
            className="rounded-app border border-border bg-surface px-2 py-1 text-[10.5px] text-text3 hover:border-accent hover:text-accent"
          >
            Save
          </button>
          {fixValue && <span className="text-[10px] font-semibold text-green">✓ logged</span>}
        </div>
      )}
    </div>
  );
}
