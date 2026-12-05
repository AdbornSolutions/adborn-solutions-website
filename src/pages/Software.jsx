
import SoftwareHero from "../components/industries/software/SoftwareHero";

import SoftwareIndustriesSection from "../components/industries/software/SoftwareIndustriesSection";

import SoftwareChallengesSection from "../components/industries/software/SoftwareChallengesSection";

import SoftwareSolutionsSection from "../components/industries/software/SoftwareSolutionsSection";

import BusinessChallenges from "../components/industries/software/BusinessChallenges";

import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";

import IndustriesStatsSection from "../components/industries/IndustriesStatsSection";

import Pricing from "../components/services/Pricing";

import ClientExperienceSection from "../components/industries/software/ClientExperienceSection";

import SubscriptionWorkflow from "../components/services/SubscriptionWorkflow";

import FAQ from "../components/services/FAQ";

import ServicesCTA from "../components/services/ServicesCTA";

import Footer from "../components/layout/Footer";


function Software() {
  return (
    <main>

      {/* 1. Software Hero */}
      <SoftwareHero />

      {/* 2. Software Industries */}
      <SoftwareIndustriesSection />

      {/* 3. Key Challenges We Solve */}
      <SoftwareChallengesSection />

      {/* 4. Comprehensive Software Marketing Solutions */}
      <SoftwareSolutionsSection />

      {/* 5. Real Challenges We Empower Businesses to Conquer */}
      <BusinessChallenges />

      {/* 6. Google Client Reviews */}
      <SocialMediaReviews />

      {/* 7. Software Statistics */}
      <IndustriesStatsSection />

      {/* 8. Pricing Plans */}
      <Pricing />

       <ClientExperienceSection/>

       
      {/* 9. Subscription Workflow */}
      <SubscriptionWorkflow />

      {/* 10. Frequently Asked Questions */}
      <FAQ />

      {/* 11. Contact CTA */}
      <ServicesCTA />

      {/* 12. Footer */}
      <Footer />

    </main>
  );
}

export default Software;
