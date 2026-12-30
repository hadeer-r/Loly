export default function PackagesLoading() {
  return (
    <main className="min-h-[70vh] py-10 md:py-16 px-4 md:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-3">
          <div className="h-4 w-28 rounded bg-gray-100 animate-pulse" />
          <div className="h-9 w-56 rounded-lg bg-loly-pink/20 animate-pulse" />
          <div className="h-4 w-80 max-w-full rounded bg-gray-100 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="rounded-[2rem] border border-gray-100 bg-white p-6 space-y-4 shadow-xs"
            >
              <div className="h-20 rounded-2xl bg-loly-pink/15 animate-pulse" />
              <div className="h-20 rounded-2xl bg-gray-100 animate-pulse" />
              <div className="h-20 rounded-2xl bg-gray-100 animate-pulse" />
              <div className="h-12 rounded-2xl bg-gray-200 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
