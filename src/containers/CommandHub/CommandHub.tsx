import KpiRow from "./KpiRow";
import NoticeIntake from "./NoticeIntake";
import RiskDistribution from "./RiskDistribution";
import StateWiseHeat from "./StateWiseHeat";
import NoticeTypeBreakdown from "./NoticeTypeBreakdown";
import ActiveNotices from "./ActiveNotices";

export default function CommandHub() {
  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <KpiRow />

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <NoticeIntake />
        <RiskDistribution />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <StateWiseHeat />
        <NoticeTypeBreakdown />
      </div>

      <ActiveNotices />
    </div>
  );
}
