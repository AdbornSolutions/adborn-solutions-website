
import { Link } from "react-router-dom";
import emailHero from "../../../assets/images/services/email-marketing-hero.png";

function EmailMarketingHero() {
  return (
    <section className="email-hero">
      <div className="email-hero-container">

        {/* LEFT CONTENT */}
        <div className="email-hero-content">
          <h1>
            <span>Customized Marketing</span>
            <br />
            <span>Strategies</span> to Boost Your Brand.
          </h1>

          <p>
            We craft customized email marketing strategies that deliver
            measurable results. From designing engaging email campaigns
            and managing subscriber lists to creating targeted content
            and optimizing performance, we help our business stand out
            and scale in today’s competitive landscape.
          </p>

          {/* CONTACT PAGE BUTTON */}
          <Link to="/contact" className="email-hero-button">
            Request Your Free Audit
          </Link>
        </div>

        {/* RIGHT IMAGE */}
        {/* Labels are already included in the PNG, so no extra labels here */}
        <div className="email-hero-visual">
          <img
            src={emailHero}
            alt="Email marketing specialist"
            className="email-main-image"
          />
        </div>

      </div>

      <style>{`
        /* =================================
           MAIN SECTION
        ================================= */

        .email-hero {
          width: 100%;
          background: #000;
          color: #fff;
          overflow: hidden;
          box-sizing: border-box;
        }

        .email-hero-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 155px 65px 35px;

          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 35px;

          box-sizing: border-box;
        }

        /* =================================
           LEFT CONTENT
        ================================= */

        .email-hero-content {
          width: 100%;
          position: relative;
          z-index: 2;
        }

        .email-hero-content h1 {
          margin: 0 0 12px;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 46px;
          line-height: 1.3;
          font-weight: 400;
          letter-spacing: -0.5px;

          color: #fff;
        }

        .email-hero-content h1 span {
          color: #9277ce;
        }

        .email-hero-content p {
          max-width: 620px;
          margin: 0;

          color: #777;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* =================================
           CONTACT BUTTON
        ================================= */

        .email-hero-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          margin-top: 60px;
          padding: 13px 19px;

          border-radius: 40px;

          background: linear-gradient(
            110deg,
            #5730cb,
            #a28ad0
          );

          color: #fff;
          text-decoration: none;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 19px;
          font-weight: 400;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .email-hero-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(126, 87, 220, 0.3);
        }

        /* =================================
           RIGHT IMAGE
        ================================= */

        .email-hero-visual {
          width: 100%;
          min-height: 410px;

          position: relative;

          display: flex;
          align-items: center;
          justify-content: center;
        }

        .email-main-image {
          display: block;

          width: 100%;
          max-width: 480px;
          height: 410px;

          object-fit: contain;
          object-position: center;

          position: relative;
          z-index: 1;
        }

        /* =================================
           LAPTOP
        ================================= */

        @media (max-width: 1200px) {
          .email-hero-container {
            padding: 145px 45px 35px;
            gap: 20px;
          }

          .email-hero-content h1 {
            font-size: 40px;
          }

          .email-hero-content p {
            font-size: 16px;
          }

          .email-hero-visual {
            min-height: 380px;
          }

          .email-main-image {
            max-width: 440px;
            height: 380px;
          }
        }

        /* =================================
           TABLET
        ================================= */

        @media (max-width: 900px) {
          .email-hero-container {
            padding: 130px 35px 35px;
            grid-template-columns: 1fr 0.9fr;
            gap: 15px;
          }

          .email-hero-content h1 {
            font-size: 34px;
            line-height: 1.25;
          }

          .email-hero-content p {
            font-size: 15px;
            line-height: 1.5;
          }

          .email-hero-button {
            margin-top: 35px;
            font-size: 16px;
          }

          .email-hero-visual {
            min-height: 340px;
          }

          .email-main-image {
            height: 340px;
          }
        }

        /* =================================
           MOBILE
        ================================= */

        @media (max-width: 650px) {
          .email-hero-container {
            padding: 115px 20px 30px;

            grid-template-columns: 1fr;
            gap: 20px;
          }

          .email-hero-content {
            width: 100%;
          }

          .email-hero-content h1 {
            font-size: 32px;
            line-height: 1.22;
            margin-bottom: 14px;
          }

          .email-hero-content p {
            max-width: 100%;
            font-size: 14px;
            line-height: 1.55;
          }

          .email-hero-button {
            margin-top: 28px;
            padding: 12px 17px;
            font-size: 16px;
          }

          .email-hero-visual {
            width: 100%;
            min-height: 320px;
            margin: 0 auto;
          }

          .email-main-image {
            width: 100%;
            max-width: 380px;
            height: 320px;
          }
        }

        /* =================================
           SMALL MOBILE
        ================================= */

        @media (max-width: 380px) {
          .email-hero-container {
            padding: 110px 16px 25px;
          }

          .email-hero-content h1 {
            font-size: 28px;
          }

          .email-hero-content p {
            font-size: 13px;
          }

          .email-hero-visual {
            min-height: 280px;
          }

          .email-main-image {
            height: 280px;
          }

          .email-hero-button {
            font-size: 15px;
          }
        }

      `}</style>
    </section>
  );
}

export default EmailMarketingHero;
