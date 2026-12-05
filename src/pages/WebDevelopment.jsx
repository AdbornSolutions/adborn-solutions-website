
import WebDevelopmentHero from "../components/services/webdevelopment/WebDevelopmentHero";
import WebDevelopmentSolutions from "../components/services/webdevelopment/WebDevelopmentSolutions";
import WebDevelopmentServices from "../components/services/webdevelopment/WebDevelopmentServices";
import WebDevelopmentTechnologies from "../components/services/webdevelopment/WebDevelopmentTechnologies";


import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";
import SubscriptionWorkflow from "../components/services/SubscriptionWorkflow";
import Pricing from "../components/services/Pricing";
import WebDevelopmentTools from "../components/services/webdevelopment/WebDevelopmentTools";
import WebDevelopmentStyles from "../components/services/webdevelopment/WebDevelopmentStyles";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";

// Layout Component
import Footer from "../components/layout/Footer";


function WebDevelopment() {
  return (
    <>
      <WebDevelopmentHero />
      <WebDevelopmentSolutions/>
      <WebDevelopmentServices/>
      <WebDevelopmentTechnologies/>

      <SocialMediaReviews/>
      <SubscriptionWorkflow/>
      <Pricing/>
      <WebDevelopmentTools/>
      <WebDevelopmentStyles/>
      <FAQ/>
      <ServicesCTA/>
      <Footer/>


    </>
  );
}

export default WebDevelopment;
