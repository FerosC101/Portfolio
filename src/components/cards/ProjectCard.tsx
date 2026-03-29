"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-zinc-900/70 p-6 shadow-lg shadow-black/20"
    >
      <h3 className="text-xl font-semibold text-white">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-300">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-200"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-sky-300 transition hover:text-sky-200"
        >
          GitHub ↗
        </a>
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-zinc-200 transition hover:text-white"
          >
            Live Demo ↗
          </a>
        ) : null}
        <Link
          href={`/projects/${project.slug}`}
          className="font-medium text-zinc-300 transition hover:text-white"
        >
          Details →
        </Link>
      </div>
    </motion.article>
  );
}
