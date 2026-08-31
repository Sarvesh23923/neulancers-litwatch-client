type TagProps = {
  mono?: boolean;
  children: React.ReactNode;
};

export default function Tag({ mono, children }: TagProps) {
  return (
    <span
      className={`rounded border border-border bg-surface2 px-1.5 py-0.5 text-[10px] font-semibold text-text2 ${
        mono ? "font-mono" : ""
      }`}
    >
      {children}
    </span>
  );
}
