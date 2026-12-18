import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandsMarquee from "@/components/BrandsMarquee";
import FeaturedProjects from "@/components/FeaturedProjects";
import Skills from "@/components/Skills";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BrandsMarquee />
      <FeaturedProjects />
      <Skills />
      <CTA />
      <Footer />
      <ContactModal />
    </main>
  );
}
