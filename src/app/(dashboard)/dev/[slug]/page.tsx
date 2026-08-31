import { Suspense } from "react";
import Home from "@/containers/Home";
import { devPageComponents } from "@/constants/devPages";

// dev-team preview of every finished page, including the ones currently
// hidden behind Home on the real route (see constants/navigation.ts). Falls
// through to Home for anything that isn't built yet.
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const Component = devPageComponents[slug] ?? Home;
  // Settings reads ?tab= via useSearchParams, which Next requires a
  // Suspense boundary around
  return (
    <Suspense>
      <Component />
    </Suspense>
  );
}
