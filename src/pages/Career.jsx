import CareerHero from "../components/career/CareerHero";
import CareerTestimonials from "../components/career/CareerTestimonials";
import OpenPositions from "../components/career/OpenPositions";
import CareerApplication from "../components/career/CareerApplication";
import Footer from "../components/layout/Footer";

function Career() {
  return (
    <>
      <CareerHero />
      <CareerTestimonials />
        <OpenPositions />
        <CareerApplication />
        <Footer />
    </>
  );
}

export default Career;