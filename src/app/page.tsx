import { HeroSection } from "@/components/home/hero-section";
import { ServicesSection } from "@/components/home/services-section";
import { AboutSection } from "@/components/home/about-section";
import { SkillsSection } from "@/components/home/skills-section";
import { ExperienceSection } from "@/components/home/experience-section";
import { WhyHireMeSection } from "@/components/home/why-hire-me-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { HackathonsSection } from "@/components/home/hackathons-section";
import { TechTickerSection } from "@/components/home/tech-ticker-section";
import { AchievementsSection } from "@/components/home/achievements-section";
import { HighlightsBlogSection } from "@/components/home/highlights-blog-section";
import { CodingProfilesSection } from "@/components/home/coding-profiles-section";
import { ContactSection } from "@/components/home/contact-section";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-white text-[#171717]">
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <WhyHireMeSection />
      <ProjectsSection />
      <HackathonsSection />
      <TechTickerSection />
      <AchievementsSection />
      <HighlightsBlogSection />
      <CodingProfilesSection />
      <ContactSection />
    </div>
  );
}
