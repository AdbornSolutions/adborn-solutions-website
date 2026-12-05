import EmailMarketingHero from "../components/services/emailmarketing/EmailMarketingHero";
import EmailMarketingSolutions from "../components/services/emailmarketing/EmailMarketingSolutions";
import EmailMarketingProblems from "../components/services/emailmarketing/EmailMarketingProblems";
import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";
import SubscriptionWorkflow from "../components/services/SubscriptionWorkflow";
import Pricing from "../components/services/Pricing";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";




import Footer from "../components/layout/Footer";

function EmailMarketing() {
  return (
    <>
      <EmailMarketingHero />
      <EmailMarketingSolutions />
      <EmailMarketingProblems/>
      <SocialMediaReviews/>
    <SubscriptionWorkflow/>
    <Pricing/>
    <FAQ/>
    <ServicesCTA/>



      <Footer />
    </>
  );
}

export default EmailMarketing;