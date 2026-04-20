import EnquiryHeader from "@/components/EnquiryHeader";

export default function MapPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-black dark:text-zinc-50">
      <EnquiryHeader variant="static" />
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">THE GRIX</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">Map</h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Explore nearby places around a location (schools, hospitals, transit, malls).
            </p>
          </div>
          <a className="text-sm font-semibold text-zinc-950 hover:underline dark:text-zinc-50" href="/the-grix">
            Back to Home
          </a>
        </div>

        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10">
            <h2 className="text-sm font-semibold">How it works</h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li>- For now we show a live OpenStreetMap view.</li>
              <li>- Next, we can add “Use my location” and nearby filters.</li>
            </ul>
          </div>

          <div className="lg:col-span-2 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10">
            <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 text-sm dark:border-white/10">
              <p className="font-semibold">Navi Mumbai</p>
              <a
                className="font-semibold text-zinc-950 hover:underline dark:text-zinc-50"
                href="https://www.openstreetmap.org/#map=12/19.0330/73.0297"
                target="_blank"
                rel="noreferrer"
              >
                Open in OSM
              </a>
            </div>
            <iframe
              title="OpenStreetMap"
              className="h-[520px] w-full"
              src="https://www.openstreetmap.org/export/embed.html?bbox=72.913%2C18.946%2C73.156%2C19.119&amp;layer=mapnik"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>
      </main>
    </div>
  );
}

