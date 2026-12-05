
import VideoEditingHero from "../components/services/videoediting/VideoEditingHero";
import VideoEditingServices from "../components/services/videoediting/VideoEditingServices";
import VideoEditingChallenges from "../components/services/videoediting/VideoEditingChallenges";
import VideoEditingSolutions from "../components/services/videoediting/VideoEditingSolutions";
import VideoEditingCategories from "../components/services/videoediting/VideoEditingCategories";
import VideoEditingTools from "../components/services/videoediting/VideoEditingTools";

import SocialMediaReviews from "../components/services/socialmedia/SocialMediaReviews";
import SubscriptionWorkflow from "../components/services/SubscriptionWorkflow";
import Pricing from "../components/services/Pricing";

import FAQ from "../components/services/FAQ";
import ServicesCTA from "../components/services/ServicesCTA";

import Footer from "../components/layout/Footer";

function VideoEditing() {
  return (
    <>
      {/* Hero Section */}
      <VideoEditingHero />

      {/* Video Editing Services */}
      <VideoEditingServices />

      {/* Challenges & Solutions */}
      <VideoEditingChallenges />
      <VideoEditingSolutions />

      {/* Reviews */}
      <SocialMediaReviews />

      {/* Workflow & Pricing */}
      <SubscriptionWorkflow />
      <Pricing />

      {/* Video Editing Tools */}
      <VideoEditingCategories/>
      <VideoEditingTools />

      {/* FAQ & CTA */}
      <FAQ />
      <ServicesCTA />

      {/* Footer */}
      <Footer />
    </>
  );
}

export default VideoEditing;
