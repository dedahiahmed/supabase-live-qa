"use client";

import type { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

// Audience members get an anonymous account: no email, no password.
async function getOrCreateUser() {
  const supabase = createClient();
  const { data } = await supabase.auth.getUser();
  if (data.user) return data.user;

  const { data: anonymous } = await supabase.auth.signInAnonymously();
  return anonymous.user;
}

// One sign-in per page load, even if React runs the effect twice.
let signingIn: Promise<User | null> | null = null;

// undefined = signing in, null = sign-in failed.
export function useUser() {
  const [user, setUser] = useState<User | null>();

  useEffect(() => {
    signingIn ??= getOrCreateUser();
    signingIn.then(setUser);
  }, []);

  return user;
}
