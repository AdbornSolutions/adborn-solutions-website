import OurPeopleHero from "../components/ourpeople/OurPeopleHero";
import OurPeopleLogoSection from "../components/ourpeople/OurPeopleLogoSection";
import OurPeopleTalentSection from "../components/ourpeople/OurPeopleTalentSection";
import ExceptionalTalentSection from "../components/ourpeople/ExceptionalTalentSection";
import OurPeopleTeamSection from "../components/ourpeople/OurPeopleTeamSection";
import JoinTeamSection from "../components/ourpeople/JoinTeamSection";
import PortfolioSection from "../components/about/PortfolioSection";
import OurPeopleClientSection from "../components/ourpeople/OurPeopleClientSection";
import ServicesCTA from "../components/services/ServicesCTA";
import Footer from "../components/layout/Footer";


function OurPeople() {
  return (
    <>
      <OurPeopleHero />
      <OurPeopleLogoSection />
      <OurPeopleTalentSection />
      <ExceptionalTalentSection/>
      <OurPeopleTeamSection/>
        <JoinTeamSection />
        <PortfolioSection />
        <OurPeopleClientSection/>
        <ServicesCTA />
        <Footer />
    </>
  );
}

export default OurPeople;