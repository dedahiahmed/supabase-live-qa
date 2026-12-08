import Link from "next/link";
import { JoinForm } from "@/components/join-form";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-8 px-4 py-10">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
          En direct
        </p>
        <h1 className="text-4xl font-bold tracking-tight">Live Q&amp;A</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Posez vos questions au speaker et votez pour celles des autres.
        </p>
      </div>
      <JoinForm />
      <Link href="/speaker" className="btn-ghost self-center">
        Je suis le speaker →
      </Link>
    </main>
  );
}
