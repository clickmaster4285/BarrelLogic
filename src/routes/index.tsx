import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PainPointsSection from "@/components/PainPointsSection";
import SolutionSection from "@/components/SolutionSection";
import FeaturesSection from "@/components/FeaturesSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CaseStudySection from "@/components/CaseStudySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Clickmasters — Winery & Vineyard Software Solutions" },
      { name: "description", content: "Smart digital solutions for modern wineries & vineyards. Batch tracking, inventory management, POS integration, and more." },
      { property: "og:title", content: "Clickmasters — Refine Your Craft. Elevate Your Business." },
      { property: "og:description", content: "Smart digital solutions for modern wineries & vineyards." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PainPointsSection />
      <SolutionSection />
      <FeaturesSection />
      <ServicesSection />
      <WhyChooseSection />
      <HowItWorksSection />
      <CaseStudySection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
