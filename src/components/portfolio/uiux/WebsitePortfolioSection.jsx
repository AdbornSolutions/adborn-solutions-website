
import abcConsulting from "../../../assets/images/about/portfolio/websites/abc-consulting.jpg";
import adbornWebsite from "../../../assets/images/about/portfolio/websites/adborn-website.jpg";
import crlCargo from "../../../assets/images/about/portfolio/websites/crl-cargo.jpg";
import mayankMusic from "../../../assets/images/about/portfolio/websites/mayank-music.jpg";
import miniMiracles from "../../../assets/images/about/portfolio/websites/mini-miracles.jpg";
import uptechWebsite from "../../../assets/images/about/portfolio/websites/uptech-website.jpg";

function PortfolioWebsitesSection() {
  const websites = [
    {
      image: abcConsulting,
      demo: "#",
      design: "#",
    },
    {
      image: adbornWebsite,
      demo: "#",
      design: "#",
    },
    {
      image: crlCargo,
      demo: "#",
      design: "#",
    },
    {
      image: uptechWebsite,
      demo: "#",
      design: "#",
    },
    {
      image: mayankMusic,
      demo: "#",
      design: "#",
    },
    {
      image: miniMiracles,
      demo: "#",
      design: "#",
    },
  ];

  return (
    <section className="portfolio-websites-section">
      <div className="portfolio-websites-container">

        {/* Heading */}
        <div className="portfolio-websites-heading">
          <h2>
            Start building with Company With
            <br />
            fully functional websites
          </h2>
        </div>

        {/* Website Grid */}
        <div className="portfolio-websites-grid">

          {websites.map((website, index) => (
            <div
              className="portfolio-website-card"
              key={index}
            >

              {/* Image */}
              <div className="portfolio-website-image">
                <img
                  src={website.image}
                  alt={`Website Portfolio ${index + 1}`}
                />

                {/* Hover Buttons */}
                <div className="portfolio-hover-buttons">

                  <a
                    href={website.demo}
                    className="portfolio-demo-btn"
                    onClick={(e) => {
                      if (website.demo === "#") {
                        e.preventDefault();
                      }
                    }}
                  >
                    Demo
                  </a>

                  <a
                    href={website.design}
                    className="portfolio-design-btn"
                    onClick={(e) => {
                      if (website.design === "#") {
                        e.preventDefault();
                      }
                    }}
                  >
                    Design
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

      <style>{`

        /* =========================
           SECTION
        ========================= */

        .portfolio-websites-section {
          width: 100%;
          min-height: 100vh;

          background: #000;

          color: #fff;

          padding: 105px 0 95px;

          box-sizing: border-box;

          overflow: hidden;
        }


        /* =========================
           CONTAINER
        ========================= */

        .portfolio-websites-container {
          width: 100%;
          max-width: 1440px;

          margin: 0 auto;

          padding: 0 70px;

          box-sizing: border-box;
        }


        /* =========================
           HEADING
        ========================= */

        .portfolio-websites-heading {
          text-align: center;

          margin-bottom: 68px;
        }

        .portfolio-websites-heading h2 {
          margin: 0;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: clamp(42px, 4vw, 58px);

          line-height: 1.12;

          font-weight: 400;

          letter-spacing: -1px;
        }


        /* =========================
           GRID
        ========================= */

        .portfolio-websites-grid {
          width: 100%;

          display: grid;

          grid-template-columns:
            repeat(3, minmax(0, 1fr));

          column-gap: 25px;

          row-gap: 25px;
        }


        /* =========================
           CARD
        ========================= */

        .portfolio-website-card {
          width: 100%;

          min-width: 0;

          background: #fff;

          border-radius: 16px;

          padding: 10px;

          box-sizing: border-box;

          overflow: hidden;

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .portfolio-website-card:hover {
          transform: translateY(-5px);

          box-shadow:
            0 15px 35px rgba(255, 255, 255, 0.12);
        }


        /* =========================
           IMAGE WRAPPER
        ========================= */

        .portfolio-website-image {
          position: relative;

          width: 100%;

          aspect-ratio: 1.72 / 1;

          overflow: hidden;

          border-radius: 10px;

          background: #111;
        }


        /* =========================
           IMAGE
        ========================= */

        .portfolio-website-image img {
          width: 100%;
          height: 100%;

          display: block;

          object-fit: cover;

          transition:
            transform 0.45s ease,
            filter 0.35s ease;
        }

        .portfolio-website-card:hover
        .portfolio-website-image img {
          transform: scale(1.025);

          filter: brightness(0.78);
        }


        /* =========================
           HOVER BUTTON CONTAINER
        ========================= */

        .portfolio-hover-buttons {
          position: absolute;

          left: 50%;
          bottom: 15px;

          transform:
            translate(-50%, 20px);

          display: flex;

          align-items: center;

          justify-content: center;

          gap: 10px;

          opacity: 0;

          visibility: hidden;

          transition:
            opacity 0.3s ease,
            transform 0.3s ease,
            visibility 0.3s ease;

          z-index: 5;
        }


        /* =========================
           SHOW BUTTONS ON HOVER
        ========================= */

        .portfolio-website-card:hover
        .portfolio-hover-buttons {
          opacity: 1;

          visibility: visible;

          transform:
            translate(-50%, 0);
        }


        /* =========================
           BUTTONS
        ========================= */

        .portfolio-demo-btn,
        .portfolio-design-btn {
          display: inline-flex;

          align-items: center;

          justify-content: center;

          min-width: 82px;

          height: 38px;

          padding: 0 18px;

          border-radius: 22px;

          text-decoration: none;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 15px;

          font-weight: 500;

          line-height: 1;

          box-sizing: border-box;

          transition:
            transform 0.2s ease,
            background 0.2s ease,
            color 0.2s ease;
        }


        /* Demo */

        .portfolio-demo-btn {
          background: #fff;

          color: #111;

          border: 1px solid #fff;
        }


        /* Design */

        .portfolio-design-btn {
          background: #fff;

          color: #111;

          border: 1px solid #fff;
        }


        /* Button Hover */

        .portfolio-demo-btn:hover,
        .portfolio-design-btn:hover {
          transform: translateY(-2px);

          background: #f1f1f1;

          color: #000;
        }


        /* =========================
           TABLET
        ========================= */

        @media (max-width: 1050px) {

          .portfolio-websites-container {
            padding: 0 45px;
          }

          .portfolio-websites-heading {
            margin-bottom: 55px;
          }

          .portfolio-websites-heading h2 {
            font-size: 48px;
          }

          .portfolio-websites-grid {
            column-gap: 20px;

            row-gap: 20px;
          }

        }


        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 750px) {

          .portfolio-websites-section {
            padding: 80px 0 70px;
          }

          .portfolio-websites-container {
            padding: 0 25px;
          }

          .portfolio-websites-heading {
            margin-bottom: 40px;
          }

          .portfolio-websites-heading h2 {
            font-size: 37px;

            line-height: 1.12;
          }

          .portfolio-websites-grid {
            grid-template-columns: 1fr;

            gap: 20px;
          }

          .portfolio-website-image {
            aspect-ratio: 1.7 / 1;
          }

        }


        /* =========================
           SMALL MOBILE
        ========================= */

        @media (max-width: 450px) {

          .portfolio-websites-section {
            padding: 65px 0 60px;
          }

          .portfolio-websites-container {
            padding: 0 18px;
          }

          .portfolio-websites-heading h2 {
            font-size: 30px;
          }

          .portfolio-website-card {
            padding: 7px;

            border-radius: 13px;
          }

          .portfolio-website-image {
            border-radius: 8px;
          }

          .portfolio-demo-btn,
          .portfolio-design-btn {
            min-width: 72px;

            height: 34px;

            padding: 0 14px;

            font-size: 13px;
          }

          .portfolio-hover-buttons {
            bottom: 10px;

            gap: 7px;
          }

        }


        /* =========================
           REDUCED MOTION
        ========================= */

        @media (prefers-reduced-motion: reduce) {

          .portfolio-website-card,
          .portfolio-website-image img,
          .portfolio-hover-buttons,
          .portfolio-demo-btn,
          .portfolio-design-btn {
            transition: none;
          }

        }

      `}</style>
    </section>
  );
}

export default PortfolioWebsitesSection;
