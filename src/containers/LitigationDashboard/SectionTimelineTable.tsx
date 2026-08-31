import { Scale } from "lucide-react";

type Cell = { text: string; sub?: string; tone?: "na" | "yellow" | "green" };

function c(text: string, sub?: string): Cell {
  return { text, sub };
}

const NA: Cell = { text: "NA", tone: "na" };

type FyRow = {
  fy: string;
  gstr9: Cell;
  s73scn: Cell;
  s73order: Cell;
  s74scn: Cell;
  s74order: Cell;
  s74ascn: Cell;
  s74aorder: Cell;
};

// the statutory limitation clock, by financial year — fixed regulatory
// reference content, not derived from any client's data. Flagged cells
// mirror what the source notification actually revised; verify against
// the applicable notification before relying on any of it for a filing
const ROWS: FyRow[] = [
  {
    fy: "FY 2017-18",
    gstr9: c("05-02-2020", "07-02-2020*"),
    s73scn: c("30-09-2023"),
    s73order: c("31-12-2023"),
    s74scn: c("05-08-2024", "07-08-2024*"),
    s74order: c("05-02-2025", "07-02-2025*"),
    s74ascn: NA,
    s74aorder: NA,
  },
  {
    fy: "FY 2018-19",
    gstr9: c("31-12-2020"),
    s73scn: c("31-01-2024"),
    s73order: c("30-04-2024"),
    s74scn: c("30-06-2025"),
    s74order: c("31-12-2025"),
    s74ascn: NA,
    s74aorder: NA,
  },
  {
    fy: "FY 2019-20",
    gstr9: c("31-03-2021"),
    s73scn: c("31-05-2024"),
    s73order: c("31-08-2024"),
    s74scn: c("30-09-2025"),
    s74order: c("31-03-2026"),
    s74ascn: NA,
    s74aorder: NA,
  },
  {
    fy: "FY 2020-21",
    gstr9: c("28-02-2022"),
    s73scn: c("28-11-2024"),
    s73order: c("28-02-2025"),
    s74scn: { text: "28-08-2026", tone: "green" },
    s74order: c("28-02-2027"),
    s74ascn: NA,
    s74aorder: NA,
  },
  {
    fy: "FY 2021-22",
    gstr9: c("31-12-2022"),
    s73scn: { text: "30-09-2025", tone: "yellow" },
    s73order: c("31-12-2025"),
    s74scn: c("30-06-2027"),
    s74order: c("31-12-2027"),
    s74ascn: NA,
    s74aorder: NA,
  },
  {
    fy: "FY 2022-23",
    gstr9: c("31-12-2023"),
    s73scn: { text: "30-09-2026", tone: "green" },
    s73order: { text: "31-12-2026", tone: "green" },
    s74scn: c("30-06-2028"),
    s74order: c("31-12-2028"),
    s74ascn: NA,
    s74aorder: NA,
  },
  {
    fy: "FY 2023-24",
    gstr9: c("31-12-2024"),
    s73scn: c("30-09-2027"),
    s73order: c("31-12-2027"),
    s74scn: c("30-06-2029"),
    s74order: c("31-12-2029"),
    s74ascn: NA,
    s74aorder: NA,
  },
  {
    fy: "FY 2024-25",
    gstr9: c("31-12-2025"),
    s73scn: NA,
    s73order: NA,
    s74scn: NA,
    s74order: NA,
    s74ascn: c("30-06-2029"),
    s74aorder: c("30-06-2030"),
  },
  {
    fy: "FY 2025-26",
    gstr9: c("31-12-2026"),
    s73scn: NA,
    s73order: NA,
    s74scn: NA,
    s74order: NA,
    s74ascn: c("30-06-2030"),
    s74aorder: c("30-06-2031"),
  },
  {
    fy: "FY 2026-27",
    gstr9: c("31-12-2027"),
    s73scn: NA,
    s73order: NA,
    s74scn: NA,
    s74order: NA,
    s74ascn: c("30-06-2031"),
    s74aorder: c("30-06-2032"),
  },
  {
    fy: "FY 2027-28",
    gstr9: c("31-12-2028"),
    s73scn: NA,
    s73order: NA,
    s74scn: NA,
    s74order: NA,
    s74ascn: c("30-06-2032"),
    s74aorder: c("30-06-2033"),
  },
  {
    fy: "FY 2028-29",
    gstr9: c("31-12-2029"),
    s73scn: NA,
    s73order: NA,
    s74scn: NA,
    s74order: NA,
    s74ascn: c("30-06-2033"),
    s74aorder: c("30-06-2034"),
  },
  {
    fy: "FY 2029-30",
    gstr9: c("31-12-2030"),
    s73scn: NA,
    s73order: NA,
    s74scn: NA,
    s74order: NA,
    s74ascn: c("30-06-2034"),
    s74aorder: c("30-06-2035"),
  },
];

