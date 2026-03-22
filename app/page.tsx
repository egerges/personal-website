import SnapshotSection from "@/components/SnapshotSection";
import Hero from "@components/Hero";
import FeatureSection from "@/components/FeatureSection";
import { SkillsSection } from "@components/SkillsSection";

export default function Home() {
  return (
    <main className="pt-24">
      <Hero />
      <SnapshotSection />
      <FeatureSection />
      <SkillsSection />
    </main>
  );
}

