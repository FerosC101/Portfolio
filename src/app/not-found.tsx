import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-zinc-100">
      <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-8 text-center">
        <h1 className="text-2xl font-semibold text-white">Page not found</h1>
        <p className="mt-2 text-zinc-300">The page you are looking for does not exist.</p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-full bg-sky-500 px-5 py-2 text-sm font-semibold text-sky-950 transition hover:bg-sky-400"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