function toneClass(tone: Cell["tone"]) {
  if (tone === "na") return "text-text3";
  if (tone === "yellow") return "bg-gold/10 font-bold text-gold";
  if (tone === "green") return "font-bold text-green";
  return "";
}

function Td({ cell }: { cell: Cell }) {
  return (
    <td className={`border border-border2 px-2.5 py-2 text-center whitespace-nowrap ${toneClass(cell.tone)}`}>
      {cell.text}
      {cell.sub && (
        <>
          <br />
          {cell.sub}
        </>
      )}
    </td>
  );
}

export default function SectionTimelineTable() {
  return (
    <div className="rounded-app-lg border border-border bg-surface p-4 shadow-app">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-[13.5px] font-bold text-text">
          <Scale className="h-4 w-4 text-accent" strokeWidth={1.7} />
          Section 73 / 74 / 74A Timeline
        </h3>
        <span className="text-[10.5px] font-medium text-text3">limitation clock by financial year</span>
      </div>

      <div className="mt-1 overflow-x-auto">
        <table className="w-full min-w-[940px] border-collapse text-[11.5px]">
          <thead>
            <tr>
              <th rowSpan={2} className="border border-border2 bg-surface2 px-2.5 py-2 text-[10.5px] font-bold">
                Financial Year
              </th>
              <th rowSpan={2} className="border border-border2 bg-surface2 px-2.5 py-2 text-[10.5px] font-bold">
                GSTR-9 Due Date
                <br />
                [Original/Extended]
              </th>
              <th colSpan={2} className="border border-border2 bg-accent-dim px-2.5 py-2 text-[10.5px] font-bold text-accent">
                Section 73
                <br />
                [Bona Fide Cases]
              </th>
              <th colSpan={2} className="border border-border2 bg-red/10 px-2.5 py-2 text-[10.5px] font-bold text-red">
                Section 74
                <br />
                [Mala Fide Cases]
              </th>
              <th colSpan={2} className="border border-border2 bg-purple/10 px-2.5 py-2 text-[10.5px] font-bold text-purple">
                Section 74A
                <br />
                [All Cases]
              </th>
            </tr>
            <tr>
              <th className="border border-border2 bg-surface2 px-2.5 py-1.5 text-[10px] font-semibold text-text2">SCN Last Date</th>
              <th className="border border-border2 bg-surface2 px-2.5 py-1.5 text-[10px] font-semibold text-text2">Order Last Date</th>
              <th className="border border-border2 bg-surface2 px-2.5 py-1.5 text-[10px] font-semibold text-text2">SCN Last Date</th>
              <th className="border border-border2 bg-surface2 px-2.5 py-1.5 text-[10px] font-semibold text-text2">Order Last Date</th>
              <th className="border border-border2 bg-surface2 px-2.5 py-1.5 text-[10px] font-semibold text-text2">SCN Last Date</th>
              <th className="border border-border2 bg-surface2 px-2.5 py-1.5 text-[10px] font-semibold text-text2">Order Last Date</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.fy}>
                <td className="whitespace-nowrap border border-border2 bg-surface2 px-2.5 py-2 text-left font-bold">
                  {row.fy}
                </td>
                <td className="whitespace-nowrap border border-border2 px-2.5 py-2 text-center text-[10.5px] text-text2">
                  {row.gstr9.text}
                  {row.gstr9.sub && (
                    <>
                      <br />
                      {row.gstr9.sub}
                    </>
                  )}
                </td>
                <Td cell={row.s73scn} />
                <Td cell={row.s73order} />
                <Td cell={row.s74scn} />
                <Td cell={row.s74order} />
                <Td cell={row.s74ascn} />
                <Td cell={row.s74aorder} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 text-[10.5px] leading-relaxed text-text3">
        * FY 2017-18 carried a staggered annual return due date, reproduced here as given in the source reference.
        <br />
        <span className="mr-1.5 inline-block h-[9px] w-[9px] rounded-[2px] bg-gold/10 align-[-1px]" />
        Flagged in the source reference —
        <span className="ml-2 mr-1.5 inline-block h-[9px] w-[9px] rounded-[2px] bg-green/10 align-[-1px]" />
        date revised by a later CBIC notification. Verify against the applicable notification before relying on any
        of these dates for a filing decision.
      </div>
    </div>
  );
}
