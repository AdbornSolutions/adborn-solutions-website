import { useState } from "react";
import { useEffect } from "react";
import digitalIcon from "../../assets/images/services/digital.png";
import developmentIcon from "../../assets/images/services/development.png";
import designIcon from "../../assets/images/services/design.png";
import strategyIcon from "../../assets/images/services/strategy.png";


function ServicesSection() {
  const services = [
    {
      title: "Digital",
      description:
        "From paid media to SEO and content - we run data-backed digital campaigns that drive qualified traffic and turn attention into revenue.",
      icon: digitalIcon,
      tags: [
        "SEO & PPC",
        "Social ads",
        "Email Flows",
        "Lead Generation",
        "Paid Scaling",
        "Traffic Growth",
        "Conversion Strategy",
      ],
    },

    {
      title: "Development",
      description:
        "Our dev team builds fast, conversion-focused websites and landing pages designed for performance, integrations, and scale",
      icon: developmentIcon,
      tags: [
        "Webflow & WordPress",
        "Custom Integration",
        "Landing pages",
        "Speed Optimization",
        "Mobile UX",
        "tracking Setup",
        "E-commerce Builds",
      ],
    },

    {
      title: "Design & Creative",
      description:
        "We create brand-consistent designs and scroll-stopping creatives that not only look great - but drive clicks, leads, and results across all channels",
      icon: designIcon,
      tags: [
        "Social Creatives",
        "Landing Pages",
        "Branding Assets",
        "Ad banners",
        "Motion Graphics",
        "Email Design",
        "Reels & Video",
      ],
    },

    {
      title: "Strategy",
      description:
        "We develop full-funnel marketing strategies tailored to your goals, audience, and business model - with a clear focus on growth, not guesswork.",
      icon: strategyIcon,
      tags: [
        "Go-to-market",
        "Channel Planning",
        "Growth Mapping",
        "Funnel Architecture",
        "KPI Alignment",
        "Budget Modeling",
        "Execution Roadmap",
      ],
    },

    {
      title: "Analytics",
      description:
        "We turn raw data into strategic action - with dashboards, attribution, and performance insights that help you scale smarter and faster.",
      icon: strategyIcon,
      tags: [
        "Performance Dashboards",
        "Funnel Reporting",
        "GA4 setup",
        "FB pixel",
        "API",
        "Attribution Models",
        "Conversion Tracking",
        "Paid Media insights",
        "Weekly Reports",
      ],
    },
  ];

  // Starting position
  const [currentIndex, setCurrentIndex] = useState(0);

  // Number of cards visible
  const visibleCards = 2;

  // Infinite auto sliding
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= services.length - visibleCards) {
          return 0;
        }

        return prev + 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [services.length]);

  // Previous
  const handlePrev = () => {
    setCurrentIndex((prev) => {
      if (prev === 0) {
        return services.length - visibleCards;
      }

      return prev - 1;
    });
  };

  // Next
  const handleNext = () => {
    setCurrentIndex((prev) => {
      if (prev >= services.length - visibleCards) {
        return 0;
      }

      return prev + 1;
    });
  };

  return (
    <section className="services-section">
      <div className="services-container">

        {/* =========================
            HEADING
        ========================= */}

        <h2 className="services-heading">
          Every marketing service you could
          <br />
          wish for all under one roof
        </h2>

        {/* =========================
            SUBTITLE
        ========================= */}

        <p className="services-intro">
          SOCIAL MEDIA. SEO. PAID MEDIA. PAID SOCIAL. INFLUENCER MARKETING,
          EMAIL MARKETING, PR, VIDEO
          <br />

          PRODUCTION, VIDEO MARKETING, BRANDING, COMMUNITY MANAGEMENT,
          WEBSITE DEVELOPMENT
          <br />

          , LEAD GENERATION, MOBILE APP DEVELOPMENT, PODCAST SHOOT, UI/UX DESIGN.
        </p>

        {/* =========================
            SLIDER
        ========================= */}

        <div className="services-slider-wrapper">

          <div
            className="services-slider"
            style={{
              transform: `translateX(-${currentIndex * 50}%)`,
            }}
          >

            {services.map((service, index) => (
              <div className="service-slide" key={index}>

                <div className="service-card">

                  {/* CARD CONTENT */}

                  <div className="service-card-content">

                    <h3 className="service-title">
                      {service.title}
                    </h3>

                    <p className="service-description">
                      {service.description}
                    </p>

                    {/* TAGS */}

                    <div className="service-tags">

                      {service.tags.map((tag, tagIndex) => (
                        <span
                          className="service-tag"
                          key={tagIndex}
                        >
                          {tag}
                        </span>
                      ))}

                    </div>

                  </div>

                  {/* ICON */}

                  <div className="service-icon-wrapper">

                    <img
                      src={service.icon}
                      alt={service.title}
                      className="service-icon"
                    />

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* =========================
            ARROWS
        ========================= */}

        <div className="services-arrows">

          <button
            type="button"
            className="service-arrow"
            onClick={handlePrev}
            aria-label="Previous services"
          >
            ←
          </button>

          <button
            type="button"
            className="service-arrow"
            onClick={handleNext}
            aria-label="Next services"
          >
            →
          </button>

        </div>

      </div>

      {/* =========================
          CSS
      ========================= */}

      <style>{`

        /* =========================================
           SECTION
        ========================================= */

        .services-section {
          width: 100%;
          background: #000000;
          color: #ffffff;
          overflow: hidden;
          padding: 32px 0 35px;
        }


        /* =========================================
           MAIN CONTAINER
        ========================================= */

        .services-container {
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
        }


        /* =========================================
           HEADING
        ========================================= */

        .services-heading {
          margin: 0;
          padding: 0;

          text-align: center;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 29px;

          line-height: 1.15;

          font-weight: 400;

          color: #ffffff;
        }


        /* =========================================
           INTRO TEXT
        ========================================= */

        .services-intro {
          width: 100%;
          max-width: 700px;

          margin: 23px auto 0;

          text-align: center;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 12px;

          line-height: 1.5;

          font-weight: 400;

          color: #ffffff;

          text-transform: uppercase;
        }


        /* =========================================
           SLIDER WRAPPER
        ========================================= */

        .services-slider-wrapper {
          width: 100%;

          overflow: hidden;

          margin-top: 58px;
        }


        /* =========================================
           SLIDER
        ========================================= */

        .services-slider {
          display: flex;

          width: 100%;

          transition:
            transform 0.7s cubic-bezier(
              0.22,
              0.61,
              0.36,
              1
            );

          will-change: transform;
        }


        /* =========================================
           EACH SLIDE
        ========================================= */

        .service-slide {
          flex: 0 0 50%;

          width: 50%;

          box-sizing: border-box;

          padding: 0 8px;
        }


        /* =========================================
           CARD
        ========================================= */

        .service-card {
          position: relative;

          width: 100%;

          height: 203px;

          background: #1b1b1b;

          border-radius: 20px;

          overflow: hidden;

          box-sizing: border-box;

          padding: 14px 18px 16px;

          display: flex;

          justify-content: space-between;

          align-items: flex-start;
        }


        /* =========================================
           CARD CONTENT
        ========================================= */

        .service-card-content {
          width: calc(100% - 90px);

          position: relative;

          z-index: 2;
        }


        /* =========================================
           TITLE
        ========================================= */

        .service-title {
          margin: 0 0 5px;

          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 23px;

          line-height: 1.2;

          font-weight: 400;
        }


        /* =========================================
           DESCRIPTION
        ========================================= */

        .service-description {
          margin: 0;

          color: #ffffff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 12px;

          line-height: 1.45;

          font-weight: 400;

          max-width: 455px;
        }


        /* =========================================
           ICON WRAPPER
        ========================================= */

        .service-icon-wrapper {
          width: 76px;

          height: 76px;

          min-width: 76px;

          display: flex;

          align-items: center;

          justify-content: center;

          margin-top: -2px;
        }


        /* =========================================
           ICON
        ========================================= */

        .service-icon {
          width: 76px;

          height: 76px;

          object-fit: contain;

          display: block;
        }


        /* =========================================
           TAGS
        ========================================= */

        .service-tags {
          display: flex;

          flex-wrap: wrap;

          gap: 7px;

          margin-top: 17px;

          max-width: 500px;
        }


        /* =========================================
           TAG
        ========================================= */

        .service-tag {
          display: inline-flex;

          align-items: center;

          justify-content: center;

          min-height: 21px;

          padding: 4px 7px;

          background: #101010;

          border-radius: 7px;

          color: #ffffff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 8px;

          line-height: 1;

          white-space: nowrap;

          box-shadow:
            0 2px 5px rgba(0, 0, 0, 0.45);
        }


        /* =========================================
           ARROWS
        ========================================= */

        .services-arrows {
          display: flex;

          justify-content: flex-end;

          align-items: center;

          gap: 17px;

          margin-top: 27px;

          padding-right: 2px;
        }


        .service-arrow {
          width: 25px;

          height: 25px;

          padding: 0;

          border: none;

          outline: none;

          background: transparent;

          color: #ffffff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 24px;

          line-height: 1;

          cursor: pointer;

          display: flex;

          align-items: center;

          justify-content: center;

          transition:
            opacity 0.2s ease,
            transform 0.2s ease;
        }


        .service-arrow:hover {
          opacity: 0.7;

          transform: scale(1.1);
        }


        .service-arrow:active {
          transform: scale(0.95);
        }


        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 900px) {

          .services-container {
            max-width: 92%;
          }

          .services-heading {
            font-size: 27px;
          }

          .service-card {
            height: 210px;

            padding: 15px;
          }

          .service-title {
            font-size: 21px;
          }

          .service-description {
            font-size: 11px;
          }

          .service-icon,
          .service-icon-wrapper {
            width: 70px;

            height: 70px;

            min-width: 70px;
          }
        }


        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 600px) {

          .services-section {
            padding-top: 28px;

            padding-bottom: 30px;
          }


          .services-container {
            width: 92%;

            max-width: none;
          }


          .services-heading {
            font-size: 23px;

            line-height: 1.2;
          }


          .services-intro {
            margin-top: 18px;

            font-size: 10px;

            line-height: 1.5;
          }


          .services-slider-wrapper {
            margin-top: 38px;
          }


          /* One card on mobile */

          .service-slide {
            flex: 0 0 100%;

            width: 100%;

            padding: 0;
          }


          .service-card {
            height: auto;

            min-height: 220px;

            border-radius: 18px;

            padding: 16px;
          }


          .service-card-content {
            width: calc(100% - 75px);
          }


          .service-title {
            font-size: 21px;

            line-height: 1.2;
          }


          .service-description {
            font-size: 11px;

            line-height: 1.45;
          }


          .service-icon-wrapper {
            width: 65px;

            height: 65px;

            min-width: 65px;
          }


          .service-icon {
            width: 65px;

            height: 65px;
          }


          .service-tags {
            gap: 6px;

            margin-top: 15px;
          }


          .service-tag {
            font-size: 8px;

            min-height: 20px;

            padding: 4px 6px;
          }


          .services-arrows {
            margin-top: 20px;

            gap: 14px;
          }


          .service-arrow {
            font-size: 22px;
          }
        }

      `}</style>
    </section>
  );
}

export default ServicesSection;