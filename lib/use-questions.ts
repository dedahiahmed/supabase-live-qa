"use client";

import { useCallback, useEffect, useState } from "react";
import type { Tables } from "@/lib/database.types";
import { createClient } from "@/lib/supabase/client";

export type Question = Tables<"questions"> & {
  author: { display_name: string | null } | null;
};

// Each question with its author's name, in one request (a JOIN).
// "!author_id" picks the link to use: questions also reach profiles through votes.
const QUESTION_COLUMNS = "*, author:profiles!author_id(display_name)";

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

  // Most voted first, answered questions at the end.
  const sorted = [...questions].sort(
    (a, b) =>
      Number(a.status === "answered") - Number(b.status === "answered") ||
      b.votes_count - a.votes_count ||
      a.created_at.localeCompare(b.created_at),
  );

  return { questions: sorted, reload };
}
