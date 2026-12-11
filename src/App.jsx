
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import ScrollToTop from "./components/layout/ScrollToTop";
import ErrorBoundary from "./components/common/ErrorBoundary";
import Intro from "./components/layout/Intro";
import CursorTrail from "./components/layout/CursorTrail";
import BackToTopButton from "./components/layout/BackToTopButton";
import ScrollReveal from "./components/layout/ScrollReveal";

import Home from "./pages/Home";
import ServicesPage from "./pages/Services";
import SocialMedia from "./pages/SocialMedia";
import SEO from "./pages/SEO";
import PaidMedia from "./pages/PaidMedia";
import PaidSocial from "./pages/PaidSocial";
import Contact from "./pages/Contact";
import Pricing from "./pages/Pricing";
import Career from "./pages/Career";
import About from "./pages/About";
import OurPeople from "./pages/OurPeople";
import Blog from "./pages/Blog";
import Industries from "./pages/Industries";
import Software from "./pages/Software";
import B2B from "./pages/B2B";
import Ecommerce from "./pages/Ecommerce";
import ErrorPage from "./pages/ErrorPage";
import EmailMarketing from "./pages/EmailMarketing";
import VideoEditing from "./pages/VideoEditing";
import UIUX from "./pages/UIUX";
import WebDevelopment from "./pages/WebDevelopment";
import MobileApp from "./pages/MobileApp";


function App() {
  return (
    <ErrorBoundary>
      <>
        <CursorTrail />
        <Intro />
        <BackToTopButton />
        <ScrollReveal />

        {/* Scroll to top whenever route changes */}
        <ScrollToTop />

        {/* Navbar */}
        <Navbar />

        <main className="site-main">
          <Routes>

            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Services */}
            <Route path="/services" element={<ServicesPage />} />

            {/* Social Media Service */}
            <Route
              path="/services/socialmedia"
              element={<SocialMedia />}
            />

            {/* SEO Service */}
            <Route
              path="/services/seo"
              element={<SEO />}
            />
            
            {/* Paid Media */}
                <Route
                  path="/services/paid-media"
                  element={<PaidMedia />}
                />

                {/* Paid Social */}
                <Route
                  path="/services/paid-social"
                  element={<PaidSocial />}
                />

                <Route
                    path="/services/email-marketing"
                    element={<EmailMarketing />}
                  />

                  <Route
                    path="/services/videoediting"
                    element={<VideoEditing />}
                  />


                  {/* UI/UX Design */}
                    <Route
                      path="/services/uiux"
                      element={<UIUX />}
                    />

                <Route
                    path="/services/webdevelopment"
                    element={<WebDevelopment />}
                  />

                <Route path="/services/mobileapp" 
                element={<MobileApp />} />

            {/* Industries */}
            <Route
              path="/industries"
              element={<Industries />}
            />

            {/* Software */}
            <Route
              path="/industries/software"
              element={<Software />}
            />

            {/* B2B Industry */}
            <Route
              path="/industries/b2b"
              element={<B2B />}
            />

            {/* E-commerce Industry */}
            <Route
              path="/industries/ecommerce"
              element={<Ecommerce />}
            />

            {/* About */}
            <Route path="/about" element={<About />} />

            {/* Our People */}
            <Route
              path="/ourpeople"
              element={<OurPeople />}
            />

           

            {/* Blog */}
            <Route path="/blog" element={<Blog />} />

            {/* Contact */}
            <Route path="/contact" element={<Contact />} />

            {/* Pricing */}
            <Route path="/pricing" element={<Pricing />} />

            {/* Career */}
            <Route path="/career" element={<Career />} />

            {/* 404 - Page Not Found */}
            <Route
              path="*"
              element={<ErrorPage status={404} />}
            />

          </Routes>
        </main>
      </>
    </ErrorBoundary>
  );
}

export default App;
