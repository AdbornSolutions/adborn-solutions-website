
import artiLogo from "../../assets/images/adbornbgremovelogo.png";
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
    { name: "Arti Agencies", image: artiLogo },
    { name: "Bansal Classes", image: bansalLogo },
    { name: "Chandrika Ceramics", image: chandrikaLogo },
    { name: "HSS Hackers", image: hackersLogo },
    { name: "Hum Threads", image: humthreadsLogo },
    { name: "The Supreme Decor", image: supremeLogo },
    { name: "Vastuvann", image: vastuvanLogo },
    { name: "Keauty Beauty", image: keautyLogo },
  ];

  const scrollingLogos = [...logos, ...logos];

  return (
    <section className="marketing-guide-section">

      {/* LOGO AUTO SCROLLER */}
      <div className="logo-slider">
        <div className="logo-track">
          {scrollingLogos.map((logo, index) => (
            <div className="logo-item" key={`${logo.name}-${index}`}>
              <img src={logo.image} alt={logo.name} />
            </div>
          ))}
        </div>
      </div>

      {/* MARKETING GUIDE BANNER */}
      <div className="guide-container">

        <div className="guide-content">

          {/* LEFT CONTENT */}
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

              <a
                href={marketingGuidePDF}
                download="marketing-growth-guide.pdf"
                className="download-btn"
              >
                DOWNLOAD FOR FREE!
              </a>

            </div>
          </div>

          {/* RIGHT BOOK IMAGE */}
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
          box-sizing: border-box;
        }

        /* ==========================================
           LOGO SLIDER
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

          /* LOGO HOVER ZOOM */
          transform: scale(1);
          transform-origin: center;
          transition: transform 0.3s ease;
        }

        .logo-item:hover img {
          transform: scale(1.15);
        }

        @keyframes logoScroll {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        /* ==========================================
           GUIDE BANNER
        ========================================== */

        .guide-container {
          width: calc(100% - 130px);
          max-width: 1255px;

          min-height: 355px;
          margin: 0 auto;

          position: relative;
          overflow: hidden;

          border-radius: 48px;
          border: 1px solid rgba(255, 255, 255, 0.12);

          background: linear-gradient(
            110deg,
            #34258e 0%,
            #304de0 48%,
            #258cf0 100%
          );

          box-shadow:
            0 0 35px rgba(50, 80, 255, 0.18);
        }

        /* ==========================================
           BANNER CONTENT
        ========================================== */

        .guide-content {
          width: 100%;
          min-height: 355px;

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
          z-index: 3;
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
          margin-top: 28px;
        }

        .guide-link {
          color: #fff;

          font-family: Arial, Helvetica, sans-serif;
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

          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.45),
            rgba(255, 255, 255, 0.15)
          );

          box-shadow:
            inset 0 0 12px rgba(255, 255, 255, 0.35),
            0 0 15px rgba(255, 255, 255, 0.15);

          color: #fff;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          font-weight: 700;

          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
        }

        /* ==========================================
           BOOK IMAGE - DESKTOP
        ========================================== */

        .guide-image-wrapper {
          position: absolute;

          top: 0;
          right: 0;

          width: 47%;
          height: 100%;

          display: flex;
          align-items: stretch;
          justify-content: stretch;

          z-index: 2;
          overflow: hidden;
        }

        .guide-image {
          display: block;

          width: 100%;
          height: 100%;
          max-width: none;
          max-height: none;

          object-fit: cover;
          object-position: center;

          transform: none;
          margin: 0;

          filter: none;

          transition: transform 0.35s ease;
        }

        .guide-image:hover {
          transform: scale(1.03);
        }

        /* ==========================================
           LAPTOP
        ========================================== */

        @media (max-width: 1100px) {

          .guide-container {
            width: calc(100% - 80px);
            min-height: 340px;
          }

          .guide-content {
            min-height: 340px;
          }

          .guide-text {
            padding-left: 40px;
          }

          .guide-text h2 {
            font-size: 34px;
          }

          .download-btn {
            font-size: 14px;
            padding: 0 18px;
          }

          .guide-image-wrapper {
            width: 47%;
          }

          .guide-image {
            width: 100%;
            height: 100%;
            max-width: none;
            max-height: none;
            object-fit: cover;
            margin: 0;
            transform: none;
          }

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
            width: calc(100% - 60px);
            min-height: 310px;
            border-radius: 38px;
          }

          .guide-content {
            min-height: 310px;
          }

          .guide-text {
            width: 52%;
            padding-left: 30px;
          }

          .guide-text h2 {
            font-size: 29px;
          }

          .guide-actions {
            gap: 10px;
            margin-top: 24px;
          }

          .guide-link {
            font-size: 15px;
          }

          .download-btn {
            min-height: 46px;
            padding: 0 14px;
            font-size: 12px;
          }

          .guide-image-wrapper {
            width: 48%;
          }

          .guide-image {
            width: 100%;
            height: 100%;
            max-width: none;
            max-height: none;
            object-fit: cover;
            object-position: center;
            margin: 0;
            transform: none;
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
            align-items: center;

            padding: 35px 20px 0;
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

          .guide-text h2 br {
            display: none;
          }

          .guide-actions {
            justify-content: center;
            flex-wrap: wrap;
            margin-top: 24px;
          }

          .guide-link {
            font-size: 16px;
          }

          .download-btn {
            min-height: 48px;
            font-size: 13px;
          }

          /* MOBILE BOOK IMAGE */

          .guide-image-wrapper {
            position: relative;

            top: auto;
            right: auto;

            width: calc(100% + 40px);
            height: auto;

            margin: 20px -20px 0;

            display: block;
            overflow: hidden;
          }

          .guide-image {
            display: block;
            width: 100%;
            max-width: none;

            height: auto;
            max-height: none;

            object-fit: cover;
            object-position: center;

            margin: 0;
            transform: none;
          }

          .guide-image:hover {
            transform: none;
          }

        }

        /* ==========================================
           SMALL MOBILE
        ========================================== */

        @media (max-width: 380px) {

          .guide-container {
            width: calc(100% - 24px);
            border-radius: 23px;
          }

          .guide-content {
            padding: 30px 15px 0;
          }

          .guide-text h2 {
            font-size: 25px;
          }

          .guide-actions {
            gap: 10px;
          }

          .download-btn {
            padding: 0 15px;
            font-size: 12px;
          }

          .guide-image-wrapper {
            width: calc(100% + 30px);
            margin: 16px -15px 0;
          }

          .guide-image {
            width: 100%;
          }

        }

        /* ==========================================
           REDUCED MOTION
        ========================================== */

        @media (prefers-reduced-motion: reduce) {

          .logo-track {
            animation: none;
          }

          .guide-image,
          .logo-item img {
            transition: none;
          }

          .logo-item:hover img {
            transform: none;
          }

        }

      `}</style>

    </section>
  );
}

export default MarketingGuide;
