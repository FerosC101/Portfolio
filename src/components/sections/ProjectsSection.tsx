import ProjectCard from "@/components/cards/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { projects } from "@/data/portfolio";

export default function ProjectsSection() {
  return (
    <AnimatedSection id="projects" className="px-6 py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work in analytics and machine learning"
          description="A set of projects focused on practical outcomes, from IoT-enabled analytics to ML-powered classification and forecasting."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
