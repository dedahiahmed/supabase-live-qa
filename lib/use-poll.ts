"use client";

import { useCallback, useEffect, useState } from "react";
import type { Tables } from "@/lib/database.types";
import { createClient } from "@/lib/supabase/client";

export type Poll = Tables<"polls"> & { options: Tables<"poll_options">[] };

// The latest poll of the session, with its options.
async function fetchLatestPoll(sessionId: string) {
  const { data } = await createClient()
    .from("polls")
    .select("*, options:poll_options(*)")
    .eq("session_id", sessionId)
    .order("id", { ascending: false })
    .limit(1)
    .maybeSingle();
  data?.options.sort((a, b) => a.position - b.position);
  return data;
}

export function useLatestPoll(sessionId: string) {
  const [poll, setPoll] = useState<Poll | null>(null);

  useEffect(() => {
    fetchLatestPoll(sessionId).then(setPoll);
  }, [sessionId]);

  const reload = useCallback(() => {
    fetchLatestPoll(sessionId).then(setPoll);
  }, [sessionId]);

  return { poll, reload };
}
