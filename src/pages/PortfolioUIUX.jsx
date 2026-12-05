import PortfolioUIUXSection from "../components/portfolio/uiux/PortfolioUIUXSection";
import PortfolioUIUXFeaturesSection from "../components/portfolio/uiux/PortfolioUIUXFeaturesSection";
import WebsitePortfolioSection from "../components/portfolio/uiux/WebsitePortfolioSection";
import PortfolioUIUXToolsSection from "../components/portfolio/uiux/PortfolioUIUXToolsSection";
import PortfolioUIUXFeatureGridSection from "../components/portfolio/uiux/PortfolioUIUXFeatureGridSection";
import ServicesCTA from "../components/services/ServicesCTA";
import Footer from "../components/layout/Footer";


function PortfolioUIUX() {
  return (
    <>
      <PortfolioUIUXSection />
        <PortfolioUIUXFeaturesSection />
        <WebsitePortfolioSection />
        <PortfolioUIUXToolsSection />
        <PortfolioUIUXFeatureGridSection />
        <ServicesCTA />
        <Footer />
    </>
  );
}

export default PortfolioUIUX;