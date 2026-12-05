import AboutHero from "../components/about/AboutHero";
import AboutHighlights from "../components/about/AboutHighlights";
import OurArticles from "../components/about/OurArticles";
import PortfolioSection from "../components/about/PortfolioSection";
import AboutMissionSection from "../components/about/AboutMissionSection";
import AboutMilestonesSection from "../components/about/AboutMilestonesSection";
import OurTeamSection from "../components/about/OurTeamSection";
import PartnersLogoScroll from "../components/about/PartnersLogoScroll";
import Testimonials from "../components/services/Testimonials";
import AboutPassionValuesSection from "../components/about/AboutPassionValuesSection";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";
import Footer from "../components/layout/Footer";

function About() {
  return (
    <>
      <AboutHero />
        <AboutHighlights />
        <OurArticles />
        <PortfolioSection />
        <AboutMissionSection />
        <AboutMilestonesSection />
        <OurTeamSection />
        <PartnersLogoScroll />
        <Testimonials />
        <AboutPassionValuesSection />
        <FAQ />
        <ServicesCTA />
        <Footer />
    </>
  );
}

export default About;