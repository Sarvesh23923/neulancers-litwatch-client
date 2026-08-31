import { Suspense } from "react";
import Home from "@/containers/Home";
import Settings from "@/containers/Settings";

export default function Page() {
  return (
    // Settings reads ?tab= via useSearchParams, which Next requires a
    // Suspense boundary around
    <Suspense>
      <Settings />
    </Suspense>
  );
  // return <Home />
}
