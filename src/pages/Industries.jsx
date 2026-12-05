
import IndustriesHero from "../components/industries/IndustriesHero";
import IndustriesCategorySection from "../components/industries/IndustriesCategorySection";
import CaseStudies from "../components/services/CaseStudies";
import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";
import Pricing from "../components/services/Pricing";
import IndustriesStatsSection from "../components/industries/IndustriesStatsSection";
import OurTeamSection from "../components/about/OurTeamSection";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";


// Layout Component
import Footer from "../components/layout/Footer";

function Industries() {
  return (
    <>
      <IndustriesHero />
      < IndustriesCategorySection/>
      <CaseStudies/>
      <SocialMediaReviews/>
      <Pricing/>
      <IndustriesStatsSection/>
      <OurTeamSection/>
      <FAQ/>
      <ServicesCTA/>
      <Footer/>
    </>
  );
}

export default Industries;
