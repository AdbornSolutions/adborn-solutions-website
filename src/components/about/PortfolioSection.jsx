import { Link } from "react-router-dom";

import uiUxImage from "../../assets/images/about/portfolio/ui-ux.jpg";
import graphicDesignImage from "../../assets/images/about/portfolio/graphic-design.jpg";
import videoEditingImage from "../../assets/images/about/portfolio/video-editing.jpg";
import seoImage from "../../assets/images/about/portfolio/seo.jpg";
import metaAdsImage from "../../assets/images/about/portfolio/meta-ads.jpg";

function PortfolioSection() {
  const portfolioItems = [
    {
      title: "UI/UX Design",
      description:
        "Designing Interfaces Users Truly Enjoy",
      image: uiUxImage,
      link: "/portfolio/ui-ux-design",
    },
    {
      title: "Graphic Design",
      description:
        "Logos That Tell Your Brand’s Story",
      image: graphicDesignImage,
      link: "/portfolio/graphic-design",
    },
    {
      title: "Video Editing",
      description:
        "Editing That Strengthens Your Narrative",
      image: videoEditingImage,
      link: "/portfolio/video-editing",
    },
    {
      title: "Search Engine Optimization",
      description:
        "Conversations Transformed into Lasting Experiences",
      image: seoImage,
      link: "/portfolio/seo",
    },
    {
      title: "Meta Ad Campaigns",
      description:
        "Social Media Built to Perform",
      image: metaAdsImage,
      link: "/portfolio/meta-ads",
    },
  ];

  return (
    <section className="portfolio-section">
      <div className="portfolio-background-shape shape-one" />
      <div className="portfolio-background-shape shape-two" />
      <div className="portfolio-background-shape shape-three" />

      <div className="portfolio-container">

        {/* Heading */}
        <div className="portfolio-heading">
          <h2>OUR PORTFOLIO</h2>

          <p>
            Crafting Brands for the Digital Age
          </p>
        </div>

        {/* Portfolio Cards */}
        <div className="portfolio-grid">
          {portfolioItems.map((item) => (
            <article
              className="portfolio-card"
              key={item.title}
            >

              {/* Image */}
              <div className="portfolio-image-wrapper">
                <img
                  src={item.image}
                  alt={item.title}
                  className="portfolio-image"
                />
              </div>

              {/* Content */}
              <div className="portfolio-card-content">

                <h3>{item.title}</h3>

                <p>
                  {item.description}
                </p>

                <Link
                  to={item.link}
                  className="portfolio-button"
                >
                  EXPLORE NOW
                </Link>

              </div>

            </article>
          ))}
        </div>

      </div>

      <style>{`
        .portfolio-section {
          position: relative;
          width: 100%;
          min-height: 600px;
          padding: 75px 0 90px;
          background:
            linear-gradient(
              115deg,
              #21052f 0%,
              #4f0d78 35%,
              #6c1595 58%,
              #25052f 100%
            );
          color: #fff;
          overflow: hidden;
          box-sizing: border-box;
        }

        /* Background decoration */

        .portfolio-background-shape {
          position: absolute;
          pointer-events: none;
          opacity: 0.18;
        }

        .shape-one {
          width: 150px;
          height: 150px;
          top: 35px;
          right: 70px;
          background: rgba(255, 255, 255, 0.12);
          border-radius: 2px;
          transform: rotate(0deg);
        }

        .shape-two {
          width: 90px;
          height: 90px;
          top: 115px;
          right: 190px;
          background: rgba(255, 255, 255, 0.1);
        }

        .shape-three {
          width: 140px;
          height: 140px;
          bottom: -50px;
          left: 80px;
          border: 1px solid rgba(255, 255, 255, 0.4);
          transform: rotate(45deg);
        }

        .portfolio-container {
          position: relative;
          z-index: 2;

          width: 100%;
          max-width: 1360px;

          margin: 0 auto;
          padding: 0 64px;

          box-sizing: border-box;
        }

        /* Heading */

        .portfolio-heading {
          text-align: center;
          margin-bottom: 50px;
        }

        .portfolio-heading h2 {
          margin: 0;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 42px;
          line-height: 1.1;
          font-weight: 400;

          letter-spacing: 0.5px;
        }

        .portfolio-heading p {
          margin: 12px 0 0;

          color: #a99b9f;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 22px;
          line-height: 1.3;
          font-weight: 400;
        }

        /* Grid */

        .portfolio-grid {
          display: grid;

          grid-template-columns:
            repeat(5, minmax(0, 1fr));

          gap: 20px;

          width: 100%;
        }

        /* Card */

        .portfolio-card {
          min-width: 0;

          min-height: 395px;

          padding: 10px 10px 22px;

          background:
            linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.22) 0%,
              rgba(255, 255, 255, 0.13) 100%
            );

          border: 1px solid rgba(255, 255, 255, 0.18);

          box-sizing: border-box;

          display: flex;
          flex-direction: column;

          transition:
            transform 0.3s ease,
            background 0.3s ease,
            box-shadow 0.3s ease;
        }

        .portfolio-card:hover {
          transform: translateY(-8px);

          background:
            linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.28) 0%,
              rgba(255, 255, 255, 0.16) 100%
            );

          box-shadow:
            0 18px 45px rgba(0, 0, 0, 0.3);
        }

        /* Image */

        .portfolio-image-wrapper {
          width: 100%;
          height: 135px;

          overflow: hidden;

          background: #24142b;
        }

        .portfolio-image {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;

          transition:
            transform 0.4s ease;
        }

        .portfolio-card:hover .portfolio-image {
          transform: scale(1.04);
        }

        /* Card content */

        .portfolio-card-content {
          display: flex;
          flex-direction: column;

          flex: 1;

          padding: 25px 10px 0;

          text-align: center;
        }

        .portfolio-card-content h3 {
          margin: 0;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 20px;
          line-height: 1.25;

          font-weight: 700;
        }

        .portfolio-card-content p {
          margin: 18px 0 0;

          color: rgba(255, 255, 255, 0.82);

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;
          line-height: 1.55;

          font-weight: 400;
        }

        /* Button */

        .portfolio-button {
          display: inline-flex;

          align-items: center;
          justify-content: center;

          width: fit-content;

          min-width: 140px;

          min-height: 44px;

          margin:
            auto auto 0;

          padding: 0 18px;

          border-radius: 18px;

          background: #fff;

          color: #111;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 15px;
          line-height: 1;

          font-weight: 400;

          text-decoration: none;

          transition:
            transform 0.25s ease,
            background 0.25s ease,
            box-shadow 0.25s ease;
        }

        .portfolio-button:hover {
          transform: translateY(-2px);

          background: #f4f4f4;

          box-shadow:
            0 8px 20px rgba(0, 0, 0, 0.25);
        }

        /* Tablet */

        @media (max-width: 1100px) {
          .portfolio-container {
            padding: 0 40px;
          }

          .portfolio-grid {
            grid-template-columns:
              repeat(3, minmax(0, 1fr));
          }

          .portfolio-card:nth-child(4),
          .portfolio-card:nth-child(5) {
            margin-top: 0;
          }
        }

        /* Small tablet */

        @media (max-width: 800px) {
          .portfolio-section {
            padding: 65px 0 75px;
          }

          .portfolio-container {
            padding: 0 30px;
          }

          .portfolio-heading {
            margin-bottom: 38px;
          }

          .portfolio-heading h2 {
            font-size: 36px;
          }

          .portfolio-heading p {
            font-size: 19px;
          }

          .portfolio-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            gap: 18px;
          }

          .portfolio-card {
            min-height: 380px;
          }
        }

        /* Mobile */

        @media (max-width: 560px) {
          .portfolio-section {
            padding: 55px 0 65px;
          }

          .portfolio-container {
            padding: 0 20px;
          }

          .portfolio-heading {
            margin-bottom: 30px;
          }

          .portfolio-heading h2 {
            font-size: 31px;
          }

          .portfolio-heading p {
            margin-top: 10px;
            font-size: 17px;
          }

          .portfolio-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .portfolio-card {
            min-height: 390px;
          }

          .portfolio-image-wrapper {
            height: 180px;
          }

          .portfolio-card-content {
            padding-top: 22px;
          }

          .portfolio-card-content h3 {
            font-size: 19px;
          }

          .portfolio-card-content p {
            font-size: 15px;
          }

          .portfolio-button {
            margin-top: 28px;
          }
        }
      `}</style>
    </section>
  );
}

export default PortfolioSection;