type BadgeProps = {
  tone: string;
  children: React.ReactNode;
};

// risk / status pill — the dot picks up the text colour so one tone class drives both
export default function Badge({ tone, children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-2 py-0.5 text-[10.5px] font-bold ${tone}`}
    >
      <span className="h-[5px] w-[5px] rounded-full bg-current" />
      {children}
    </span>
  );
}
