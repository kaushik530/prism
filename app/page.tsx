import { AnimatedBackground } from "@/components/animated-background";
import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Features } from "@/components/sections/features";
import { DemoSection } from "@/components/sections/demo";
import { UseCases } from "@/components/sections/use-cases";
import { Testimonials } from "@/components/sections/testimonials";
import { Pricing } from "@/components/sections/pricing";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="relative">
      <AnimatedBackground />

      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <DemoSection />
      <UseCases />
      <Testimonials />
      <Pricing />
      <Footer />
    </main>
  );
}
