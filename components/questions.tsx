"use client";

import { AskForm } from "@/components/ask-form";
import { useQuestions } from "@/lib/use-questions";

export function Questions({ sessionId }: { sessionId: string }) {
  const { questions, reload } = useQuestions(sessionId);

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
        {questions.map((question) => (
          <li key={question.id} className="card flex items-center gap-3">
            <div className="flex min-h-12 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
              <span aria-hidden>▲</span>
              <span className="font-semibold tabular-nums">{question.votes_count}</span>
            </div>
            <p dir="auto" className="flex-1 text-lg leading-snug">
              {question.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
