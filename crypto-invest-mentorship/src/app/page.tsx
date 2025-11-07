import Hero from "@/components/Hero";
import Vision from "@/components/Vision";
import Features from "@/components/Features";
import Services from "@/components/Services";
import Proof from "@/components/Proof";
import Stats from "@/components/Stats";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Vision />
      <Features />
      <Services />
      <Proof />
      <Stats />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
