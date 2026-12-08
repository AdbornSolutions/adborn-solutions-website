
import { Link } from "react-router-dom";
import videoEditingImage from "../../../assets/images/services/video-editing-hero.png";

function VideoEditingHero() {
  return (
    <section className="video-editing-hero">
      <div className="video-editing-container">

        {/* LEFT CONTENT */}
        <div className="video-editing-content">

          <h1>
            <span className="video-editing-highlight">
              Ignite Your Brand with
            </span>

            <span className="video-editing-title">
              Our Professional Video Editing Services
            </span>
          </h1>

          <p>
            Creative storytelling, seamless editing, and results-driven
            visuals — that’s how we make your videos perform.
          </p>

          {/* CONTACT PAGE BUTTON */}
          <Link
            to="/contact"
            className="video-editing-cta"
          >
            Get a Free Consultation
          </Link>

        </div>

        {/* RIGHT IMAGE */}
        {/* Labels are included in the original image */}
        <div className="video-editing-visual">

          <img
            src={videoEditingImage}
            alt="Professional video editing illustration"
            className="video-editing-image"
          />

        </div>

      </div>

      <style>{`

        /* =================================
           MAIN SECTION
        ================================= */

        .video-editing-hero {
          width: 100%;
          min-height: 610px;

          background: #000000;
          color: #ffffff;

          display: flex;
          align-items: center;

          overflow: hidden;
          box-sizing: border-box;
        }

        .video-editing-container {
          width: 100%;
          max-width: 1440px;

          margin: 0 auto;
          padding: 125px 65px 65px;

          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 35px;

          box-sizing: border-box;
        }

        /* =================================
           LEFT CONTENT
        ================================= */

        .video-editing-content {
          width: 100%;
          max-width: 700px;
          position: relative;
          z-index: 2;
        }

        .video-editing-content h1 {
          margin: 0 0 20px;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 48px;
          line-height: 1.42;
          font-weight: 400;
        }

        .video-editing-highlight {
          display: block;
          color: #9278cf;
        }

        .video-editing-title {
          display: block;
          color: #ffffff;
        }

        .video-editing-content p {
          max-width: 650px;
          margin: 0 0 28px;

          color: #666666;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.65;
        }

        /* =================================
           CTA BUTTON
        ================================= */

        .video-editing-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          min-height: 53px;
          padding: 0 27px;

          border-radius: 50px;

          background: linear-gradient(
            110deg,
            #5830c9,
            #9a7bd1
          );

          color: #ffffff;
          text-decoration: none;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 20px;
          font-weight: 400;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .video-editing-cta:hover {
          transform: translateY(-3px);

          box-shadow:
            0 8px 25px rgba(125, 85, 220, 0.3);
        }

        /* =================================
           RIGHT IMAGE
        ================================= */

        .video-editing-visual {
          position: relative;

          width: 100%;
          min-height: 410px;

          display: flex;
          align-items: center;
          justify-content: center;
        }

        .video-editing-image {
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

          .video-editing-container {
            padding: 145px 45px 50px;
            gap: 20px;
          }

          .video-editing-content h1 {
            font-size: 40px;
          }

          .video-editing-content p {
            font-size: 16px;
          }

          .video-editing-visual {
            min-height: 380px;
          }

          .video-editing-image {
            max-width: 440px;
            height: 380px;
          }

        }

        /* =================================
           TABLET
        ================================= */

        @media (max-width: 1024px) {

          .video-editing-container {
            padding: 125px 35px 60px;

            grid-template-columns: 1fr 0.9fr;
            gap: 20px;
          }

          .video-editing-content h1 {
            font-size: 36px;
            line-height: 1.3;
          }

          .video-editing-content p {
            font-size: 15px;
          }

          .video-editing-cta {
            min-height: 48px;
            padding: 0 22px;
            font-size: 17px;
          }

          .video-editing-visual {
            min-height: 340px;
          }

          .video-editing-image {
            height: 340px;
          }

        }

        /* =================================
           MOBILE
        ================================= */

        @media (max-width: 700px) {

          .video-editing-hero {
            min-height: auto;
          }

          .video-editing-container {
            padding: 115px 22px 55px;

            grid-template-columns: 1fr;
            gap: 25px;
          }

          .video-editing-content {
            max-width: 100%;
          }

          .video-editing-content h1 {
            font-size: 34px;
            line-height: 1.3;
          }

          .video-editing-content p {
            font-size: 15px;
            line-height: 1.6;
          }

          .video-editing-cta {
            min-height: 48px;
            padding: 0 22px;
            font-size: 16px;
          }

          .video-editing-visual {
            width: 100%;
            min-height: 330px;
            max-width: 500px;
            margin: 0 auto;
          }

          .video-editing-image {
            width: 100%;
            max-width: 420px;
            height: 330px;
          }

        }

        /* =================================
           SMALL MOBILE
        ================================= */

        @media (max-width: 400px) {

          .video-editing-container {
            padding-left: 18px;
            padding-right: 18px;
          }

          .video-editing-content h1 {
            font-size: 30px;
          }

          .video-editing-content p {
            font-size: 14px;
          }

          .video-editing-visual {
            min-height: 280px;
          }

          .video-editing-image {
            height: 280px;
          }

          .video-editing-cta {
            font-size: 15px;
          }

        }

      `}</style>

    </section>
  );
}

export default VideoEditingHero;
