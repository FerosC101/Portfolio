"use client";

import { FormEvent, useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <AnimatedSection id="contact" className="px-6 py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s build something impactful"
          description="If you have a project, internship opportunity, or collaboration idea, I&apos;d love to connect."
        />

        <div className="grid gap-6 md:grid-cols-[1.35fr_1fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6"
          >
            <div className="grid gap-4">
              <label className="grid gap-2 text-sm text-zinc-200">
                Name
                <input
                  name="name"
                  required
                  className="rounded-lg border border-white/10 bg-zinc-950/80 px-3 py-2 text-zinc-100 outline-none transition focus:border-sky-400"
                  placeholder="Your name"
                />
              </label>

              <label className="grid gap-2 text-sm text-zinc-200">
                Email
                <input
                  type="email"
                  name="email"
                  required
                  className="rounded-lg border border-white/10 bg-zinc-950/80 px-3 py-2 text-zinc-100 outline-none transition focus:border-sky-400"
                  placeholder="you@example.com"
                />
              </label>

              <label className="grid gap-2 text-sm text-zinc-200">
                Message
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="rounded-lg border border-white/10 bg-zinc-950/80 px-3 py-2 text-zinc-100 outline-none transition focus:border-sky-400"
                  placeholder="Tell me about your project"
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-5 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-sky-950 transition hover:bg-sky-400"
            >
              Send Message
            </button>

            {isSubmitted ? (
              <p className="mt-3 text-sm text-emerald-300">
                Thanks! Your message has been recorded. I&apos;ll get back to you soon.
              </p>
            ) : null}
          </form>

          <aside className="space-y-4 rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
            <h3 className="text-lg font-semibold text-white">Social Links</h3>
            <a
              href="https://github.com/anjovillar"
              target="_blank"
              rel="noreferrer"
              className="block rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/10"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/anjovillar"
              target="_blank"
              rel="noreferrer"
              className="block rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/10"
            >
              LinkedIn
            </a>
            <a
              href="mailto:anjo.villar@example.com"
              className="block rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/10"
            >
              anjo.villar@example.com
            </a>
          </aside>
        </div>
      </div>
    </AnimatedSection>
  );
}
