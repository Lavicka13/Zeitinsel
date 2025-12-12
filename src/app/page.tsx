import { Navigation } from "@/components/sections/Navigation";
import { Hero } from "@/components/sections/Hero";
import { Welcome } from "@/components/sections/Welcome";
import { Services } from "@/components/sections/Services";
import { SothysBanner } from "@/components/sections/SothysBanner";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Welcome />
      <Services />
      <SothysBanner />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
