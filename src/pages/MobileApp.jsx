

import MobileAppHero from "../components/services/mobileapp/MobileAppHero";
import VideoEditingServices from "../components/services/mobileapp/VideoEditingServices";
import MobileAppServices from "../components/services/mobileapp/MobileAppServices";



import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";
import SubscriptionWorkflow from "../components/services/SubscriptionWorkflow";
import Pricing from "../components/services/Pricing";
import WebDevelopmentStyles from "../components/services/webdevelopment/WebDevelopmentStyles";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";

// Layout Component
import Footer from "../components/layout/Footer";


function MobileApp() {
  return (
    <>
      <MobileAppHero />
      <VideoEditingServices/>
      <MobileAppServices/>
      <SocialMediaReviews/>
      <SubscriptionWorkflow/>
      <Pricing/>
      <WebDevelopmentStyles/>
        <FAQ/>
        <ServicesCTA/>
        <Footer/>
      

    </>
  );
}

export default MobileApp;
