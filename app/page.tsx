import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { ProjectsSection } from "@/components/sections/projects";
import { ResearchSection } from "@/components/sections/research";
import { ExperienceSection } from "@/components/sections/experience";
import { HackathonsSection } from "@/components/sections/hackathons";
import { SkillsSection } from "@/components/sections/skills";
import { ContactSection, Footer } from "@/components/sections/contact";

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ResearchSection />
      <ExperienceSection />
      <HackathonsSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
