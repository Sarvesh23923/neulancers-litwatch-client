export type PipelineEntry = {
  name: string;
  sector: string;
  stage: string;
  gstins: number;
  when: string;
};

// prospective clients still in onboarding — shows Client Management is a
// pipeline, not just a list of live engagements. Nothing else reads this,
// so it stays colocated rather than moving to constants/
export const pipeline: PipelineEntry[] = [
  {
    name: "Godrej Agrovet Ltd.",
    sector: "Animal Feed & Agri",
    stage: "Engagement letter sent",
    gstins: 6,
    when: "2 days ago",
  },
  {
    name: "Sundaram Fasteners Ltd.",
    sector: "Auto Components",
    stage: "GSTIN authorisation pending",
    gstins: 4,
    when: "5 days ago",
  },
  {
    name: "Aavin Dairy (TN Co-op)",
    sector: "Dairy & Cooperative",
    stage: "Scoping call",
    gstins: 9,
    when: "1 week ago",
  },
];
