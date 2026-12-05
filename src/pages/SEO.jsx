
import SEOHero from "../components/services/seo/SEOHero";
import SEOChallenges from "../components/services/seo/SEOChallenges";
import SEOWhyEssential from "../components/services/seo/SEOWhyEssential";
import SEOServiceCarousel from "../components/services/seo/SEOServiceCarousel";
import SEOExpertsSection from "../components/services/seo/SEOExpertsSection";
import SEOGrowthSection from "../components/services/seo/SEOGrowthSection";
import SEOResultsSection from "../components/services/seo/SEOResultsSection";
import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";
import SubscriptionWorkflow from "../components/services/SubscriptionWorkflow";
import Pricing from "../components/services/Pricing";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";
import Footer from "../components/layout/Footer";


function SEO() {
  return (
    <>
      {/* SEO Hero Section */}
      <SEOHero />

      {/* SEO Challenges Section */}
      <SEOChallenges />

      {/* Why SEO Is Essential Section */}
      <SEOWhyEssential />

      <SEOServiceCarousel/>

      <SEOExpertsSection/>

      < SEOGrowthSection />

      <SEOResultsSection/>

      <SocialMediaReviews/>

      <SubscriptionWorkflow/>

      <Pricing/>

      <FAQ/>

      <ServicesCTA/>

      <Footer/>

    </>
  );
}

export default SEO;
