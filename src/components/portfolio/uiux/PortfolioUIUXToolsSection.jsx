import design1 from "../../../assets/images/about/portfolio/design1.png";
import design2 from "../../../assets/images/about/portfolio/design2.png";
import design3 from "../../../assets/images/about/portfolio/design3.png";
import design4 from "../../../assets/images/about/portfolio/design4.png";
import design5 from "../../../assets/images/about/portfolio/design5.png";
import design6 from "../../../assets/images/about/portfolio/design6.png";

function PortfolioUIUXToolsSection() {
  const projects = [
    {
      image: design1,
      title: "UI/UX Design",
    },
    {
      image: design2,
      title: "Creative Web Design",
    },
    {
      image: design3,
      title: "Modern Interface Design",
    },
    {
      image: design4,
      title: "Text Animations",
    },
    {
      image: design5,
      title: "Popup Design",
    },
  ];

  return (
    <section className="uiux-tools-section">
      <div className="uiux-tools-container">

        {/* =========================
            TOP CONTENT
        ========================= */}
        <div className="uiux-tools-intro">

          {/* Left Heading */}
          <div className="uiux-tools-heading">
            <p>Build Beautiful Website</p>

            <h2>
              All the tools
              <br />
              you need.
            </h2>
          </div>

          {/* Right Design 6 */}
          <div className="uiux-tools-feature">
            <img
              src={design6}
              alt="UI UX Design"
            />
          </div>

        </div>

        {/* =========================
            PROJECT GRID
        ========================= */}
        <div className="uiux-tools-grid">

          {projects.map((project, index) => (
            <div
              className="uiux-project-card"
              key={index}
            >
              <img
                src={project.image}
                alt={project.title}
              />
            </div>
          ))}

        </div>

      </div>

      <style>{`
        .uiux-tools-section {
          width: 100%;
          min-height: 100vh;
          background: #000;
          color: #fff;
          padding: 48px 0 90px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .uiux-tools-container {
          width: 100%;
          max-width: 1210px;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        /* =========================================
           TOP INTRO
        ========================================= */

        .uiux-tools-intro {
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          min-height: 250px;
          margin-bottom: 45px;
        }

        /* =========================================
           LEFT HEADING
        ========================================= */

        .uiux-tools-heading {
          padding-left: 0;
          align-self: center;
        }

        .uiux-tools-heading p {
          margin: 0 0 14px;
          color: #bdbdbd;
          font-family:
            Arial,
            Helvetica,
            sans-serif;
          font-size: 12px;
          line-height: 1.4;
          font-weight: 400;
        }

        .uiux-tools-heading h2 {
          margin: 0;
          color: #fff;
          font-family:
            Georgia,
            "Times New Roman",
            serif;
          font-size: 48px;
          line-height: 1.08;
          font-weight: 400;
          letter-spacing: -1px;
        }

        /* =========================================
           FEATURE IMAGE - DESIGN 6
        ========================================= */

        .uiux-tools-feature {
          width: 100%;
          height: 250px;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          overflow: hidden;
        }

        .uiux-tools-feature img {
          width: 100%;
          max-width: 430px;
          height: 100%;
          object-fit: contain;
          object-position: right center;
          display: block;
        }

        /* =========================================
           PROJECT GRID
        ========================================= */

        .uiux-tools-grid {
          width: 100%;
          display: grid;
          grid-template-columns:
            repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        /* =========================================
           PROJECT CARD
        ========================================= */

        .uiux-project-card {
          width: 100%;
          aspect-ratio: 1 / 1;
          border-radius: 20px;
          overflow: hidden;
          background: #111;
          position: relative;
        }

        .uiux-project-card img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition:
            transform 0.45s ease;
        }

        .uiux-project-card:hover img {
          transform: scale(1.03);
        }

        /* =========================================
           DESKTOP - KEEP SECOND ROW ONLY 2 CARDS
        ========================================= */

        .uiux-project-card:nth-child(4) {
          grid-column: 1;
        }

        .uiux-project-card:nth-child(5) {
          grid-column: 2;
        }

        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 900px) {

          .uiux-tools-section {
            padding-top: 40px;
          }

          .uiux-tools-intro {
            grid-template-columns: 1fr 1fr;
            min-height: 220px;
            margin-bottom: 35px;
          }

          .uiux-tools-heading h2 {
            font-size: 40px;
          }

          .uiux-tools-feature {
            height: 220px;
          }

          .uiux-tools-feature img {
            max-width: 360px;
          }

          .uiux-tools-grid {
            gap: 18px;
          }
        }

        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 600px) {

          .uiux-tools-section {
            padding: 45px 0 60px;
          }

          .uiux-tools-container {
            padding: 0 18px;
          }

          .uiux-tools-intro {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            min-height: auto;
            margin-bottom: 35px;
          }

          .uiux-tools-heading {
            width: 100%;
          }

          .uiux-tools-heading p {
            font-size: 11px;
            margin-bottom: 12px;
          }

          .uiux-tools-heading h2 {
            font-size: 38px;
            line-height: 1.05;
          }

          .uiux-tools-feature {
            width: 100%;
            height: 190px;
            justify-content: center;
            margin-top: 15px;
          }

          .uiux-tools-feature img {
            width: 100%;
            max-width: 330px;
            object-position: center;
          }

          .uiux-tools-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .uiux-project-card:nth-child(4),
          .uiux-project-card:nth-child(5) {
            grid-column: auto;
          }

          .uiux-project-card {
            border-radius: 18px;
          }
        }
      `}</style>
    </section>
  );
}

export default PortfolioUIUXToolsSection;