
function EcommerceStatsSection() {
  const stats = [
    {
      number: "24/7",
      title: "Turnaround",
      description:
        "Save Big on in-house or agency fees with quick, 24/7 service delivery.",
      className: "stat-card-small",
    },
    {
      number: "50%+",
      title: "Measurable Growth",
      description:
        "Scale Quickly and outperform traditional agency models for faster results.",
      className: "stat-card-small",
    },
    {
      number: "₹100k",
      title: "Saving",
      description:
        "Cut Agency Fees by ₹100k annually with cost-effective solutions.",
      className: "stat-card-small",
    },
    {
      number: "02",
      title: "Hours Saved",
      description:
        "Only 2 hours of our management time ensures everything runs smoothly.",
      className: "stat-card-large",
    },
    {
      number: "30+",
      title: "On-Demand Services",
      description:
        "Instantly Available creative and marketing services, just when your brand needs them.",
      className: "stat-card-large",
    },
  ];

  return (
    <section className="ecommerce-stats-section">
      <div className="ecommerce-stats-container">

        {/* SECTION HEADING */}
        <div className="ecommerce-stats-heading">
          <h2>
            Introducing the Next Generation of
            <br />
            Digital Marketing
          </h2>
        </div>

        {/* STATISTICS CARDS */}
        <div className="ecommerce-stats-grid">

          {stats.map((stat, index) => (
            <div
              className={`ecommerce-stat-card ${stat.className}`}
              key={index}
            >
              <h3>{stat.number}</h3>

              <h4>{stat.title}</h4>

              <p>{stat.description}</p>
            </div>
          ))}

        </div>

      </div>

      <style>{`

        .ecommerce-stats-section {
          width: 100%;
          padding: 55px 0 75px;
          background: #000000;
          color: #ffffff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .ecommerce-stats-container {
          width: 100%;
          max-width: 1370px;
          margin: 0 auto;
          padding: 0 32px;
          box-sizing: border-box;
        }

        /* HEADING */

        .ecommerce-stats-heading {
          width: 100%;
          text-align: center;
          margin-bottom: 50px;
        }

        .ecommerce-stats-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          line-height: 1.25;
          font-weight: 400;
        }

        /* GRID */

        .ecommerce-stats-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 16px;
        }

        /* CARDS */

        .ecommerce-stat-card {
          min-width: 0;
          padding: 24px;
          background: #1f1f1f;
          border-radius: 30px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          transition:
            transform 0.3s ease,
            background 0.3s ease;
        }

        .ecommerce-stat-card:hover {
          transform: translateY(-5px);
          background: #242424;
        }

        .stat-card-small {
          grid-column: span 2;
          min-height: 230px;
        }

        .stat-card-large {
          grid-column: span 3;
          min-height: 220px;
        }

        /* NUMBER */

        .ecommerce-stat-card h3 {
          margin: 14px 0 12px;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          line-height: 1.2;
          font-weight: 700;
        }

        /* GRADIENT TITLE */

        .ecommerce-stat-card h4 {
          margin: 0 0 18px;
          width: fit-content;
          background: linear-gradient(
            90deg,
            #57408d 0%,
            #a43c69 55%,
            #c13d54 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 28px;
          line-height: 1.3;
          font-weight: 400;
        }

        /* DESCRIPTION */

        .ecommerce-stat-card p {
          margin: 0;
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.65;
          font-weight: 400;
        }

        /* TABLET */

        @media (max-width: 900px) {

          .ecommerce-stats-container {
            padding: 0 25px;
          }

          .ecommerce-stats-heading h2 {
            font-size: 34px;
          }

          .ecommerce-stat-card {
            padding: 22px;
            border-radius: 25px;
          }

          .ecommerce-stat-card h3 {
            font-size: 34px;
          }

          .ecommerce-stat-card h4 {
            font-size: 23px;
          }

          .ecommerce-stat-card p {
            font-size: 14px;
          }

        }

        /* MOBILE */

        @media (max-width: 600px) {

          .ecommerce-stats-section {
            padding: 45px 0 55px;
          }

          .ecommerce-stats-container {
            padding: 0 18px;
          }

          .ecommerce-stats-heading {
            margin-bottom: 32px;
          }

          .ecommerce-stats-heading h2 {
            font-size: 27px;
            line-height: 1.35;
          }

          .ecommerce-stats-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .stat-card-small,
          .stat-card-large {
            grid-column: span 1;
            min-height: 190px;
          }

          .ecommerce-stat-card {
            padding: 22px;
            border-radius: 23px;
          }

          .ecommerce-stat-card h3 {
            margin: 5px 0 10px;
            font-size: 34px;
          }

          .ecommerce-stat-card h4 {
            margin-bottom: 14px;
            font-size: 24px;
          }

          .ecommerce-stat-card p {
            font-size: 14px;
            line-height: 1.6;
          }

        }

      `}</style>
    </section>
  );
}

export default EcommerceStatsSection;
