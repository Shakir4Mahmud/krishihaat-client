export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-12">
      <div className="grid gap-8 lg:grid-cols-[15rem_1fr]">
        <div className="surface p-2">
          <div className="border-b border-line px-4 py-4">
            <div className="skeleton h-3 w-24 rounded-full" />
            <div className="mt-4 flex items-center gap-3">
              <div className="skeleton h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-3 w-28 rounded-full" />
                <div className="skeleton h-3 w-16 rounded-full" />
              </div>
            </div>
          </div>
          <div className="space-y-2 p-3">
            {[0, 1, 2, 3, 4].map((item) => (
              <div key={item} className="skeleton h-9 rounded-lg" />
            ))}
          </div>
        </div>

        <section>
          <div className="skeleton h-3 w-20 rounded-full" />
          <div className="skeleton mt-3 h-9 w-2/3 max-w-md rounded-lg" />
          <div className="skeleton mt-3 h-4 w-1/2 max-w-sm rounded-full" />
          <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="skeleton h-32 rounded-2xl" />
            ))}
          </div>
          <div className="skeleton mt-6 h-64 rounded-2xl" />
        </section>
      </div>
    </div>
  );
}
