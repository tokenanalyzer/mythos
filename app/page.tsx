import Navigation from "./components/Navigation";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import ServicesSection from "./sections/ServicesSection";
import ProjectsSection from "./sections/ProjectsSection";
import UpcomingSection from "./sections/UpcomingSection";
import TechStackSection from "./sections/TechStackSection";
import WhyChooseSection from "./sections/WhyChooseSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import OrderSection from "./sections/OrderSection";
import ContactSection from "./sections/ContactSection";
import BlogSection from "./sections/BlogSection";
import Footer from "./components/Footer";
import MouseFollower from "./components/MouseFollower";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden noise">
      {/* Subtle Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-architectural-grid opacity-70 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_60%,transparent_100%)]"
      />
      <MouseFollower />
      <Navigation />

      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <UpcomingSection />
      <TechStackSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <BlogSection />
      <OrderSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
