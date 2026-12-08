
function SEOGrowthSection() {
  const growthCards = [
    {
      title: "Enhance Visibility",
      description:
        "Boost Google rank, capture, convert traffic, grow with strategy.",
      className: "seo-growth-card-purple",
    },
    {
      title: "Drive Conversions",
      description:
        "Convert engaged visitors to leads, customers with results.",
      className: "seo-growth-card-black",
    },
    {
      title: "Establish Brand Authority",
      description:
        "Rank on Google’s first page, gain credibility and trust.",
      className: "seo-growth-card-lavender",
    },
    {
      title: "Lower Customer Acquisition Costs",
      description:
        "Use organic traffic for leads, no ongoing costs.",
      className: "seo-growth-card-grey",
    },
  ];

  return (
    <section className="seo-growth-section">
      <div className="seo-growth-container">

        {/* SECTION HEADING */}
        <div className="seo-growth-heading">
          <h2>
            Unlock Business Growth
            <br />
            with Smart SEO
          </h2>

          <p>
            SEO isn’t just an expense — it’s a strategic investment.
            Unlike paid ads, it delivers sustainable traffic,
            high-quality leads, and measurable ROI that compound
            over time, driving lasting business growth.
          </p>
        </div>

        {/* GROWTH CARDS */}
        <div className="seo-growth-grid">
          {growthCards.map((card, index) => (
            <div
              className={`seo-growth-card ${card.className}`}
              key={index}
            >
              <div className="seo-growth-card-content">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM STATISTIC BANNER */}
        <div className="seo-growth-stat">
          <div className="seo-growth-stat-number">
            55%
          </div>

          <div className="seo-growth-stat-content">
            <h3>
              of Website Traffic Comes from Organic Search
            </h3>

            <p>
              Not investing in SEO loses over half your visitors
              and revenue. Capture this traffic to achieve
              measurable, sustainable growth effectively.
            </p>
          </div>
        </div>

      </div>

      <style>{`

        /* =====================================
           MAIN SECTION
        ===================================== */

        .seo-growth-section {
          width: 100%;
          background: #000000;
          color: #ffffff;
          padding: 75px 0 15px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .seo-growth-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 15px;
          box-sizing: border-box;
        }

        /* =====================================
           SECTION HEADING
        ===================================== */

        .seo-growth-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 32px;
          padding: 0 20px;
          box-sizing: border-box;
        }

        .seo-growth-heading h2 {
          margin: 0 0 12px;
          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 38px;
          line-height: 1.25;
          font-weight: 400;
        }

        .seo-growth-heading p {
          max-width: 930px;
          margin: 0 auto;
          color: #666666;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 19px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* =====================================
           FOUR CARD GRID
        ===================================== */

        .seo-growth-grid {
          width: 100%;
          display: grid;

          grid-template-columns:
            1.08fr 1fr 1fr 1.08fr;

          align-items: center;
          gap: 0;

          margin-top: 30px;
          position: relative;
          isolation: isolate;
        }

        /* =====================================
           COMMON CARD
        ===================================== */

        .seo-growth-card {
          position: relative;
          width: 100%;
          height: 234px;
          min-height: 234px;

          display: flex;
          align-items: center;

          padding: 25px 17px;
          box-sizing: border-box;

          border-radius: 27px;
          overflow: hidden;

          transition:
            transform 0.3s ease,
            background 0.3s ease;
        }

        .seo-growth-card-content {
          width: 100%;
          position: relative;
          z-index: 2;
        }

        /* =====================================
           CARD 1 - PURPLE
        ===================================== */

        .seo-growth-card-purple {
          background: #4b2cbd;
          border-radius: 27px 0 0 27px;

          clip-path: polygon(
            0 0,
            100% 0,
            96% 5%,
            96% 95%,
            100% 100%,
            0 100%
          );

          z-index: 2;
        }

        /* =====================================
           CARD 2 - BLACK
        ===================================== */

        .seo-growth-card-black {
          background: #000000;
          border-radius: 0;
          z-index: 1;
        }

        /* =====================================
           CARD 3 - LAVENDER
        ===================================== */

        .seo-growth-card-lavender {
          background: #9576e5;
          border-radius: 27px;
          z-index: 2;
        }

        /* =====================================
           CARD 4 - DARK GREY
        ===================================== */

        .seo-growth-card-grey {
          background: #353535;
          border-radius: 27px;

          margin-left: -18px;
          width: calc(100% + 18px);

          z-index: 3;
        }

        /* =====================================
           CARD TYPOGRAPHY
        ===================================== */

        .seo-growth-card h3 {
          margin: 0 0 12px;
          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 20px;
          line-height: 1.4;
          font-weight: 400;
        }

        .seo-growth-card p {
          margin: 0;
          color: #ffffff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 13px;
          line-height: 1.55;
          font-weight: 400;
        }

        .seo-growth-card-black p {
          color: #777777;
        }

        /* =====================================
           BOTTOM STATISTIC BANNER
        ===================================== */

        .seo-growth-stat {
          width: 92%;
          min-height: 132px;

          margin: 43px auto 0;
          padding: 20px 45px;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 12px;

          border: 2px solid #49318e;
          border-radius: 38px;

          box-sizing: border-box;
          background: transparent;
        }

        /* =====================================
           55% NUMBER
        ===================================== */

        .seo-growth-stat-number {
          flex-shrink: 0;
          color: #e83e58;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 46px;
          line-height: 1;
          font-weight: 700;
        }

        /* =====================================
           STATISTIC CONTENT
        ===================================== */

        .seo-growth-stat-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
        }

        .seo-growth-stat-content h3 {
          margin: 0;
          color: #e83e58;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 14px;
          line-height: 1.4;
          font-weight: 700;
        }

        .seo-growth-stat-content p {
          margin: 0;
          color: #ffffff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 13px;
          line-height: 1.5;
          font-weight: 400;
        }

        /* =====================================
           TABLET
        ===================================== */

        @media (max-width: 1024px) {

          .seo-growth-section {
            padding-top: 60px;
          }

          .seo-growth-heading h2 {
            font-size: 33px;
          }

          .seo-growth-heading p {
            font-size: 16px;
          }

          .seo-growth-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));

            gap: 16px;
          }

          .seo-growth-card {
            height: 220px;
            min-height: 220px;
            width: 100%;
            margin-left: 0;
            padding: 25px;
            border-radius: 22px;
            clip-path: none;
          }

          .seo-growth-card-purple {
            border-radius: 22px;
          }

          .seo-growth-card-black {
            background: #1b1b1b;
            border-radius: 22px;
          }

          .seo-growth-card-black p {
            color: #ffffff;
          }

          .seo-growth-card-lavender {
            border-radius: 22px;
          }

          .seo-growth-card-grey {
            border-radius: 22px;
          }

          .seo-growth-card h3 {
            font-size: 22px;
          }

          .seo-growth-card p {
            font-size: 15px;
          }

          .seo-growth-stat {
            width: 96%;
            padding: 22px 25px;
          }
        }

        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 600px) {

          .seo-growth-section {
            padding: 50px 0 20px;
          }

          .seo-growth-container {
            padding: 0 15px;
          }

          .seo-growth-heading {
            margin-bottom: 28px;
            padding: 0 5px;
          }

          .seo-growth-heading h2 {
            font-size: 27px;
            line-height: 1.3;
          }

          .seo-growth-heading p {
            font-size: 14px;
            line-height: 1.6;
          }

          .seo-growth-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .seo-growth-card {
            width: 100%;
            height: auto;
            min-height: 175px;
            margin-left: 0;
            padding: 28px 23px;
            border-radius: 22px;
            clip-path: none;
          }

          .seo-growth-card-purple,
          .seo-growth-card-black,
          .seo-growth-card-lavender,
          .seo-growth-card-grey {
            border-radius: 22px;
          }

          .seo-growth-card-black {
            background: #1b1b1b;
          }

          .seo-growth-card-black p {
            color: #ffffff;
          }

          .seo-growth-card h3 {
            font-size: 23px;
            margin-bottom: 10px;
          }

          .seo-growth-card p {
            font-size: 15px;
            line-height: 1.55;
          }

          /* STATISTIC BANNER */

          .seo-growth-stat {
            width: 100%;
            min-height: 130px;

            margin-top: 28px;
            padding: 22px 16px;

            gap: 10px;
            border-radius: 24px;
            align-items: center;
          }

          .seo-growth-stat-number {
            font-size: 34px;
          }

          .seo-growth-stat-content h3 {
            font-size: 12px;
          }

          .seo-growth-stat-content p {
            font-size: 11px;
            line-height: 1.5;
          }
        }

        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 380px) {

          .seo-growth-heading h2 {
            font-size: 24px;
          }

          .seo-growth-card {
            min-height: 160px;
            padding: 23px 18px;
          }

          .seo-growth-card h3 {
            font-size: 21px;
          }

          .seo-growth-card p {
            font-size: 14px;
          }

          .seo-growth-stat {
            padding: 18px 12px;
          }

          .seo-growth-stat-number {
            font-size: 29px;
          }

          .seo-growth-stat-content h3 {
            font-size: 11px;
          }

          .seo-growth-stat-content p {
            font-size: 10px;
          }
        }

      `}</style>
    </section>
  );
}

export default SEOGrowthSection;
