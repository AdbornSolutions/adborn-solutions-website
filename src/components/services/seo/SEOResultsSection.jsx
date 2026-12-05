
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import usersImage from "../../../assets/images/users.png";
import growthImage from "../../../assets/images/growth.png";
import coinsImage from "../../../assets/images/coins.png";
import ecommerceImage from "../../../assets/images/ecommerce.png";

function SEOResultsSection() {
  const [results, setResults] = useState([
    {
      id: 1,
      number: "+65,000",
      description:
        "new users/month for a leading electronics retailer in just 6 months.",
      image: usersImage,
      className: "seo-result-purple",
      alt: "Group of customers",
    },
    {
      id: 2,
      number: "8x",
      description:
        "Traffic growth for a pharmaceutical company - scaling from 5,000 to 40,000 users/month.",
      image: growthImage,
      className: "seo-result-blue",
      alt: "Pharmaceutical growth illustration",
    },
    {
      id: 3,
      number: "+38%",
      description:
        "Organic traffic increases for a financial institution in half a year.",
      image: coinsImage,
      className: "seo-result-coral",
      alt: "Financial growth illustration",
    },
    {
      id: 4,
      number: "+70,000",
      description:
        "new visitors/month across multilingual marketplace versions in just 6 months.",
      image: ecommerceImage,
      className: "seo-result-green",
      alt: "Ecommerce shopping illustration",
    },
  ]);

  // NEXT: First card moves to the end
  const handleNext = () => {
    setResults((prev) => [
      ...prev.slice(1),
      prev[0],
    ]);
  };

  // PREVIOUS: Last card moves to the beginning
  const handlePrevious = () => {
    setResults((prev) => [
      prev[prev.length - 1],
      ...prev.slice(0, -1),
    ]);
  };

  return (
    <section className="seo-results-section">

      <div className="seo-results-container">

        {/* SECTION HEADING */}

        <div className="seo-results-heading">

          <h2>
            Achieve Measurable Growth
            <br />
            with SEO
          </h2>

          <p className="seo-results-subtitle">
            Data-Driven SEO for Measurable Growth
          </p>

          <p className="seo-results-description">
            Our strategies are designed to deliver tangible,
            long-term success. Here’s a glimpse of
            <br className="seo-desktop-break" />
            what our clients have achieved:
          </p>

        </div>


        {/* RESULT CARDS */}

        <div className="seo-results-slider">

          {results.map((item) => (

            <div
              className={`seo-result-card ${item.className}`}
              key={item.id}
            >

              <div className="seo-result-content">

                <h3>{item.number}</h3>

                <p>{item.description}</p>

              </div>

              <div className="seo-result-image">

                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />

              </div>

            </div>

          ))}

        </div>


        {/* PREVIOUS / NEXT BUTTONS */}

        <div className="seo-results-controls">

          <button
            type="button"
            onClick={handlePrevious}
            aria-label="Previous result cards"
            className="seo-results-arrow"
          >
            <ChevronLeft size={25} strokeWidth={2.5} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next result cards"
            className="seo-results-arrow"
          >
            <ChevronRight size={25} strokeWidth={2.5} />
          </button>

        </div>

      </div>


      {/* SECTION CSS */}

      <style>{`

        /* =====================================
           MAIN SECTION
        ===================================== */

        .seo-results-section {
          width: 100%;
          background: #000000;
          color: #ffffff;

          padding: 55px 0 20px;

          box-sizing: border-box;
          overflow: hidden;
        }

        .seo-results-container {
          width: 100%;
          max-width: 1440px;

          margin: 0 auto;
          padding: 0 15px;

          box-sizing: border-box;
        }


        /* =====================================
           HEADING
        ===================================== */

        .seo-results-heading {
          width: 100%;
          text-align: center;

          margin-bottom: 40px;
          padding: 0 15px;

          box-sizing: border-box;
        }

        .seo-results-heading h2 {
          margin: 0 0 12px;

          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 38px;
          line-height: 1.25;
          font-weight: 700;
        }

        .seo-results-subtitle {
          margin: 0 0 3px;

          color: #bdbdbd;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 16px;
          line-height: 1.5;
        }

        .seo-results-description {
          margin: 0 auto;

          color: #bdbdbd;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 16px;
          line-height: 1.55;
        }


        /* =====================================
           CARD GRID
        ===================================== */

        .seo-results-slider {
          width: 100%;

          display: grid;

          grid-template-columns:
            repeat(4, minmax(0, 1fr));

          gap: 20px;

          align-items: stretch;
        }


        /* =====================================
           COMMON CARD
        ===================================== */

        .seo-result-card {
          position: relative;

          width: 100%;
          height: 300px;
          min-width: 0;

          border-radius: 20px;

          padding: 20px 19px;

          box-sizing: border-box;
          overflow: hidden;

          display: flex;
          flex-direction: column;
          justify-content: flex-start;

          animation: seoCardAppear 0.4s ease both;
        }

        @keyframes seoCardAppear {
          from {
            opacity: 0.55;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }


        /* =====================================
           CARD COLORS
        ===================================== */

        .seo-result-purple {
          background: #5938ed;
        }

        .seo-result-blue {
          background: #3982ed;
        }

        .seo-result-coral {
          background: #f36f75;
        }

        .seo-result-green {
          background: #17c65c;
        }


        /* =====================================
           CARD CONTENT
        ===================================== */

        .seo-result-content {
          position: relative;
          z-index: 2;

          width: 100%;
        }

        .seo-result-content h3 {
          margin: 0 0 10px;

          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 27px;
          line-height: 1.2;
          font-weight: 400;
        }

        .seo-result-content p {
          margin: 0;

          max-width: 100%;

          color: #ffffff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 14px;
          line-height: 1.4;
          font-weight: 400;
        }


        /* =====================================
           CARD IMAGES
        ===================================== */

        .seo-result-image {
          position: absolute;

          left: 12px;
          right: 12px;
          bottom: 8px;

          height: 155px;

          display: flex;
          align-items: flex-end;
          justify-content: center;

          z-index: 1;
        }

        .seo-result-image img {
          display: block;

          width: 100%;
          height: 100%;

          object-fit: contain;
          object-position: center bottom;
        }


        /* =====================================
           ARROW CONTROLS
        ===================================== */

        .seo-results-controls {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 20px;

          margin-top: 30px;
        }

        .seo-results-arrow {
          width: 51px;
          height: 51px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: 1px solid #ffffff;
          border-radius: 50%;

          background: transparent;
          color: #ffffff;

          cursor: pointer;
          padding: 0;

          transition:
            background 0.3s ease,
            color 0.3s ease,
            transform 0.3s ease;
        }

        .seo-results-arrow:hover {
          background: #ffffff;
          color: #000000;

          transform: scale(1.06);
        }


        /* =====================================
           TABLET
        ===================================== */

        @media (max-width: 1024px) {

          .seo-results-section {
            padding-top: 50px;
          }

          .seo-results-heading h2 {
            font-size: 34px;
          }

          .seo-results-slider {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            gap: 18px;
          }

          .seo-result-card {
            height: 290px;
          }

          .seo-result-content h3 {
            font-size: 25px;
          }

        }


        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 600px) {

          .seo-results-section {
            padding: 45px 0 25px;
          }

          .seo-results-container {
            padding: 0 15px;
          }

          .seo-results-heading {
            margin-bottom: 28px;
            padding: 0 5px;
          }

          .seo-results-heading h2 {
            font-size: 27px;
            line-height: 1.3;
          }

          .seo-results-subtitle {
            font-size: 14px;
          }

          .seo-results-description {
            font-size: 13px;
            line-height: 1.5;
          }

          .seo-desktop-break {
            display: none;
          }

          .seo-results-slider {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .seo-result-card {
            height: 310px;
            padding: 22px 18px;
            border-radius: 19px;
          }

          .seo-result-content h3 {
            font-size: 26px;
          }

          .seo-result-content p {
            font-size: 14px;
            line-height: 1.5;
          }

          .seo-result-image {
            height: 165px;
            bottom: 8px;
            left: 10px;
            right: 10px;
          }

          .seo-results-controls {
            margin-top: 25px;
            gap: 16px;
          }

          .seo-results-arrow {
            width: 45px;
            height: 45px;
          }

        }


        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 380px) {

          .seo-results-heading h2 {
            font-size: 24px;
          }

          .seo-result-card {
            height: 295px;
          }

          .seo-result-content h3 {
            font-size: 24px;
          }

          .seo-result-image {
            height: 150px;
          }

        }

      `}</style>

    </section>
  );
}

export default SEOResultsSection;
