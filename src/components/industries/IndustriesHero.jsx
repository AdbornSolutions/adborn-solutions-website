
import { Link } from "react-router-dom";

// Main AdBorn Logo
import mainLogo from "../../assets/images/industries/industriesmainlogo.png";

// Outer Orbit Icons
import u1 from "../../assets/images/industries/industriesu1.png";
import u3 from "../../assets/images/industries/industriesu3.png";
import u4 from "../../assets/images/industries/industriesu4.png";
import u5 from "../../assets/images/industries/industriesu5.png";
import u7 from "../../assets/images/industries/industriesu7.png";
import u9 from "../../assets/images/industries/industriesu9.png";
import u12 from "../../assets/images/industries/industriesu12.png";
import u15 from "../../assets/images/industries/industriesu15.png";
import u17 from "../../assets/images/industries/industriesu17.png";
import u18 from "../../assets/images/industries/industriesu18.png";

// Inner Industry Icons
import in1 from "../../assets/images/industries/industriesin1.png";
import in2 from "../../assets/images/industries/industriesin2.png";
import in3 from "../../assets/images/industries/industriesin3.png";
import in4 from "../../assets/images/industries/industriesin4.png";
import in5 from "../../assets/images/industries/industriesin5.png";
import in6 from "../../assets/images/industries/industriesin6.png";

