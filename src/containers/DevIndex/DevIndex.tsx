import Link from "next/link";
import { navSections } from "@/constants/navigation";
import { devPageComponents } from "@/constants/devPages";

// dev-only landing page at /dev — lists every page that has a finished
// container, grouped the same way as the sidebar, so the dev team can jump
// straight to anything that's built without waiting for it to ship on the
// real route. Items without a container yet (Notice Workbench, Litigation
// Spine, AI Copilot) are left out entirely.
export default function DevIndex() {
  const sections = navSections
    .map((section) => ({
      title: section.title,
      items: section.items.filter((item) => item.href.slice(1) in devPageComponents),
    }))
    .filter((section) => section.items.length > 0);

  const total = sections.reduce((sum, s) => sum + s.items.length, 0);
  const hiddenCount = sections.reduce(
    (sum, s) => sum + s.items.filter((i) => i.hidden).length,
    0
  );

  return (
    <div className="mx-auto max-w-3xl px-5 py-8">
      <h1 className="text-[16px] font-semibold text-text">Dev Index</h1>
      <p className="mt-1.5 text-text2">
        Every finished page, including the {hiddenCount} still hidden behind
        Home on the real route. {total} pages total.
      </p>

      <div className="mt-6 flex flex-col gap-6">
        {sections.map((section) => (
          <div key={section.title}>
            <div className="mb-2 text-[10px] font-medium tracking-wide text-text3">
              {section.title}
            </div>
            <div className="flex flex-col gap-1.5">
              {section.items.map((item) => (
                <Link
                  key={item.href}
                  href={`/dev${item.href}`}
                  className="flex items-center gap-2.5 rounded-app border border-border bg-surface px-3.5 py-2.5 hover:bg-surface2"
                >
                  <item.icon className="h-4 w-4 shrink-0 text-text2" strokeWidth={2} />
                  <span className="text-[13px] font-medium text-text">
                    {item.label}
                  </span>
                  <span
                    className={`ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-bold text-white ${
                      item.hidden ? "bg-gold" : "bg-accent"
                    }`}
                  >
                    {item.hidden ? "HIDDEN" : "LIVE"}
                  </span>
                  <span className="mono text-[11px] text-text3">
                    /dev{item.href}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
