import SkillCategoryCard from "@/components/cards/SkillCategoryCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/portfolio";

export default function SkillsSection() {
  return (
    <AnimatedSection id="skills" className="px-6 py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="Core technologies I use"
          description="My current toolkit across programming, frameworks, and engineering tools for analytics and ML projects."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {skillCategories.map((category) => (
            <SkillCategoryCard key={category.category} category={category} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
