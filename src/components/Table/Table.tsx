"use client";

import { useEffect, useRef, useState } from "react";

const SCROLL_HINT_MAX_WIDTH = 1440;

export type TableColumn<T> = {
  header: string;
  render: (row: T) => React.ReactNode;
  cellClassName?: string | ((row: T) => string);
  /** overrides the header cell's default `text-text3` — e.g. tinting one
   * column's header to match what it represents, without tinting its data */
  headerClassName?: string;
};

type TableProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string | number;
  onRowClick?: (row: T) => void;
  rowTitle?: string;
  rowsPerPage?: number | false;
};

const DEFAULT_ROWS_PER_PAGE = 15;

export default function Table<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
  rowTitle,
  rowsPerPage = DEFAULT_ROWS_PER_PAGE,
}: TableProps<T>) {
  const [page, setPage] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftScrollHint, setShowLeftScrollHint] = useState(false);
  const [showRightScrollHint, setShowRightScrollHint] = useState(false);
  // true once the row has actually scrolled under the sticky view column —
  // gates a shadow on that column's trailing edge so it only appears once
  // there's something sliding underneath it to separate from
  const [stickyColumnShadow, setStickyColumnShadow] = useState(false);

  // row count changes when filters/search change upstream — snap back to page 1
  // instead of leaving the user stranded on a page that no longer exists
  const [prevRowCount, setPrevRowCount] = useState(rows.length);
  if (prevRowCount !== rows.length) {
    setPrevRowCount(rows.length);
    if (page !== 1) setPage(1);
  }

  const totalPages = rowsPerPage
    ? Math.max(1, Math.ceil(rows.length / rowsPerPage))
    : 1;
  const currentPage = Math.min(page, totalPages);

  // below 1440px the table can outgrow the viewport width — nudge users
  // toward the horizontal scroll with circular arrows on either side until
  // they reach the corresponding end
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const updateScrollHint = () => {
      const isScrollable = el.scrollWidth > el.clientWidth + 1;
      const atStart = el.scrollLeft <= 1;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      const isNarrow = window.innerWidth < SCROLL_HINT_MAX_WIDTH;
      setShowLeftScrollHint(isNarrow && isScrollable && !atStart);
      setShowRightScrollHint(isNarrow && isScrollable && !atEnd);
      // unlike the hint arrows above, this isn't gated to narrow viewports —
      // the sticky column needs the separation whenever something is
      // actually scrolled underneath it, at any width
      setStickyColumnShadow(isScrollable && !atStart);
    };

    updateScrollHint();
    window.addEventListener("resize", updateScrollHint);
    el.addEventListener("scroll", updateScrollHint);
    return () => {
      window.removeEventListener("resize", updateScrollHint);
      el.removeEventListener("scroll", updateScrollHint);
    };
  }, [columns.length, currentPage]);

  const pageRows = rowsPerPage
    ? rows.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)
    : rows;

  const rangeStart = rows.length === 0 ? 0 : (currentPage - 1) * (rowsPerPage || rows.length) + 1;
  const rangeEnd = rowsPerPage
    ? Math.min(currentPage * rowsPerPage, rows.length)
    : rows.length;

  return (
    <div>
      <div className="relative">
        <div ref={scrollRef} className="overflow-x-auto">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="border-b-2 border-border">
                {onRowClick && (
                  // pinned to the left edge of the scroll container so the
                  // view action stays reachable no matter how far the wide
                  // columns are scrolled. Same bg-surface2 as every other
                  // header cell — nothing marks it as separate until
                  // something is actually scrolled underneath (the shadow below)
                  <th
                    className={`sticky left-0 z-10 w-8 bg-surface2 px-3 py-2 text-left text-[10px] font-bold uppercase tracking-wide text-text3 transition-shadow duration-150 ${
                      stickyColumnShadow ? "shadow-[6px_0_8px_-6px_rgba(0,0,0,0.18)]" : ""
                    }`}
                  />
                )}
                {columns.map((column) => (
                  <th
                    key={column.header}
                    className={`whitespace-nowrap bg-surface2 px-3 py-2 text-left text-[10px] font-bold uppercase tracking-wide ${
                      column.headerClassName ?? "text-text3"
                    }`}
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.map((row) => (
                <tr
                  key={rowKey(row)}
                  className="group border-b border-border2 last:border-b-0 hover:bg-accent/5"
                >
                  {onRowClick && (
                    // group-hover (rather than inheriting the row's own
                    // hover:bg-accent/5) is what's needed here — this cell
                    // sets an opaque background of its own so scrolled
                    // columns don't show through underneath it as they pass
                    <td
                      className={`sticky left-0 z-10 bg-surface px-3 py-2.5 transition-shadow duration-150 group-hover:bg-accent/5 ${
                        stickyColumnShadow ? "shadow-[6px_0_8px_-6px_rgba(0,0,0,0.18)]" : ""
                      }`}
                    >
                      <button
                        type="button"
                        title={rowTitle ?? "View"}
                        aria-label="View"
                        onClick={() => onRowClick(row)}
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-[5px] text-text3 hover:bg-accent/10 hover:text-accent"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3.5 w-3.5"
                        >
                          <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                    </td>
                  )}
                  {columns.map((column) => (
                    <td
                      key={column.header}
                      className={`px-3 py-2.5 ${
                        typeof column.cellClassName === "function"
                          ? column.cellClassName(row)
                          : column.cellClassName ?? ""
                      }`}
                    >
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showLeftScrollHint && (
          <>
            {/* offset past the sticky view column when there is one, so the
                fade/arrow don't sit on top of it — that column never
                scrolls away, so there's nothing to hint at underneath it */}
            <div
              className={`pointer-events-none absolute inset-y-0 w-12 bg-gradient-to-r from-surface to-transparent ${
                onRowClick ? "left-12" : "left-0"
              }`}
            />
            <div
              className={`pointer-events-none absolute inset-y-0 w-8 ${
                onRowClick ? "left-[52px]" : "left-1"
              }`}
            >
              <button
                type="button"
                aria-label="Scroll table left"
                onClick={() =>
                  scrollRef.current?.scrollBy({ left: -200, behavior: "smooth" })
                }
                className="pointer-events-auto sticky top-[calc(50vh-var(--header-h)/2)] flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-accent/70 text-white shadow-app hover:bg-accent"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>
            </div>
          </>
        )}

        {showRightScrollHint && (
          <>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-surface to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-1 w-8">
              <button
                type="button"
                aria-label="Scroll table right"
                onClick={() =>
                  scrollRef.current?.scrollBy({ left: 200, behavior: "smooth" })
                }
                className="pointer-events-auto sticky top-[calc(50vh-var(--header-h)/2)] flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-accent/70 text-white shadow-app hover:bg-accent"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>

      {rowsPerPage && rows.length > rowsPerPage && (
        <div className="flex items-center justify-between gap-3 border-t border-border2 px-1 pt-2.5 text-[11px] text-text3">
          <span>
            Showing {rangeStart}–{rangeEnd} of {rows.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="h-6.5 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent disabled:cursor-default disabled:opacity-50 disabled:hover:border-border disabled:hover:text-text3"
            >
              Prev
            </button>
            <span className="px-1 font-mono">
              {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="h-6.5 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent disabled:cursor-default disabled:opacity-50 disabled:hover:border-border disabled:hover:text-text3"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
