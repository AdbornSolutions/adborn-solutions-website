function StandardSection() {
  const stats = [
    {
      number: "24/7",
      title: "Availability",
      description:
        "Save big on in-house or agency fees with our 24/7 turnaround.",
    },
    {
      number: "Upto ₹100K",
      title: "Saved",
      description:
        "Cut Agency Fees by ₹100K Annually.",
    },
    {
      number: "30+",
      title: "Creative & Marketing Services",
      description:
        "Instantly available, exactly when your brand needs them.",
    },
    {
      number: "50%+",
      title: "Faster Growth",
      description:
        "Scale 50%+ Faster — Outperform the traditional agency model.",
    },
    {
      number: "2 hours",
      title: "A Week",
      description:
        "Only 2 hours of our management time keeps everything running smoothly.",
    },
    {
      number: "1%",
      title: "Top 1% Global Experts",
      description:
        "Work with vetted global talent who deliver world-class marketing that drives ROI.",
    },
  ];

  return (
    <section className="standard-section">
      <div className="standard-container">

        <div className="standard-heading">
          <h2>
            The New Standard in
            <br />
            Digital Marketing Services
          </h2>

          <div className="heading-wave">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <div className="standard-grid">
          {stats.map((item, index) => (
            <div className="standard-card" key={index}>
              <div className="card-number">{item.number}</div>

              <div className="card-title">
                {item.title}
              </div>

              <p>{item.description}</p>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .standard-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 75px 0 100px;
          position: relative;
          overflow: hidden;
        }

        .standard-section::after {
          content: "";
          position: absolute;
          width: 700px;
          height: 600px;
          right: -300px;
          top: 50%;
          transform: translateY(-50%);
          background: radial-gradient(
            circle,
            rgba(105, 64, 255, 0.35) 0%,
            rgba(71, 39, 150, 0.18) 35%,
            rgba(0, 0, 0, 0) 70%
          );
          pointer-events: none;
        }

        .standard-container {
          width: calc(100% - 120px);
          max-width: 1168px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        /* HEADING */

        .standard-heading {
          text-align: center;
          margin-bottom: 48px;
        }

        .standard-heading h2 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 42px;
          font-weight: 400;
          line-height: 1.18;
          letter-spacing: -0.5px;
        }

        .heading-wave {
          width: 535px;
          max-width: 80%;
          height: 10px;
          margin: 7px auto 0;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0;
        }

        .heading-wave span {
          width: 105px;
          height: 7px;
          border-top: 3px solid #fff;
          border-radius: 50%;
          transform: rotate(2deg);
        }

        .heading-wave span:nth-child(2) {
          transform: translateY(2px) rotate(-2deg);
        }

        .heading-wave span:nth-child(3) {
          transform: translateY(-1px) rotate(2deg);
        }

        .heading-wave span:nth-child(4) {
          transform: translateY(2px) rotate(-2deg);
        }

        .heading-wave span:nth-child(5) {
          transform: rotate(2deg);
        }

        /* GRID */

        .standard-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }

        /* CARD */

        .standard-card {
          min-height: 180px;
          padding: 25px 20px;
          box-sizing: border-box;

          background: rgba(4, 2, 10, 0.75);

          /*
            ONLY CHANGE:
            Purple/gradient border → WHITE
          */
          border: 1px solid #ffffff;

          border-radius: 0;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;

          text-align: center;
          position: relative;

          box-shadow:
            0 0 12px rgba(44, 205, 255, 0.08);

          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease,
            border-color 0.3s ease;
        }

        .standard-card:hover {
          transform: translateY(-5px);

          box-shadow:
            0 0 25px rgba(87, 91, 255, 0.25),
            0 0 45px rgba(37, 205, 255, 0.08);
        }

        .card-number {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 25px;
          line-height: 1.2;
          font-weight: 500;
          color: #fff;
          margin-bottom: 3px;
        }

        .card-title {
          font-family: Arial, Helvetica, sans-serif;
          color: #fff;
          font-size: 18px;
          line-height: 1.3;
          font-weight: 500;
          margin-bottom: 15px;
        }

        .standard-card p {
          width: 100%;
          max-width: 300px;
          margin: 0;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 14px;
          line-height: 1.5;
          font-weight: 400;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .standard-container {
            width: calc(100% - 60px);
          }

          .standard-heading h2 {
            font-size: 36px;
          }

          .standard-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 25px;
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .standard-section {
            padding: 55px 0 70px;
          }

          .standard-container {
            width: calc(100% - 30px);
          }

          .standard-heading {
            margin-bottom: 35px;
          }

          .standard-heading h2 {
            font-size: 29px;
            line-height: 1.2;
          }

          .heading-wave {
            max-width: 95%;
          }

          .heading-wave span {
            width: 55px;
          }

          .standard-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .standard-card {
            min-height: 175px;
            padding: 25px 18px;
          }

          .card-number {
            font-size: 23px;
          }

          .card-title {
            font-size: 17px;
          }

          .standard-card p {
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  );
}

export default StandardSection;