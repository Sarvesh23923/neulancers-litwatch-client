export default function Home() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-bg">
      <div className="rounded-app-lg border border-border bg-surface p-[22px] shadow-app">
        <h1 className="text-[15px] font-semibold text-text">
          Neulancers LitWatch
        </h1>
        <p className="mt-1.5 text-text2">
          Project scaffold ready — start building in{" "}
          <span className="mono text-text3">src/containers</span>.
        </p>
      </div>
    </div>
  );
}
