
import SocialMediaHero from "./socialmedia/SocialMediaHero";
import CaseStudies from "./socialmedia/CaseStudies";
import SocialMediaWhy from "./socialmedia/SocialMediaWhy";
import SocialMediaPlatforms from "./socialmedia/SocialMediaPlatforms";
import SocialMediaReviews from "./socialmedia/SocialMediaReviews";

import SubscriptionWorkflow from "./SubscriptionWorkflow";
import Pricing from "./Pricing";
import FAQ from "./FAQ";
import ServicesCTA from "./ServicesCTA";

import Footer from "../layout/Footer";

function SocialMediaPageContent() {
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

export default SocialMediaPageContent;
    