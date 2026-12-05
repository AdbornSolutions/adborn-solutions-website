import PricingHero from "../components/pricing/PricingHero";
import PricingPlans from "../components/pricing/PricingPlans";
import CaseStudies from "../components/services/CaseStudies";
import PricingServiceMatrix from "../components/pricing/PricingServiceMatrix";
import PricingExpertTeam from "../components/pricing/PricingExpertTeam";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";
import Footer from "../components/layout/Footer";


function Pricing() {
  return (
    <>
      <PricingHero />
      <PricingPlans />
      <CaseStudies />
      <PricingServiceMatrix />
      <PricingExpertTeam />
      <FAQ />
      <ServicesCTA />
      <Footer/>
    </>
  );
}

export default Pricing;