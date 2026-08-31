import { clients } from "@/constants/clients";
import { allNoticesByClient, computeNoticeStats, locationsByClient, rupees } from "@/constants/notices";

// answers off the same allNoticesByClient/locationsByClient/clients data
// every other screen reads, scoped to whichever client is active — not a
// separate canned dataset per client
function clientFor(clientKey: string) {
  return clients.find((client) => client.key === clientKey) ?? clients[0];
}

export const suggestedPrompts = [
  "Show critical notices",
  "Upcoming deadlines",
  "Total demand",
  "Compare both clients",
  "Which consultant handles Gujarat?",
  "Summary for MD",
];

export function greetingFor(clientKey: string) {
  const client = clientFor(clientKey);
  return `I have full context on ${client.name} — ${client.notices} notices across ${client.registrations.length} states. What would you like to know?`;
}

// keyword-matched, same approach as the mockup's copilot — no model call,
// just the same domain data every other screen already reads
export function answerQuery(query: string, clientKey: string): string {
  // clientFor() already falls back to clients[0] for an unresolved key (the
  // portfolio sentinel, reachable here since "Ask AI" is always visible in
  // the header) — index off client.key rather than the raw clientKey so
  // these two agree with it instead of hitting undefined
  const client = clientFor(clientKey);
  const locations = locationsByClient[client.key];
  const stats = computeNoticeStats(allNoticesByClient[client.key]);
  const q = query.toLowerCase();

  if (q.includes("compare") || q.includes("both")) {
    return (
      `Client comparison:\n\n` +
      clients
        .map((c) => `${c.name}: ${c.notices} notices, ${rupees(c.demand)} demand, ${c.overdue} overdue.`)
        .join("\n\n")
    );
  }

  if (q.includes("gujarat")) {
    const gujarat = locations.find((location) => location.name === "Gujarat");
    if (gujarat) {
      return `Gujarat is handled by ${gujarat.consultant.name}, ${gujarat.consultant.firm}. ${gujarat.count} notices, ${rupees(gujarat.demand)} demand.`;
    }
  }

  if (q.includes("consultant")) {
    return locations
      .slice(0, 4)
      .map((location) => `${location.name}: ${location.consultant.name}`)
      .join("\n");
  }

  if (q.includes("critical") || q.includes("urgent")) {
    return `${client.shortName} has ${stats.critical} critical notices out of ${client.notices} total.`;
  }

  if (q.includes("deadline") || q.includes("due")) {
    return `${stats.overdue} overdue · ${stats.dueSoon} due within 7 days. Open the Deadline Tracker for full detail.`;
  }

  if (q.includes("demand") || q.includes("exposure")) {
    return `Total demand for ${client.shortName}: ${rupees(client.demand)}.`;
  }

  if (q.includes("summary") || q.includes("md") || q.includes("cfo")) {
    return (
      `Executive summary — ${client.name}:\n` +
      `${client.notices} notices across ${client.registrations.length} states\n` +
      `${rupees(client.demand)} demand\n` +
      `${client.overdue} overdue · ${stats.dueSoon} due in 7 days`
    );
  }

  return `${client.shortName}: ${client.notices} active notices, demand ${rupees(client.demand)}. ${client.overdue} overdue.`;
}
