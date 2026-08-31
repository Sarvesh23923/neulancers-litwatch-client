"use client";

import type { WorkbenchMatter } from "@/constants/workbench";

// flattens a matter's `draft` sections into the plain text a "Copy" button
// puts on the clipboard — same sections DraftDocument renders, just as text
export function draftToPlainText(matter: WorkbenchMatter): string {
  return matter.draft
    .map(
      (section) =>
        `${section.heading}\n${section.paragraphs.map((p) => p.text).join("\n")}`
    )
    .join("\n\n");
}

type DraftBodyProps = {
  matter: WorkbenchMatter;
  editing: boolean;
  text: string | null;
  onChangeText: (text: string) => void;
};

// what the Drafting and Review panels actually render for the reply: the
// structured sections until someone edits, a textarea while they're editing,
// and their edited plain text afterwards — one switch shared by both stages
// so "Edit" behaves identically wherever it's clicked from
export function DraftBody({ matter, editing, text, onChangeText }: DraftBodyProps) {
  if (editing) {
    return (
      <textarea
        value={text ?? ""}
        onChange={(event) => onChangeText(event.target.value)}
        className="min-h-[380px] w-full resize-y rounded-app border border-accent bg-surface p-3 text-[12.5px] leading-relaxed text-text outline-none"
        autoFocus
      />
    );
  }
  if (text !== null) {
    return <div className="whitespace-pre-wrap text-[12.5px] leading-relaxed text-text">{text}</div>;
  }
  return <DraftDocument matter={matter} />;
}

// renders a WorkbenchMatter's `draft` sections as a plain reply document —
// used by both the Drafting and Review stages, since the review stage is
// just the same draft plus a verification panel alongside it
export default function DraftDocument({ matter }: { matter: WorkbenchMatter }) {
  return (
    <div className="flex flex-col gap-3 text-[12.5px] leading-relaxed text-text">
      {matter.draft.map((section, si) => (
        <div key={si}>
          <h6 className="mb-1 text-[10.5px] font-bold uppercase tracking-wide text-text3">{section.heading}</h6>
          {section.paragraphs.map((p, i) => (
            <p
              key={i}
              className={`mb-1.5 ${p.gap ? "rounded border border-gold/40 bg-gold/10 px-2 py-1.5 text-text2" : ""}`}
            >
              {p.text}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
