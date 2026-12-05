
import { Link } from "react-router-dom";
import mobileAppHero from "../../../assets/images/services/mobile-app-hero.png";

function MobileAppHero() {
  return (
    <>
      <section className="mobile-app-hero">
        <div className="mobile-app-container">

          {/* LEFT CONTENT */}
          <div className="mobile-app-content">
            <h1>
              <span>Next-Gen Mobile</span>
              <br />
              Innovation
            </h1>

            <p>
              At Adborn Solutions, we craft high-performance mobile apps
              that drive growth and engagement worldwide.
            </p>

            <Link to="/contact" className="mobile-app-cta">
              Unlock Your Free Audit
            </Link>
          </div>

          {/* RIGHT IMAGE AND TECHNOLOGY LABELS */}
          <div className="mobile-app-visual">

            <img
              src={mobileAppHero}
              alt="Mobile app development illustration"
              className="mobile-app-main-image"
            />

            <span className="mobile-tech-label mobile-java">
              Java
            </span>

            <span className="mobile-tech-label mobile-kotlin">
              Kotlin
            </span>

            <span className="mobile-tech-label mobile-swift">
              Swift
            </span>

            <span className="mobile-tech-label mobile-flutter">
              flutter
            </span>

          </div>
        </div>
      </section>

      <style>{`
        /* MAIN HERO SECTION */
        .mobile-app-hero {
          width: 100%;
          min-height: 590px;
          padding: 85px 4.5% 65px;
          background: #000;
          color: #fff;
          display: flex;
          align-items: center;
          box-sizing: border-box;
          overflow: hidden;
        }

        .mobile-app-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 30px;
        }

        /* LEFT CONTENT */
        .mobile-app-content {
          width: 100%;
          max-width: 690px;
        }

        .mobile-app-content h1 {
          margin: 0 0 12px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(38px, 3.2vw, 46px);
          font-weight: 400;
          line-height: 1.35;
        }

        .mobile-app-content h1 span {
          color: #9271d2;
        }

        .mobile-app-content p {
          max-width: 680px;
          margin: 0;
          color: #777;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.7;
          font-weight: 400;
        }

        /* CONTACT BUTTON */
        .mobile-app-cta {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          min-width: 263px;
          min-height: 54px;
          padding: 14px 25px;
          margin-top: 100px;
          border-radius: 50px;
          background: linear-gradient(110deg, #9271c8, #5634d5);
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 19px;
          font-weight: 500;
          text-decoration: none;
          box-sizing: border-box;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .mobile-app-cta:hover {
          color: #fff;
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(112, 75, 220, 0.35);
        }

        /* RIGHT VISUAL */
        .mobile-app-visual {
          position: relative;
          width: 100%;
          max-width: 560px;
          height: 430px;
          margin: 0 auto;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .mobile-app-main-image {
          position: relative;
          z-index: 1;
          display: block;
          width: 100%;
          max-width: 430px;
          height: 400px;
          object-fit: contain;
        }

        /* TECHNOLOGY LABELS */
        .mobile-tech-label {
          position: absolute;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 112px;
          height: 56px;
          padding: 0 22px;
          border-radius: 30px;
          background: #bd7046;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          font-weight: 400;
          white-space: nowrap;
          box-sizing: border-box;
        }

        .mobile-java {
          top: 0;
          left: 5%;
        }

        .mobile-kotlin {
          top: 1%;
          right: 1%;
        }

        .mobile-swift {
          bottom: 17%;
          left: 0;
        }

        .mobile-flutter {
          bottom: 0;
          right: 7%;
        }

        /* LAPTOP / TABLET */
        @media (max-width: 1000px) {
          .mobile-app-hero {
            min-height: auto;
            padding: 90px 5% 65px;
          }

          .mobile-app-container {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .mobile-app-content {
            max-width: 750px;
          }

          .mobile-app-cta {
            margin-top: 30px;
          }

          .mobile-app-visual {
            max-width: 530px;
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .mobile-app-hero {
            padding: 85px 6% 50px;
          }

          .mobile-app-content h1 {
            font-size: 34px;
            line-height: 1.3;
          }

          .mobile-app-content h1 br {
            display: block;
          }

          .mobile-app-content p {
            font-size: 14px;
            line-height: 1.7;
          }

          .mobile-app-cta {
            min-width: 220px;
            min-height: 48px;
            margin-top: 28px;
            font-size: 16px;
          }

          .mobile-app-visual {
            height: 340px;
            max-width: 380px;
          }

          .mobile-app-main-image {
            max-width: 320px;
            height: 300px;
          }

          .mobile-tech-label {
            min-width: 82px;
            height: 39px;
            padding: 0 14px;
            font-size: 14px;
          }

          .mobile-java {
            left: 0;
          }

          .mobile-kotlin {
            right: 0;
          }

          .mobile-swift {
            bottom: 15%;
          }

          .mobile-flutter {
            bottom: 0;
          }
        }
      `}</style>
    </>
  );
}

export default MobileAppHero;
