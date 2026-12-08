"use client";

import { useParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { useEffect } from "react";
import { Loading, NotFound } from "@/components/session-status";
import { createClient } from "@/lib/supabase/client";
import { useLatestPoll } from "@/lib/use-poll";
import { useQuestions } from "@/lib/use-questions";
import { useSession, type Session } from "@/lib/use-session";

// Projector view: QR code to join, the most voted questions, the live poll.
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
    <main className="grid h-dvh grid-cols-[1fr_auto] gap-8 overflow-hidden bg-zinc-950 p-8 text-white 2xl:gap-12 2xl:p-12">
      <section className="min-w-0 space-y-6 2xl:space-y-8">
        <header>
          <p className="text-lg font-medium text-emerald-300 2xl:text-2xl">Live Q&amp;A</p>
          <h1 className="text-4xl font-bold tracking-tight 2xl:text-6xl">{session.title}</h1>
        </header>

        {top.length === 0 && (
          <p className="text-3xl text-zinc-400">Scannez le QR code et posez la première question !</p>
        )}

        <ol className="space-y-4">
          {top.map((question) => (
            <li key={question.id} className="flex items-center gap-5 rounded-3xl bg-zinc-900 p-5 2xl:p-7">
              <span className="min-w-16 rounded-2xl bg-emerald-400 px-3 py-1 text-center text-3xl font-bold text-emerald-950 tabular-nums 2xl:min-w-24 2xl:text-5xl">
                {question.votes_count}
              </span>
              <p dir="auto" className="line-clamp-2 flex-1 text-2xl leading-snug 2xl:text-4xl">
                {question.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <aside className="flex w-72 flex-col gap-6 2xl:w-[26rem]">
        <div className="rounded-3xl bg-white p-5 text-center text-zinc-950 2xl:p-6">
          <QRCodeSVG value={joinUrl} size={400} marginSize={0} className="mx-auto h-auto w-full max-w-[28vh] 2xl:max-w-[34vh]" />
          <p className="mt-3 text-zinc-600 2xl:text-xl">
            Scannez ou tapez le code{" "}
            <span className="block font-mono text-3xl font-bold tracking-widest text-zinc-950 2xl:text-5xl">
              {session.code}
            </span>
          </p>
        </div>
        <LivePoll sessionId={session.id} />
      </aside>
    </main>
  );
}

function LivePoll({ sessionId }: { sessionId: string }) {
  const { poll, reload } = useLatestPoll(sessionId);
  const pollId = poll?.id;

  // Only the big screen listens to every single vote:
  // one connection here instead of one per phone (free plan: 100 messages/s).
  useEffect(() => {
    if (!pollId) return;
    const supabase = createClient();
    const channel = supabase
      .channel(`poll-results:${pollId}`)
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "poll_options", filter: `poll_id=eq.${pollId}` }, reload)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [pollId, reload]);

  if (!poll) return null;
  const total = poll.options.reduce((sum, option) => sum + option.votes_count, 0);

  return (
    <div className="space-y-3 rounded-3xl bg-zinc-900 p-5 2xl:space-y-4 2xl:p-6">
      <p className="font-medium text-emerald-300 2xl:text-xl">
        Sondage {poll.is_open ? "en direct" : "terminé"} · {total} vote{total > 1 && "s"}
      </p>
      <h2 dir="auto" className="text-xl font-bold 2xl:text-3xl">
        {poll.question}
      </h2>
      <ul className="space-y-2 2xl:space-y-3">
        {poll.options.map((option) => {
          const percent = total ? Math.round((option.votes_count / total) * 100) : 0;
          return (
            <li key={option.id} className="space-y-1">
              <div className="flex justify-between gap-3 2xl:text-2xl">
                <span dir="auto">{option.label}</span>
                <span className="font-bold tabular-nums">{percent}%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-zinc-800 2xl:h-4">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-700"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
