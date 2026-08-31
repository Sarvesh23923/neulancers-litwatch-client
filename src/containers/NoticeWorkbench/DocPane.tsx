"use client";

import type { WorkbenchMatter } from "@/constants/workbench";

type DocPaneProps = {
  matter: WorkbenchMatter;
  docIndex: number;
  onSelectDoc: (index: number) => void;
};

// left-hand "document as received" pane — a plain facsimile of the notice
// or annexure exactly as it would look scanned, so a reviewer can eyeball
// what the extraction pane is reading from
export default function DocPane({ matter, docIndex, onSelectDoc }: DocPaneProps) {
  const doc = matter.docs[docIndex] ?? matter.docs[0];

  return (
    <div className="flex min-w-0 flex-col border-border lg:border-r">
      <div className="flex items-center justify-between border-b border-border2 bg-surface2 px-4 py-2.5">
        <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.13em] text-text3">Document as received</span>
        <span className="text-[11px] text-text3">
          {matter.docs.length} file{matter.docs.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="flex flex-wrap gap-px border-b border-border2 bg-border2">
        {matter.docs.map((d, i) => (
          <button
            key={d.name}
            type="button"
            onClick={() => onSelectDoc(i)}
            className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-semibold ${
              i === docIndex ? "bg-accent-dim text-accent" : "bg-surface text-text3 hover:bg-surface2"
            }`}
          >
            {d.name.length > 24 ? `${d.name.slice(0, 22)}…` : d.name}
            <span className="rounded border border-border2 bg-surface2 px-1 py-px text-[8.5px] font-bold uppercase tracking-wide text-text3">
              {d.role === "main" ? "MAIN" : "SUPP"}
            </span>
          </button>
        ))}
      </div>

      <div className="max-h-[660px] overflow-y-auto bg-surface2 p-3.5">
        <Facsimile doc={doc} />
      </div>
    </div>
  );
}

function Facsimile({ doc }: { doc: WorkbenchMatter["docs"][number] }) {
  const fax = doc.facsimile;

  if (fax.kind === "annexure") {
    return (
      <Sheet>
        <h4 className="text-[13px] font-bold text-text">Annexure</h4>
        <p className="mt-1 text-center text-[10.5px] text-text3">{fax.caption}</p>
        <hr className="my-2.5 border-border2" />
        <FacsimileTable columns={fax.columns} rows={fax.rows} />
        {fax.note && (
          <>
            <hr className="my-2.5 border-border2" />
            <p className="text-[9.5px] text-text3">{fax.note}</p>
          </>
        )}
      </Sheet>
    );
  }

  if (fax.kind === "evidence") {
    return (
      <Sheet>
        <h4 className="text-[13px] font-bold text-text">Investigation Report</h4>
        <p className="mt-1 text-center text-[10.5px] text-text3">{fax.caption}</p>
        <hr className="my-2.5 border-border2" />
        <p className="text-[11px] leading-relaxed text-text2">{fax.intro}</p>
        <div className="mt-2.5">
          <FacsimileTable columns={fax.columns} rows={fax.rows} />
        </div>
        {fax.note && (
          <>
            <hr className="my-2.5 border-border2" />
            <p className="text-[9.5px] text-text3">{fax.note}</p>
          </>
        )}
      </Sheet>
    );
  }

  return (
    <Sheet>
      <div className="mb-2 inline-block rounded border border-border2 px-2 py-1 text-center text-[8.5px] font-bold uppercase leading-tight tracking-wide text-text3">
        {fax.seal.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
      <h4 className="text-[13px] font-bold text-text">{fax.formTitle}</h4>
      <p className="mt-1 text-center text-[10.5px] text-text3">{fax.caption}</p>
      <hr className="my-2.5 border-border2" />
      <div className="flex flex-col gap-1">
        {fax.fields.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3 text-[11px]">
            <b className="text-text">{label}</b>
            <span className="text-right font-mono text-text2">{value}</span>
          </div>
        ))}
      </div>
      <hr className="my-2.5 border-border2" />
      <div className="flex flex-col gap-2">
        {fax.paragraphs.map((p, i) => (
          <p key={i} className="text-[11px] leading-relaxed text-text2">
            {p}
          </p>
        ))}
      </div>
      {fax.table && (
        <div className="mt-2.5">
          <FacsimileTable columns={fax.table.columns} rows={fax.table.rows} />
        </div>
      )}
      <hr className="my-2.5 border-border2" />
      <div className="text-right text-[9.5px] text-text3">
        {fax.signature.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </Sheet>
  );
}

function Sheet({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full rounded-app border border-border2 bg-surface p-4 shadow-app">
      {children}
    </div>
  );
}

function FacsimileTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[10.5px]">
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th
                key={c}
                className={`border-b border-border2 pb-1.5 font-bold text-text2 ${i > 0 ? "text-right" : "text-left"}`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci} className={`border-b border-border2/60 py-1.5 ${ci > 0 ? "text-right font-mono" : ""}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
