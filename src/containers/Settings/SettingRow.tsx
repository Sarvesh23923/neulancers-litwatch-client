type SettingRowProps = {
  label: string;
  hint?: string;
  children: React.ReactNode;
};

// the label/hint + control row shared by every settings pane — a fixed
// 220px label column at sm+ (matching the mockup's .set-row), stacked on
// mobile like every other pane in the app
export default function SettingRow({ label, hint, children }: SettingRowProps) {
  return (
    <div className="grid grid-cols-1 gap-2 border-b border-border2 py-3.5 last:border-b-0 sm:grid-cols-[220px_1fr] sm:items-start sm:gap-[18px]">
      <div>
        <div className="text-[12.5px] font-semibold text-text">{label}</div>
        {hint && (
          <div className="mt-0.5 text-[11px] leading-relaxed text-text3">
            {hint}
          </div>
        )}
      </div>
      <div>{children}</div>
    </div>
  );
}
