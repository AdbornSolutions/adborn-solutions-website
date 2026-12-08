
import {
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import uiUxImage from "../../assets/images/about/portfolio/ui-ux.jpg";
import graphicDesignImage from "../../assets/images/about/portfolio/graphic-design.jpg";
import videoEditingImage from "../../assets/images/about/portfolio/video-editing.jpg";
import seoImage from "../../assets/images/about/portfolio/seo.jpg";
import metaAdsImage from "../../assets/images/about/portfolio/meta-ads.jpg";

function PortfolioSection() {
  // Replace with your existing portfolio website URL
  const portfolioWebsiteUrl = "/";

  const portfolioItems = [
    {
      number: "01",
      title: "UI/UX Design",
      description: "Digital experiences designed around people.",
      image: uiUxImage,
      tag: "Experience Design",
    },
    {
      number: "02",
      title: "Graphic Design",
      description: "Visual identities that make brands memorable.",
      image: graphicDesignImage,
      tag: "Creative Design",
    },
    {
      number: "03",
      title: "Video Editing",
      description: "Powerful visuals that tell your story.",
      image: videoEditingImage,
      tag: "Visual Storytelling",
    },
    {
      number: "04",
      title: "SEO",
      description: "Building visibility and sustainable growth.",
      image: seoImage,
      tag: "Digital Growth",
    },
    {
      number: "05",
      title: "Meta Ads",
      description: "Strategic campaigns built to drive results.",
      image: metaAdsImage,
      tag: "Performance Marketing",
    },
  ];

  return (
    <section className="portfolio-section">

      {/* BACKGROUND GLOW */}
      <div className="portfolio-glow portfolio-glow-one" />
      <div className="portfolio-glow portfolio-glow-two" />
      <div className="portfolio-grid-pattern" />

      {/* ANIMATED FLOATING BALLS */}
      <div className="portfolio-floating-orbs">
        <span className="floating-orb orb-one" />
        <span className="floating-orb orb-two" />
        <span className="floating-orb orb-three" />
        <span className="floating-orb orb-four" />
        <span className="floating-orb orb-five" />
        <span className="floating-orb orb-six" />
        <span className="floating-orb orb-seven" />
        <span className="floating-orb orb-eight" />
        <span className="floating-orb orb-nine" />
      </div>

      <div className="portfolio-container">

        {/* SECTION HEADING */}
        <div className="portfolio-heading">

          <div className="portfolio-eyebrow">
            <Sparkles size={14} />
            <span>WHAT WE CREATE</span>
          </div>

          <h2>
            OUR <span>PORTFOLIO</span>
          </h2>

          <p>
            Creativity Meets Strategy. Ideas Turn Into Impact.
          </p>

        </div>

        {/* PORTFOLIO CARDS */}
        <div className="portfolio-grid">

          {portfolioItems.map((item) => (
            <article
              className="portfolio-card"
              key={item.number}
            >

              {/* IMAGE */}
              <div className="portfolio-image-wrapper">

                <img
                  src={item.image}
                  alt={item.title}
                  className="portfolio-image"
                  loading="lazy"
                />

                <div className="portfolio-image-overlay" />

                <span className="portfolio-number">
                  {item.number}
                </span>

                <div className="portfolio-image-arrow">
                  <ArrowUpRight size={21} />
                </div>

              </div>

              {/* CONTENT */}
              <div className="portfolio-card-content">

                <span className="portfolio-card-tag">
                  {item.tag}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="portfolio-card-line" />

              </div>

            </article>
          ))}

        </div>

        {/* BOTTOM PORTFOLIO CTA */}
        <div className="portfolio-bottom">

          <div className="portfolio-bottom-content">

            <span className="portfolio-bottom-label">
              DISCOVER OUR WORK
            </span>

            <h3>
              See What We've <span>Created</span>
            </h3>

            <p>
              Explore our creative journey, projects and digital
              experiences in one place.
            </p>

            <a
              href={portfolioWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-main-button"
            >
              <span>VIEW FULL PORTFOLIO</span>

              <span className="portfolio-button-icon">
                <ArrowUpRight size={20} />
              </span>
            </a>

          </div>

          {/* DECORATIVE CIRCLES */}
          <div className="portfolio-bottom-decoration">
            <div className="portfolio-decoration-circle circle-one" />
            <div className="portfolio-decoration-circle circle-two" />
            <div className="portfolio-decoration-circle circle-three" />
            <Sparkles
              className="portfolio-decoration-star"
              size={34}
            />
          </div>

        </div>

      </div>

      <style>{`

        /* =========================================
           MAIN PORTFOLIO SECTION
        ========================================= */

        .portfolio-section {
          position: relative;
          width: 100%;
          padding: 90px 0 100px;
          overflow: hidden;
          isolation: isolate;
          box-sizing: border-box;

          background:
            radial-gradient(
              ellipse at 50% 0%,
              rgba(137, 48, 190, 0.35),
              transparent 55%
            ),
            linear-gradient(
              125deg,
              #180521 0%,
              #310943 45%,
              #20042d 100%
            );

          color: #ffffff;
        }

        /* =========================================
           BACKGROUND GLOW
        ========================================= */

        .portfolio-glow {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          filter: blur(110px);
          pointer-events: none;
          z-index: -1;
          opacity: 0.25;
        }

        .portfolio-glow-one {
          top: 10%;
          left: -200px;
          background: #a044ff;
        }

        .portfolio-glow-two {
          right: -200px;
          bottom: 0;
          background: #7135ff;
        }

        /* GRID PATTERN */

        .portfolio-grid-pattern {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background-image:
            linear-gradient(
              rgba(255,255,255,0.025) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255,255,255,0.025) 1px,
              transparent 1px
            );

          background-size: 65px 65px;

          mask-image: linear-gradient(
            to bottom,
            black,
            transparent 85%
          );
        }

        /* =========================================
           FLOATING PURPLE BALLS
        ========================================= */

        .portfolio-floating-orbs {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: -1;
        }

        .floating-orb {
          position: absolute;
          display: block;
          border-radius: 50%;
          pointer-events: none;

          background:
            radial-gradient(
              circle at 30% 25%,
              rgba(255,255,255,0.95) 0%,
              rgba(230,195,255,0.9) 5%,
              rgba(190,130,255,0.8) 14%,
              rgba(142,65,230,0.65) 35%,
              rgba(93,35,155,0.35) 65%,
              rgba(49,9,67,0.08) 85%,
              transparent 100%
            );

          box-shadow:
            inset -8px -10px 18px rgba(25,4,45,0.4),
            inset 5px 5px 12px rgba(255,255,255,0.16),
            0 0 20px rgba(190,125,255,0.3),
            0 0 45px rgba(142,65,255,0.2);

          will-change: transform;
        }

        /* BALL 1 */

        .orb-one {
          width: 76px;
          height: 76px;
          top: 10%;
          left: 7%;
          animation: orbFloatOne 14s ease-in-out infinite;
        }

        /* BALL 2 */

        .orb-two {
          width: 34px;
          height: 34px;
          top: 22%;
          right: 12%;
          animation: orbFloatTwo 10s ease-in-out infinite;
        }

        /* BALL 3 */

        .orb-three {
          width: 105px;
          height: 105px;
          top: 45%;
          left: 22%;
          opacity: 0.65;
          animation: orbFloatThree 18s ease-in-out infinite;
        }

        /* BALL 4 */

        .orb-four {
          width: 48px;
          height: 48px;
          top: 65%;
          right: 18%;
          animation: orbFloatFour 12s ease-in-out infinite;
        }

        /* BALL 5 */

        .orb-five {
          width: 25px;
          height: 25px;
          top: 16%;
          left: 62%;
          animation: orbFloatTwo 13s ease-in-out infinite reverse;
        }

        /* BALL 6 */

        .orb-six {
          width: 62px;
          height: 62px;
          bottom: 8%;
          left: 5%;
          animation: orbFloatOne 17s ease-in-out infinite reverse;
        }

        /* BALL 7 */

        .orb-seven {
          width: 42px;
          height: 42px;
          top: 48%;
          right: 5%;
          animation: orbFloatThree 15s ease-in-out infinite;
        }

        /* BALL 8 */

        .orb-eight {
          width: 55px;
          height: 55px;
          bottom: 12%;
          right: 38%;
          animation: orbFloatFour 16s ease-in-out infinite reverse;
        }

        /* BALL 9 */

        .orb-nine {
          width: 28px;
          height: 28px;
          top: 75%;
          left: 48%;
          animation: orbFloatTwo 11s ease-in-out infinite;
        }

        /* FLOAT ANIMATIONS */

        @keyframes orbFloatOne {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }

          25% {
            transform: translate3d(45px, -65px, 0);
          }

          50% {
            transform: translate3d(85px, 20px, 0);
          }

          75% {
            transform: translate3d(25px, 65px, 0);
          }
        }

        @keyframes orbFloatTwo {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }

          33% {
            transform: translate3d(-45px, 55px, 0);
          }

          66% {
            transform: translate3d(35px, -35px, 0);
          }
        }

        @keyframes orbFloatThree {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }

          30% {
            transform: translate3d(55px, -35px, 0);
          }

          60% {
            transform: translate3d(-30px, -75px, 0);
          }
        }

        @keyframes orbFloatFour {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }

          50% {
            transform: translate3d(-55px, -65px, 0);
          }
        }

        /* =========================================
           CONTAINER
        ========================================= */

        .portfolio-container {
          position: relative;
          width: 100%;
          max-width: 1380px;
          padding: 0 55px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        /* =========================================
           HEADING
        ========================================= */

        .portfolio-heading {
          text-align: center;
          margin-bottom: 55px;
        }

        .portfolio-eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;

          margin-bottom: 19px;
          padding: 9px 17px;

          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 50px;

          background: rgba(255,255,255,0.07);
          color: #e0b7ff;

          font-family: Arial, sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
        }

        .portfolio-heading h2 {
          margin: 0;
          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(36px, 4vw, 52px);
          line-height: 1.15;
          font-weight: 400;
          letter-spacing: 1px;
        }

        .portfolio-heading h2 span {
          background: linear-gradient(
            90deg,
            #d9b5ff,
            #a77aff,
            #e4c5ff
          );

          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .portfolio-heading p {
          margin: 15px 0 0;
          color: rgba(255,255,255,0.65);

          font-family: Arial, sans-serif;
          font-size: 17px;
          line-height: 1.6;
          font-weight: 400;
        }

        /* =========================================
           PORTFOLIO GRID
        ========================================= */

        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 18px;
          width: 100%;
        }

        /* =========================================
           PORTFOLIO CARD
        ========================================= */

        .portfolio-card {
          position: relative;
          min-width: 0;
          padding: 9px;

          border-radius: 19px;
          overflow: hidden;

          background: rgba(255,255,255,0.065);
          border: 1px solid rgba(255,255,255,0.12);

          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);

          transition:
            transform 0.4s ease,
            border-color 0.4s ease,
            background 0.4s ease,
            box-shadow 0.4s ease;

          box-sizing: border-box;
        }

        .portfolio-card:hover {
          transform: translateY(-9px);

          background: rgba(255,255,255,0.105);

          border-color: rgba(197,151,255,0.55);

          box-shadow:
            0 18px 45px rgba(0,0,0,0.25),
            0 0 25px rgba(157,83,255,0.13);
        }

        /* CARD IMAGE */

        .portfolio-image-wrapper {
          position: relative;
          width: 100%;
          height: 165px;

          overflow: hidden;
          border-radius: 13px;

          background: #24132e;
        }

        .portfolio-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;

          transition: transform 0.7s cubic-bezier(.2,.7,.2,1);
        }

        .portfolio-card:hover .portfolio-image {
          transform: scale(1.1);
        }

        .portfolio-image-overlay {
          position: absolute;
          inset: 0;

          background: linear-gradient(
            180deg,
            rgba(0,0,0,0.2),
            transparent 40%,
            rgba(22,3,35,0.45)
          );

          pointer-events: none;
        }

        .portfolio-number {
          position: absolute;
          top: 12px;
          left: 12px;

          padding: 6px 10px;

          border-radius: 50px;
          background: rgba(20,5,35,0.65);
          border: 1px solid rgba(255,255,255,0.25);

          color: #ffffff;
          font-family: Arial, sans-serif;
          font-size: 11px;
          letter-spacing: 1px;

          backdrop-filter: blur(8px);
        }

        .portfolio-image-arrow {
          position: absolute;
          right: 12px;
          bottom: 12px;

          width: 35px;
          height: 35px;

          display: flex;
          align-items: center;
          justify-content: center;

          color: #ffffff;
          background: rgba(255,255,255,0.17);
          border: 1px solid rgba(255,255,255,0.3);
          border-radius: 50%;

          opacity: 0;
          transform: translateY(8px);

          transition: all 0.3s ease;
          backdrop-filter: blur(8px);
        }

        .portfolio-card:hover .portfolio-image-arrow {
          opacity: 1;
          transform: translateY(0);
        }

        /* CARD CONTENT */

        .portfolio-card-content {
          padding: 22px 12px 17px;
        }

        .portfolio-card-tag {
          display: inline-block;
          margin-bottom: 11px;

          color: #cda7ff;
          font-family: Arial, sans-serif;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.1px;
          text-transform: uppercase;
        }

        .portfolio-card-content h3 {
          margin: 0;

          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;

          font-size: 19px;
          line-height: 1.3;
          font-weight: 500;

          overflow-wrap: anywhere;
        }

        .portfolio-card-content p {
          min-height: 65px;
          margin: 12px 0 0;

          color: rgba(255,255,255,0.65);
          font-family: Arial, sans-serif;

          font-size: 13px;
          line-height: 1.65;
          font-weight: 400;
        }

        .portfolio-card-line {
          width: 35px;
          height: 2px;
          margin-top: 19px;

          background: linear-gradient(
            90deg,
            #b78aff,
            transparent
          );

          transition: width 0.35s ease;
        }

        .portfolio-card:hover .portfolio-card-line {
          width: 75px;
        }

        /* =========================================
           BOTTOM CTA
        ========================================= */

        .portfolio-bottom {
          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;

          min-height: 260px;
          margin-top: 65px;
          padding: 45px 25px;

          overflow: hidden;
          border-radius: 24px;
          text-align: center;

          background: linear-gradient(
            115deg,
            rgba(255,255,255,0.12),
            rgba(255,255,255,0.045)
          );

          border: 1px solid rgba(255,255,255,0.17);

          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.12),
            0 20px 55px rgba(0,0,0,0.16);
        }

        .portfolio-bottom-content {
          position: relative;
          z-index: 2;
          max-width: 650px;
        }

        .portfolio-bottom-label {
          display: block;
          margin-bottom: 12px;

          color: #d5adff;
          font-family: Arial, sans-serif;

          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
        }

        .portfolio-bottom-content h3 {
          margin: 0;

          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;

          font-size: clamp(27px, 3vw, 38px);
          line-height: 1.25;
          font-weight: 400;
        }

        .portfolio-bottom-content h3 span {
          color: #d4a9ff;
        }

        .portfolio-bottom-content p {
          margin: 13px 0 25px;

          color: rgba(255,255,255,0.68);
          font-family: Arial, sans-serif;

          font-size: 14px;
          line-height: 1.7;
        }

        /* MAIN BUTTON */

        .portfolio-main-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 15px;

          min-height: 54px;
          padding: 5px 7px 5px 24px;

          border-radius: 50px;

          background: linear-gradient(
            100deg,
            #ffffff,
            #e7d6ff
          );

          color: #31094b;
          text-decoration: none;

          font-family: Arial, sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1px;

          box-shadow: 0 8px 28px rgba(0,0,0,0.2);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .portfolio-main-button:hover {
          transform: translateY(-4px);

          box-shadow:
            0 12px 30px rgba(183,138,255,0.28);
        }

        .portfolio-button-icon {
          width: 40px;
          height: 40px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          color: #ffffff;

          background: linear-gradient(
            135deg,
            #7442c8,
            #a46bff
          );

          transition: transform 0.3s ease;
        }

        .portfolio-main-button:hover .portfolio-button-icon {
          transform: rotate(45deg);
        }

        /* DECORATIVE CIRCLES */

        .portfolio-bottom-decoration {
          position: absolute;
          width: 260px;
          height: 260px;
          right: -35px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          opacity: 0.55;
        }

        .portfolio-decoration-circle {
          position: absolute;
          border: 1px solid rgba(215,174,255,0.35);
          border-radius: 50%;
        }

        .circle-one {
          inset: 0;
        }

        .circle-two {
          inset: 30px;
        }

        .circle-three {
          inset: 60px;
        }

        .portfolio-decoration-star {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: #d8b3ff;
        }

        /* =========================================
           TABLET RESPONSIVE
        ========================================= */

        @media (max-width: 1100px) {
          .portfolio-container {
            padding: 0 35px;
          }

          .portfolio-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 20px;
          }

          .portfolio-image-wrapper {
            height: 185px;
          }
        }

        @media (max-width: 800px) {
          .portfolio-section {
            padding: 70px 0 80px;
          }

          .portfolio-container {
            padding: 0 28px;
          }

          .portfolio-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
          }

          .portfolio-image-wrapper {
            height: 190px;
          }

          .portfolio-card-content h3 {
            font-size: 20px;
          }

          .portfolio-bottom {
            margin-top: 45px;
          }
        }

        /* =========================================
           MOBILE RESPONSIVE
        ========================================= */

        @media (max-width: 560px) {
          .portfolio-section {
            padding: 58px 0 65px;
          }

          .portfolio-container {
            padding: 0 18px;
          }

          .portfolio-heading {
            margin-bottom: 35px;
          }

          .portfolio-eyebrow {
            font-size: 10px;
          }

          .portfolio-heading h2 {
            font-size: 34px;
          }

          .portfolio-heading p {
            max-width: 310px;
            margin: 12px auto 0;
            font-size: 15px;
          }

          .portfolio-grid {
            grid-template-columns: 1fr;
            gap: 17px;
          }

          .portfolio-card {
            padding: 9px;
            border-radius: 17px;
          }

          .portfolio-image-wrapper {
            height: 210px;
          }

          .portfolio-card-content {
            padding: 19px 11px 15px;
          }

          .portfolio-card-content h3 {
            font-size: 21px;
          }

          .portfolio-card-content p {
            min-height: auto;
            font-size: 14px;
          }

          .portfolio-image-arrow {
            opacity: 1;
            transform: none;
          }

          .portfolio-bottom {
            min-height: 260px;
            margin-top: 38px;
            padding: 35px 20px;
            border-radius: 19px;
          }

          .portfolio-bottom-content h3 {
            font-size: 29px;
          }

          .portfolio-bottom-content p {
            font-size: 13px;
          }

          .portfolio-main-button {
            min-height: 50px;
            padding-left: 18px;
            font-size: 11px;
          }

          .portfolio-button-icon {
            width: 36px;
            height: 36px;
          }

          .portfolio-bottom-decoration {
            width: 170px;
            height: 170px;
            right: -85px;
            opacity: 0.3;
          }

          /* SMALLER FLOATING BALLS */

          .orb-one {
            width: 48px;
            height: 48px;
          }

          .orb-two {
            width: 22px;
            height: 22px;
          }

          .orb-three {
            width: 65px;
            height: 65px;
          }

          .orb-four {
            width: 30px;
            height: 30px;
          }

          .orb-six {
            width: 40px;
            height: 40px;
          }

          .orb-eight {
            width: 35px;
            height: 35px;
          }
        }

        @media (max-width: 360px) {
          .portfolio-container {
            padding: 0 14px;
          }

          .portfolio-heading h2 {
            font-size: 30px;
          }

          .portfolio-image-wrapper {
            height: 180px;
          }

          .portfolio-bottom-content h3 {
            font-size: 25px;
          }
        }

        /* =========================================
           ACCESSIBILITY
        ========================================= */

        @media (prefers-reduced-motion: reduce) {
          .floating-orb,
          .portfolio-card,
          .portfolio-image,
          .portfolio-main-button,
          .portfolio-button-icon {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>

    </section>
  );
}

export default PortfolioSection;
