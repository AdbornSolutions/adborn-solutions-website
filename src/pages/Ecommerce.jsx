
import EcommerceHero from "../components/industries/ecommerce/EcommerceHero";
import EcommerceStatsSection from "../components/industries/ecommerce/EcommerceStatsSection";
import EcommerceChallengesSection from "../components/industries/ecommerce/EcommerceChallengesSection";
import EcommerceSubscriptionBenefitsSection from "../components/industries/ecommerce/EcommerceSubscriptionBenefitsSection";
import EcommerceMarketingSolutions from "../components/industries/ecommerce/EcommerceMarketingSolutions";
import EcommerceIndustrySection from "../components/industries/ecommerce/EcommerceIndustrySection";
import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";
import EcommerceWorkflowSection from "../components/industries/ecommerce/EcommerceWorkflowSection";



import Pricing from "../components/services/Pricing";

import FAQ from "../components/services/FAQ";

import ServicesCTA from "../components/services/ServicesCTA";

import Footer from "../components/layout/Footer";

function Ecommerce() {
  return (
    <main>
      <EcommerceHero />
      <EcommerceStatsSection/>
      <EcommerceChallengesSection />
      <EcommerceSubscriptionBenefitsSection/>
      <EcommerceMarketingSolutions/>
      < EcommerceIndustrySection/>
      <SocialMediaReviews/>
        <EcommerceWorkflowSection/>
        <Pricing/>
      <FAQ/>
      <ServicesCTA/>
      <Footer/>


    </main>
  );
}

export default Ecommerce;
