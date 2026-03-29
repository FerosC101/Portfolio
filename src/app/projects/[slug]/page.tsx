import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project not found | Anjo Villar",
    };
  }

  return {
    title: `${project.title} | Anjo Villar`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-16 text-zinc-100">
      <article className="mx-auto w-full max-w-3xl rounded-3xl border border-white/10 bg-zinc-900/70 p-8">
        <p className="text-xs tracking-[0.2em] text-sky-300 uppercase">Project Detail</p>
        <h1 className="mt-3 text-3xl font-semibold text-white md:text-4xl">{project.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-300">{project.description}</p>

        <h2 className="mt-8 text-lg font-semibold text-white">Highlights</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-300">
          {project.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4 text-sm">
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
          <Link href="/#projects" className="font-medium text-zinc-300 transition hover:text-white">
            ← Back to projects
          </Link>
        </div>
      </article>
    </main>
  );
}
