import { Navbar } from "@/components/layout/navbar";
import { AffiliateChildPanelSection } from "@/components/home/affiliate-child-panel-section";
import { CounterStatisticsSection } from "@/components/home/counter-statistics-section";
import { GlobalGrowthSection } from "@/components/home/global-growth-section";
import { HomeHero } from "@/components/home/home-hero";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { KeyFeaturesSection } from "@/components/home/key-features-section";
import { KeyPowerSection } from "@/components/home/key-power-section";
import { PaymentMethodsSection } from "@/components/home/payment-methods-section";
import { StoryBehindSection } from "@/components/home/story-behind-section";
import { WhoCanBenefitSection } from "@/components/home/who-can-benefit-section";
import { WhyChooseUsSection } from "@/components/home/why-choose-us-section";
import { TestimonialSection } from "@/components/home/testimonial-section";
import SmmPanelServices from "@/components/home/smm-panel-services";
import { SmmPanelProviderSection } from "@/components/home/smm-panel-provider-section";
import { FaqSection } from "@/components/home/faq-section";
import { BlogSection } from "@/components/home/blog-section";
import { PaymentGatewayLogosSection } from "@/components/home/payment-gateway-logos-section";
import { SiteFooter } from "@/components/layout/site-footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <HomeHero />
        <GlobalGrowthSection />
        <CounterStatisticsSection />
        <SmmPanelServices></SmmPanelServices>
        <HowItWorksSection />
        <PaymentMethodsSection />
        <KeyFeaturesSection />
        <StoryBehindSection />
        <KeyPowerSection />
        <WhoCanBenefitSection />
        <AffiliateChildPanelSection />
        <WhyChooseUsSection />
        <TestimonialSection />
        <SmmPanelProviderSection></SmmPanelProviderSection>
        <FaqSection />
        <BlogSection />
        <PaymentGatewayLogosSection />
      </main>
      <SiteFooter />
    </>
  );
}
