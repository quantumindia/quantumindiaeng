import { HeroSection } from "@/components/home/hero-section";
import { IndustrySection } from "@/components/home/industry-section";
import { ProductSections } from "@/components/home/product-sections";
import {
  AdvantageSection,
  PartnerSection,
  ServicesSection,
} from "@/components/home/trust-sections";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PartnerSection />
      <ProductSections />
      <AdvantageSection />
      <IndustrySection />
      <ServicesSection />
    </main>
  );
}
