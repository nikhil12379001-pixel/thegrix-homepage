"use client";

import { useEffect, useMemo, useState } from "react";

type PollOption = { id: string; label: string };
type Poll = { id: string; question: string; options: PollOption[] };

const POLLS: Poll[] = [
  {
    id: "p1",
    question: "What matters most when choosing a home?",
    options: [
      { id: "o1", label: "Location & connectivity" },
      { id: "o2", label: "Price & value" },
      { id: "o3", label: "Society amenities" },
      { id: "o4", label: "Safety & security" },
    ],
  },
  {
    id: "p2",
    question: "How was your property search experience?",
    options: [
      { id: "o1", label: "Very easy" },
      { id: "o2", label: "Okay" },
      { id: "o3", label: "Difficult" },
      { id: "o4", label: "Still searching" },
    ],
  },
];

type VoteStore = Record<string, string>; // pollId -> optionId

function loadVotes(): VoteStore {
  try {
    const raw = localStorage.getItem("thegrix_votes");
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as VoteStore;
  } catch {
    return {};
  }
}

function saveVotes(votes: VoteStore) {
  localStorage.setItem("thegrix_votes", JSON.stringify(votes));
}

export default function PollsClient() {
  const [votes, setVotes] = useState<VoteStore>({});

  useEffect(() => {
    setVotes(loadVotes());
  }, []);

  const totalAnswered = useMemo(() => Object.keys(votes).length, [votes]);

  function vote(pollId: string, optionId: string) {
    const next = { ...votes, [pollId]: optionId };
    setVotes(next);
    saveVotes(next);
  }

  function clear() {
    setVotes({});
    saveVotes({});
  }

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Answered: <span className="font-semibold text-zinc-950 dark:text-zinc-50">{totalAnswered}</span>
        </p>
        <button
          type="button"
          onClick={clear}
          className="inline-flex h-10 items-center justify-center rounded-xl bg-zinc-50 px-4 text-sm font-semibold text-zinc-900 ring-1 ring-zinc-200 hover:bg-zinc-100 dark:bg-white/5 dark:text-zinc-50 dark:ring-white/10 dark:hover:bg-white/10"
        >
          Clear votes
        </button>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {POLLS.map((poll) => {
          const selected = votes[poll.id];
          return (
            <section
              key={poll.id}
              className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10"
            >
              <h2 className="text-base font-semibold">{poll.question}</h2>
              <div className="mt-4 grid gap-2">
                {poll.options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => vote(poll.id, o.id)}
                    className={[
                      "flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm ring-1 transition",
                      selected === o.id
                        ? "bg-zinc-950 text-white ring-zinc-950 dark:bg-white dark:text-zinc-950 dark:ring-white"
                        : "bg-white text-zinc-900 ring-zinc-200 hover:bg-zinc-50 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:hover:bg-white/5",
                    ].join(" ")}
                  >
                    <span className="font-medium">{o.label}</span>
                    {selected === o.id ? <span className="text-xs font-semibold">Voted</span> : null}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs text-zinc-600 dark:text-zinc-400">
                Note: votes are saved only on this device (we can store to DB/Sheets later).
              </p>
            </section>
          );
        })}
      </div>
    </div>
  );
}

