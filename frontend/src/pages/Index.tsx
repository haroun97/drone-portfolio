import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Portfolio } from "@/components/site/Portfolio";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingContact } from "@/components/site/FloatingContact";
import { useReveal } from "@/hooks/useReveal";
import { useEffect } from "react";

const Index = () => {
  const ref = useReveal<HTMLDivElement>();

  // SEO
  useEffect(() => {
    document.title = "Cinematic Drone Filmmaker · Aerial Cinematography Portfolio";
    const meta =
      document.querySelector('meta[name="description"]') ||
      document.head.appendChild(Object.assign(document.createElement("meta"), { name: "description" }));
    (meta as HTMLMetaElement).content =
      "Premium aerial cinematography for brands, real estate, and travel. Cinematic 4K drone footage by [Your Name].";
  }, []);

  return (
    <div ref={ref} className="bg-background text-foreground antialiased overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default Index;
