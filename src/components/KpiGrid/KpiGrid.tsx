import { capitalize } from "@/utils/capitalize";

export type KpiCardData = {
  label: string;
  value: React.ReactNode;
  meta: string;
  /** value text color, e.g. "text-red" — defaults to "text-text" */
  tone?: string;
};

type KpiGridProps = {
  items: KpiCardData[];
};

// pulled out of ReviewQueue, FilingAck and Documents — same card markup,
// only the data differs. Data is passed in as props, so wiring a page up to
// a real API later is just swapping what's fed into `items`.
export default function KpiGrid({ items }: KpiGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-app-lg border border-border bg-surface px-4 py-3.5 shadow-app transition-[border-color,box-shadow] duration-200 hover:border-accent hover:shadow-app-md"
        >
          <div className="text-[10px] font-bold uppercase tracking-wide text-text3">
            {item.label}
          </div>
          <div
            className={`mt-1.5 font-mono text-[clamp(16px,1.5vw,26px)] font-extrabold tracking-tight ${
              item.tone ?? "text-text"
            }`}
          >
            {item.value}
          </div>
          <div className="mt-1 text-[11px] text-text3">{capitalize(item.meta)}</div>
        </div>
      ))}
    </div>
  );
}
