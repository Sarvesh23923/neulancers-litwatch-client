type ToggleProps = {
  label: string;
  checked: boolean;
  onChange?: (checked: boolean) => void;
  /** always-on and non-interactive, e.g. "approval before filing" — fixed by design */
  locked?: boolean;
};

// on/off switch used across the Notifications and AI Behaviour panes —
// colocated in Settings rather than components/ since it's the only feature
// with toggle-style settings so far
export default function Toggle({ label, checked, onChange, locked }: ToggleProps) {
  return (
    <label
      className={`flex items-center gap-2.5 text-[12px] text-text2 ${
        locked ? "cursor-not-allowed" : "cursor-pointer"
      }`}
      onClick={() => {
        if (!locked) onChange?.(!checked);
      }}
    >
      <span
        className={`relative h-[19px] w-[34px] shrink-0 rounded-full transition-colors duration-200 ${
          checked ? (locked ? "bg-green" : "bg-accent") : "bg-border"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-[15px] w-[15px] rounded-full bg-white shadow transition-transform duration-200 ${
            checked ? "translate-x-[15px]" : ""
          }`}
        />
      </span>
      <span>{label}</span>
    </label>
  );
}
