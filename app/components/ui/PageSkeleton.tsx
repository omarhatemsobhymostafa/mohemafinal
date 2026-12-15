export default function PageSkeleton() {
  return (
    <main
      dir="rtl"
      aria-busy="true"
      className="min-h-screen bg-background px-4 py-8 pb-32 text-on-background sm:px-6 lg:px-8 lg:py-12"
    >
      <div
        role="status"
        className="mx-auto grid w-full max-w-7xl gap-6 lg:gap-8"
      >
        <span className="sr-only">جارٍ تحميل المحتوى...</span>

        <div aria-hidden="true" className="grid gap-3">
          <div className="skeleton h-4 w-28" />
          <div className="skeleton h-9 w-2/3 max-w-lg" />
          <div className="skeleton h-4 w-full max-w-2xl" />
          <div className="skeleton h-4 w-3/4 max-w-xl" />
        </div>

        <div
          aria-hidden="true"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[1, 2, 3].map((item) => (
            <section
              key={item}
              className="grid gap-4 rounded-2xl border border-outline-variant bg-surface-container p-5 sm:p-6"
            >
              <div className="flex items-center gap-3">
                <div className="skeleton skeleton-circle h-12 w-12 shrink-0" />
                <div className="skeleton h-5 w-2/3" />
              </div>
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-5/6" />
              <div className="skeleton h-24 w-full rounded-xl" />
            </section>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="grid gap-4 rounded-2xl border border-outline-variant bg-surface-container p-5 sm:p-6"
        >
          <div className="skeleton h-6 w-1/3" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-5/6" />
          <div className="skeleton h-40 w-full rounded-xl" />
        </div>
      </div>
    </main>
  );
}
