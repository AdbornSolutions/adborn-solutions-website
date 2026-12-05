
import B2BHero from "../components/industries/b2b/B2BHero";

import B2BStatsSection from "../components/industries/b2b/B2BStatsSection";

import B2BExpertiseSection from "../components/industries/b2b/B2BExpertiseSection";

import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";

import IndustriesExpertiseSection from "../components/industries/b2b/IndustriesExpertiseSection";

import B2BMarketingSolutions from "../components/industries/b2b/B2BMarketingSolutions";

import Pricing from "../components/services/Pricing";

import B2BImpactSection from "../components/industries/b2b/B2BImpactSection";

import B2BDifferentiatorsSection from "../components/industries/b2b/B2BDifferentiatorsSection";





import FAQ from "../components/services/FAQ";

import ServicesCTA from "../components/services/ServicesCTA";

import Footer from "../components/layout/Footer";

function B2B() {
  return (
    <main className="b2b-page">
      <B2BHero />
      <B2BStatsSection />
      <B2BExpertiseSection/>
      <SocialMediaReviews/>
      <IndustriesExpertiseSection/>
      <B2BMarketingSolutions/>
        < Pricing />
        <B2BImpactSection/>
        <B2BDifferentiatorsSection/>
      <FAQ/>
      <ServicesCTA/>
      <Footer/>


    </main>
  );
}

export default B2B;
