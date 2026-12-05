import { useState } from "react";

import socialMediaIcon from "../../assets/images/services/new1.png";
import seoIcon from "../../assets/images/services/new2.png";
import webDevelopmentIcon from "../../assets/images/services/new3.png";
import videoEditorIcon from "../../assets/images/services/new4.png";
import uiuxIcon from "../../assets/images/services/new5.png";
import appDevelopmentIcon from "../../assets/images/services/new6.png";

function MarketingServicesSection() {
  const [showAll, setShowAll] = useState(false);

  const services = [
    {
      title: "Social Media",
      description:
        "From viral campaigns to hype-worthy communities, we create scroll-stopping content and retention hacks that keep your audience obsessed—and your ROI soaring.",
      icon: socialMediaIcon,
    },
    {
      title: "Seo",
      description:
        "We mix tech know-how with creative vibes—transforming tricky details into binge-worthy content that pulls in the right audience and gets you seen.",
      icon: seoIcon,
    },
    {
      title: "Web development and designing",
      description:
        "Next-level websites that don't just look slick—they sell. Think dynamic ads, AI-driven retargeting, and smooth checkout flows built to boost conversions.",
      icon: webDevelopmentIcon,
    },
    {
      title: "Video Editor",
      description:
        "We link your brand with the voices that matter. From niche creators to global stars, we build campaigns that spark action and seal the deal—fast.",
      icon: videoEditorIcon,
    },
    {
      title: "UI/UX",
      description:
        "From viral campaigns to hype-worthy communities, we create scroll-stopping content and retention hacks that keep your audience obsessed—and your ROI soaring.",
      icon: uiuxIcon,
    },
    {
      title: "App development & designing",
      description:
        "We mix tech know-how with creative vibes—transforming tricky details into binge-worthy content that pulls in the right audience and gets you seen.",
      icon: appDevelopmentIcon,
    },
  ];

  const visibleServices = showAll
    ? services
    : services.slice(0, 4);

  return (
    <section className="marketing-services-section">
      <div className="marketing-services-container">

        {/* =========================
            HEADING
        ========================= */}
        <div className="marketing-services-header">

          <h2 className="marketing-services-heading">
            Any Service. Any Scale.
            <br />
            Your Complete Marketing Team — Without the Overhead
          </h2>

          <p className="marketing-services-subheading">
            Our on-demand model gives you instant access to 30+ marketing
            experts—from strategy to execution
            <br className="desktop-only" />
            streamlined under one roof, billed hourly, built for scalable growth.
          </p>

        </div>


        {/* =========================
            SERVICE GRID
        ========================= */}
        <div className="marketing-services-grid">

          {visibleServices.map((service, index) => (
            <div
              className="marketing-service-card"
              key={index}
            >

              {/* ICON */}
              <div className="marketing-service-icon">
                <img
                  src={service.icon}
                  alt={service.title}
                />
              </div>


              {/* CONTENT */}
              <div className="marketing-service-content">

                <h3 className="marketing-service-title">
                  {service.title}
                </h3>

                <p className="marketing-service-description">
                  {service.description}
                </p>

              </div>

            </div>
          ))}

        </div>


        {/* =========================
            READ MORE / SHOW LESS
        ========================= */}
        <div className="marketing-services-button-wrap">

          <button
            type="button"
            className="marketing-services-button"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "Show less" : "Read more"}
          </button>

        </div>

      </div>


      {/* =========================
          STYLES
      ========================= */}
      <style>{`

        /* ==========================================
           SECTION
        ========================================== */

        .marketing-services-section {
          width: 100%;
          background: #000;
          color: #fff;

          padding: 35px 0 65px;

          overflow: hidden;
        }


        /* ==========================================
           CONTAINER
        ========================================== */

        .marketing-services-container {
          width: 100%;
          max-width: 970px;

          margin: 0 auto;

          padding: 0 20px;

          box-sizing: border-box;
        }


        /* ==========================================
           HEADER
        ========================================== */

        .marketing-services-header {
          text-align: center;

          margin-bottom: 48px;
        }


        .marketing-services-heading {
          margin: 0;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 29px;

          line-height: 1.2;

          font-weight: 700;

          letter-spacing: -0.2px;
        }


        .marketing-services-subheading {
          margin: 17px auto 0;

          max-width: 700px;

          color: #d8d8d8;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 12px;

          line-height: 1.55;

          font-weight: 400;
        }


        /* ==========================================
           GRID
        ========================================== */

        .marketing-services-grid {
          display: grid;

          grid-template-columns:
            repeat(2, minmax(0, 1fr));

          column-gap: 36px;

          width: 100%;
        }


        /* ==========================================
           CARD
        ========================================== */

        .marketing-service-card {
          display: flex;

          align-items: flex-start;

          min-height: 142px;

          padding: 0 0 28px;

          margin-bottom: 25px;

          border-bottom: 1px solid #555;

          box-sizing: border-box;
        }


        /* ==========================================
           ICON
        ========================================== */

        .marketing-service-icon {
          width: 72px;

          min-width: 72px;

          display: flex;

          align-items: flex-start;

          justify-content: flex-start;

          padding-top: 1px;
        }


        .marketing-service-icon img {
          width: 58px;

          height: 58px;

          object-fit: contain;

          display: block;
        }


        /* ==========================================
           CONTENT
        ========================================== */

        .marketing-service-content {
          flex: 1;

          min-width: 0;

          padding-left: 16px;
        }


        /* ==========================================
           TITLE
        ========================================== */

        .marketing-service-title {
          margin: 0 0 7px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 16px;

          line-height: 1.3;

          font-weight: 700;
        }


        /* ==========================================
           DESCRIPTION
        ========================================== */

        .marketing-service-description {
          margin: 0;

          max-width: 390px;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 11.5px;

          line-height: 1.55;

          font-weight: 400;
        }


        /* ==========================================
           BUTTON
        ========================================== */

        .marketing-services-button-wrap {
          width: 100%;

          display: flex;

          justify-content: center;

          margin-top: 5px;
        }


        .marketing-services-button {
          position: relative;

          min-width: 105px;

          height: 43px;

          padding: 0 22px;

          background: #000;

          color: #fff;

          border: 2px solid #fff;

          border-radius: 24px;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 11px;

          font-weight: 600;

          cursor: pointer;

          transition:
            background 0.25s ease,
            color 0.25s ease,
            transform 0.2s ease;

          z-index: 1;
        }


        .marketing-services-button::before {
          content: "";

          position: absolute;

          inset: -3px;

          border: 1px solid #d85d43;

          border-radius: 26px;

          pointer-events: none;

          z-index: -1;
        }


        .marketing-services-button:hover {
          background: #fff;

          color: #000;

          transform: translateY(-1px);
        }


        /* ==========================================
           TABLET
        ========================================== */

        @media (max-width: 900px) {

          .marketing-services-container {
            max-width: 850px;
          }

          .marketing-services-heading {
            font-size: 27px;
          }

          .marketing-services-grid {
            column-gap: 28px;
          }

          .marketing-service-icon {
            width: 65px;
            min-width: 65px;
          }

          .marketing-service-icon img {
            width: 54px;
            height: 54px;
          }

          .marketing-service-content {
            padding-left: 12px;
          }

          .marketing-service-title {
            font-size: 15px;
          }

          .marketing-service-description {
            font-size: 11px;
          }
        }


        /* ==========================================
           MOBILE
        ========================================== */

        @media (max-width: 700px) {

          .marketing-services-section {
            padding: 30px 0 55px;
          }


          .marketing-services-container {
            padding-left: 22px;
            padding-right: 22px;
          }


          .marketing-services-header {
            margin-bottom: 38px;
          }


          .marketing-services-heading {
            font-size: 24px;

            line-height: 1.25;
          }


          .marketing-services-subheading {
            font-size: 11px;

            line-height: 1.6;

            margin-top: 15px;
          }


          .desktop-only {
            display: none;
          }


          .marketing-services-grid {
            grid-template-columns: 1fr;

            column-gap: 0;
          }


          .marketing-service-card {
            min-height: auto;

            padding-bottom: 24px;

            margin-bottom: 23px;
          }


          .marketing-service-icon {
            width: 65px;

            min-width: 65px;
          }


          .marketing-service-icon img {
            width: 55px;

            height: 55px;
          }


          .marketing-service-content {
            padding-left: 10px;
          }


          .marketing-service-title {
            font-size: 16px;
          }


          .marketing-service-description {
            max-width: none;

            font-size: 11.5px;

            line-height: 1.55;
          }


          .marketing-services-button-wrap {
            margin-top: 2px;
          }

        }


        /* ==========================================
           SMALL MOBILE
        ========================================== */

        @media (max-width: 400px) {

          .marketing-services-container {
            padding-left: 16px;
            padding-right: 16px;
          }


          .marketing-services-heading {
            font-size: 21px;
          }


          .marketing-services-subheading {
            font-size: 10.5px;
          }


          .marketing-service-icon {
            width: 58px;

            min-width: 58px;
          }


          .marketing-service-icon img {
            width: 50px;

            height: 50px;
          }


          .marketing-service-content {
            padding-left: 8px;
          }


          .marketing-service-title {
            font-size: 15px;
          }


          .marketing-service-description {
            font-size: 11px;
          }

        }

      `}</style>
    </section>
  );
}

export default MarketingServicesSection;