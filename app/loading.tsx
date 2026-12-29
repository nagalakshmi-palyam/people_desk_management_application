export default function Loading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading content">
      <div className="h-8 w-48 animate-pulse rounded-md bg-slate-200" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-24 animate-pulse rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="h-4 w-24 rounded bg-slate-200" />
            <div className="mt-3 h-7 w-16 rounded bg-slate-200" />
          </div>
        ))}
      </div>
      <div className="h-48 animate-pulse rounded-xl border border-slate-200 bg-white" />
    </div>
  );
}
