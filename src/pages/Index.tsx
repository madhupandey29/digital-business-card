import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OurWork from "@/components/OurWork";
import Plans from "@/components/Plans";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <OurWork />
      <Plans />
      <FAQ />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
