import SocialMediaHero from "../components/services/socialmedia/SocialMediaHero";
import CaseStudies from "../components/services/socialmedia/CaseStudies";
import SocialMediaWhy from "../components/services/socialmedia/SocialMediaWhy";
import SocialMediaPlatforms from "../components/services/socialmedia/SocialMediaPlatforms";
import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";
import SubscriptionWorkflow from "../components/services/SubscriptionWorkflow";
import Pricing from "../components/services/Pricing";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";

// Layout Component
import Footer from "../components/layout/Footer";

function SocialMedia() {
  return (
    <>
      <SocialMediaHero />

      <CaseStudies />

      <SocialMediaWhy />

      <SocialMediaPlatforms />

      <SocialMediaReviews />

        <SubscriptionWorkflow />

        <Pricing />

        <FAQ />

        <ServicesCTA />
        
        <Footer />

    </>
  );
}

export default SocialMedia;