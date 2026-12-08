"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Questions } from "@/components/questions";
import { Loading, NotFound } from "@/components/session-status";
import { useSession } from "@/lib/use-session";

export default function RoomPage() {
  const { code } = useParams<{ code: string }>();
  const session = useSession(code);

  if (session === undefined) return <Loading />;
  if (session === null) return <NotFound code={code} />;

  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 py-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
            Session {session.code}
          </p>
          <h1 className="text-2xl font-bold">{session.title}</h1>
        </div>
        <Link href={`/s/${session.code}/screen`} className="btn-ghost shrink-0">
          Écran ↗
        </Link>
      </header>

      <Questions sessionId={session.id} />
    </main>
  );
}
