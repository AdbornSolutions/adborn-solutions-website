
function StandardSection() {
  const stats = [
    {
      title: "Increase Organic Visibility",
      description:
        "SEO drives high-intent traffic by boosting search visibility.",
      extra:
        "SEO helps your business appear in search results, attracting high-intent customers actively seeking products or services.",
    },
    {
      title: "Generate Qualified Leads",
      description:
        "SEO attracts targeted visitors likely to convert.",
      extra:
        "SEO targets the right audience, attracting visitors more likely to convert",
    },
    {
      title: "Build Brand Authority & Trust",
      description:
        "SEO builds credibility and trust through higher rankings.",
      extra:
        "High rankings make your brand credible, positioning it as a trusted industry leader.",
    },
    {
      title: "Sustainable, Long-Term Growth",
      description:
        "SEO compounds results, delivers lasting ROI, stability.",
      extra:
        "SEO builds lasting ROI, compounding results for business stability over time.",
    },
  ];

  return (
    <section className="standard-section">
      <div className="standard-container">

        {/* HEADING */}
        <div className="standard-heading">
          <h2>
            Why SMM Is Essential for Business Growth
          </h2>
        </div>

        {/* FOUR COLUMN GRID */}
        <div className="standard-grid">
          {stats.map((item, index) => (
            <div
              className="standard-column"
              key={index}
            >
              <div className="standard-content">

                {/* TITLE */}
                <h3>{item.title}</h3>

                {/* SUBHEADING */}
                <p className="standard-description">
                  {item.description}
                </p>

                {/* EXTRA PARAGRAPH */}
                {item.extra && (
                  <p className="standard-extra">
                    {item.extra}
                  </p>
                )}

              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="standard-message">

          <p className="standard-message-title">
            You don’t need a full-time SEO team — you need results.
          </p>

          <p className="standard-message-text">
            <span>
              SEO subscription drives traffic, leads, measurable growth
            </span>

            {" , Our SEO subscription delivers traffic, leads, and "}

            <strong>
              measurable growth with experts.
            </strong>
          </p>

        </div>

      </div>

      <style>{`

        /* =========================================
           MAIN SECTION
        ========================================= */

        .standard-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 75px 0 90px;
          box-sizing: border-box;
          overflow: hidden;
        }

        /* =========================================
           CONTAINER
        ========================================= */

        .standard-container {
          width: 100%;
          max-width: 1350px;
          margin: 0 auto;
          padding: 0 30px;
          box-sizing: border-box;
        }

        /* =========================================
           HEADING
        ========================================= */

        .standard-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 50px;
        }

        .standard-heading h2 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 34px;
          line-height: 1.3;
          font-weight: 400;
          letter-spacing: -0.2px;
        }

        /* =========================================
           FOUR COLUMN GRID
        ========================================= */

        .standard-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          height: 460px;
          box-sizing: border-box;
        }

        /* =========================================
           COLUMN
        ========================================= */

        .standard-column {
          position: relative;
          height: 460px;
          box-sizing: border-box;
          border-left: 1px solid #fff;
          padding-left: 18px;
          padding-right: 18px;
          transition: background 0.3s ease;
        }

        .standard-column:last-child {
          border-right: 1px solid #fff;
        }

        /* =========================================
           CONTENT POSITION
        ========================================= */

        .standard-content {
          position: absolute;
          left: 18px;
          right: 18px;
          bottom: 25px;

          transition: transform 0.4s ease;
          will-change: transform;
        }

        /* DIFFERENT VERTICAL POSITIONS */

        .standard-column:nth-child(1) .standard-content {
          bottom: 25px;
        }

        .standard-column:nth-child(2) .standard-content {
          bottom: 85px;
        }

        .standard-column:nth-child(3) .standard-content {
          bottom: 155px;
        }

        .standard-column:nth-child(4) .standard-content {
          bottom: 180px;
        }

        /* =========================================
           TITLE
        ========================================= */

        .standard-content h3 {
          margin: 0 0 9px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 19px;
          line-height: 1.45;
          font-weight: 700;
          max-width: 230px;
          cursor: pointer;
          transition: margin 0.3s ease;
        }

        /* =========================================
           DESCRIPTION / SUBHEADING
           ALWAYS VISIBLE
        ========================================= */

        .standard-description {
          margin: 0;
          color: #7651e6;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          line-height: 1.6;
          font-weight: 400;
          max-width: 220px;

          opacity: 1;
          visibility: visible;
          max-height: 150px;
          overflow: visible;
          transform: translateY(0);

          transition: transform 0.4s ease;
        }

        /* =========================================
           EXTRA PARAGRAPH
           HIDDEN BY DEFAULT
        ========================================= */

        .standard-extra {
          margin: 0;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          line-height: 1.6;
          font-weight: 400;
          max-width: 220px;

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
           HOVER ANIMATION
           TITLE + SUBHEADING MOVE UP
           EXTRA PARAGRAPH APPEARS
        ========================================= */

        @media (hover: hover) and (pointer: fine) {

          .standard-column:hover .standard-content {
            transform: translateY(-35px);
          }

          .standard-column:hover .standard-extra {
            opacity: 1;
            visibility: visible;
            max-height: 120px;
            margin-top: 10px;
            transform: translateY(0);
          }

        }

        /* =========================================
           BOTTOM MESSAGE
        ========================================= */

        .standard-message {
          width: calc(100% - 100px);
          min-height: 125px;
          margin: 65px auto 0;
          padding: 25px 40px;
          box-sizing: border-box;
          border: 2px solid #4b3195;
          border-radius: 50px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .standard-message-title {
          margin: 0 0 6px;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.35;
          font-weight: 500;
        }

        .standard-message-text {
          margin: 0;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          line-height: 1.6;
          font-weight: 400;
          max-width: 760px;
        }

        .standard-message-text span {
          color: #20a64a;
        }

        .standard-message-text strong {
          color: #fff;
          font-weight: 400;
        }

        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 900px) {

          .standard-section {
            padding: 60px 0 75px;
          }

          .standard-container {
            max-width: 800px;
            padding: 0 22px;
          }

          .standard-heading h2 {
            font-size: 28px;
          }

          .standard-grid {
            height: 390px;
          }

          .standard-column {
            height: 390px;
            padding-left: 12px;
            padding-right: 12px;
          }

          .standard-content {
            left: 12px;
            right: 12px;
          }

          .standard-column:nth-child(1) .standard-content {
            bottom: 20px;
          }

          .standard-column:nth-child(2) .standard-content {
            bottom: 65px;
          }

          .standard-column:nth-child(3) .standard-content {
            bottom: 120px;
          }

          .standard-column:nth-child(4) .standard-content {
            bottom: 140px;
          }

          .standard-content h3 {
            font-size: 16px;
          }

          .standard-description {
            font-size: 11px;
          }

          .standard-extra {
            font-size: 10px;
          }

          .standard-message {
            width: calc(100% - 30px);
          }
        }

        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 650px) {

          .standard-section {
            padding: 50px 0 60px;
          }

          .standard-container {
            padding: 0 18px;
          }

          .standard-heading {
            margin-bottom: 30px;
          }

          .standard-heading h2 {
            font-size: 24px;
            line-height: 1.3;
          }

          .standard-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            height: auto;
          }

          .standard-column {
            height: 270px;
            padding: 15px 12px;
          }

          .standard-column:nth-child(2n) {
            border-right: 1px solid #fff;
          }

          .standard-column:nth-child(3),
          .standard-column:nth-child(4) {
            border-top: 1px solid #fff;
          }

          .standard-content {
            left: 12px;
            right: 12px;
            bottom: 20px;
            transform: none !important;
          }

          .standard-column:nth-child(1) .standard-content,
          .standard-column:nth-child(2) .standard-content,
          .standard-column:nth-child(3) .standard-content,
          .standard-column:nth-child(4) .standard-content {
            bottom: 20px;
          }

          .standard-content h3 {
            font-size: 15px;
            line-height: 1.4;
          }

          .standard-description {
            font-size: 10px;
            max-height: none;
            opacity: 1;
            visibility: visible;
            overflow: visible;
            transform: none;
            margin-top: 10px;
          }

          .standard-extra {
            font-size: 9px;
            max-height: none;
            opacity: 1;
            visibility: visible;
            overflow: visible;
            transform: none;
            margin-top: 8px;
          }

          .standard-message {
            width: 100%;
            min-height: 130px;
            margin-top: 35px;
            padding: 20px 15px;
            border-radius: 25px;
          }

          .standard-message-title {
            font-size: 13px;
          }

          .standard-message-text {
            font-size: 11px;
          }
        }

        /* =========================================
           SMALL MOBILE
        ========================================= */

        @media (max-width: 380px) {

          .standard-heading h2 {
            font-size: 21px;
          }

          .standard-column {
            height: 290px;
            padding: 12px 9px;
          }

          .standard-content {
            left: 9px;
            right: 9px;
          }

          .standard-content h3 {
            font-size: 13px;
          }

          .standard-description {
            font-size: 9px;
          }

          .standard-extra {
            font-size: 8px;
          }
        }

        /* =========================================
           REDUCED MOTION
        ========================================= */

        @media (prefers-reduced-motion: reduce) {
          .standard-content,
          .standard-extra,
          .standard-description {
            transition: none;
          }
        }

      `}</style>
    </section>
  );
}

export default StandardSection;
