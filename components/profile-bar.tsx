"use client";

import { useEffect, useState } from "react";
import { Avatar } from "@/components/avatar";
import { alertError } from "@/lib/alert-error";
import type { Tables } from "@/lib/database.types";
import { toSmallJpeg } from "@/lib/resize-image";
import { createClient } from "@/lib/supabase/client";

type Profile = Pick<Tables<"profiles">, "display_name" | "avatar_path">;

export function ProfileBar({ userId }: { userId: string }) {
  const [profile, setProfile] = useState<Profile>({ display_name: null, avatar_path: null });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    createClient()
      .from("profiles")
      .select("display_name, avatar_path")
      .eq("id", userId)
      .single()
      .then(({ data }) => data && setProfile(data));
  }, [userId]);

  async function save(changes: Partial<Profile>) {
    const result = await createClient().from("profiles").update(changes).eq("id", userId);
    if (alertError(result)) setProfile((current) => ({ ...current, ...changes }));
  }

  async function rename() {
    const input = window.prompt("Votre prénom (visible par tous)", profile.display_name ?? "");
    if (input !== null) save({ display_name: input.trim() || null });
  }

  // Storage: upload the picture into avatars/<user id>/, then save its path.
  async function uploadPhoto(file: File) {
    setUploading(true);
    const path = `${userId}/${Date.now()}.jpg`;
    const { error } = await createClient()
      .storage.from("avatars")
      .upload(path, await toSmallJpeg(file), { contentType: "image/jpeg" });
    setUploading(false);

    if (error) return window.alert(error.message);
    save({ avatar_path: path });
  }

  return (
    <div className="card flex items-center justify-between gap-3 py-3">
      <label className="flex min-w-0 cursor-pointer items-center gap-3" title="Changer de photo">
        <Avatar name={profile.display_name} path={profile.avatar_path} className="size-11" />
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) uploadPhoto(file);
          }}
        />
        <span className="min-w-0">
          <span className="block text-xs text-zinc-500">
            {uploading ? "Envoi de la photo…" : profile.avatar_path ? "Vous êtes" : "+ Ajouter une photo"}
          </span>
          <span className="block truncate font-semibold">{profile.display_name ?? "Anonyme"}</span>
        </span>
      </label>
      <button className="btn-ghost shrink-0" onClick={rename}>
        Changer de nom
      </button>
    </div>
  );
}
