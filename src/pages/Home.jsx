
import Navbar from "../components/layout/Navbar";
import HomeHero from "../components/home/HomeHero";
import MarketingGuide from "../components/home/MarketingGuide";
import PainPoints from "../components/home/PainPoints";
import AdvisoryTeam from "../components/home/AdvisoryTeam";
import StandardSection from "../components/home/StandardSection";
import SubscriptionSection from "../components/home/SubscriptionSection";
import ServicesSection from "../components/home/ServicesSection";
import MarketingServicesSection from "../components/home/MarketingServicesSection";
import CaseStudies from "../components/services/CaseStudies";
import Pricing from "../components/services/Pricing";

import SubscriptionWorkflow from "../components/services/SubscriptionWorkflow";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* 1. Hero Section */}
        <HomeHero />

        {/* 2. Marketing Growth Guide */}
        <MarketingGuide />

        {/* 3. Pain Points Section */}
        <StandardSection />

        {/* 4. Advisory Team */}
        <PainPoints />

        {/* 5. Standard Section */}
        <AdvisoryTeam />

        {/* 6. Subscription Based Digital Marketing */}
          <SubscriptionSection />

          {/* 7. Services Section */}
          <ServicesSection />

          {/* 8. Marketing Services Section */}
          <MarketingServicesSection />
          {/* 9. Case Studies Section */}
          <CaseStudies />

        <Pricing/>

          {/* 10. Subscription Workflow Section */}
          <SubscriptionWorkflow />
          {/* 11. FAQ Section */}
          <FAQ />
          {/* 12. Call To Action Section */}
          <ServicesCTA />

      </main>

      <Footer />
    </>
  );
}

export default Home;