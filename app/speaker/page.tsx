"use client";

import type { User } from "@supabase/supabase-js";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Loading } from "@/components/session-status";
import { alertError } from "@/lib/alert-error";
import { createClient } from "@/lib/supabase/client";
import type { Session } from "@/lib/use-session";

export default function SpeakerPage() {
  const [user, setUser] = useState<User | null>();

  useEffect(() => {
    createClient()
      .auth.getUser()
      .then(({ data }) => setUser(data.user));
  }, []);

  if (user === undefined) return <Loading />;
  if (!user || user.is_anonymous) return <SignIn onSignedIn={setUser} />;
  return <MySessions user={user} onSignOut={() => setUser(null)} />;
}

// Magic link by default. With a password (account created in the dashboard),
// the speaker is signed in at once: no email needed on the day of the event.
function SignIn({ onSignedIn }: { onSignedIn: (user: User) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signIn() {
    setError(null);
    const supabase = createClient();

    if (password) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return setError(error.message);
      return onSignedIn(data.user);
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) return setError(error.message);
    setSent(true);
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-6 px-4">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Espace speaker</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Recevez un lien de connexion par email, ou entrez votre mot de passe.
        </p>
      </div>

      {sent ? (
        <p className="card" role="status">
          Lien envoyé à <strong>{email}</strong>. Ouvrez votre boîte mail.
        </p>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            signIn();
          }}
          className="space-y-3"
        >
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="vous@exemple.com"
            autoComplete="email"
            required
            className="input"
          />
          <label htmlFor="password" className="block text-sm font-medium">
            Mot de passe <span className="font-normal text-zinc-500">(facultatif)</span>
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            className="input"
          />
          <button className="btn w-full">
            {password ? "Se connecter" : "Recevoir le lien magique"}
          </button>
          {error && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}
        </form>
      )}
    </main>
  );
}

const CODE_LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomCode() {
  return Array.from({ length: 6 }, () =>
    CODE_LETTERS.charAt(Math.floor(Math.random() * CODE_LETTERS.length)),
  ).join("");
}

async function fetchMySessions(userId: string) {
  const { data } = await createClient()
    .from("sessions")
    .select("*")
    .eq("owner_id", userId)
    .order("created_at", { ascending: false });
  return data ?? [];
}

function MySessions({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchMySessions(user.id).then(setSessions);
  }, [user.id]);

  async function createSession() {
    const result = await createClient()
      .from("sessions")
      .insert({ title: title.trim(), code: randomCode() });
    if (!alertError(result)) return;
    setTitle("");
    fetchMySessions(user.id).then(setSessions);
  }

  async function signOut() {
    await createClient().auth.signOut();
    onSignOut();
  }

  return (
    <main className="mx-auto max-w-xl space-y-6 px-4 py-8">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Mes sessions</h1>
          <p className="text-sm text-zinc-500">{user.email}</p>
        </div>
        <button className="btn-ghost" onClick={signOut}>
          Se déconnecter
        </button>
      </header>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          createSession();
        }}
        className="card flex gap-2"
      >
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Titre de la session"
          aria-label="Titre de la session"
          required
          minLength={3}
          className="input"
        />
        <button className="btn shrink-0">Créer</button>
      </form>

      {sessions.length === 0 && (
        <p className="card text-center text-zinc-500">Pas encore de session. Créez la première !</p>
      )}

      <ul className="space-y-3">
        {sessions.map((session) => (
          <li key={session.id} className="card flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-semibold">{session.title}</p>
              <p className="font-mono text-lg tracking-widest text-emerald-700 dark:text-emerald-300">
                {session.code}
              </p>
            </div>
            <div className="flex shrink-0 gap-1">
              <Link href={`/s/${session.code}`} className="btn-ghost">
                Salle
              </Link>
              <Link href={`/s/${session.code}/screen`} className="btn-ghost">
                Écran ↗
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
