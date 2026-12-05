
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
    humThreads,
    chandrika,
  ];

  return (
    <section className="uiux-hero">
      <div className="uiux-hero-container">

        {/* LEFT CONTENT */}
        <div className="uiux-hero-content">
          <span className="uiux-eyebrow">Design</span>

          <h1>
            Beyond Aesthetics | Built to Drive
            <br />
            Growth.
          </h1>

          <div className="uiux-subscription">
            With one simple{" "}
            <a href="#subscription">Subscription</a>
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

        {/* RIGHT CHARACTER IMAGE */}
        <div className="uiux-hero-visual">
          <div className="uiux-image-wrap">
            <img
              src={uiuxHero}
              alt="UI UX Designer"
            />
          </div>

          {/* FLOATING LABELS */}
          <div className="uiux-label uiux-label-wireframe">
            Wireframing
          </div>

          <div className="uiux-label uiux-label-design">
            UI Designing
          </div>

          <div className="uiux-label uiux-label-ux">
            UX designing
          </div>

          <div className="uiux-label uiux-label-prototype">
            Prototype
          </div>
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

        .uiux-hero {
          width: 100%;
          min-height: 750px;
          background: #000;
          color: #fff;
          overflow: hidden;
          position: relative;
          box-sizing: border-box;
        }

        .uiux-hero-container {
          width: 100%;
          max-width: 1440px;
          min-height: 610px;
          margin: auto;
          padding: 115px 64px 35px;
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 35px;
          box-sizing: border-box;
        }

        /* LEFT CONTENT */

        .uiux-hero-content {
          position: relative;
          z-index: 2;
          max-width: 700px;
        }

        .uiux-eyebrow {
          display: block;
          margin-bottom: 20px;
          color: #9275c5;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          line-height: 1.2;
        }

        .uiux-hero-content h1 {
          margin: 0 0 30px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 39px;
          font-weight: 400;
          line-height: 1.28;
        }

        .uiux-subscription {
          margin-bottom: 10px;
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
          margin: 0 0 28px;
          color: #656565;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.6;
        }

        .uiux-hero-bottom {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .uiux-audit-button {
          flex-shrink: 0;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          padding: 14px 22px;
          min-height: 52px;
          border-radius: 40px;
          background: linear-gradient(110deg, #5930ca, #9270c8);
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          text-decoration: none;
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

        /* RIGHT VISUAL */

        .uiux-hero-visual {
          position: relative;
          width: 100%;
          max-width: 570px;
          height: 420px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .uiux-image-wrap {
          position: relative;
          width: 390px;
          height: 390px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: uiuxFloat 5s ease-in-out infinite;
        }

        .uiux-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        @keyframes uiuxFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-9px);
          }
        }

        /* FLOATING LABELS */

        .uiux-label {
          position: absolute;
          z-index: 3;
          min-width: 130px;
          padding: 10px 20px;
          border-radius: 30px;
          background: #b96c42;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          text-align: center;
          white-space: nowrap;
          box-shadow: 0 5px 18px rgba(0,0,0,.25);
          animation: uiuxLabelFloat 4s ease-in-out infinite;
        }

        .uiux-label::after {
          content: "";
          position: absolute;
          bottom: -8px;
          left: 15px;
          border-top: 10px solid #b96c42;
          border-right: 10px solid transparent;
        }

        .uiux-label-wireframe {
          top: 105px;
          left: 0;
          animation-delay: -.5s;
        }

        .uiux-label-design {
          top: 80px;
          right: 0;
          animation-delay: -1.5s;
        }

        .uiux-label-ux {
          top: 275px;
          right: -15px;
          animation-delay: -2s;
        }

        .uiux-label-prototype {
          bottom: 20px;
          left: 25%;
          animation-delay: -1s;
        }

        @keyframes uiuxLabelFloat {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-7px);
          }
        }

        /* CLIENT LOGOS */

        .uiux-client-marquee {
          width: 100%;
          overflow: hidden;
          position: relative;
          padding: 12px 0 30px;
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

        @media(max-width: 1050px) {
          .uiux-hero-container {
            padding: 110px 40px 30px;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }

          .uiux-hero-content h1 {
            font-size: 32px;
          }

          .uiux-eyebrow {
            font-size: 34px;
          }

          .uiux-image-wrap {
            width: 330px;
            height: 330px;
          }

          .uiux-label {
            min-width: 110px;
            font-size: 12px;
            padding: 9px 14px;
          }

          .uiux-trust-text {
            font-size: 13px;
          }
        }

        /* MOBILE */

        @media(max-width: 750px) {
          .uiux-hero {
            min-height: auto;
          }

          .uiux-hero-container {
            min-height: auto;
            padding: 100px 24px 20px;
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
            height: 370px;
            max-width: 480px;
          }

          .uiux-image-wrap {
            width: 310px;
            height: 310px;
          }

          .uiux-label-wireframe {
            left: 0;
            top: 75px;
          }

          .uiux-label-design {
            right: 0;
            top: 55px;
          }

          .uiux-label-ux {
            right: 0;
            top: 240px;
          }

          .uiux-label-prototype {
            bottom: 5px;
            left: 25%;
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

        @media(max-width: 420px) {
          .uiux-hero-content h1 {
            font-size: 27px;
          }

          .uiux-hero-visual {
            height: 320px;
          }

          .uiux-image-wrap {
            width: 270px;
            height: 270px;
          }

          .uiux-label {
            min-width: 95px;
            padding: 8px 11px;
            font-size: 11px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .uiux-image-wrap,
          .uiux-label,
          .uiux-logo-track {
            animation: none;
          }
        }

      `}</style>
    </section>
  );
}

export default UIUXHero;
