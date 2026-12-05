function StandardSection() {
  const items = [
    {
      title: "End-to-End Full Coverage",
      subtitle: "One team, total digital brand control",
      description:
        "Secure your entire digital front. Our single, expert team conquers the entire landscape, ensuring a potent and consistent brand presence across all touchpoints.",
    },
    {
      title: "A Fully Unified Strategy",
      subtitle: "Integrated campaigns crush objectives synergistically.",
      description:
        "Shatter the silos. We architect integrated campaigns where every channel—SEO, paid media, and content—works in powerful synergy to crush your objectives.",
    },
    {
      title: "Uncompromising Clarity & Control",
      subtitle: "Clear visibility drives strategic success.",
      description:
        "Command your strategy with crystal-clear visibility. We provide full-funnel transparency and data-driven insights, putting you firmly in the driver's seat.",
    },
    {
      title: "Radical Time Efficiency",
      subtitle: "Seamless in-house extension saves time",
      description:
        "Reclaim your most valuable resource. We eliminate the grueling overhead of vetting and managing multiple freelancers, serving as your seamless, in-house extension.",
    },
  ];

  return (
    <section className="why-section">
      <div className="why-container">

        {/* Heading */}
        <h2 className="why-heading">
          Why Subscription-Based Digital Marketing Works
          <br />
          Better Then Traditional Agencies?
        </h2>

        {/* Cards */}
        <div className="why-cards">
          {items.map((item, index) => (
            <div className="why-card" key={index}>

              <div className="card-content">

                <h3>{item.title}</h3>

                <div className="card-subtitle">
                  {item.subtitle}
                </div>

                {/* Hidden normally, visible on hover */}
                <div className="card-description">
                  {item.description}
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Bottom message */}
        <div className="why-bottom">
          Stop paying for activity; start investing in outcomes. Our
          subscription model provides a full-funnel growth team relentlessly
          focused on your bottom line.
        </div>

      </div>

      <style>{`

        /* =========================
           SECTION
        ========================= */

        .why-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 0 0 65px;
          overflow: hidden;
        }

        .why-container {
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
        }


        /* =========================
           HEADING
        ========================= */

        .why-heading {
          margin: 0;
          padding-top: 5px;

          text-align: center;

          font-family: Georgia, "Times New Roman", serif;

          font-size: 23px;
          line-height: 1.15;

          font-weight: 400;

          color: #fff;
        }


        /* =========================
           CARDS AREA
        ========================= */

        .why-cards {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          margin-top: 38px;

          height: 375px;
        }


        /* =========================
           CARD
        ========================= */

        .why-card {
          position: relative;

          height: 375px;

          border-left: 1px solid #fff;

          overflow: hidden;

          cursor: default;
        }

        .why-card:last-child {
          border-right: 1px solid #fff;
        }


        /* =========================
           CARD CONTENT
           INCLINED / STAGGERED
        ========================= */

        .card-content {
          position: absolute;

          left: 11px;
          right: 15px;

          /* Default position */
          bottom: 62px;

          transition:
            bottom 0.35s ease;
        }


        /* =========================
           INDIVIDUAL INCLINED
           POSITIONS
        ========================= */

        /* Card 1 - Lowest */
        .why-card:nth-child(1) .card-content {
          bottom: 62px;
        }

        /* Card 2 - Slightly higher */
        .why-card:nth-child(2) .card-content {
          bottom: 95px;
        }

        /* Card 3 - Higher */
        .why-card:nth-child(3) .card-content {
          bottom: 145px;
        }

        /* Card 4 - Same upper level */
        .why-card:nth-child(4) .card-content {
          bottom: 199px;
        }


        /* =========================
           TITLE
        ========================= */

        .why-card h3 {
          margin: 0 0 10px;

          color: #fff;

          font-family: Georgia, "Times New Roman", serif;

          font-size: 18px;

          line-height: 1.45;

          font-weight: 700;
        }


        /* =========================
           PURPLE SUBTITLE
        ========================= */

        .card-subtitle {
          color: #713cff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 13px;

          line-height: 1.45;

          font-weight: 400;
        }


        /* =========================
           DESCRIPTION
           HIDDEN IN NORMAL STATE
        ========================= */

        .card-description {
          margin-top: 14px;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 13px;

          line-height: 1.45;

          font-weight: 400;

          max-height: 0;

          opacity: 0;

          overflow: hidden;

          transform: translateY(10px);

          transition:
            max-height 0.4s ease,
            opacity 0.3s ease,
            transform 0.3s ease;
        }


        /* =========================
           HOVER
        ========================= */

        .why-card:hover .card-description {
          max-height: 180px;

          opacity: 1;

          transform: translateY(0);
        }


        /* Keep inclined position
           when description opens */

        .why-card:hover .card-content {
          bottom: inherit;
        }

        .why-card:nth-child(1):hover .card-content {
          bottom: 45px;
        }

        .why-card:nth-child(2):hover .card-content {
          bottom: 78px;
        }

        .why-card:nth-child(3):hover .card-content {
          bottom: 128px;
        }

        .why-card:nth-child(4):hover .card-content {
          bottom: 128px;
        }


        /* =========================
           BOTTOM MESSAGE
        ========================= */

        .why-bottom {
          width: calc(100% - 95px);

          margin: 63px auto 0;

          min-height: 80px;

          padding: 20px 30px;

          box-sizing: border-box;

          border: 2px solid #38217d;

          border-radius: 50px;

          display: flex;

          align-items: center;

          justify-content: center;

          text-align: center;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 15px;

          line-height: 1.5;
        }


        /* =========================
           TABLET
        ========================= */

        @media (max-width: 900px) {

          .why-container {
            max-width: 90%;
          }

          .why-cards {
            height: auto;

            grid-template-columns:
              repeat(2, 1fr);
          }

          .why-card {
            height: 330px;
          }

          /* Reset stagger on tablet */
          .why-card:nth-child(1) .card-content,
          .why-card:nth-child(2) .card-content,
          .why-card:nth-child(3) .card-content,
          .why-card:nth-child(4) .card-content {
            bottom: 45px;
          }

          .why-bottom {
            width: 90%;
          }
        }


        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {

          .why-section {
            padding-bottom: 50px;
          }

          .why-heading {
            font-size: 20px;
          }

          .why-cards {
            grid-template-columns: 1fr;

            height: auto;

            margin-top: 30px;
          }

          .why-card {
            height: 280px;

            border-right: 1px solid #fff;
          }

          /* Normal mobile position */
          .why-card:nth-child(1) .card-content,
          .why-card:nth-child(2) .card-content,
          .why-card:nth-child(3) .card-content,
          .why-card:nth-child(4) .card-content {
            bottom: 45px;
          }

          .why-card h3 {
            font-size: 17px;
          }

          .card-subtitle,
          .card-description {
            font-size: 13px;
          }

          .why-bottom {
            width: 90%;

            margin-top: 40px;

            border-radius: 30px;

            font-size: 13px;
          }
        }

      `}</style>
    </section>
  );
}

export default StandardSection;