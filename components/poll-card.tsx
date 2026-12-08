"use client";

import { useEffect, useState } from "react";
import { PollAdmin } from "@/components/poll-admin";
import { alertError } from "@/lib/alert-error";
import { createClient } from "@/lib/supabase/client";
import { useLatestPoll } from "@/lib/use-poll";

type Props = { sessionId: string; userId: string; isSpeaker: boolean };

export function PollCard({ sessionId, userId, isSpeaker }: Props) {
  const { poll, reload } = useLatestPoll(sessionId);
  const [myChoice, setMyChoice] = useState<number | null>(null);
  const pollId = poll?.id;

  useEffect(() => {
    if (!pollId) return;
    createClient()
      .from("poll_votes")
      .select("option_id")
      .eq("poll_id", pollId)
      .eq("user_id", userId)
      .maybeSingle()
      .then(({ data }) => setMyChoice(data?.option_id ?? null));
  }, [pollId, userId]);

  if (!poll) {
    return isSpeaker ? <PollAdmin sessionId={sessionId} openPollId={null} onChange={reload} /> : null;
  }

  async function vote(optionId: number) {
    if (!poll) return;
    setMyChoice(optionId);
    const ok = alertError(
      await createClient().from("poll_votes").insert({ poll_id: poll.id, option_id: optionId }),
    );
    if (!ok) setMyChoice(null);
    reload();
  }

  const total = poll.options.reduce((sum, option) => sum + option.votes_count, 0);
  const showResults = myChoice !== null || !poll.is_open;

  return (
    <section className="card space-y-3 border-emerald-400/60">
      <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
        Sondage {poll.is_open ? "en cours" : "terminé"}
      </p>
      <h2 dir="auto" className="text-xl font-bold">
        {poll.question}
      </h2>

      <ul className="space-y-2">
        {poll.options.map((option) => {
          const percent = total ? Math.round((option.votes_count / total) * 100) : 0;
          return (
            <li key={option.id}>
              {showResults ? (
                <div className="relative overflow-hidden rounded-xl border border-zinc-200 px-4 py-3 dark:border-zinc-700">
                  <div
                    className="absolute inset-y-0 start-0 bg-emerald-400/30 transition-all duration-700"
                    style={{ width: `${percent}%` }}
                  />
                  <div className="relative flex justify-between gap-3">
                    <span dir="auto" className={option.id === myChoice ? "font-semibold" : ""}>
                      {option.label} {option.id === myChoice && "✓"}
                    </span>
                    <span className="font-semibold tabular-nums">{percent}%</span>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => vote(option.id)}
                  dir="auto"
                  className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-start font-medium transition hover:border-emerald-500 hover:bg-emerald-400/10 dark:border-zinc-700"
                >
                  {option.label}
                </button>
              )}
            </li>
          );
        })}
      </ul>

      {showResults && (
        <p className="text-sm text-zinc-500">
          {total} vote{total > 1 && "s"} · résultats en direct sur l’écran
        </p>
      )}

      {isSpeaker && (
        <PollAdmin sessionId={sessionId} openPollId={poll.is_open ? poll.id : null} onChange={reload} />
      )}
    </section>
  );
}
