"use client";

import { useState } from "react";
import { alertError } from "@/lib/alert-error";
import { createClient } from "@/lib/supabase/client";

type Props = { sessionId: string; openPollId: number | null; onChange: () => void };

// Speaker only: launch a new poll or close the current one.
export function PollAdmin({ sessionId, openPollId, onChange }: Props) {
  const [question, setQuestion] = useState("");
  const [answers, setAnswers] = useState("");
  const [formOpen, setFormOpen] = useState(false);

  async function closePoll() {
    if (!openPollId) return;
    alertError(await createClient().from("polls").update({ is_open: false }).eq("id", openPollId));
    onChange();
  }

  async function createPoll() {
    const labels = answers.split("\n").map((label) => label.trim()).filter(Boolean);
    if (labels.length < 2) return window.alert("Écrivez au moins 2 réponses, une par ligne.");

    const supabase = createClient();
    await closePoll();

    const { data: poll, error } = await supabase
      .from("polls")
      .insert({ session_id: sessionId, question: question.trim() })
      .select()
      .single();
    if (error) return window.alert(error.message);

    const options = labels.map((label, position) => ({ poll_id: poll.id, label, position }));
    alertError(await supabase.from("poll_options").insert(options));

    setQuestion("");
    setAnswers("");
    setFormOpen(false);
    onChange();
  }

  return (
    <div className="space-y-3 border-t border-zinc-200 pt-3 dark:border-zinc-800">
      {openPollId && (
        <button className="btn-ghost" onClick={closePoll}>
          Fermer le sondage
        </button>
      )}
      <details open={formOpen} onToggle={(event) => setFormOpen(event.currentTarget.open)}>
        <summary className="btn-ghost cursor-pointer">+ Nouveau sondage</summary>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            createPoll();
          }}
          className="mt-3 space-y-3"
        >
          <input
            dir="auto"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="La question du sondage"
            aria-label="Question du sondage"
            required
            minLength={3}
            className="input"
          />
          <textarea
            dir="auto"
            value={answers}
            onChange={(event) => setAnswers(event.target.value)}
            placeholder={"Une réponse par ligne\nOui\nNon"}
            aria-label="Réponses, une par ligne"
            rows={4}
            required
            className="input"
          />
          <button className="btn w-full">Lancer le sondage</button>
        </form>
      </details>
    </div>
  );
}
