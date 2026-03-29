import type { Experience } from "@/data/portfolio";

type ExperienceCardProps = {
  item: Experience;
};

export default function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <article className="relative rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
        <span className="text-xs font-medium tracking-wide text-zinc-400 uppercase">
          {item.period}
        </span>
      </div>
      <p className="text-sm font-medium text-sky-300">{item.organization}</p>
      <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.details}</p>
    </article>
  );
}
