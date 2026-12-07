
import { Link } from "react-router-dom";

import uiuxHero from "../../../assets/images/services/uiux-hero.png";

import humThreads from "../../../assets/images/humthreads-white.png";
import supremeDecore from "../../../assets/images/supreme-decore-white.png";
import vastuVann from "../../../assets/images/vastuvan-white.png";
import artiAgencies from "../../../assets/images/Arti-white.png";
import keauty from "../../../assets/images/k-beauty-white.png";
import chandrika from "../../../assets/images/chandrika-white.png";
import hackers from "../../../assets/images/hackers-white.png";

function UIUXHero() {
  const logos = [
    humThreads,
    supremeDecore,
    vastuVann,
    artiAgencies,
    keauty,
    chandrika,
    hackers,
  ];

  return (
    <section className="uiux-hero">

      <div className="uiux-hero-container">

        {/* LEFT CONTENT */}
        <div className="uiux-hero-content">

          <span className="uiux-eyebrow">
            Design
          </span>

          <h1>
            Beyond Aesthetics | Built to Drive
            <br />
            Growth.
          </h1>

          <div className="uiux-subscription">
            With one simple{" "}
            <a href="#subscription">
              Subscription
            </a>
          </div>

          <p className="uiux-description">
            From insight to interface, we design experiences that fuel your
            bottom line
          </p>

          <div className="uiux-hero-bottom">

            <Link to="/contact" className="uiux-audit-button">
              Get a free audit
            </Link>

            <p className="uiux-trust-text">
              Over 100 brands trust us to optimize their digital
              experiences—87% saw measurable growth in engagement and
              conversions in only 60 days.
            </p>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="uiux-hero-visual">

          <img
            src={uiuxHero}
            alt="UI UX Designer working on wireframing, UI designing, UX designing and prototype"
            className="uiux-character-image"
          />

        </div>

      </div>

      {/* CLIENT LOGOS */}
      <div className="uiux-client-marquee">

        <div className="uiux-logo-track">

          {[...logos, ...logos].map((logo, index) => (
            <div className="uiux-logo-item" key={index}>
              <img src={logo} alt="Client brand" />
            </div>
          ))}

        </div>

      </div>

      <style>{`

        /* MAIN HERO */

        .uiux-hero {
          width: 100%;
          min-height: 780px;
          background: #000;
          color: #fff;
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
        }

        .uiux-hero-container {
          width: 100%;
          max-width: 1440px;
          min-height: 640px;
          margin: 0 auto;

          padding: 125px 64px 25px;

          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          align-items: center;
          gap: 30px;

          box-sizing: border-box;
        }

        /* LEFT CONTENT */

        .uiux-hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 650px;
          min-width: 0;
          justify-self: start;
        }

        .uiux-eyebrow {
          display: block;
          margin-bottom: 20px;

          color: #9275c5;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          line-height: 1.2;
          font-weight: 400;
        }

        .uiux-hero-content h1 {
          margin: 0;

          color: #fff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 39px;
          font-weight: 400;
          line-height: 1.28;
        }

        .uiux-subscription {
          margin-top: 112px;
          margin-bottom: 8px;

          color: #fff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
        }

        .uiux-subscription a {
          color: #159447;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .uiux-description {
          max-width: 650px;
          margin: 0 0 27px;

          color: #656565;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.6;
        }

        /* BUTTON AND TRUST TEXT */

        .uiux-hero-bottom {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .uiux-audit-button {
          flex-shrink: 0;

          display: inline-flex;
          justify-content: center;
          align-items: center;

          min-height: 52px;
          padding: 14px 22px;

          border-radius: 40px;
          background: linear-gradient(110deg, #5930ca, #9270c8);

          color: #fff;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          text-decoration: none;
          white-space: nowrap;

          transition: .3s ease;
        }

        .uiux-audit-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(133, 93, 224, .4);
        }

        .uiux-trust-text {
          max-width: 410px;
          margin: 0;

          color: #626262;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.55;
        }

        /* RIGHT IMAGE */

        .uiux-hero-visual {
          width: 100%;
          max-width: 650px;
          min-width: 0;

          display: flex;
          align-items: center;
          justify-content: flex-end;

          position: relative;
          margin: 0;
          justify-self: end;
        }

        .uiux-character-image {
          display: block;

          width: 100%;
          height: auto;
          max-height: 580px;

          object-fit: contain;
          object-position: center;

          animation: uiuxCharacterFloat 5s ease-in-out infinite;
        }

        @keyframes uiuxCharacterFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }
        }

        /* CLIENT LOGOS */

        .uiux-client-marquee {
          width: 100%;
          overflow: hidden;
          position: relative;

          padding: 12px 0 30px;
          margin-top: 0;
        }

        .uiux-logo-track {
          display: flex;
          align-items: center;

          width: max-content;

          animation: uiuxLogoScroll 32s linear infinite;
        }

        .uiux-logo-track:hover {
          animation-play-state: paused;
        }

        .uiux-logo-item {
          flex: 0 0 165px;
          width: 165px;
          height: 85px;

          margin: 0 10px;

          display: flex;
          justify-content: center;
          align-items: center;
        }

        .uiux-logo-item img {
          width: 100%;
          max-width: 150px;
          max-height: 75px;

          object-fit: contain;
          display: block;
        }

        @keyframes uiuxLogoScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        /* TABLET */

        @media (max-width: 1050px) {

          .uiux-hero-container {
            padding: 120px 40px 30px;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 20px;
          }

          .uiux-hero-content h1 {
            font-size: 32px;
          }

          .uiux-eyebrow {
            font-size: 34px;
          }

          .uiux-subscription {
            margin-top: 75px;
            font-size: 21px;
          }

          .uiux-description {
            font-size: 15px;
          }

          .uiux-character-image {
            max-height: 430px;
          }

          .uiux-hero-bottom {
            flex-wrap: wrap;
          }

          .uiux-trust-text {
            font-size: 13px;
          }
        }

        /* MOBILE */

        @media (max-width: 750px) {

          .uiux-hero {
            min-height: auto;
          }

          .uiux-hero-container {
            min-height: auto;

            padding: 115px 24px 20px;

            grid-template-columns: 1fr;
            gap: 25px;
          }

          .uiux-hero-content {
            max-width: 100%;
          }

          .uiux-eyebrow {
            font-size: 32px;
          }

          .uiux-hero-content h1 {
            font-size: 31px;
          }

          .uiux-subscription {
            margin-top: 45px;
            font-size: 20px;
          }

          .uiux-description {
            font-size: 15px;
          }

          .uiux-hero-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }

          .uiux-trust-text {
            max-width: 100%;
            font-size: 14px;
          }

          .uiux-hero-visual {
            width: 100%;
            max-width: 550px;
            margin: 0 auto;
            justify-self: center;
            justify-content: center;
          }

          .uiux-character-image {
            width: 100%;
            height: auto;
            max-height: none;
          }

          .uiux-logo-item {
            flex-basis: 125px;
            width: 125px;
            height: 70px;
          }

          .uiux-logo-item img {
            max-width: 115px;
            max-height: 60px;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 420px) {

          .uiux-hero-container {
            padding-left: 18px;
            padding-right: 18px;
          }

          .uiux-hero-content h1 {
            font-size: 27px;
          }

          .uiux-eyebrow {
            font-size: 29px;
          }

          .uiux-subscription {
            font-size: 19px;
          }

          .uiux-audit-button {
            font-size: 16px;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {

          .uiux-character-image,
          .uiux-logo-track {
            animation: none;
          }
        }

      `}</style>

    </section>
  );
}

export default UIUXHero;
