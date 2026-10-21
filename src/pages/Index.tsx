import { CountdownBanner } from "@/components/CountdownBanner";
import { TopBanner } from "@/components/TopBanner";
import { Hero } from "@/components/Hero";
import { MarqueeBanner } from "@/components/MarqueeBanner";
import { SalesCopy } from "@/components/SalesCopy";
import { HowItWorks } from "@/components/HowItWorks";
import { WhatsInside } from "@/components/WhatsInside";
import { Bonuses } from "@/components/Bonuses";
import { Comparison } from "@/components/Comparison";
import { Rewards } from "@/components/Rewards";
import { LiveExamples } from "@/components/LiveExamples";
import { Testimonials } from "@/components/Testimonials";
import { RefundRate } from "@/components/RefundRate";
import { Mindset } from "@/components/Mindset";
import { FAQ } from "@/components/FAQ";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-purple-500/30">
      <CountdownBanner />
      <TopBanner />
      <Hero />
      <MarqueeBanner />
      <SalesCopy />
      <HowItWorks />
      <WhatsInside />
      <Bonuses />
      <Comparison />
      <Rewards />
      <LiveExamples />
      <Testimonials />
      <RefundRate />
      <Mindset />
      <FAQ />
      <Pricing />
      <Footer />
    </div>
  );
};

export default Index;
