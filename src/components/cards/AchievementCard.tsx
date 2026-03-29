import type { Achievement } from "@/data/portfolio";

type AchievementCardProps = {
  item: Achievement;
};

export default function AchievementCard({ item }: AchievementCardProps) {
  return (
    <article className="relative rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-white">{item.event}</h3>
        <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-200">
          {item.year}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-zinc-300">{item.description}</p>
      <div className="mt-4 space-y-2 text-sm">
        <p>
          <span className="font-medium text-zinc-100">Result:</span>{" "}
          <span className="text-zinc-300">{item.result}</span>
        </p>
        <p>
          <span className="font-medium text-zinc-100">Contribution:</span>{" "}
          <span className="text-zinc-300">{item.contribution}</span>
        </p>
      </div>
    </article>
  );
}
