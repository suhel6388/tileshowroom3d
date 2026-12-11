import VillaScrollExperience from "@/components/VillaScrollExperience";
import AboutSection from "@/components/AboutSection";
import DesignSection from "@/components/DesignSection";
import ContactSection from "@/components/ContactSection";
import ReviewSection from "@/components/ReviewSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950">
      <VillaScrollExperience />
      <AboutSection />
      <DesignSection />
      <ContactSection />
      <ReviewSection />
      <Footer />
    </main>
  );
}
