"use client";

import { useEffect, useState } from "react";
import type { Tables } from "@/lib/database.types";
import { createClient } from "@/lib/supabase/client";

export type Session = Tables<"sessions">;

// undefined = still loading, null = no session with this code.
export function useSession(code: string) {
  const [session, setSession] = useState<Session | null>();

  useEffect(() => {
    createClient()
      .from("sessions")
      .select("*")
      .eq("code", code.toUpperCase())
      .maybeSingle()
      .then(({ data }) => setSession(data));
  }, [code]);

  return session;
}
