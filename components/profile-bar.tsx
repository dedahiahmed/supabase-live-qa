"use client";

import { useEffect, useState } from "react";
import { alertError } from "@/lib/alert-error";
import { createClient } from "@/lib/supabase/client";

export function ProfileBar({ userId }: { userId: string }) {
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    createClient()
      .from("profiles")
      .select("display_name")
      .eq("id", userId)
      .single()
      .then(({ data }) => setName(data?.display_name ?? null));
  }, [userId]);

  async function rename() {
    const input = window.prompt("Votre prénom (visible par tous)", name ?? "");
    if (input === null) return;

    const displayName = input.trim() || null;
    const result = await createClient()
      .from("profiles")
      .update({ display_name: displayName })
      .eq("id", userId);
    if (alertError(result)) setName(displayName);
  }

  return (
    <div className="card flex items-center justify-between gap-3 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 font-semibold text-emerald-800 dark:text-emerald-300">
          {(name ?? "?").charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-xs text-zinc-500">Vous êtes</p>
          <p className="truncate font-semibold">{name ?? "Anonyme"}</p>
        </div>
      </div>
      <button className="btn-ghost shrink-0" onClick={rename}>
        Changer de nom
      </button>
    </div>
  );
}
