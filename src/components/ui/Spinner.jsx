export function Spinner({ label = "Loading", className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-3 py-16 text-sm text-muted ${className}`} role="status">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-leaf" />
      <span>{label}…</span>
    </div>
  );
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="surface overflow-hidden">
          <div className="skeleton h-32 rounded-none sm:h-48" />
          <div className="space-y-3 p-3.5 sm:p-5">
            <div className="skeleton h-4 w-1/3" />
            <div className="skeleton h-5 w-4/5" />
            <div className="skeleton h-4 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
