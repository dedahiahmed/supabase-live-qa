"use client";

import { FunctionsHttpError } from "@supabase/supabase-js";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = { sessionId: string; onAsked: () => void };

export function AskForm({ sessionId, onAsked }: Props) {
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function ask() {
    setSending(true);
    setError(null);

    // The Edge Function checks the question, then saves it.
    const { error } = await createClient().functions.invoke("ask", {
      body: { sessionId, body: body.trim() },
    });

    setSending(false);
    if (error instanceof FunctionsHttpError) {
      const { error: message } = await error.context.json();
      return setError(message);
    }
    if (error) return setError(error.message);
    setBody("");
    onAsked();
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        ask();
      }}
      className="card space-y-3"
    >
      <label htmlFor="question" className="sr-only">
        Votre question
      </label>
      <textarea
        id="question"
        dir="auto"
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder="Votre question… (français, العربية, English)"
        rows={3}
        maxLength={280}
        required
        className="input resize-none text-lg"
      />
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-zinc-500 tabular-nums">{body.length}/280</span>
        <button disabled={sending || body.trim().length < 3} className="btn">
          {sending ? "Envoi…" : "Envoyer"}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </form>
  );
}
