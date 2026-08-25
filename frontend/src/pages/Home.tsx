import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import CTA from "@/components/home/CTA";
import Footer from "@/components/home/Footer";

const Home = () => {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFFFF6] text-[#111B15]">
      <Navbar />

      <Hero />

      <Features />

      <HowItWorks />

      <CTA />

      <Footer />
    </main>
  );
};

export default Home;
