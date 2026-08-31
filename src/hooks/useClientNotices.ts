"use client";

import { allNoticesByClient, locationsByClient, noticesByClient } from "@/constants/notices";
import { useActiveClient } from "@/wrappers/ActiveClientProvider";

export function useClientNotices() {
  const { clientKey } = useActiveClient();
  // clientKey is the portfolio sentinel (no client picked yet) on any page
  // reachable from Client Portfolio's reduced sidebar — falls back to the
  // first client's book rather than indexing undefined, since the screens
  // that actually read this are only ever shown once a client is picked
  const key = clientKey in locationsByClient ? clientKey : Object.keys(locationsByClient)[0];

  return {
    locations: locationsByClient[key],
    notices: noticesByClient[key],
    allNotices: allNoticesByClient[key],
  };
}
