import { createClient } from "@/lib/supabase/client";

type Props = { name: string | null; path: string | null; className: string };

// The profile picture from Storage, or the first letter of the name.
export function Avatar({ name, path, className }: Props) {
  if (path) {
    const { data } = createClient().storage.from("avatars").getPublicUrl(path);
    return (
      // eslint-disable-next-line @next/next/no-img-element -- already a 256 px image
      <img src={data.publicUrl} alt="" className={`${className} shrink-0 rounded-full object-cover`} />
    );
  }

  return (
    <div
      aria-hidden
      className={`${className} flex shrink-0 items-center justify-center rounded-full bg-emerald-400/20 font-semibold text-emerald-800 dark:text-emerald-300`}
    >
      {(name ?? "?").charAt(0).toUpperCase()}
    </div>
  );
}
