import ExperienceCard from "@/components/cards/ExperienceCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <AnimatedSection id="experience" className="px-6 py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Affiliations & Experience"
          title="Academic journey and professional exposure"
          description="A combination of scholarship, academic training, and project or internship work that supports my growth in tech."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {experiences.map((item) => (
            <ExperienceCard key={`${item.title}-${item.organization}`} item={item} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
