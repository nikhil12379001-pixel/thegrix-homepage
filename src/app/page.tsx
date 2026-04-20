export default function AdminHome() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">Admin</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">THE GRIX Dashboard</h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Customer product site is on <span className="font-semibold">/the-grix</span>.
            </p>
          </div>
          <a
            href="/the-grix"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Open product site
          </a>
        </div>

        <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10">
          <h2 className="text-base font-semibold">Enquiries</h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Leads are saved to Google Sheets via the enquiry form.
          </p>
          <div className="mt-6 rounded-xl bg-zinc-50 p-4 text-sm text-zinc-700 ring-1 ring-zinc-200 dark:bg-white/5 dark:text-zinc-200 dark:ring-white/10">
            Next step: add an admin table here to read enquiries from the sheet.
          </div>
        </section>
      </main>
    </div>
  );
}