function IndustriesHero() {
  const orbitIcons = [
    { image: u1, className: "orbit-u1" },
    { image: u3, className: "orbit-u3" },
    { image: u4, className: "orbit-u4" },
    { image: u5, className: "orbit-u5" },
    { image: u7, className: "orbit-u7" },
    { image: u9, className: "orbit-u9" },
    { image: u12, className: "orbit-u12" },
    { image: u15, className: "orbit-u15" },
    { image: u17, className: "orbit-u17" },
    { image: u18, className: "orbit-u18" },
    { image: in1, className: "orbit-in1" },
    { image: in2, className: "orbit-in2" },
    { image: in3, className: "orbit-in3" },
    { image: in4, className: "orbit-in4" },
    { image: in5, className: "orbit-in5" },
    { image: in6, className: "orbit-in6" },
  ];

  return (
    <section className="industries-hero">
      <div className="industries-hero-container">

        {/* LEFT CONTENT */}
        <div className="industries-hero-content">

          <h1>
            Elevated Subscription
            <br />
            Marketing for
            <br />
            <span>Every Industry</span>
          </h1>

          <p className="industries-hero-description">
            Our expertise empowers brands to stay ahead in a rapidly evolving
            digital landscape unlocking new opportunities, streamlining
            operations, and driving measurable impact across industries.
          </p>

          <div className="industries-hero-bottom">

            <Link to="/contact" className="industries-audit-button">
              Start Free Audit
            </Link>

            <p>
              Strategic Growth Marketing - Elevated Through
              Flexible Subscriptions.
            </p>

          </div>
        </div>

        {/* RIGHT ANIMATED GRAPHIC */}
        <div className="industries-graphic">

          {/* Background Glow */}
          <div className="industries-graphic-glow industries-glow-one" />
          <div className="industries-graphic-glow industries-glow-two" />

          {/* Orbit Icons */}
          <div className="industries-orbit">

            {orbitIcons.map((item, index) => (
              <div
                className={`industries-orbit-icon ${item.className}`}
                key={index}
              >
                <img src={item.image} alt="" />
              </div>
            ))}

          </div>

          {/* Center Logo */}
          <div className="industries-center-logo">
            <div className="industries-logo-ring" />
            <img src={mainLogo} alt="AdBorn Solutions" />
          </div>

          {/* Decorative Glow */}
          <div className="industries-graphic-highlight" />

        </div>

      </div>

      <style>{`

        /* ===============================
           MAIN HERO SECTION
        =============================== */

        .industries-hero {
          position: relative;
          width: 100%;
          min-height: 720px;
          padding: 110px 0 90px;
          background: #000;
          color: #fff;
          overflow: hidden;
          box-sizing: border-box;
        }

        .industries-hero-container {
          width: 100%;
          max-width: 1320px;
          min-height: 520px;
          margin: 0 auto;
          padding: 0 55px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 65px;
          box-sizing: border-box;
        }


        /* ===============================
           LEFT CONTENT
        =============================== */

        .industries-hero-content {
          width: 100%;
          max-width: 570px;
          position: relative;
          z-index: 2;
        }

        .industries-hero-content h1 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(42px, 4vw, 53px);
          line-height: 1.13;
          font-weight: 400;
          letter-spacing: -1.2px;
        }

        .industries-hero-content h1 span {
          background: linear-gradient(
            90deg,
            #bca7ff 0%,
            #9474e9 45%,
            #7650ce 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .industries-hero-description {
          max-width: 555px;
          margin: 22px 0 20px;
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.65;
        }

        .industries-hero-bottom {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .industries-audit-button {
          min-width: 182px;
          min-height: 49px;
          padding: 0 25px;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          border-radius: 30px;
          background: linear-gradient(
            110deg,
            #7445ed,
            #884df5,
            #a16aff
          );
          color: #fff;
          text-decoration: none;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          font-weight: 500;
          box-shadow: 0 5px 20px rgba(116, 69, 237, 0.2);
          transition: all 0.35s ease;
        }

        .industries-audit-button:hover {
          transform: translateY(-4px);
          box-shadow:
            0 10px 28px rgba(116, 69, 237, 0.5),
            0 0 18px rgba(150, 100, 255, 0.25);
        }

        .industries-hero-bottom p {
          max-width: 310px;
          margin: 0;
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.5;
        }


        /* ===============================
           RIGHT GRAPHIC CONTAINER
        =============================== */

        .industries-graphic {
          position: relative;
          width: min(100%, 490px);
          aspect-ratio: 1 / 1;
          margin: 0 auto;
          display: flex;
          justify-content: center;
          align-items: center;
          transform-origin: center;
          animation: premiumGraphicZoom 6s ease-in-out infinite;
          will-change: transform;
          isolation: isolate;
        }


        /* ===============================
           PREMIUM BACKGROUND GLOW
        =============================== */

        .industries-graphic-glow {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
          will-change: transform, opacity;
        }

        .industries-glow-one {
          width: 72%;
          height: 72%;
          background: radial-gradient(
            circle,
            rgba(118, 72, 255, 0.32) 0%,
            rgba(118, 72, 255, 0.13) 42%,
            transparent 75%
          );
          filter: blur(55px);
          animation: premiumGlow 5s ease-in-out infinite;
        }

        .industries-glow-two {
          width: 58%;
          height: 58%;
          background: radial-gradient(
            circle,
            rgba(0, 190, 220, 0.19) 0%,
            rgba(0, 190, 220, 0.06) 50%,
            transparent 75%
          );
          filter: blur(45px);
          animation: secondaryGlow 7s ease-in-out infinite;
        }

        .industries-graphic-highlight {
          position: absolute;
          width: 85%;
          height: 85%;
          border-radius: 50%;
          border: 1px solid rgba(153, 125, 255, 0.08);
          box-shadow:
            inset 0 0 45px rgba(114, 72, 255, 0.04),
            0 0 35px rgba(114, 72, 255, 0.05);
          pointer-events: none;
          z-index: 1;
        }


        /* ===============================
           ROTATING ORBIT
        =============================== */

        .industries-orbit {
          position: absolute;
          inset: 0;
          z-index: 2;
          animation: industriesOrbitRotate 32s linear infinite;
          will-change: transform;
        }

        .industries-orbit-icon {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: industriesIconCounterRotate 32s linear infinite;
          will-change: transform;
        }

        .industries-orbit-icon img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          filter:
            drop-shadow(0 0 7px rgba(65, 190, 220, 0.18))
            drop-shadow(0 5px 12px rgba(0, 0, 0, 0.3));
          transition:
            filter 0.4s ease,
            transform 0.4s ease;
        }

        .industries-orbit-icon:hover img {
          filter:
            drop-shadow(0 0 12px rgba(0, 220, 255, 0.45))
            drop-shadow(0 0 22px rgba(130, 80, 255, 0.3));
          transform: scale(1.12);
        }


        /* ===============================
           CENTER AD BORN LOGO
        =============================== */

        .industries-center-logo {
          position: absolute;
          z-index: 5;
          width: 23%;
          height: 23%;
          border-radius: 50%;
          overflow: hidden;
          background: #fff;
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow:
            0 0 15px rgba(255, 255, 255, 0.35),
            0 0 35px rgba(120, 75, 255, 0.35),
            0 0 65px rgba(0, 190, 220, 0.15);
          animation: centerLogoPulse 4s ease-in-out infinite;
        }

        .industries-center-logo img {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .industries-logo-ring {
          position: absolute;
          inset: -5px;
          border-radius: 50%;
          border: 2px solid rgba(139, 94, 255, 0.45);
          animation: logoRingPulse 3s ease-in-out infinite;
        }


        /* ===============================
           OUTER ICON POSITIONS
        =============================== */

        .orbit-u1 {
          width: 13%;
          height: 13%;
          top: 5%;
          left: 43.5%;
        }

        .orbit-u3 {
          width: 12%;
          height: 12%;
          top: 9%;
          left: 68%;
        }

        .orbit-u4 {
          width: 16%;
          height: 16%;
          top: 25%;
          left: 77%;
        }

        .orbit-u5 {
          width: 9%;
          height: 9%;
          top: 2%;
          left: 57%;
        }

        .orbit-u7 {
          width: 13%;
          height: 13%;
          top: 65%;
          left: 80%;
        }

        .orbit-u9 {
          width: 12%;
          height: 12%;
          top: 78%;
          left: 55%;
        }

        .orbit-u12 {
          width: 11%;
          height: 11%;
          top: 78%;
          left: 31%;
        }

        .orbit-u15 {
          width: 10%;
          height: 10%;
          top: 43%;
          left: 1%;
        }

        .orbit-u17 {
          width: 16%;
          height: 16%;
          top: 27%;
          left: 3%;
        }

        .orbit-u18 {
          width: 11%;
          height: 11%;
          top: 8%;
          left: 22%;
        }


        /* ===============================
           INNER INDUSTRY ICON POSITIONS
        =============================== */

        .orbit-in1 {
          width: 19%;
          height: 19%;
          top: 25%;
          left: 25%;
        }

        .orbit-in2 {
          width: 19%;
          height: 19%;
          top: 25%;
          left: 57%;
        }

        .orbit-in3 {
          width: 19%;
          height: 19%;
          top: 56%;
          left: 5%;
        }

        .orbit-in4 {
          width: 19%;
          height: 19%;
          top: 56%;
          left: 42%;
        }

        .orbit-in5 {
          width: 19%;
          height: 19%;
          top: 56%;
          left: 72%;
        }

        .orbit-in6 {
          width: 19%;
          height: 19%;
          top: 42%;
          left: 25%;
        }


        /* ===============================
           ANIMATIONS
        =============================== */

        @keyframes industriesOrbitRotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes industriesIconCounterRotate {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(-360deg);
          }
        }

        @keyframes premiumGraphicZoom {
          0%, 100% {
            transform: scale(0.96);
          }

          50% {
            transform: scale(1.045);
          }
        }

        @keyframes premiumGlow {
          0%, 100% {
            opacity: 0.5;
            transform: scale(0.88);
          }

          50% {
            opacity: 1;
            transform: scale(1.18);
          }
        }

        @keyframes secondaryGlow {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1.05);
          }

          50% {
            opacity: 0.9;
            transform: scale(0.85);
          }
        }

        @keyframes centerLogoPulse {
          0%, 100% {
            box-shadow:
              0 0 15px rgba(255, 255, 255, 0.25),
              0 0 30px rgba(120, 75, 255, 0.25),
              0 0 45px rgba(0, 190, 220, 0.1);
          }

          50% {
            box-shadow:
              0 0 22px rgba(255, 255, 255, 0.5),
              0 0 45px rgba(120, 75, 255, 0.5),
              0 0 75px rgba(0, 190, 220, 0.25);
          }
        }

        @keyframes logoRingPulse {
          0%, 100% {
            transform: scale(0.96);
            opacity: 0.35;
          }

          50% {
            transform: scale(1.08);
            opacity: 0.9;
          }
        }


        /* ===============================
           REDUCED MOTION
        =============================== */

        @media (prefers-reduced-motion: reduce) {
          .industries-graphic,
          .industries-graphic-glow,
          .industries-center-logo,
          .industries-logo-ring,
          .industries-orbit,
          .industries-orbit-icon {
            animation: none !important;
          }
        }


        /* ===============================
           TABLET RESPONSIVE
        =============================== */

        @media (max-width: 1000px) {
          .industries-hero {
            padding: 100px 0 75px;
          }

          .industries-hero-container {
            padding: 0 35px;
            gap: 25px;
          }

          .industries-hero-content h1 {
            font-size: 43px;
          }

          .industries-graphic {
            width: min(100%, 430px);
          }
        }


        /* ===============================
           MOBILE RESPONSIVE
        =============================== */

        @media (max-width: 760px) {
          .industries-hero {
            padding: 94px 0 65px;
          }

          .industries-hero-container {
            grid-template-columns: 1fr;
            gap: 55px;
            padding: 0 25px;
          }

          .industries-hero-content {
            max-width: 600px;
            margin: 0 auto;
          }

          .industries-hero-content h1 {
            font-size: clamp(37px, 8vw, 48px);
          }

          .industries-hero-description {
            font-size: 15px;
          }

          .industries-graphic {
            width: min(100%, 430px);
          }
        }


        /* ===============================
           SMALL MOBILE
        =============================== */

        @media (max-width: 480px) {
          .industries-hero {
            padding: 79px 0 60px;
          }

          .industries-hero-container {
            padding: 0 20px;
            gap: 45px;
          }

          .industries-hero-content h1 {
            font-size: 36px;
            letter-spacing: -0.7px;
          }

          .industries-hero-description {
            margin-top: 17px;
            font-size: 14px;
          }

          .industries-hero-bottom {
            align-items: flex-start;
            flex-direction: column;
          }

          .industries-hero-bottom p {
            font-size: 13px;
          }

          .industries-graphic {
            width: 100%;
          }
        }

      `}</style>
    </section>
  );
}

export default IndustriesHero;
