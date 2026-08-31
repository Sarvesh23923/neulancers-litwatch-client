import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type NavItemProps = {
  label: string;
  icon: LucideIcon;
  href: string;
  active?: boolean;
  /** small pill at the end of the row, e.g. "HIDDEN" in /dev */
  badge?: string;
  /** fires alongside a real Link's navigation, in addition to routing — for
   * closing a popover this item lives in (AccountMenu) once it's clicked */
  onNavigate?: () => void;
};

export default function NavItem({
  label,
  icon: Icon,
  href,
  active,
  badge,
  onNavigate,
}: NavItemProps) {
  const className = `mx-3 flex w-[calc(100%-24px)] items-center gap-2.5 rounded-app px-2.5 py-2 text-left ${
    active ? "bg-accent-dim text-accent" : "text-text2 hover:bg-surface2"
  }`;

  const content = (
    <>
      <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
      <span className="text-[13px] font-medium">{label}</span>
      {badge && (
        <span className="ml-auto rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-white">
          {badge}
        </span>
      )}
    </>
  );

  return (
    <div className="relative">
      {active && (
        <span className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r bg-accent" />
      )}
      <Link href={href} className={className} onClick={onNavigate}>
        {content}
      </Link>
    </div>
  );
}
