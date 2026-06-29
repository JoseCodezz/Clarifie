import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { FeatureCarousel } from "@/components/landing/feature-carousel";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { FinalCTA } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import {
  DeadlinesVisual,
  CalendarSyncVisual,
  RemindersVisual,
  UnifiedVisual,
  GraduationVisual,
  InsightsVisual,
  StudySupportVisual,
} from "@/components/landing/carousel-visuals";

const studentsSlides = [
  {
    title: "Auto-extract deadlines",
    description: "Pulls due dates directly from your syllabus.",
    visual: <DeadlinesVisual />,
  },
  {
    title: "Calendar syncing",
    description:
      "Keeps your deadlines synced across the calendars you already use.",
    visual: <CalendarSyncVisual />,
  },
  {
    title: "Personalized reminders",
    description: "Reminds you before deadlines sneak up on you.",
    visual: <RemindersVisual />,
  },
  {
    title: "Everything in one place",
    description: "Helps you manage school without the chaos.",
    visual: <UnifiedVisual />,
  },
];

const longTermSlides = [
  {
    title: "Graduation tracking",
    description: "Stay on pace with degree requirements.",
    visual: <GraduationVisual />,
  },
  {
    title: "Academic insights",
    description: "See your progress across semesters and courses.",
    visual: <InsightsVisual />,
  },
  {
    title: "Personalized study support",
    description: "Built around your actual classes and materials.",
    visual: <StudySupportVisual />,
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeatureCarousel
          id="how-it-works"
          sectionTitle="Stay Ahead all Semester."
          kicker="Custom Agents"
          headlineInsideCard="Built for Students"
          slides={studentsSlides}
          textSide="left"
        />
        <FeatureCarousel
          sectionTitle="More than a Planner."
          kicker="Custom Agents"
          headlineInsideCard="Long-Term Success"
          slides={longTermSlides}
          textSide="right"
        />
        <FeatureGrid />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
