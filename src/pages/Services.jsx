

// Services Components
import ServicesHero from "../components/services/ServicesHero";
import ServicesSection from "../components/services/ServicesSection";
import CaseStudies from "../components/services/CaseStudies";
import SubscriptionWorkflow from "../components/services/SubscriptionWorkflow";
import WorkingProcess from "../components/services/WorkingProcess";
import Partners from "../components/services/Partners";
import Testimonials from "../components/services/Testimonials";
import Pricing from "../components/services/Pricing";
import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";


// Layout Component
import Footer from "../components/layout/Footer";

function Services() {
  return (
    <div className="services-page">

      {/* 1. Services Hero */}
      <ServicesHero />

      {/* 2. Services */}
      <ServicesSection />

      {/* 3. Case Studies */}
      <CaseStudies />

      {/* 4. Subscription Based Digital Workflow */}
      <SubscriptionWorkflow />

      {/* 5. Working Process */}
      <WorkingProcess />

      {/* 6. Partners - Auto Scrolling Logos */}
      <Partners />

      {/* 7. Testimonials */}
      <Testimonials />

      {/* 8. Pricing */}
      <Pricing />

      {/* 9. FAQ + We work all over the India */}
      <FAQ />

      {/* 10. Call To Action */}
      <ServicesCTA />

      {/* 11. Footer */}
      <Footer />

    </div>
  );
}

export default Services;