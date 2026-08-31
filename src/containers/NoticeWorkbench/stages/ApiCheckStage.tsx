"use client";

import DocPane from "../DocPane";
import { CheckRow, MiniNote, PanelHeader } from "../shared";
import type { WorkbenchMatter } from "@/constants/workbench";

type ApiCheckStageProps = {
  matter: WorkbenchMatter;
  docIndex: number;
  onSelectDoc: (index: number) => void;
};

// stage 1 — what the GST portal's API actually returned, verified before any
// AI touches the matter at all
export default function ApiCheckStage({ matter, docIndex, onSelectDoc }: ApiCheckStageProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr]">
      <DocPane matter={matter} docIndex={docIndex} onSelectDoc={onSelectDoc} />
      <div className="flex flex-col">
        <PanelHeader
          title="Retrieval record"
          right={<span className="rounded bg-green/10 px-2 py-0.5 text-[10.5px] font-bold text-green">Verified</span>}
        />
        <div className="flex flex-col gap-3.5 p-4">
          <MiniNote>
            What the GST portal returned. These are the only fields the API supplies — everything else is read from
            the document itself.
          </MiniNote>

          <dl className="grid grid-cols-[auto,1fr] gap-x-3 gap-y-1.5 text-[11.5px]">
            <dt className="text-text3">refId</dt>
            <dd className="text-right font-mono text-text">{matter.id}</dd>
            <dt className="text-text3">ARN</dt>
            <dd className="text-right font-mono text-text">{matter.arn}</dd>
            <dt className="text-text3">Alert code</dt>
            <dd className="text-right font-mono text-text">{matter.alertCode}</dd>
            <dt className="text-text3">Notice type</dt>
            <dd className="text-right text-text">{matter.form}</dd>
            <dt className="text-text3">Date of issue</dt>
            <dd className="text-right text-text">{matter.issued}</dd>
            <dt className="text-text3">Due date of reply</dt>
            <dd className="text-right text-text">{matter.due}</dd>
            <dt className="text-text3">Tax period</dt>
            <dd className="text-right text-text">{matter.taxPeriod}</dd>
            <dt className="text-text3">Retrieved</dt>
            <dd className="text-right text-text">{matter.issued} 08:14</dd>
          </dl>

          <div className="text-[11px] font-bold uppercase tracking-wide text-text3">Documents downloaded</div>
          <div className="flex flex-col">
            {matter.docs.map((d) => (
              <CheckRow key={d.name}>
                <strong>{d.name}</strong> · {d.pages} page{d.pages === 1 ? "" : "s"} ·{" "}
                {d.role === "main" ? "main notice" : "supporting"}
                <div className="mt-0.5 font-mono text-[9.5px] text-text3">hash verified against portal record</div>
              </CheckRow>
            ))}
          </div>

          <div className="text-[11px] font-bold uppercase tracking-wide text-text3">Checks</div>
          <div className="flex flex-col">
            <CheckRow>
              refId not seen before — <strong>no duplicate</strong>
            </CheckRow>
            <CheckRow>Alert code recognised in the statutory registry</CheckRow>
            <CheckRow>All documents downloaded and hashes match</CheckRow>
            <CheckRow>
              Deadline computed and reminders scheduled — <strong>before any AI ran</strong>
            </CheckRow>
          </div>
        </div>
      </div>
    </div>
  );
}
