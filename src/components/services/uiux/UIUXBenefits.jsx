
const benefits = [
  {
    title: "Experience",
    shortText:
      "Smooth interface keeps customers engaged and happy.",
    detail:
      "Smooth, intuitive interface makes shopping effortless, enjoyable, boosting trust and loyalty.",
  },
  {
    title: "Conversion",
    shortText:
      "Simple design quickly turns visitors into loyal customers.",
    detail:
      "Simple design converts visitors into loyal, paying customers with ease.",
  },
  {
    title: "Trust",
    shortText:
      "Professional look makes your brand credible and dependable.",
    detail:
      "A professional look builds credibility, making your brand appear trustworthy and dependable.",
  },
  {
    title: "Accessibility",
    shortText:
      "User-friendly interface lets everyone browse and shop effortlessly.",
    detail:
      "A user-friendly interface ensures effortless browsing and shopping for every customer.",
  },
];

function UIUXBenefits() {
  return (
    <>
      <section className="uiux-benefits">
        <div className="uiux-benefits-container">

          {/* Section Heading */}
          <div className="uiux-benefits-heading">
            <h2>
              Why a Great UI Is the Secret to Your Successful
              <br />
              E-Commerce Growth
            </h2>
          </div>

          {/* Benefits Grid */}
          <div className="uiux-benefits-grid">
            {benefits.map((item, index) => (
              <div
                className={`uiux-benefit-card uiux-benefit-${index + 1}`}
                key={index}
              >
                <div className="uiux-benefit-content">

                  {/* Title */}
                  <h3>{item.title}</h3>

                  {/* Always Visible Short Description */}
                  <p className="uiux-benefit-short">
                    {item.shortText}
                  </p>

                  {/* Detail Visible on Hover */}
                  <p className="uiux-benefit-detail">
                    {item.detail}
                  </p>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <style>{`

        /* =========================================
           MAIN SECTION
        ========================================= */

        .uiux-benefits {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 55px 4.5% 65px;
          overflow: hidden;
          box-sizing: border-box;
        }

        .uiux-benefits-container {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
        }

        /* =========================================
           SECTION HEADING
        ========================================= */

        .uiux-benefits-heading {
          text-align: center;
          margin-bottom: 50px;
        }

        .uiux-benefits-heading h2 {
          color: #fff;
          font-size: clamp(28px, 3vw, 34px);
          font-weight: 500;
          line-height: 1.2;
          margin: 0;
        }

        /* =========================================
           FOUR COLUMN GRID
        ========================================= */

        .uiux-benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          width: 100%;
          min-height: 500px;
        }

        /* =========================================
           INDIVIDUAL COLUMNS
        ========================================= */

        .uiux-benefit-card {
          position: relative;
          display: flex;
          align-items: flex-start;
          min-width: 0;
          padding-left: 15px;
          padding-right: 15px;
          border-left: 1px solid #e5e5e5;
          box-sizing: border-box;
        }

        .uiux-benefit-card:last-child {
          border-right: 1px solid #e5e5e5;
        }

        /* =========================================
           ORIGINAL CARD POSITIONS
        ========================================= */

        .uiux-benefit-1 {
          padding-top: 325px;
        }

        .uiux-benefit-2 {
          padding-top: 275px;
        }

        .uiux-benefit-3 {
          padding-top: 220px;
        }

        .uiux-benefit-4 {
          padding-top: 195px;
        }

        /* =========================================
           CARD CONTENT
        ========================================= */

        .uiux-benefit-content {
          width: 100%;
          transition: transform 0.4s ease;
          will-change: transform;
        }

        /* =========================================
           CARD TITLES
           ALWAYS VISIBLE
        ========================================= */

        .uiux-benefit-content h3 {
          color: #fff;
          font-size: 24px;
          font-weight: 700;
          line-height: 1.2;
          margin: 0 0 14px;
        }

        /* =========================================
           SHORT DESCRIPTION
           ALWAYS VISIBLE
        ========================================= */

        .uiux-benefit-short {
          color: #8b4cff;
          font-size: 16px;
          line-height: 1.5;
          margin: 0;
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
          transition: transform 0.4s ease;
        }

        /* =========================================
           DETAIL PARAGRAPH
           HIDDEN BY DEFAULT
        ========================================= */

        .uiux-benefit-detail {
          color: #fff;
          font-size: 15px;
          line-height: 1.6;
          margin: 0;
          opacity: 0;
          visibility: hidden;
          max-height: 0;
          overflow: hidden;
          transform: translateY(10px);

          transition:
            opacity 0.35s ease,
            visibility 0.35s ease,
            max-height 0.4s ease,
            transform 0.4s ease,
            margin 0.4s ease;
        }

        /* =========================================
           HOVER EFFECT
           CONTENT MOVES UP
           DETAIL PARAGRAPH APPEARS
        ========================================= */

        @media (hover: hover) and (pointer: fine) {

          .uiux-benefit-card:hover .uiux-benefit-content {
            transform: translateY(-35px);
          }

          .uiux-benefit-card:hover .uiux-benefit-detail {
            opacity: 1;
            visibility: visible;
            max-height: 150px;
            margin-top: 16px;
            transform: translateY(0);
          }

        }

        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 992px) {

          .uiux-benefits {
            padding: 50px 4%;
          }

          .uiux-benefits-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            min-height: auto;
          }

          .uiux-benefit-card {
            min-height: 280px;
            padding: 100px 20px 30px !important;
            border-bottom: 1px solid #e5e5e5;
          }

          .uiux-benefit-card:nth-child(2) {
            border-right: 1px solid #e5e5e5;
          }

          .uiux-benefit-card:nth-child(3),
          .uiux-benefit-card:nth-child(4) {
            border-bottom: none;
          }

          /* Preserve tablet content position */
          .uiux-benefit-content {
            transform: none;
          }
        }

        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 600px) {

          .uiux-benefits {
            padding: 45px 6%;
          }

          .uiux-benefits-heading {
            margin-bottom: 30px;
          }

          .uiux-benefits-heading h2 {
            font-size: 25px;
            line-height: 1.3;
          }

          .uiux-benefits-heading h2 br {
            display: none;
          }

          .uiux-benefits-grid {
            grid-template-columns: 1fr;
            min-height: auto;
          }

          .uiux-benefit-card {
            min-height: 200px;
            padding: 65px 20px 30px !important;
            border-left: 1px solid #e5e5e5;
            border-right: 1px solid #e5e5e5;
            border-bottom: 1px solid #e5e5e5 !important;
          }

          .uiux-benefit-card:last-child {
            border-bottom: 1px solid #e5e5e5 !important;
          }

          .uiux-benefit-content {
            transform: none !important;
          }

          .uiux-benefit-content h3 {
            font-size: 22px;
          }

          .uiux-benefit-short {
            font-size: 15px;
          }

          /* Show detail on mobile */
          .uiux-benefit-detail {
            opacity: 1;
            visibility: visible;
            max-height: 150px;
            transform: translateY(0);
            margin-top: 16px;
            font-size: 14px;
          }
        }

        /* =========================================
           TOUCH DEVICES
        ========================================= */

        @media (hover: none) {

          .uiux-benefit-content {
            transform: none !important;
          }

          .uiux-benefit-detail {
            opacity: 1;
            visibility: visible;
            max-height: 150px;
            transform: translateY(0);
            margin-top: 16px;
          }
        }

        /* =========================================
           REDUCED MOTION
        ========================================= */

        @media (prefers-reduced-motion: reduce) {

          .uiux-benefit-content,
          .uiux-benefit-short,
          .uiux-benefit-detail {
            transition: none;
          }
        }

      `}</style>
    </>
  );
}

export default UIUXBenefits;
