import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Bell,
  Briefcase,
  CalendarClock,
  ClipboardCheck,
  CreditCard,
  FileBarChart2,
  FileCheck2,
  Files,
  FolderKanban,
  Gavel,
  HelpCircle,
  History,
  Home,
  IndianRupee,
  LayoutDashboard,
  Map,
  Plug,
  ScrollText,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";
import { slugify } from "@/utils/slugify";

export type NavItem = {
  label: string;
  icon: LucideIcon;
  href: string;
  /** page has a finished container but its route currently renders Home in
   * production (see the commented-out import in the page.tsx) — still
   * reachable for the dev team under /dev, see constants/devPages.tsx */
  hidden?: boolean;
};

type NavSection = {
  title: string;
  items: NavItem[];
};

// items get a route (/notice-register, /command-hub, ...) whether or not a
// page exists for them yet — the ones without a real page fall through to
// the (dashboard)/[slug] catch-all, which renders Home.
function section(
  title: string,
  items: Array<Omit<NavItem, "href">>
): NavSection {
  return {
    title,
    items: items.map(({ label, icon, hidden }) => ({
      label,
      icon,
      hidden,
      href: `/${slugify(label)}`,
    })),
  };
}

export const navSections: NavSection[] = [
  section("COMMAND", [
    { label: "Command Hub", icon: LayoutDashboard },
    { label: "Notice Workbench", icon: FolderKanban },
    { label: "Litigation Spine", icon: Gavel },
  ]),
  section("INTELLIGENCE", [
    { label: "Notice Register", icon: ScrollText },
    { label: "Payment Register", icon: IndianRupee },
    { label: "Deadline Tracker", icon: CalendarClock },
    { label: "State Coverage", icon: Map },
  ]),
  section("CASEWORK", [
    { label: "Review Queue", icon: ClipboardCheck },
    { label: "Filing & Ack", icon: FileCheck2 },
    { label: "Documents", icon: Files },
  ]),
  section("PRACTICE", [
    { label: "Client Management", icon: Users, hidden: true },
    { label: "GSTIN Connections", icon: Plug, hidden: true },
    { label: "Sync & API Usage", icon: Activity, hidden: true },
  ]),
  section("ACCOUNT", [
    { label: "Subscription", icon: CreditCard, hidden: true },
    { label: "Notifications", icon: Bell, hidden: true },
    { label: "Reports & Export", icon: FileBarChart2, hidden: true },
    { label: "Audit Log", icon: History, hidden: true },
    { label: "Help & Support", icon: HelpCircle },
    { label: "Settings", icon: Settings },
    { label: "AI Copilot", icon: Sparkles },
  ]),
];

export const navItems: NavItem[] = navSections.flatMap((s) => s.items);

const caseworkSection = navSections.find((s) => s.title === "CASEWORK")!;
const practiceSection = navSections.find((s) => s.title === "PRACTICE")!;
const accountSection = navSections.find((s) => s.title === "ACCOUNT")!;

export const portfolioNavSections: NavSection[] = [
  section("PORTFOLIO", [
    { label: "Litigation Dashboard", icon: Home },
    { label: "Client Portfolio", icon: Briefcase },
  ]),
  caseworkSection,
  practiceSection,
  {
    ...accountSection,
    items: accountSection.items.filter((item) => item.label !== "AI Copilot"),
  },
];

// used by Header to show a title for the current route — falls back to
// "Home" for nav items that don't have a page yet ([slug] catch-all).
// Strips a leading /dev so the same lookup works inside the dev section too.
export function navLabelForPath(pathname: string): string {
  if (pathname === "/dev") return "Dev Index";
  // Litigation Dashboard and Client Portfolio live in portfolioNavSections,
  // not navSections, so neither has an entry in navItems to resolve against
  if (pathname === "/litigation-dashboard") return "Litigation Dashboard";
  if (pathname === "/client-portfolio") return "Client Portfolio";
  const path = pathname.startsWith("/dev/") ? pathname.slice(4) : pathname;
  return navItems.find((item) => item.href === path)?.label ?? "Home";
}
