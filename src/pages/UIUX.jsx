
import UIUXHero from "../components/services/uiux/UIUXHero";
import UIUXChallenges from "../components/services/uiux/UIUXChallenges";
import UIUXBenefits from "../components/services/uiux/UIUXBenefits";
import UIUXExpertise from "../components/services/uiux/UIUXExpertise";
import UIUXSubscription from "../components/services/uiux/UIUXSubscription";
import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";
import SubscriptionWorkflow from "../components/services/SubscriptionWorkflow";
import Pricing from "../components/services/Pricing";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";

// Layout Component
import Footer from "../components/layout/Footer";

function UIUX() {
  return (
    <>
      <UIUXHero />
      <UIUXChallenges/>
      <UIUXBenefits/>
      <UIUXExpertise/>
      <UIUXSubscription/>
      <SocialMediaReviews/>
      <SubscriptionWorkflow/>
      <Pricing/>
      <FAQ/>
      <ServicesCTA/>
      <Footer/>


    </>
  );
}

export default UIUX;
