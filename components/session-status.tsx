import Link from "next/link";

export function Loading() {
  return (
    <main className="mx-auto max-w-xl space-y-4 px-4 py-6" aria-busy>
      <div className="h-8 w-2/3 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-32 animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-20 animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
    </main>
  );
}

export function NotFound({ code }: { code: string }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold">Session introuvable</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Aucune session avec le code « {code.toUpperCase()} ».
      </p>
      <Link href="/" className="btn">
        Essayer un autre code
      </Link>
    </main>
  );
}
