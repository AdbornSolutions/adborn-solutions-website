
function IndustriesStatsSection() {
  const stats = [
    {
      number: "24/7",
      title: "Hours Turnaround",
      description:
        "Save big on in-house or agency fees with our 24/7 turnaround.",
      size: "normal",
      color: "purple-pink",
    },
    {
      number: "50%+",
      title: "Output Growth",
      description:
        "Scale 50%+ Faster — Outperform the traditional agency model.",
      size: "normal",
      color: "purple-pink",
    },
    {
      number: "₹100k",
      title: "Saving",
      description:
        "Cut Agency Fees by ₹100K Annually.",
      size: "normal",
      color: "blue-green",
    },
    {
      number: "10",
      title: "Extra Hours/Week",
      description:
        "Only 2 hours of our management time keeps everything running smoothly.",
      size: "wide",
      color: "blue-green",
    },
    {
      number: "30+",
      title: "Services On Tap",
      description:
        "30+ Creative & Marketing Services — Instantly available, exactly when your brand needs them.",
      size: "wide",
      color: "purple-pink",
    },
  ];

  return (
    <section className="industries-stats-section">

      <div className="industries-stats-container">

        {/* Heading */}
        <div className="industries-stats-heading">
          <h2>
            Meet the new generation of digital
            <br />
            marketing services
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="industries-stats-grid">

          {stats.map((item, index) => (
            <article
              className={`industries-stat-card ${item.size}`}
              key={index}
            >

              <h3 className="industries-stat-number">
                {item.number}
              </h3>

              <h4 className={`industries-stat-title ${item.color}`}>
                {item.title}
              </h4>

              <p className="industries-stat-description">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </div>

      <style>{`

        /* MAIN SECTION */

        .industries-stats-section {
          position: relative;
          width: 100%;
          padding: 55px 0 75px;
          background: #000000;
          overflow: hidden;
          box-sizing: border-box;
        }

        .industries-stats-container {
          width: 100%;
          max-width: 1420px;
          margin: 0 auto;
          padding: 0 60px;
          box-sizing: border-box;
        }


        /* SECTION HEADING */

        .industries-stats-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 52px;
        }

        .industries-stats-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          font-weight: 700;
          line-height: 1.22;
          letter-spacing: -0.5px;
        }


        /* GRID */

        .industries-stats-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 16px;
          width: 100%;
        }


        /* CARDS */

        .industries-stat-card {
          position: relative;
          grid-column: span 2;
          min-width: 0;
          min-height: 230px;
          padding: 39px 24px 25px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          background: #202020;
          border: 1px solid rgba(255, 255, 255, 0.025);
          border-radius: 32px;
          box-sizing: border-box;
          overflow: hidden;

          transition:
            transform 0.35s ease,
            background 0.35s ease,
            box-shadow 0.35s ease,
            border-color 0.35s ease;
        }

        .industries-stat-card.wide {
          grid-column: span 3;
          min-height: 225px;
        }


        /* CARD HOVER */

        .industries-stat-card:hover {
          transform: translateY(-6px);
          background: #252329;
          border-color: rgba(142, 91, 255, 0.2);
          box-shadow:
            0 15px 35px rgba(0, 0, 0, 0.3),
            0 0 24px rgba(119, 70, 230, 0.08);
        }


        /* NUMBERS */

        .industries-stat-number {
          margin: 0 0 15px;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          line-height: 1.1;
          font-weight: 700;
          letter-spacing: -0.7px;
        }


        /* GRADIENT TITLES */

        .industries-stat-title {
          width: fit-content;
          margin: 0 0 21px;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 30px;
          line-height: 1.2;
          font-weight: 400;
          letter-spacing: -0.5px;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .industries-stat-title.purple-pink {
          background-image: linear-gradient(
            100deg,
            #57348c 0%,
            #a72d60 100%
          );
        }

        .industries-stat-title.blue-green {
          background-image: linear-gradient(
            100deg,
            #6c79a9 0%,
            #12bd70 100%
          );
        }


        /* DESCRIPTION */

        .industries-stat-description {
          max-width: 100%;
          margin: auto 0 0;
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.6;
          font-weight: 400;
        }


        /* TABLET */

        @media (max-width: 1000px) {

          .industries-stats-container {
            padding: 0 35px;
          }

          .industries-stats-heading h2 {
            font-size: 36px;
          }

          .industries-stat-card {
            padding: 32px 20px 23px;
            min-height: 220px;
          }

          .industries-stat-title {
            font-size: 26px;
          }

        }


        /* MOBILE */

        @media (max-width: 700px) {

          .industries-stats-section {
            padding: 55px 0 60px;
          }

          .industries-stats-container {
            padding: 0 22px;
          }

          .industries-stats-heading {
            margin-bottom: 35px;
          }

          .industries-stats-heading h2 {
            font-size: 30px;
            line-height: 1.25;
          }

          .industries-stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
          }

          .industries-stat-card,
          .industries-stat-card.wide {
            grid-column: span 1;
            min-height: 215px;
            padding: 27px 18px 22px;
            border-radius: 25px;
          }

          .industries-stat-number {
            font-size: 34px;
          }

          .industries-stat-title {
            font-size: 23px;
            margin-bottom: 15px;
          }

          .industries-stat-description {
            font-size: 13px;
          }

        }


        /* SMALL MOBILE */

        @media (max-width: 450px) {

          .industries-stats-container {
            padding: 0 16px;
          }

          .industries-stats-heading h2 {
            font-size: 26px;
          }

          .industries-stats-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .industries-stat-card,
          .industries-stat-card.wide {
            grid-column: span 1;
            min-height: 190px;
            padding: 27px 22px;
          }

          .industries-stat-number {
            font-size: 36px;
          }

          .industries-stat-title {
            font-size: 26px;
          }

          .industries-stat-description {
            font-size: 14px;
          }

        }

      `}</style>

    </section>
  );
}

export default IndustriesStatsSection;
