import PollsClient from "./PollsClient";
import EnquiryHeader from "@/components/EnquiryHeader";

export default function PollsPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-black dark:text-zinc-50">
      <EnquiryHeader variant="static" />
      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">THE GRIX</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">Polls</h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Vote on questions about property and your experience.
            </p>
          </div>
          <a className="text-sm font-semibold text-zinc-950 hover:underline dark:text-zinc-50" href="/the-grix">
            Back to Home
          </a>
        </div>

        <PollsClient />
      </main>
    </div>
  );
}

