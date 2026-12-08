"use client";

import { useParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { Loading, NotFound } from "@/components/session-status";
import { useQuestions } from "@/lib/use-questions";
import { useSession, type Session } from "@/lib/use-session";

// Projector view: QR code to join + the most voted questions.
export default function ScreenPage() {
  const { code } = useParams<{ code: string }>();
  const session = useSession(code);

  if (session === undefined) return <Loading />;
  if (session === null) return <NotFound code={code} />;
  return <Screen session={session} />;
}

function Screen({ session }: { session: Session }) {
  const { questions } = useQuestions(session.id);
  const top = questions.filter((q) => q.status === "open").slice(0, 5);

  // Only rendered in the browser (after the session loaded), so `window` exists.
  const joinUrl = `${window.location.origin}/s/${session.code}`;

  return (
    <main className="grid min-h-dvh grid-cols-[1fr_22rem] gap-10 bg-zinc-950 p-10 text-white">
      <section className="space-y-8">
        <header>
          <p className="text-xl font-medium text-emerald-300">Live Q&amp;A</p>
          <h1 className="text-5xl font-bold tracking-tight">{session.title}</h1>
        </header>

        {top.length === 0 && (
          <p className="text-3xl text-zinc-400">Scannez le QR code et posez la première question !</p>
        )}

        <ol className="space-y-4">
          {top.map((question) => (
            <li key={question.id} className="flex items-center gap-6 rounded-3xl bg-zinc-900 p-6">
              <span className="min-w-20 rounded-2xl bg-emerald-400 px-3 py-2 text-center text-3xl font-bold text-emerald-950 tabular-nums">
                {question.votes_count}
              </span>
              <p dir="auto" className="flex-1 text-3xl leading-snug">
                {question.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <aside className="space-y-6">
        <div className="rounded-3xl bg-white p-6 text-center text-zinc-950">
          <QRCodeSVG value={joinUrl} size={320} marginSize={0} className="h-auto w-full" />
          <p className="mt-5 text-lg text-zinc-600">Scannez pour participer</p>
          <p className="text-lg text-zinc-600">
            ou code{" "}
            <span className="font-mono text-3xl font-bold tracking-widest text-zinc-950">
              {session.code}
            </span>
          </p>
        </div>
      </aside>
    </main>
  );
}
