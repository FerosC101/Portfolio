import AchievementCard from "@/components/cards/AchievementCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { achievements } from "@/data/portfolio";

export default function AchievementsSection() {
  return (
    <AnimatedSection id="achievements" className="px-6 py-16 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Competitions & Achievements"
          title="Notable milestones"
          description="Competitions and collaborations that strengthened my problem-solving, research, and execution skills."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {achievements.map((item) => (
            <AchievementCard key={item.event} item={item} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
