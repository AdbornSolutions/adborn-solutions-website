

import artiLogo from "../../assets/images/arti-white.png";
import keautyLogo from "../../assets/images/k-beauty-white.png";
import chandrikaLogo from "../../assets/images/chandrika-white.png";
import hackersLogo from "../../assets/images/hackers-white.png";
import humthreadsLogo from "../../assets/images/humthreads-white.png";
import supremeLogo from "../../assets/images/supreme-decore-white.png";
import vastuvanLogo from "../../assets/images/vastuvan-white.png";
import bansalLogo from "../../assets/images/bansal-classes-white.png";

// Marketing Guide Image
import guideImage from "../../assets/images/marketing-growth-guide.jpg";

// Marketing Guide PDF
import marketingGuidePDF from "../../assets/downloads/marketing-growth-guide.pdf";

function MarketingGuide() {
  const logos = [
    {
      name: "Arti Agencies",
      image: artiLogo,
    },
    {
      name: "Bansal Classes",
      image: bansalLogo,
    },
    {
      name: "Chandrika Ceramics",
      image: chandrikaLogo,
    },
    {
      name: "HSS Hackers",
      image: hackersLogo,
    },
    {
      name: "Hum Threads",
      image: humthreadsLogo,
    },
    {
      name: "The Supreme Decor",
      image: supremeLogo,
    },
    {
      name: "Vastuvann",
      image: vastuvanLogo,
    },
    {
      name: "Keauty Beauty",
      image: keautyLogo,
    },
  ];

  // Duplicate logos for seamless infinite scrolling
  const scrollingLogos = [...logos, ...logos];

  return (
    <section className="marketing-guide-section">

      {/* =========================
          AUTO SCROLLING LOGOS
      ========================= */}
      <div className="logo-slider">
        <div className="logo-track">
          {scrollingLogos.map((logo, index) => (
            <div className="logo-item" key={`${logo.name}-${index}`}>
              <img src={logo.image} alt={logo.name} />
            </div>
          ))}
        </div>
      </div>

      {/* =========================
          MARKETING GUIDE BANNER
          DESIGN KEPT EXACTLY SAME
      ========================= */}
      <div className="guide-container">

        <div className="guide-content">

          {/* Left Content */}
          <div className="guide-text">
            <h2>
              Unlock 2026: The Ultimate
              <br />
              Marketing Growth Guide
            </h2>

            <div className="guide-actions">

              <a href="#guide" className="guide-link">
                Get the Guide
              </a>

              {/* PDF DOWNLOAD */}
              <a
                href={marketingGuidePDF}
                download="marketing-growth-guide.pdf"
                className="download-btn"
              >
                DOWNLOAD FOR FREE!
              </a>

            </div>
          </div>

          {/* Right Guide Image */}
          <div className="guide-image-wrapper">
            <img
              src={guideImage}
              alt="Marketing Growth Guide"
              className="guide-image"
            />
          </div>

        </div>

      </div>

      <style>{`

        /* ==========================================
           MAIN SECTION
        ========================================== */

        .marketing-guide-section {
          width: 100%;
          background: #000;
          padding: 0 0 70px;
          overflow: hidden;
        }


        /* ==========================================
           LOGO AUTO SCROLLER
        ========================================== */

        .logo-slider {
          width: 100%;
          overflow: hidden;
          position: relative;
          padding: 20px 0 80px;
        }

        .logo-track {
          display: flex;
          align-items: center;
          width: max-content;

          animation: logoScroll 30s linear infinite;

          will-change: transform;
        }

        .logo-item {
          width: 170px;
          height: 85px;

          flex: 0 0 170px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-right: 35px;
        }

        .logo-item img {
          display: block;

          width: auto;
          height: auto;

          max-width: 145px;
          max-height: 75px;

          object-fit: contain;
        }

        /* Infinite scrolling */
        @keyframes logoScroll {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }


        /* ==========================================
           GUIDE CONTAINER
        ========================================== */

        .guide-container {
          width: calc(100% - 130px);
          max-width: 1255px;

          margin: 0 auto;

          background: linear-gradient(
            110deg,
            #34258e 0%,
            #304de0 48%,
            #258cf0 100%
          );

          border-radius: 48px;

          min-height: 420px;

          position: relative;
          overflow: hidden;

          box-shadow:
            0 0 35px rgba(50, 80, 255, 0.18);
        }


        /* ==========================================
           CONTENT
        ========================================== */

        .guide-content {
          width: 100%;
          height: 100%;
          min-height: 420px;

          display: flex;
          align-items: center;

          position: relative;
        }


        /* ==========================================
           LEFT TEXT
        ========================================== */

        .guide-text {
          width: 53%;
          padding-left: 60px;

          position: relative;
          z-index: 2;
        }

        .guide-text h2 {
          margin: 0;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 40px;
          font-weight: 700;

          line-height: 1.18;

          letter-spacing: -0.5px;
        }


        /* ==========================================
           BUTTONS
        ========================================== */

        .guide-actions {
          display: flex;
          align-items: center;

          gap: 12px;

          margin-top: 32px;
        }

        .guide-link {
          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 18px;
          font-weight: 500;

          text-decoration: none;

          padding-bottom: 5px;

          border-bottom: 2px solid #fff;
        }

        .download-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          min-height: 55px;

          padding: 0 24px;

          border-radius: 30px;

          border: 1px solid rgba(255, 255, 255, 0.75);

          background:
            linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.45),
              rgba(255, 255, 255, 0.15)
            );

          box-shadow:
            inset 0 0 12px rgba(255, 255, 255, 0.35),
            0 0 15px rgba(255, 255, 255, 0.15);

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 17px;
          font-weight: 700;

          text-decoration: none;

          white-space: nowrap;

          cursor: pointer;
        }


        /* ==========================================
           GUIDE IMAGE
        ========================================== */

        .guide-image-wrapper {
          width: 47%;
          height: 100%;

          display: flex;
          align-items: center;
          justify-content: center;

          position: relative;
          z-index: 1;
        }

        .guide-image {
          width: 100%;
          max-width: 590px;

          height: auto;

          object-fit: contain;

          display: block;

          transform: rotate(-8deg);

          margin-left: -25px;

          filter:
            drop-shadow(0 18px 20px rgba(0, 0, 0, 0.25));
        }


        /* ==========================================
           TABLET
        ========================================== */

        @media (max-width: 900px) {

          .logo-slider {
            padding-bottom: 60px;
          }

          .logo-item {
            width: 145px;
            flex-basis: 145px;
            margin-right: 25px;
          }

          .logo-item img {
            max-width: 125px;
            max-height: 65px;
          }

          .guide-container {
            width: calc(100% - 70px);
            border-radius: 38px;
          }

          .guide-text {
            padding-left: 40px;
          }

          .guide-text h2 {
            font-size: 32px;
          }

          .download-btn {
            font-size: 14px;
            padding: 0 18px;
          }
        }


        /* ==========================================
           MOBILE
        ========================================== */

        @media (max-width: 600px) {

          .marketing-guide-section {
            padding-bottom: 50px;
          }

          .logo-slider {
            padding: 10px 0 45px;
          }

          .logo-track {
            animation-duration: 24s;
          }

          .logo-item {
            width: 120px;
            height: 65px;

            flex-basis: 120px;

            margin-right: 20px;
          }

          .logo-item img {
            max-width: 105px;
            max-height: 55px;
          }

          .guide-container {
            width: calc(100% - 30px);

            min-height: auto;

            border-radius: 28px;
          }

          .guide-content {
            min-height: auto;

            flex-direction: column;

            padding: 40px 20px 30px;
          }

          .guide-text {
            width: 100%;
            padding-left: 0;

            text-align: center;
          }

          .guide-text h2 {
            font-size: 28px;
            line-height: 1.2;
          }

          .guide-actions {
            justify-content: center;

            flex-wrap: wrap;

            margin-top: 25px;
          }

          .guide-link {
            font-size: 16px;
          }

          .download-btn {
            min-height: 48px;
            font-size: 13px;
          }

          .guide-image-wrapper {
            width: 100%;
            margin-top: 25px;
          }

          .guide-image {
            width: 100%;
            margin-left: 0;
          }
        }

      `}</style>
    </section>
  );
}

export default MarketingGuide;