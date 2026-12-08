"use client";

import { useEffect, useState } from "react";
import { AskForm } from "@/components/ask-form";
import { Avatar } from "@/components/avatar";
import { alertError } from "@/lib/alert-error";
import { createClient } from "@/lib/supabase/client";
import { useQuestions, type Question } from "@/lib/use-questions";

type Props = { sessionId: string; userId: string; isSpeaker: boolean };

export function Questions({ sessionId, userId, isSpeaker }: Props) {
  const { questions, reload } = useQuestions(sessionId);
  const [myVotes, setMyVotes] = useState<number[]>([]);

  useEffect(() => {
    createClient()
      .from("question_votes")
      .select("question_id")
      .eq("user_id", userId)
      .then(({ data }) => setMyVotes(data?.map((vote) => vote.question_id) ?? []));
  }, [userId]);

  async function toggleVote(question: Question) {
    const votes = createClient().from("question_votes");

    if (myVotes.includes(question.id)) {
      setMyVotes((ids) => ids.filter((id) => id !== question.id));
      alertError(await votes.delete().eq("question_id", question.id).eq("user_id", userId));
    } else {
      setMyVotes((ids) => [...ids, question.id]);
      alertError(await votes.insert({ question_id: question.id }));
    }
    reload();
  }

  async function update(question: Question, changes: { body?: string; status?: string }) {
    alertError(await createClient().from("questions").update(changes).eq("id", question.id));
    reload();
  }

  async function remove(question: Question) {
    if (!window.confirm("Supprimer cette question ?")) return;
    alertError(await createClient().from("questions").delete().eq("id", question.id));
    reload();
  }

  return (
    <section className="space-y-3">
      <AskForm sessionId={sessionId} onAsked={reload} />

      <h2 className="pt-2 text-sm font-semibold tracking-wide text-zinc-500 uppercase">
        {questions.length} questions
      </h2>

      {questions.length === 0 && (
        <p className="card text-center text-zinc-500">
          Aucune question pour l’instant. Soyez le premier !
        </p>
      )}

      <ul className="space-y-3">
        {questions.map((question) => {
          const voted = myVotes.includes(question.id);
          const isMine = question.author_id === userId;
          const answered = question.status === "answered";

          return (
            <li key={question.id} className={`card flex gap-3 ${answered ? "opacity-60" : ""}`}>
              <button
                onClick={() => toggleVote(question)}
                aria-pressed={voted}
                aria-label={voted ? "Retirer mon vote" : "Voter pour cette question"}
                className={`flex min-h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl font-semibold transition ${
                  voted
                    ? "bg-emerald-400 text-emerald-950"
                    : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                }`}
              >
                <span aria-hidden>▲</span>
                <span className="tabular-nums">{question.votes_count}</span>
              </button>

              <div className="min-w-0 flex-1 space-y-1">
                <p dir="auto" className="text-lg leading-snug break-words">
                  {question.body}
                </p>
                <div className="flex flex-wrap items-center gap-x-1 text-sm text-zinc-500">
                  <Avatar
                    name={question.author?.display_name ?? null}
                    path={question.author?.avatar_path ?? null}
                    className="size-5 text-[10px]"
                  />
                  <span className="me-1">{question.author?.display_name ?? "Anonyme"}</span>
                  {answered && (
                    <span className="rounded-full bg-emerald-400/20 px-2 text-emerald-800 dark:text-emerald-300">
                      Répondu
                    </span>
                  )}
                  {isMine && (
                    <button
                      className="btn-ghost"
                      onClick={() => {
                        const body = window.prompt("Modifier la question", question.body);
                        if (body && body !== question.body) update(question, { body });
                      }}
                    >
                      Modifier
                    </button>
                  )}
                  {isSpeaker && (
                    <button
                      className="btn-ghost"
                      onClick={() => update(question, { status: answered ? "open" : "answered" })}
                    >
                      {answered ? "Rouvrir" : "Répondu ✓"}
                    </button>
                  )}
                  {(isMine || isSpeaker) && (
                    <button className="btn-ghost" onClick={() => remove(question)}>
                      Supprimer
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
