import type { SkillCategory } from "@/data/portfolio";

type SkillCategoryCardProps = {
  category: SkillCategory;
};

export default function SkillCategoryCard({ category }: SkillCategoryCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
      <h3 className="mb-4 text-lg font-semibold text-white">{category.category}</h3>
      <ul className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-zinc-200"
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
