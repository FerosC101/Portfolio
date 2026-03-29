export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-zinc-400 md:flex-row">
        <p>© {new Date().getFullYear()} Anjo Villar. All rights reserved.</p>
        <p>Built with Next.js, Tailwind CSS, and Framer Motion.</p>
      </div>
    </footer>
  );
}
