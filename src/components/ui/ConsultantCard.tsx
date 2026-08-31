export type Consultant = {
  initials: string;
  name: string;
  title: string;
  firm: string;
  specialty: string;
  phone: string;
  email: string;
  color: string;
};

export default function ConsultantCard({
  consultant,
  compact,
}: {
  consultant: Consultant;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <div className="flex items-center gap-2 rounded-app border border-border bg-surface2 px-2.5 py-1.5 text-[11.5px]">
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold text-white ${consultant.color}`}
        >
          {consultant.initials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate font-bold text-text">{consultant.name}</div>
          <div className="truncate text-[10px] text-text3">{consultant.firm}</div>
        </div>
        <a
          href={`mailto:${consultant.email}`}
          className="shrink-0 text-[11px] text-accent hover:underline"
        >
          ✉ Email
        </a>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-app border border-border bg-surface2 p-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] font-extrabold text-white ${consultant.color}`}
      >
        {consultant.initials}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-bold text-text">{consultant.name}</div>
        <div className="mt-px text-[11px] text-text3">{consultant.title}</div>
        <div className="mt-0.5 text-[11px] font-semibold text-accent">
          {consultant.firm}
        </div>
        <div className="mt-0.5 text-[10px] text-text3">
          Specialty: {consultant.specialty}
        </div>
        <div className="mt-1.5 flex flex-wrap gap-2.5 text-[11px] text-accent">
          <a href={`tel:${consultant.phone}`} className="hover:underline">
            📞 {consultant.phone}
          </a>
          <a href={`mailto:${consultant.email}`} className="hover:underline">
            ✉ {consultant.email}
          </a>
        </div>
      </div>
    </div>
  );
}
