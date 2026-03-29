"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#hero" className="text-sm font-semibold tracking-[0.18em] text-white uppercase">
          AV
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <motion.a
                whileHover={{ y: -1 }}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </motion.a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="rounded-full border border-sky-400/40 bg-sky-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-sky-300 transition hover:border-sky-300 hover:bg-sky-500/20"
        >
          Let&apos;s Connect
        </a>
      </nav>
    </header>
  );
}
