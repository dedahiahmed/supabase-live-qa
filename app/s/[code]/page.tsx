"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { PollCard } from "@/components/poll-card";
import { ProfileBar } from "@/components/profile-bar";
import { Questions } from "@/components/questions";
import { Loading, NotFound } from "@/components/session-status";
import { useSession } from "@/lib/use-session";
import { useUser } from "@/lib/use-user";

export default function RoomPage() {
  const { code } = useParams<{ code: string }>();
  const session = useSession(code);
  const user = useUser();

  if (session === null) return <NotFound code={code} />;
  if (session === undefined || user === undefined) return <Loading />;
  if (user === null) return <SignInFailed />;

  const isSpeaker = session.owner_id === user.id;

  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 py-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
            Session {session.code}
            {isSpeaker && " · vous êtes le speaker"}
          </p>
          <h1 className="text-2xl font-bold">{session.title}</h1>
        </div>
        <Link href={`/s/${session.code}/screen`} className="btn-ghost shrink-0">
          Écran ↗
        </Link>
      </header>

      <ProfileBar userId={user.id} />
      <PollCard sessionId={session.id} userId={user.id} isSpeaker={isSpeaker} />
      <Questions sessionId={session.id} userId={user.id} isSpeaker={isSpeaker} />
    </main>
  );
}

function SignInFailed() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold">Connexion impossible</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Le réseau est peut-être saturé. Réessayez dans un instant.
      </p>
      <button className="btn" onClick={() => window.location.reload()}>
        Réessayer
      </button>
    </main>
  );
}
