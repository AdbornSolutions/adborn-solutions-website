import { motion } from "framer-motion";

import supremeDecore from "../../assets/images/supreme-decore-white.png";
import vastuvan from "../../assets/images/vastuvan-white.png";
import artiAgencies from "../../assets/images/adbornbgremovelogo.png";
import keauty from "../../assets/images/k-beauty-white.png";
import chandrika from "../../assets/images/chandrika-white.png";
import hackers from "../../assets/images/hackers-white.png";
import humThreads from "../../assets/images/humthreads-white.png";
import bansalClasses from "../../assets/images/bansal-classes-white.png";

function PricingHero() {
  const logos = [
    {
      src: supremeDecore,
      alt: "The Supreme Decor",
    },
    {
      src: vastuvan,
      alt: "Vastuvann",
    },
    {
      src: artiAgencies,
      alt: "Arti Agencies",
    },
    {
      src: keauty,
      alt: "Keauty Beauty",
    },
    {
      src: chandrika,
      alt: "Chandrika Ceramics",
    },
    {
      src: hackers,
      alt: "Hackers",
    },
    {
      src: humThreads,
      alt: "Hum Threads",
    },
    {
      src: bansalClasses,
      alt: "Bansal Classes",
    },
  ];

  // Duplicate for seamless infinite movement
  const rowOne = [...logos, ...logos];

  const rowTwo = [...logos].reverse();
  const rowTwoLoop = [...rowTwo, ...rowTwo];

  return (
    <section className="pricing-hero">
      <div className="pricing-hero-container">

        {/* =========================
            HEADING
        ========================= */}

        <motion.div
          className="pricing-heading"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
        >
          <h1>
            Unlock effortless marketing
            <br />
            <span>magic that drives growth</span>
          </h1>

          <p className="pricing-subtitle">
            Choose the hours you need and use them your way.
          </p>

          <p className="pricing-description">
            Our all-inclusive monthly plan delivers transparent pricing with
            no hidden fees, just pure
            <br />
            marketing brilliance
          </p>
        </motion.div>

        {/* =========================
            LOGO ROW 1
        ========================= */}

        <div className="logo-marquee logo-marquee-one">
          <div className="logo-track logo-track-left">
            {rowOne.map((logo, index) => (
              <div
                className="logo-item"
                key={`row1-${index}`}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                />
              </div>
            ))}
          </div>
        </div>

        {/* =========================
            LOGO ROW 2
        ========================= */}

        <div className="logo-marquee logo-marquee-two">
          <div className="logo-track logo-track-right">
            {rowTwoLoop.map((logo, index) => (
              <div
                className="logo-item"
                key={`row2-${index}`}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                />
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`

        /* =========================
           HERO
        ========================= */

        .pricing-hero {
          width: 100%;
          min-height: 760px;
          background: #000;
          color: #fff;
          overflow: hidden;
          box-sizing: border-box;
        }

        .pricing-hero-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 115px 0 80px;
          box-sizing: border-box;
          overflow: hidden;
        }

        /* =========================
           HEADING
        ========================= */

        .pricing-heading {
          width: 100%;
          text-align: center;
          box-sizing: border-box;
        }

        .pricing-heading h1 {
          margin: 0;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 52px;
          line-height: 1.12;

          font-weight: 700;

          letter-spacing: -0.5px;
        }

        .pricing-heading h1 span {
          display: inline-block;

          background: linear-gradient(
            90deg,
            #6f25e9 0%,
            #8b4cf0 50%,
            #a076e8 100%
          );

          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;

          background-clip: text;
        }

        /* =========================
           SUBTITLE
        ========================= */

        .pricing-subtitle {
          margin: 57px 0 0;

          color: #7d7d7d;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;
          line-height: 1.5;

          font-weight: 400;
        }

        .pricing-description {
          margin: 2px 0 0;

          color: #6f6f6f;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;
          line-height: 1.5;

          font-weight: 400;
        }

        /* =========================
           LOGO MARQUEE
        ========================= */

        .logo-marquee {
          width: 100%;
          overflow: hidden;
          position: relative;
        }

        .logo-marquee-one {
          margin-top: 115px;
        }

        .logo-marquee-two {
          margin-top: 42px;
        }

        .logo-track {
          display: flex;
          align-items: center;

          width: max-content;

          will-change: transform;
        }

        .logo-track-left {
          animation:
            pricingLogoLeft
            32s
            linear
            infinite;
        }

        .logo-track-right {
          animation:
            pricingLogoRight
            36s
            linear
            infinite;
        }

        /* =========================
           LOGO ITEM
        ========================= */

        .logo-item {
          width: 170px;
          min-width: 170px;

          height: 85px;

          margin: 0 18px;

          display: flex;
          align-items: center;
          justify-content: center;

          box-sizing: border-box;
        }

        .logo-item img {
          display: block;

          width: auto;
          height: auto;

          max-width: 150px;
          max-height: 72px;

          object-fit: contain;

          opacity: 0.85;

          filter: brightness(0.8);
        }

        /* =========================
           INFINITE ANIMATION
        ========================= */

        @keyframes pricingLogoLeft {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @keyframes pricingLogoRight {
          from {
            transform: translateX(-50%);
          }

          to {
            transform: translateX(0);
          }
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 1100px) {

          .pricing-hero-container {
            padding-top: 105px;
          }

          .pricing-heading h1 {
            font-size: 46px;
          }

          .logo-item {
            width: 150px;
            min-width: 150px;

            margin: 0 14px;
          }

          .logo-item img {
            max-width: 135px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 700px) {

          .pricing-hero {
            min-height: 650px;
          }

          .pricing-hero-container {
            padding: 95px 0 60px;
          }

          .pricing-heading {
            padding: 0 20px;
          }

          .pricing-heading h1 {
            font-size: 34px;
            line-height: 1.15;
          }

          .pricing-subtitle {
            margin-top: 40px;
            font-size: 14px;
          }

          .pricing-description {
            font-size: 14px;
          }

          .pricing-description br {
            display: none;
          }

          .logo-marquee-one {
            margin-top: 85px;
          }

          .logo-marquee-two {
            margin-top: 25px;
          }

          .logo-item {
            width: 125px;
            min-width: 125px;

            height: 70px;

            margin: 0 10px;
          }

          .logo-item img {
            max-width: 110px;
            max-height: 58px;
          }
        }

        /* =========================
           REDUCED MOTION
        ========================= */

        @media (prefers-reduced-motion: reduce) {

          .logo-track {
            animation: none !important;
          }

        }

      `}</style>
    </section>
  );
}

export default PricingHero;