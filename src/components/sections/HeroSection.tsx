"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden px-6 pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.16),transparent_45%)]" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-sm font-medium tracking-[0.18em] text-sky-300 uppercase">
            Hello, I&apos;m
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Anjo Villar
          </h1>
          <p className="mt-4 text-lg text-zinc-300 md:text-xl">
            Computer Science Student | Data Analytics &amp; Machine Learning Enthusiast
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
            I design and build data-driven systems that turn complex information into clear,
            practical action. I enjoy creating analytics and machine learning solutions that
            solve real-world problems with measurable impact.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55, ease: "easeOut" }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-sky-950 transition hover:bg-sky-400"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:bg-white/10"
          >
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
}
