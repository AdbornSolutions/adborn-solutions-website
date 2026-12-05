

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

                  <h3>{item.title}</h3>

                  <p className="uiux-benefit-short">
                    {item.shortText}
                  </p>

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
        /* Main Section */
        .uiux-benefits {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 55px 4.5% 65px;
          overflow: hidden;
        }

        .uiux-benefits-container {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
        }

        /* Heading */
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

        /* Four Column Layout */
        .uiux-benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          width: 100%;
          min-height: 500px;
        }

        /* Individual Columns */
        .uiux-benefit-card {
          position: relative;
          display: flex;
          align-items: flex-start;
          min-width: 0;
          padding-left: 15px;
          padding-right: 15px;
          border-left: 1px solid #e5e5e5;
        }

        .uiux-benefit-card:last-child {
          border-right: 1px solid #e5e5e5;
        }

        /* Reference Image Positions */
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

        .uiux-benefit-content {
          width: 100%;
        }

        /* Card Titles */
        .uiux-benefit-content h3 {
          color: #fff;
          font-size: 24px;
          font-weight: 700;
          line-height: 1.2;
          margin: 0 0 14px;
        }

        /* Short Description */
        .uiux-benefit-short {
          color: #8b4cff;
          font-size: 16px;
          line-height: 1.5;
          margin: 0;
        }

        /* Hover Description */
        .uiux-benefit-detail {
          color: #fff;
          font-size: 15px;
          line-height: 1.6;
          margin: 16px 0 0;
          opacity: 0;
          max-height: 0;
          overflow: hidden;
          transform: translateY(10px);
          transition:
            opacity 0.35s ease,
            max-height 0.4s ease,
            transform 0.35s ease;
        }

        /* Show Paragraph on Hover */
        .uiux-benefit-card:hover .uiux-benefit-detail {
          opacity: 1;
          max-height: 150px;
          transform: translateY(0);
        }

        /* Tablet */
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
        }

        /* Mobile */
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

          .uiux-benefit-content h3 {
            font-size: 22px;
          }

          .uiux-benefit-short {
            font-size: 15px;
          }

          /* Show detail on mobile */
          .uiux-benefit-detail {
            opacity: 1;
            max-height: 150px;
            transform: translateY(0);
            font-size: 14px;
          }
        }

        /* Touch Devices */
        @media (hover: none) {
          .uiux-benefit-detail {
            opacity: 1;
            max-height: 150px;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}

export default UIUXBenefits;
