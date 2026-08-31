import Home from "@/containers/Home";

// catch-all for nav items that don't have a page yet (Notice Workbench,
// Settings, ...) — falls through to Home instead of a hard 404
export default function Page() {
  return <Home />;
}
