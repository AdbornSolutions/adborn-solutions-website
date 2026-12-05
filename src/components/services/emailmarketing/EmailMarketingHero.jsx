
import { Link } from "react-router-dom";
import emailHero from "../../../assets/images/services/email-marketing-hero.png";

function EmailMarketingHero() {
  return (
    <section className="email-hero">
      <div className="email-hero-container">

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

          <Link to="/contact" className="email-hero-button">
            Request Your Free Audit
          </Link>
        </div>

        <div className="email-hero-visual">
          <img
            src={emailHero}
            alt="Email marketing specialist"
          />

          <div className="email-floating-label email-label-one">
            E-Mail Warm-up
          </div>

          <div className="email-floating-label email-label-two">
            Google
          </div>

          <div className="email-floating-label email-label-three">
            E-Mail
          </div>
        </div>

      </div>

      <style>{`
        .email-hero {
          width: 100%;
          background: #000;
          color: #fff;
          overflow: hidden;
        }

        .email-hero-container {
          max-width: 1440px;
          margin: auto;
          padding: 155px 65px 35px;
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          align-items: center;
          gap: 35px;
          box-sizing: border-box;
        }

        .email-hero-content h1 {
          margin: 0 0 12px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 46px;
          line-height: 1.3;
          font-weight: 400;
          color: #fff;
        }

        .email-hero-content h1 span {
          color: #9277ce;
        }

        .email-hero-content p {
          max-width: 620px;
          margin: 0;
          color: #777;
          font: 17px/1.55 Arial, sans-serif;
        }

        .email-hero-button {
          display: inline-flex;
          margin-top: 60px;
          padding: 13px 19px;
          border-radius: 40px;
          background: linear-gradient(110deg, #5730cb, #a28ad0);
          color: #fff;
          text-decoration: none;
          font: 19px Arial, sans-serif;
          transition: transform .3s ease;
        }

        .email-hero-button:hover {
          transform: translateY(-4px);
        }

        .email-hero-visual {
          position: relative;
          min-height: 410px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .email-hero-visual img {
          width: 100%;
          max-width: 440px;
          height: 410px;
          object-fit: contain;
          display: block;
        }

        .email-floating-label {
          position: absolute;
          z-index: 2;
          padding: 10px 20px;
          border-radius: 30px;
          background: #bd7950;
          color: #fff;
          font: 15px Arial, sans-serif;
          white-space: nowrap;
        }

        .email-label-one {
          top: 35%;
          left: -5%;
        }

        .email-label-two {
          top: 23%;
          right: 3%;
        }

        .email-label-three {
          bottom: 18%;
          right: 0;
        }

        @media(max-width: 1024px) {
          .email-hero-container {
            padding: 145px 35px 35px;
          }

          .email-hero-content h1 {
            font-size: 36px;
          }

          .email-hero-content p {
            font-size: 15px;
          }
        }

        @media(max-width: 650px) {
          .email-hero-container {
            padding: 115px 20px 30px;
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .email-hero-content h1 {
            font-size: 32px;
          }

          .email-hero-content p {
            font-size: 14px;
          }

          .email-hero-button {
            margin-top: 28px;
            font-size: 16px;
          }

          .email-hero-visual {
            min-height: 320px;
          }

          .email-hero-visual img {
            max-width: 340px;
            height: 320px;
          }

          .email-label-one {
            left: 0;
          }

          .email-floating-label {
            font-size: 12px;
            padding: 8px 13px;
          }
        }

        @media(max-width: 380px) {
          .email-hero-content h1 {
            font-size: 28px;
          }

          .email-hero-visual {
            min-height: 280px;
          }

          .email-hero-visual img {
            height: 280px;
          }
        }
      `}</style>
    </section>
  );
}

export default EmailMarketingHero;
