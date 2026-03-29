import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AboutSection() {
  return (
    <AnimatedSection id="about" className="px-6 py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="Building meaningful solutions with data and intelligence"
          description="I am a Computer Science student focused on creating systems that combine software engineering with data analytics and machine learning."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
            <h3 className="mb-3 text-lg font-semibold text-white">Background</h3>
            <p className="text-sm leading-relaxed text-zinc-300">
              My work blends coding, statistics, and product thinking to turn messy datasets into
              clear, useful tools. I enjoy the full process from defining the problem to shipping
              clean, user-focused solutions.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
            <h3 className="mb-3 text-lg font-semibold text-white">What I care about</h3>
            <p className="text-sm leading-relaxed text-zinc-300">
              I am passionate about solving real-world challenges using data, especially in impact
              areas like smart agriculture and sustainability. Projects such as Agricare and Smart
              Waste Management System reflect my goal of building technology that helps communities.
            </p>
          </article>
        </div>
      </div>
    </AnimatedSection>
  );
}
