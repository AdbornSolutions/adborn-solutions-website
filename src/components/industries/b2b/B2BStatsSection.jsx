
function B2BStatsSection() {
  const stats = [
    {
      number: "24/7",
      title: "Hours Delivery",
      description:
        "Save big on in-house or agency fees with our 24/7 turnaround.",
      className: "b2b-stat-one",
    },
    {
      number: "50%+",
      title: "Measurable Growth",
      description:
        "Scale 50%+ Faster — Outperform the traditional agency model.",
      className: "b2b-stat-two",
    },
    {
      number: "₹100k",
      title: "Saving",
      description:
        "Cut Agency Fees by 100k INR Annually.",
      className: "b2b-stat-three",
    },
    {
      number: "10",
      title: "Extra Hours/Week",
      description:
        "Only 2 hours of our management time keeps everything running smoothly.",
      className: "b2b-stat-four",
    },
    {
      number: "30+",
      title: "Services On Tap",
      description:
        "30+ Creative & Marketing Services — Instantly available, exactly when your brand needs them.",
      className: "b2b-stat-five",
    },
  ];

  return (
    <section className="b2b-stats-section">
      <div className="b2b-stats-container">

        <h2 className="b2b-stats-heading">
          Elite B2B Marketing Solutions
        </h2>

        <div className="b2b-stats-grid">
          {stats.map((stat) => (
            <article
              className={`b2b-stat-card ${stat.className}`}
              key={stat.number}
            >
              <h3>{stat.number}</h3>
              <div className="b2b-stat-title">
                {stat.title}
              </div>
              <p>{stat.description}</p>
            </article>
          ))}
        </div>

      </div>

      <style>{`
        .b2b-stats-section {
          width: 100%;
          padding: 20px 0 75px;
          background: #000000;
          color: #ffffff;
          box-sizing: border-box;
        }

        .b2b-stats-container {
          width: 100%;
          max-width: 1370px;
          margin: 0 auto;
          padding: 0 35px;
          box-sizing: border-box;
        }

        .b2b-stats-heading {
          margin: 0 0 48px;
          color: #ffffff;
          text-align: center;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 42px;
          line-height: 1.25;
          font-weight: 700;
        }

        .b2b-stats-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 16px;
          width: 100%;
        }

        .b2b-stat-card {
          grid-column: span 2;
          min-width: 0;
          min-height: 225px;
          padding: 38px 24px 25px;
          border-radius: 32px;
          background: #1e1e1e;
          box-sizing: border-box;
          transition:
            transform 0.3s ease,
            background 0.3s ease,
            box-shadow 0.3s ease;
        }

        .b2b-stat-card:hover {
          transform: translateY(-6px);
          background: #242424;
          box-shadow: 0 12px 35px rgba(116, 70, 210, 0.12);
        }

        .b2b-stat-card h3 {
          margin: 0 0 12px;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 40px;
          line-height: 1.2;
          font-weight: 700;
        }

        .b2b-stat-title {
          width: fit-content;
          margin: 0 0 22px;
          background: linear-gradient(
            100deg,
            #5532a7,
            #a83c68,
            #20a879
          );
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 29px;
          line-height: 1.3;
          font-weight: 400;
        }

        .b2b-stat-card p {
          margin: 0;
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.55;
          font-weight: 400;
        }

        .b2b-stat-four {
          grid-column: 1 / span 3;
        }

        .b2b-stat-five {
          grid-column: 4 / span 3;
        }

        @media (max-width: 900px) {
          .b2b-stats-container {
            padding: 0 28px;
          }

          .b2b-stats-heading {
            font-size: 36px;
          }

          .b2b-stat-card {
            min-height: 210px;
            padding: 30px 20px 22px;
          }

          .b2b-stat-card h3 {
            font-size: 35px;
          }

          .b2b-stat-title {
            font-size: 23px;
          }
        }

        @media (max-width: 600px) {
          .b2b-stats-section {
            padding: 20px 0 55px;
          }

          .b2b-stats-container {
            padding: 0 20px;
          }

          .b2b-stats-heading {
            margin-bottom: 30px;
            font-size: 29px;
          }

          .b2b-stats-grid {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .b2b-stat-card,
          .b2b-stat-four,
          .b2b-stat-five {
            grid-column: 1;
            min-height: 190px;
            padding: 28px 22px;
            border-radius: 25px;
          }

          .b2b-stat-card h3 {
            font-size: 34px;
          }

          .b2b-stat-title {
            margin-bottom: 15px;
            font-size: 24px;
          }

          .b2b-stat-card p {
            font-size: 14px;
          }
        }
      `}</style>
    </section>
  );
}

export default B2BStatsSection;
