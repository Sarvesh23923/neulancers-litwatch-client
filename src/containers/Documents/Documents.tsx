"use client";

import { useState } from "react";
import { FileX2, Files } from "lucide-react";
import KpiGrid from "@/components/KpiGrid/KpiGrid";
import Badge from "@/components/ui/Badge";
import { billing } from "@/constants/billing";
import { PORTFOLIO_KEY, useActiveClient } from "@/wrappers/ActiveClientProvider";
import UploadModal from "./UploadModal";
import {
  docExtension,
  docFilterLabel,
  docFilters,
  docs as allDocs,
  matchesDocFilter,
  type DocFilter,
} from "./documentItems";

export default function Documents() {
  const [filter, setFilter] = useState<DocFilter>("all");
  const [uploading, setUploading] = useState(false);
  const { client, clientKey } = useActiveClient();
  const onPortfolio = clientKey === PORTFOLIO_KEY;
  const docs = onPortfolio
    ? allDocs
    : allDocs.filter((doc) => doc.client === client.shortName);
  const suppCount = docs.filter((doc) => doc.role === "supp").length;

  const kpis = [
    {
      label: "Documents Held",
      value: String(docs.length),
      meta: onPortfolio
        ? "Across all clients and matters"
        : "Across all matters for this client",
    },
    {
      label: "Storage Used",
      value: `${billing.used.storage} GB`,
      meta: `of ${billing.cap.storage} GB on your plan`,
    },
    {
      label: "Supporting Documents",
      value: String(suppCount),
      meta: "Annexures, evidence, acknowledgements",
    },
    {
      label: "Retention",
      value: "7 yrs",
      meta: "Nothing is deleted automatically",
    },
  ];

  const rows = docs.filter((doc) => matchesDocFilter(doc, filter));

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <Files className="h-4 w-4 text-text2" strokeWidth={2} />
          Document Repository
        </div>
        <button
          type="button"
          onClick={() => setUploading(true)}
          className="h-7 cursor-pointer rounded-app bg-accent px-2.5 text-[11px] font-semibold text-white hover:opacity-90"
        >
          ＋ Upload
        </button>
      </div>

      <KpiGrid items={kpis} />

      <div className="flex flex-wrap gap-1.5">
        {docFilters.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            className={`h-7 cursor-pointer rounded-[5px] border px-2.5 text-[11px] ${
              filter === option
                ? "border-accent bg-accent-dim text-accent"
                : "border-border bg-surface text-text3 hover:border-accent hover:text-accent"
            }`}
          >
            {docFilterLabel(option)}
          </button>
        ))}
      </div>

      <div className="rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
        A GST notice can carry one main document and up to four supporting
        files. The substance is often in the annexures, so both are read
        during extraction.
      </div>

      {rows.length === 0 ? (
        <div className="rounded-app-lg border border-border bg-surface p-8 text-center shadow-app">
          <FileX2 className="mx-auto mb-3 h-[34px] w-[34px] opacity-30" strokeWidth={1.5} />
          <h4 className="mb-1 text-[14px] font-bold text-text2">
            No documents of this type
          </h4>
          <p className="mx-auto text-[12px] text-text3">
            Try another filter, or upload a document.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {rows.map((doc) => (
            <div
              key={doc.name}
              className="flex cursor-pointer gap-3 rounded-[9px] border border-border bg-surface p-3.5 transition-colors duration-150 hover:border-accent"
            >
              <div
                className={`flex h-[42px] w-[34px] shrink-0 items-center justify-center rounded border font-mono text-[9px] font-bold ${
                  doc.role === "main"
                    ? "border-accent/30 bg-accent-dim text-accent"
                    : "border-border bg-surface2 text-text3"
                }`}
              >
                {docExtension(doc.name)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="break-words text-[12.5px] font-semibold text-text">
                  {doc.name}
                </div>
                <div className="mt-1 text-[11px] text-text3">
                  {doc.client} · <span className="font-mono">{doc.matter}</span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <Badge
                    tone={
                      doc.role === "main"
                        ? "bg-azure/10 text-azure"
                        : "bg-surface2 text-text3"
                    }
                  >
                    {doc.type}
                  </Badge>
                  <span className="font-mono text-[10.5px] text-text3">
                    {doc.size} · {doc.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <UploadModal open={uploading} onClose={() => setUploading(false)} />
    </div>
  );
}
