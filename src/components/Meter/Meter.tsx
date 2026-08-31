type MeterProps = {
  label: string;
  used: number;
  cap: number;
  unit?: string;
};

// usage bar for a plan allowance — Sync & API Usage draws the API call cap
// with it, Subscription draws every allowance on the plan
export default function Meter({ label, used, cap, unit = "" }: MeterProps) {
  const pct = Math.min(100, (used / cap) * 100);
  const barTone = pct > 90 ? "bg-red" : pct > 70 ? "bg-gold" : "bg-accent";

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-[12px] font-semibold text-text">{label}</span>
        <span className="font-mono text-[11px] text-text2">
          {used}
          {unit} of {cap}
          {unit}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full border border-border2 bg-surface2">
        <div
          className={`h-full rounded-full transition-[width] duration-500 ${barTone}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
