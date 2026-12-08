
import { Link } from "react-router-dom";

import videoEditingImage from "../../../assets/images/services/uiux-hero.png";

import humThreads from "../../../assets/images/humthreads-white.png";
import supremeDecore from "../../../assets/images/supreme-decore-white.png";
import vastuVann from "../../../assets/images/vastuvan-white.png";
import artiAgencies from "../../../assets/images/adbornbgremovelogo.png";
import keauty from "../../../assets/images/k-beauty-white.png";
import chandrika from "../../../assets/images/chandrika-white.png";
import hackers from "../../../assets/images/hackers-white.png";

function VideoEditingHero() {

  const logos = [
    vastuVann,
    humThreads,
    artiAgencies, 
    keauty,
    chandrika,
    hackers,
    supremeDecore,
  ];

  return (
    <section className="video-editing-hero">

      {/* MAIN HERO */}

      <div className="video-editing-container">

        {/* LEFT CONTENT */}

        <div className="video-editing-content">

          <span className="video-editing-eyebrow">
            Design
          </span>

          <h1>
            Beyond Aesthetics | Built to Drive
            <br />
            Growth.
          </h1>

          <div className="video-editing-subscription">
            With one simple{" "}
            <a href="#subscription">
              Subscription
            </a>
          </div>

          <p className="video-editing-description">
            From insight to interface, we design experiences that fuel your bottom line
          </p>

          <div className="video-editing-bottom-content">

            <Link
              to="/contact"
              className="video-editing-cta"
            >
              Get a free audit
            </Link>

            <p className="video-editing-trust">
              Over 100 brands trust us to optimize their digital
              experiences—87% saw measurable growth in
              engagement and conversions in only 60 days.
            </p>

          </div>

        </div>

        {/* RIGHT IMAGE */}

        <div className="video-editing-visual">

          <img
            src={videoEditingImage}
            alt="Professional video editing illustration"
            className="video-editing-image"
          />

        </div>

      </div>

      {/* CLIENT LOGO SLIDER */}

      <div className="video-editing-marquee">

        <div className="video-editing-logo-track">

          {[...logos, ...logos].map((logo, index) => (

            <div
              className="video-editing-logo-item"
              key={index}
            >
              <img
                src={logo}
                alt="Client brand"
              />
            </div>

          ))}

        </div>

      </div>

      <style>{`

        /* =================================
           MAIN SECTION
        ================================= */

        .video-editing-hero {
          width: 100%;
          min-height: auto;

          background: #000;
          color: #fff;

          position: relative;
          overflow: hidden;

          box-sizing: border-box;
        }

        .video-editing-hero * {
          box-sizing: border-box;
        }


        /* =================================
           HERO CONTAINER
        ================================= */

        .video-editing-container {
          width: 100%;
          max-width: 1440px;

          min-height: 540px;

          margin: 0 auto;
          padding: 75px 64px 20px;

          display: grid;

          grid-template-columns:
            minmax(0, 1.1fr)
            minmax(0, 0.9fr);

          align-items: center;
          gap: 25px;
        }


        /* =================================
           LEFT CONTENT
        ================================= */

        .video-editing-content {
          width: 100%;
          max-width: 680px;
          min-width: 0;

          display: flex;
          flex-direction: column;

          align-items: flex-start;
          justify-content: center;

          position: relative;
          z-index: 2;
        }


        /* EYEBROW */

        .video-editing-eyebrow {
          display: block;

          margin: 0 0 14px;

          color: #9275c5;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          font-weight: 400;
          line-height: 1.2;
        }


        /* HEADING */

        .video-editing-content h1 {
          width: 100%;

          margin: 0;

          color: #fff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 39px;
          font-weight: 400;
          line-height: 1.28;
        }


        /* SUBSCRIPTION */

        .video-editing-subscription {
          margin: 30px 0 10px;

          color: #fff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          line-height: 1.4;
        }

        .video-editing-subscription a {
          color: #159447;

          text-decoration: underline;
          text-underline-offset: 3px;
        }


        /* DESCRIPTION */

        .video-editing-description {
          width: 100%;
          max-width: 650px;

          margin: 0 0 22px;

          color: #656565;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.6;
        }


        /* =================================
           BUTTON + TRUST TEXT
        ================================= */

        .video-editing-bottom-content {
          width: 100%;

          display: flex;
          align-items: center;

          gap: 12px;
        }

        .video-editing-cta {
          flex-shrink: 0;

          display: inline-flex;

          justify-content: center;
          align-items: center;

          min-height: 52px;
          padding: 14px 22px;

          border-radius: 40px;

          background: linear-gradient(
            110deg,
            #5930ca,
            #9270c8
          );

          color: #fff;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          font-weight: 600;

          text-decoration: none;
          white-space: nowrap;

          transition: .3s ease;
        }

        .video-editing-cta:hover {
          transform: translateY(-3px);

          box-shadow:
            0 8px 25px rgba(133, 93, 224, .4);

          color: #fff;
        }

        .video-editing-trust {
          max-width: 410px;

          margin: 0;

          color: #626262;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          line-height: 1.55;
        }


        /* =================================
           RIGHT IMAGE
        ================================= */

        .video-editing-visual {
          width: 100%;
          max-width: 540px;
          min-width: 0;

          display: flex;

          align-items: center;
          justify-content: flex-end;

          justify-self: end;

          position: relative;
          margin: 0;
        }

        .video-editing-image {
          display: block;

          width: 100%;
          max-width: 520px;

          height: auto;
          max-height: 420px;

          margin: 0;

          object-fit: contain;
          object-position: center;
        }


        /* =================================
           CLIENT LOGO MARQUEE
        ================================= */

        .video-editing-marquee {
          width: 100%;

          overflow: hidden;
          position: relative;

          padding: 12px 0 30px;
          margin: 0;
        }

        .video-editing-logo-track {
          display: flex;
          align-items: center;

          width: max-content;

          animation: videoEditingLogoScroll 32s linear infinite;
        }

        .video-editing-logo-track:hover {
          animation-play-state: paused;
        }

        .video-editing-logo-item {
          flex: 0 0 165px;

          width: 165px;
          height: 85px;

          margin: 0 10px;

          display: flex;
          justify-content: center;
          align-items: center;
        }

        .video-editing-logo-item img {
          display: block;

          width: 100%;
          max-width: 150px;
          max-height: 75px;

          object-fit: contain;
        }

        @keyframes videoEditingLogoScroll {

          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }

        }


        /* =================================
           TABLET
        ================================= */

        @media (max-width: 1050px) {

          .video-editing-container {
            min-height: 500px;

            padding: 90px 35px 25px;

            grid-template-columns:
              minmax(0, 1fr)
              minmax(0, 1fr);

            gap: 15px;
          }

          .video-editing-eyebrow {
            font-size: 34px;
          }

          .video-editing-content h1 {
            font-size: 32px;
          }

          .video-editing-subscription {
            font-size: 21px;
            margin-top: 25px;
          }

          .video-editing-description {
            font-size: 15px;
          }

          .video-editing-visual {
            max-width: 460px;
          }

          .video-editing-image {
            max-height: 350px;
          }

          .video-editing-bottom-content {
            flex-wrap: wrap;
          }

          .video-editing-trust {
            font-size: 13px;
          }

        }


        /* =================================
           MOBILE
        ================================= */

        @media (max-width: 750px) {

          .video-editing-container {
            min-height: auto;

            padding: 100px 24px 25px;

            grid-template-columns: 1fr;
            gap: 20px;
          }

          .video-editing-content {
            max-width: 100%;
          }

          .video-editing-eyebrow {
            font-size: 32px;
          }

          .video-editing-content h1 {
            font-size: 31px;
          }

          .video-editing-subscription {
            margin-top: 25px;
            font-size: 20px;
          }

          .video-editing-description {
            font-size: 15px;
            margin-bottom: 20px;
          }

          .video-editing-bottom-content {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }

          .video-editing-trust {
            max-width: 100%;
            font-size: 14px;
          }

          .video-editing-visual {
            width: 100%;
            max-width: 500px;

            justify-self: center;
            justify-content: center;

            margin: 0 auto;
          }

          .video-editing-image {
            width: 100%;
            max-width: 400px;

            height: auto;
            max-height: none;
          }

          .video-editing-logo-item {
            flex-basis: 125px;

            width: 125px;
            height: 70px;
          }

          .video-editing-logo-item img {
            max-width: 115px;
            max-height: 60px;
          }

        }


        /* =================================
           SMALL MOBILE
        ================================= */

        @media (max-width: 420px) {

          .video-editing-container {
            padding-left: 18px;
            padding-right: 18px;
          }

          .video-editing-eyebrow {
            font-size: 29px;
          }

          .video-editing-content h1 {
            font-size: 27px;
          }

          .video-editing-subscription {
            font-size: 19px;
          }

          .video-editing-cta {
            font-size: 16px;
          }

        }


        /* =================================
           REDUCED MOTION
        ================================= */

        @media (prefers-reduced-motion: reduce) {

          .video-editing-logo-track {
            animation: none;
          }

        }

      `}</style>

    </section>
  );
}

export default VideoEditingHero;
