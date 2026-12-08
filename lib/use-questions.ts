"use client";

import { useCallback, useEffect, useState } from "react";
import type { Tables } from "@/lib/database.types";
import { createClient } from "@/lib/supabase/client";

type Row = Tables<"questions">;

export type Question = Row & {
  author: { display_name: string | null; avatar_path: string | null } | null;
};

// Each question with its author's name and picture, in one request (a JOIN).
// "!author_id" picks the link to use: questions also reach profiles through votes.
const QUESTION_COLUMNS = "*, author:profiles!author_id(display_name, avatar_path)";

async function fetchQuestions(sessionId: string) {
  const { data } = await createClient()
    .from("questions")
    .select(QUESTION_COLUMNS)
    .eq("session_id", sessionId);
  return data ?? [];
}

export function useQuestions(sessionId: string) {
  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    fetchQuestions(sessionId).then(setQuestions);
  }, [sessionId]);

  const reload = useCallback(() => {
    fetchQuestions(sessionId).then(setQuestions);
  }, [sessionId]);

  // Realtime: apply each change the moment Postgres saves it.
  useEffect(() => {
    const supabase = createClient();
    const filter = `session_id=eq.${sessionId}`;

    const channel = supabase
      .channel(`questions:${sessionId}`)
      .on<Row>("postgres_changes", { event: "INSERT", schema: "public", table: "questions", filter },
        async ({ new: row }) => {
          // The event carries the row, not the author's name: fetch it with the JOIN.
          const { data } = await supabase.from("questions").select(QUESTION_COLUMNS).eq("id", row.id).single();
          if (data) setQuestions((list) => [...list.filter((q) => q.id !== data.id), data]);
        })
      .on<Row>("postgres_changes", { event: "UPDATE", schema: "public", table: "questions", filter },
        ({ new: row }) => setQuestions((list) => list.map((q) => (q.id === row.id ? { ...q, ...row } : q))))
      .on<Row>("postgres_changes", { event: "DELETE", schema: "public", table: "questions" },
        ({ old }) => setQuestions((list) => list.filter((q) => q.id !== old.id)))
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [sessionId]);

  // Most voted first, answered questions at the end.
  const sorted = [...questions].sort(
    (a, b) =>
      Number(a.status === "answered") - Number(b.status === "answered") ||
      b.votes_count - a.votes_count ||
      a.created_at.localeCompare(b.created_at),
  );

  return { questions: sorted, reload };
}
