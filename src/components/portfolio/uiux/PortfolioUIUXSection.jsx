
import uiUxSlide from "../../../assets/images/about/portfolio/uiux-portfolio-slide.jpg";

function PortfolioUIUXSection() {
  return (
    <section className="uiux-portfolio-section">
      <div className="uiux-portfolio-container">

        {/* Heading */}
        <div className="uiux-heading">
          <h1>
            LAUNCH YOUR AGENCY
            <br />
            WITH UIUX DESIGN
          </h1>

          <div className="uiux-wave">
            ~~~~~~~~
          </div>
        </div>

        {/* Auto Scrolling Portfolio */}
        <div className="uiux-gallery">
          <div className="uiux-scroll-track">

            {/* First Image */}
            <img
              src={uiUxSlide}
              alt="UI UX Design Portfolio"
            />

            {/* Duplicate Image - Infinite Loop */}
            <img
              src={uiUxSlide}
              alt=""
              aria-hidden="true"
            />

          </div>
        </div>

      </div>

      <style>{`
        .uiux-portfolio-section {
          width: 100%;
          min-height: 100vh;
          background: #000;
          color: #fff;
          padding: 120px 0 90px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .uiux-portfolio-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 70px;
          box-sizing: border-box;
        }

        /* =========================
           HEADING
        ========================= */

        .uiux-heading {
          text-align: center;
          margin-bottom: 205px;
        }

        .uiux-heading h1 {
          margin: 0;
          color: #fff;
          font-family:
            Georgia,
            "Times New Roman",
            serif;
          font-size: clamp(52px, 6vw, 86px);
          line-height: 1.02;
          font-weight: 400;
          letter-spacing: -2px;
        }

        .uiux-wave {
          width: 470px;
          max-width: 80%;
          margin: 15px auto 0;
          color: #fff;
          font-family:
            Arial,
            Helvetica,
            sans-serif;
          font-size: 26px;
          line-height: 1;
          letter-spacing: 2px;
          transform: scaleY(0.55);
          overflow: hidden;
        }

        /* =========================
           GALLERY
        ========================= */

        .uiux-gallery {
          width: 100%;
          height: 650px;

          border: 3px solid #2879ff;
          border-radius: 20px;

          padding: 8px;

          background: #050505;

          box-sizing: border-box;
          overflow: hidden;

          box-shadow:
            0 0 12px rgba(40, 121, 255, 0.12);
        }

        /* =========================
           SCROLL TRACK
        ========================= */

        .uiux-scroll-track {
          width: 100%;

          display: flex;
          flex-direction: column;

          animation: uiuxInfiniteScroll 30s linear infinite;

          will-change: transform;
        }

        /* =========================
           PORTFOLIO IMAGE
        ========================= */

        .uiux-scroll-track img {
          display: block;

          width: 100%;
          height: auto;

          flex-shrink: 0;

          object-fit: contain;

          border-radius: 8px;
        }

        /* =========================
           INFINITE SCROLL
        ========================= */

        @keyframes uiuxInfiniteScroll {
          0% {
            transform: translateY(0);
          }

          100% {
            transform: translateY(-50%);
          }
        }

        /* Pause on hover */
        .uiux-gallery:hover .uiux-scroll-track {
          animation-play-state: paused;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 1000px) {
          .uiux-portfolio-section {
            padding: 100px 0 70px;
          }

          .uiux-portfolio-container {
            padding: 0 45px;
          }

          .uiux-heading {
            margin-bottom: 150px;
          }

          .uiux-heading h1 {
            font-size: 60px;
          }

          .uiux-gallery {
            height: 580px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 700px) {
          .uiux-portfolio-section {
            padding: 80px 0 60px;
          }

          .uiux-portfolio-container {
            padding: 0 20px;
          }

          .uiux-heading {
            margin-bottom: 100px;
          }

          .uiux-heading h1 {
            font-size: 39px;
            line-height: 1.08;
            letter-spacing: -1px;
          }

          .uiux-wave {
            width: 300px;
            font-size: 20px;
            margin-top: 12px;
          }

          .uiux-gallery {
            height: 520px;
            border-width: 2px;
            border-radius: 14px;
            padding: 5px;
          }

          .uiux-scroll-track img {
            border-radius: 6px;
          }
        }

        /* =========================
           SMALL MOBILE
        ========================= */

        @media (max-width: 450px) {
          .uiux-heading {
            margin-bottom: 75px;
          }

          .uiux-heading h1 {
            font-size: 31px;
          }

          .uiux-wave {
            font-size: 17px;
          }

          .uiux-gallery {
            height: 470px;
          }
        }

        /* =========================
           REDUCED MOTION
        ========================= */

        @media (prefers-reduced-motion: reduce) {
          .uiux-scroll-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

export default PortfolioUIUXSection;
