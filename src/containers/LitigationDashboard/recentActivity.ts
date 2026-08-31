import { clients } from "@/constants/clients";
import {
  allNoticesByClient,
  computeNoticeStats,
  noticesByClient,
  type Notice,
} from "@/constants/notices";

// "recent" reads off each client's curated notice list, not the filler
// entries padding a state tile up to its quoted count — those carry
// synthetic, index-driven dates that don't mean anything as "activity"
function latestOf(notices: Notice[]): Notice {
  return notices.reduce((latest, notice) =>
    new Date(notice.filed).getTime() > new Date(latest.filed).getTime() ? notice : latest
  );
}

export type RecentClient = {
  key: string;
  name: string;
  dot: string;
  color: string;
  states: string[];
  moreStates: number;
  openMatters: number;
  exposure: number;
  risk: Notice["risk"];
  lastActivity: string;
};

export const recentClients: RecentClient[] = clients
  .map((client) => {
    const latest = latestOf(noticesByClient[client.key]);
    const stats = computeNoticeStats(allNoticesByClient[client.key]);
    const states = client.registrations.map((r) => r.state);
    return {
      key: client.key,
      name: client.name,
      dot: client.dot,
      color: client.color,
      states: states.slice(0, 3),
      moreStates: Math.max(0, states.length - 3),
      openMatters: stats.total,
      exposure: stats.totalDemand,
      risk: latest.risk,
      lastActivity: latest.filed,
    };
  })
  .sort((a, b) => new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime())
  .slice(0, 3);

export type RecentNotice = {
  id: string;
  clientKey: string;
  clientName: string;
  type: string;
  label: string;
  section: string;
  amount: number;
  filed: string;
  risk: Notice["risk"];
};

export const recentNotices: RecentNotice[] = clients
  .flatMap((client) =>
    noticesByClient[client.key].map((notice) => ({
      id: notice.id,
      clientKey: client.key,
      clientName: client.shortName,
      type: notice.type,
      label: notice.label,
      section: notice.section,
      amount: notice.amount,
      filed: notice.filed,
      risk: notice.risk,
    }))
  )
  .sort((a, b) => new Date(b.filed).getTime() - new Date(a.filed).getTime())
  .slice(0, 3);
