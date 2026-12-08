
import { Link } from "react-router-dom";
import webDevelopmentHero from "../../../assets/images/services/web-development-hero.png";

function WebDevelopmentHero() {
  return (
    <section className="webdev-hero">
      <div className="webdev-hero-container">

        {/* LEFT CONTENT */}
        <div className="webdev-hero-content">

          <h1>
            <span>Customized Web Development</span>
            <br />
            to Elevate Your Brand
          </h1>

          <p>
            We craft tailored web development strategies that deliver
            measurable results. From designing user-friendly websites
            and optimizing performance to creating engaging interfaces
            and ensuring scalability, we help our business stand out
            and thrive in today’s competitive digital landscape.
          </p>

          {/* CONTACT PAGE BUTTON */}
          <Link to="/contact" className="webdev-hero-btn">
            Request a free website audit.
          </Link>

        </div>

        {/* RIGHT IMAGE */}
        {/* Labels are included in the original PNG */}
        <div className="webdev-hero-visual">

          <img
            src={webDevelopmentHero}
            alt="Web development specialist working on a laptop"
            className="webdev-main-image"
          />

        </div>

      </div>

      <style>{`

        /* =================================
           MAIN HERO
        ================================= */

        .webdev-hero {
          width: 100%;
          min-height: 620px;

          background: #000;
          color: #fff;

          padding: 70px 4.5% 85px;

          box-sizing: border-box;
          overflow: hidden;
        }

        .webdev-hero-container {
          max-width: 1320px;
          width: 100%;
          min-height: 465px;

          margin: 0 auto;

          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 45px;
        }

        /* =================================
           LEFT CONTENT
        ================================= */

        .webdev-hero-content {
          width: 100%;
          max-width: 650px;
          position: relative;
          z-index: 2;
        }

        .webdev-hero-content h1 {
          color: #fff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(36px, 3.5vw, 48px);
          font-weight: 400;
          line-height: 1.28;

          margin: 0 0 22px;
        }

        .webdev-hero-content h1 span {
          color: #8062f5;
        }

        .webdev-hero-content p {
          color: #aaa;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          font-weight: 400;
          line-height: 1.65;

          margin: 0 0 40px;
          max-width: 630px;
        }

        /* =================================
           CTA BUTTON
        ================================= */

        .webdev-hero-btn {
          display: inline-flex;
          justify-content: center;
          align-items: center;

          min-height: 55px;
          padding: 0 32px;

          border-radius: 50px;

          background: linear-gradient(
            100deg,
            #5835ed,
            #8055ff
          );

          color: #fff !important;
          -webkit-text-fill-color: #fff;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          font-weight: 500;

          text-decoration: none !important;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .webdev-hero-btn:hover {
          transform: translateY(-3px);

          box-shadow:
            0 8px 25px rgba(112, 76, 255, 0.35);
        }

        /* =================================
           RIGHT IMAGE
        ================================= */

        .webdev-hero-visual {
          position: relative;

          width: 100%;
          max-width: 560px;
          min-height: 440px;

          margin: 0 auto;

          display: flex;
          align-items: center;
          justify-content: center;
        }

        .webdev-main-image {
          display: block;

          width: 100%;
          max-width: 480px;
          height: 420px;

          object-fit: contain;
          object-position: center;

          position: relative;
          z-index: 1;
        }

        /* =================================
           LAPTOP
        ================================= */

        @media (max-width: 1200px) {

          .webdev-hero-container {
            gap: 25px;
          }

          .webdev-hero-content h1 {
            font-size: 42px;
          }

          .webdev-main-image {
            max-width: 440px;
            height: 390px;
          }

          .webdev-hero-visual {
            min-height: 400px;
          }

        }

        /* =================================
           TABLET
        ================================= */

        @media (max-width: 992px) {

          .webdev-hero {
            padding: 60px 5% 75px;
          }

          .webdev-hero-container {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .webdev-hero-content {
            max-width: 750px;
          }

          .webdev-hero-visual {
            max-width: 550px;
            min-height: 400px;
          }

          .webdev-main-image {
            height: 390px;
          }

          .webdev-hero-content h1 {
            font-size: 42px;
          }

        }

        /* =================================
           MOBILE
        ================================= */

        @media (max-width: 600px) {

          .webdev-hero {
            min-height: auto;
            padding: 45px 6% 60px;
          }

          .webdev-hero-container {
            gap: 25px;
          }

          .webdev-hero-content h1 {
            font-size: 32px;
            line-height: 1.3;
          }

          .webdev-hero-content p {
            font-size: 14px;
            line-height: 1.7;
            margin-bottom: 25px;
          }

          .webdev-hero-btn {
            min-height: 49px;
            padding: 0 22px;
            font-size: 14px;
          }

          .webdev-hero-visual {
            width: 100%;
            min-height: 320px;
            max-width: 100%;
          }

          .webdev-main-image {
            width: 100%;
            height: 310px;
            max-width: 100%;
          }

        }

        /* =================================
           SMALL MOBILE
        ================================= */

        @media (max-width: 380px) {

          .webdev-hero {
            padding-left: 18px;
            padding-right: 18px;
          }

          .webdev-hero-content h1 {
            font-size: 28px;
          }

          .webdev-hero-content p {
            font-size: 13px;
          }

          .webdev-hero-visual {
            min-height: 280px;
          }

          .webdev-main-image {
            height: 270px;
          }

          .webdev-hero-btn {
            font-size: 13px;
            padding: 0 18px;
          }

        }

      `}</style>
    </section>
  );
}

export default WebDevelopmentHero;
