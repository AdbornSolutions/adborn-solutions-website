
import { Link } from "react-router-dom";
import b2bPuzzleImage from "../../../assets/images/industries/b2b-hero.png";

function B2BHero() {
  return (
    <section className="b2b-hero">
      <div className="b2b-hero-container">

        {/* LEFT CONTENT */}
        <div className="b2b-hero-content">
          <h1>
            Empower Your B2B Brand
            <span>Maximize Your Revenue.</span>
          </h1>

          <p className="b2b-hero-description">
            Collaborate with the Premier B2B Marketing Agency,
            <br className="b2b-desktop-break" />
            Trusted by Indian Brands That Demand Excellence.
          </p>

          <div className="b2b-hero-action">
            <Link to="/contact" className="b2b-hero-button">
              Book Your Demo Today
            </Link>

            <p>
              Join the leading B2B agency to elevate
              <br className="b2b-desktop-break" />
              and scale your brand like our own.
            </p>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="b2b-hero-visual">
          <img
            src={b2bPuzzleImage}
            alt="Purple puzzle pieces representing B2B business partnership"
          />
        </div>

      </div>

      <style>{`
        /* MAIN HERO */
.b2b-hero {
  position: relative;
  width: 100%;
  min-height: 560px;
  padding: 110px 0 65px;
  background: #000000;
  color: #ffffff;
  overflow: hidden;
  box-sizing: border-box;
}

        .b2b-hero-container {
          width: 100%;
          max-width: 1300px;
          min-height: 390px;
          margin: 0 auto;
          padding: 0 65px;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 35px;
          box-sizing: border-box;
        }

        /* LEFT CONTENT */

        .b2b-hero-content {
          width: 100%;
          position: relative;
          z-index: 2;
        }

        .b2b-hero-content h1 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 49px;
          line-height: 1.5;
          font-weight: 400;
          letter-spacing: -0.7px;
        }

        .b2b-hero-content h1 span {
          display: block;
          margin-top: 5px;
          background: linear-gradient(
            90deg,
            #a58adf 0%,
            #7250bd 55%,
            #a78bdc 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* DESCRIPTION */

        .b2b-hero-description {
          margin: 25px 0 42px 5px;
          color: #777777;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          line-height: 1.75;
          font-weight: 400;
        }

        /* BUTTON AND SUPPORTING TEXT */

        .b2b-hero-action {
          display: flex;
          align-items: center;
          gap: 22px;
          flex-wrap: wrap;
        }

        .b2b-hero-button {
          min-width: 300px;
          min-height: 57px;
          padding: 0 25px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 40px;
          background: linear-gradient(
            105deg,
            #5733c8 0%,
            #9276c9 100%
          );
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 21px;
          font-weight: 400;
          text-decoration: none;
          white-space: nowrap;
          box-sizing: border-box;
          transition: all 0.3s ease;
        }

        .b2b-hero-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 28px rgba(123, 73, 220, 0.4);
        }

        .b2b-hero-action p {
          margin: 0;
          color: #777777;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 18px;
          line-height: 1.65;
          font-weight: 400;
        }

        /* RIGHT IMAGE */

        .b2b-hero-visual {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .b2b-hero-visual img {
          display: block;
          width: 100%;
          max-width: 430px;
          height: 370px;
          object-fit: contain;
          object-position: center;
          filter: drop-shadow(
            0 12px 28px rgba(124, 0, 255, 0.16)
          );
          animation: b2bPuzzleFloat 4s ease-in-out infinite;
        }

        /* IMAGE ANIMATION */

        @keyframes b2bPuzzleFloat {
          0%, 100% {
            transform: translateY(0) scale(1);
          }

          50% {
            transform: translateY(-9px) scale(1.025);
          }
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .b2b-hero {
            padding: 60px 0 55px;
          }

          .b2b-hero-container {
            padding: 0 40px;
            grid-template-columns: 1.1fr 0.9fr;
            gap: 15px;
          }

          .b2b-hero-content h1 {
            font-size: 40px;
            line-height: 1.4;
          }

          .b2b-hero-description {
            font-size: 19px;
          }

          .b2b-hero-button {
            min-width: 250px;
            font-size: 18px;
          }

          .b2b-hero-action p {
            font-size: 15px;
          }

          .b2b-hero-visual img {
            height: 320px;
          }
        }

        /* MOBILE */

        @media (max-width: 700px) {
          .b2b-hero {
            min-height: auto;
            padding: 80px 0 55px;
          }

          .b2b-hero-container {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
            padding: 0 25px;
            min-height: auto;
          }

          .b2b-hero-content h1 {
            font-size: clamp(32px, 8vw, 40px);
            line-height: 1.3;
          }

          .b2b-hero-description {
            margin: 22px 0 28px;
            font-size: 17px;
            line-height: 1.65;
          }

          .b2b-desktop-break {
            display: none;
          }

          .b2b-hero-action {
            align-items: flex-start;
            flex-direction: column;
            gap: 14px;
          }

          .b2b-hero-button {
            min-width: 245px;
            min-height: 52px;
            font-size: 17px;
          }

          .b2b-hero-action p {
            font-size: 15px;
          }

          .b2b-hero-visual {
            width: 100%;
            margin-top: 5px;
          }

          .b2b-hero-visual img {
            width: 100%;
            max-width: 350px;
            height: 270px;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 400px) {
          .b2b-hero-container {
            padding: 0 20px;
          }

          .b2b-hero-content h1 {
            font-size: 31px;
          }

          .b2b-hero-description {
            font-size: 16px;
          }

          .b2b-hero-visual img {
            height: 230px;
          }
        }

        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {
          .b2b-hero-visual img {
            animation: none;
          }
        }

      `}</style>
    </section>
  );
}

export default B2BHero;
