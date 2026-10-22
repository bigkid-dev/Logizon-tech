import HeroSection from "@/components/home/HeroSection";
import FlagshipSection from "@/components/home/FlagshipSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";
import ProductsSection from "@/components/home/ProductsSection";
import CtaSection from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      {/* Logizon the company, ExamSling as the proof */}
      <HeroSection />

      {/* The flagship, in depth */}
      <FlagshipSection />

      {/* How an ExamSling exam actually runs */}
      <HowItWorksSection />

      {/* What Logizon does as an engineering company */}
      <CapabilitiesSection />

      {/* The wider portfolio */}
      <ProductsSection />

      {/* Close */}
      <CtaSection />
    </>
  );
}
