function SocialMediaWhy() {
  const cards = [
    {
      title: "Visibility",
      shortText:
        "When your audience sees you often, they trust you more.",
      description:
        "A steady presence across platforms builds familiarity, boosts recall, and keeps your brand front and center when it’s time to make a purchase.",
    },
    {
      title: "A Fully Unified Strategy",
      shortText:
        "Integrated campaigns crush objectives synergistically.",
      description:
        "Shatter the silos. We architect integrated campaigns where every channel—SEO, paid media, and content—works in powerful synergy to crush your objectives.",
    },
    {
      title: "Uncompromising Clarity & Control",
      shortText:
        "Clear visibility drives strategic success.",
      description:
        "Command your strategy with crystal-clear visibility. We provide full-funnel transparency and data-driven insights, putting you firmly in the driver's seat.",
    },
    {
      title: "Radical Time Efficiency",
      shortText:
        "Seamless in-house extension saves time",
      description:
        "Reclaim your most valuable resource. We eliminate the grueling overhead of vetting and managing multiple freelancers, serving as your seamless, in-house extension.",
    },
  ];

  return (
    <section className="social-media-why">

      <div className="social-media-why-container">

        {/* SECTION TITLE */}
        <h2 className="social-media-why-title">
          Why SMM Is Essential for Business Growth
        </h2>

        {/* CARDS */}
        <div className="social-media-why-grid">

          {cards.map((card, index) => (
            <div
              className={`social-media-why-card card-${index + 1}`}
              key={card.title}
            >

              <div className="social-media-why-content">

                {/* TITLE */}
                <h3>{card.title}</h3>

                {/* SHORT TEXT */}
                <p className="social-media-why-short">
                  {card.shortText}
                </p>

                {/* HIDDEN CONTENT */}
                <div className="social-media-why-hidden">
                  <p>{card.description}</p>
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* BOTTOM SUBSCRIPTION BOX */}
        <div className="social-media-why-bottom">

          <p className="social-media-why-bottom-main">
            You don’t need a full-time SMM manager — you need results.
          </p>

          <p className="social-media-why-bottom-sub">
            <span>With our subscription</span>, you get a full team focused
            on delivering them.
          </p>

        </div>

      </div>

      <style>{`

        /* ==========================================
           SECTION
        ========================================== */

        .social-media-why {
          width: 100%;
          background: #000;
          color: #fff;
          overflow: hidden;
        }


        /* ==========================================
           CONTAINER
        ========================================== */

        .social-media-why-container {
          width: 100%;
          max-width: 1200px;

          margin: 0 auto;

          padding: 58px 20px 10px;

          box-sizing: border-box;
        }


        /* ==========================================
           MAIN HEADING
        ========================================== */

        .social-media-why-title {
          margin: 0 0 42px;

          text-align: center;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 27px;

          line-height: 1.2;

          font-weight: 400;

          letter-spacing: 0;
        }


        /* ==========================================
           GRID
        ========================================== */

        .social-media-why-grid {
          width: 100%;

          display: grid;

          grid-template-columns:
            repeat(4, minmax(0, 1fr));

          margin: 0 auto;
        }


        /* ==========================================
           CARD
        ========================================== */

        .social-media-why-card {
          position: relative;

          height: 400px;

          border-left: 1px solid rgba(255, 255, 255, 0.85);

          box-sizing: border-box;

          overflow: hidden;
        }

        .social-media-why-card:last-child {
          border-right: 1px solid rgba(255, 255, 255, 0.85);
        }


        /* ==========================================
           CONTENT POSITION
        ========================================== */

        .social-media-why-content {
          position: absolute;

          left: 0;
          right: 0;

          padding: 0 13px;

          box-sizing: border-box;

          transform: translateY(-50%);

          transition:
            top 0.45s ease,
            transform 0.45s ease;
        }


        /* ==========================================
           INDIVIDUAL VERTICAL POSITIONS
        ========================================== */

        .card-1 .social-media-why-content {
          top: 67%;
        }

        .card-2 .social-media-why-content {
          top: 57%;
        }

        .card-3 .social-media-why-content {
          top: 48%;
        }

        .card-4 .social-media-why-content {
          top: 43%;
        }


        /* ==========================================
           CARD TITLE
        ========================================== */

        .social-media-why-content h3 {
          margin: 0 0 12px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 18px;

          line-height: 1.25;

          font-weight: 700;
        }


        /* ==========================================
           PURPLE SHORT TEXT
        ========================================== */

        .social-media-why-short {
          margin: 0;

          max-width: 255px;

          color: #7c3cff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 14px;

          line-height: 1.55;

          font-weight: 400;
        }


        /* ==========================================
           HIDDEN DESCRIPTION
        ========================================== */

        .social-media-why-hidden {
          max-height: 0;

          opacity: 0;

          overflow: hidden;

          margin-top: 0;

          transform: translateY(12px);

          transition:
            max-height 0.5s ease,
            opacity 0.35s ease,
            transform 0.4s ease,
            margin-top 0.4s ease;
        }

        .social-media-why-hidden p {
          margin: 0;

          max-width: 260px;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 14px;

          line-height: 1.55;

          font-weight: 400;
        }


        /* ==========================================
           HOVER
        ========================================== */

        .social-media-why-card:hover
        .social-media-why-hidden {
          max-height: 180px;

          opacity: 1;

          margin-top: 18px;

          transform: translateY(0);
        }


        /* ==========================================
           HOVER CONTENT POSITION
        ========================================== */

        .card-1:hover .social-media-why-content {
          top: 53%;
        }

        .card-2:hover .social-media-why-content {
          top: 48%;
        }

        .card-3:hover .social-media-why-content {
          top: 43%;
        }

        .card-4:hover .social-media-why-content {
          top: 40%;
        }


        /* ==========================================
           BOTTOM BOX
        ========================================== */

        .social-media-why-bottom {
          width: 78%;

          min-height: 114px;

          margin: 46px auto 0;

          padding: 18px 25px;

          border: 2px solid #3d217d;

          border-radius: 30px;

          display: flex;

          flex-direction: column;

          justify-content: center;

          align-items: center;

          text-align: center;

          box-sizing: border-box;
        }


        /* ==========================================
           BOTTOM MAIN TEXT
        ========================================== */

        .social-media-why-bottom-main {
          margin: 0 0 6px;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;

          line-height: 1.4;

          font-weight: 600;
        }


        /* ==========================================
           BOTTOM SUB TEXT
        ========================================== */

        .social-media-why-bottom-sub {
          margin: 0;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;

          line-height: 1.4;

          font-weight: 400;
        }


        .social-media-why-bottom-sub span {
          color: #00a87f;
        }


        /* ==========================================
           TABLET
        ========================================== */

        @media (max-width: 900px) {

          .social-media-why-container {
            padding-top: 50px;
          }

          .social-media-why-title {
            font-size: 25px;
          }

          .social-media-why-card {
            height: 380px;
          }

          .social-media-why-content h3 {
            font-size: 17px;
          }

          .social-media-why-short,
          .social-media-why-hidden p {
            font-size: 13px;
          }

          .social-media-why-bottom {
            width: 90%;
          }
        }


        /* ==========================================
           MOBILE
        ========================================== */

        @media (max-width: 650px) {

          .social-media-why-container {
            padding: 45px 20px 50px;
          }

          .social-media-why-title {
            font-size: 23px;
            margin-bottom: 30px;
          }

          .social-media-why-grid {
            grid-template-columns: 1fr;
          }

          .social-media-why-card {
            height: 300px;

            border-left: 1px solid rgba(255, 255, 255, 0.85);

            border-right: 1px solid rgba(255, 255, 255, 0.85);

            border-bottom: 0;
          }

          .social-media-why-card:last-child {
            border-bottom: 1px solid rgba(255, 255, 255, 0.85);
          }

          .social-media-why-content,
          .card-1 .social-media-why-content,
          .card-2 .social-media-why-content,
          .card-3 .social-media-why-content,
          .card-4 .social-media-why-content {

            position: absolute;

            top: 50% !important;

            left: 0;
            right: 0;

            transform: translateY(-50%) !important;

            padding: 0 24px;
          }

          .social-media-why-card:hover
          .social-media-why-content {

            top: 50% !important;
          }

          .social-media-why-bottom {
            width: 100%;

            min-height: 120px;

            margin-top: 35px;

            padding: 20px 15px;

            border-radius: 25px;
          }

          .social-media-why-bottom-main {
            font-size: 14px;
          }

          .social-media-why-bottom-sub {
            font-size: 14px;
          }
        }

      `}</style>
    </section>
  );
}

export default SocialMediaWhy;