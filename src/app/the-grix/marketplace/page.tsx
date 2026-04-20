import EnquiryHeader from "@/components/EnquiryHeader";

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-black dark:text-zinc-50">
      <EnquiryHeader variant="static" />
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">THE GRIX</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">Marketplace</h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Coming soon.
            </p>
          </div>
          <a className="text-sm font-semibold text-zinc-950 hover:underline dark:text-zinc-50" href="/the-grix">
            Back to Home
          </a>
        </div>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10">
          <h2 className="text-base font-semibold">What we’ll add here</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <li>- Home services (packers, movers, cleaning)</li>
            <li>- Interior & furnishing offers</li>
            <li>- Verified vendors near your location</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

