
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

        {/* HEADING */}
        <div className="standard-heading">

          <h2>
            The New Standard in
            <br />
            Digital Marketing Services
          </h2>

          {/* CONTINUOUS WAVY LINE */}
          <div className="heading-wave">
            <svg
              viewBox="0 0 590 16"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="
                  M 0 8
                  Q 15 0 30 8
                  T 60 8
                  T 90 8
                  T 120 8
                  T 150 8
                  T 180 8
                  T 210 8
                  T 240 8
                  T 270 8
                  T 300 8
                  T 330 8
                  T 360 8
                  T 390 8
                  T 420 8
                  T 450 8
                  T 480 8
                  T 510 8
                  T 540 8
                  T 570 8
                  T 590 8
                "
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

        </div>

        {/* STATS GRID */}
        <div className="standard-grid">

          {stats.map((item, index) => (
            <div className="standard-card" key={index}>

              <div className="card-number">
                {item.number}
              </div>

              <div className="card-title">
                {item.title}
              </div>

              <p>{item.description}</p>

            </div>
          ))}

        </div>

      </div>

      <style>{`

        /* =====================================
           MAIN SECTION
        ===================================== */

        .standard-section {
          width: 100vw;
          max-width: 100vw;
          margin-left: calc(50% - 50vw);
          background: #000000;
          color: #ffffff;

          min-height: 760px;
          padding: 100px 0 120px;

          position: relative;
          overflow: hidden;
          overflow-x: clip;
          box-sizing: border-box;
        }

        @media (min-width: 1440px) {
          .standard-section {
            min-height: 920px;
            padding: 140px 0 160px;
          }

          .standard-heading {
            margin-bottom: 64px;
          }

          .standard-heading h2 {
            font-size: 52px;
          }

          .standard-grid {
            gap: 52px;
          }

          .standard-card {
            min-height: 250px;
            padding: 40px 32px;
          }

          .card-number {
            font-size: 30px;
          }

          .card-title {
            font-size: 21px;
          }

          .standard-card p {
            font-size: 16px;
            max-width: 360px;
          }
        }

        @media (min-width: 1920px) {
          .standard-section {
            min-height: 1040px;
            padding: 170px 0 190px;
          }

          .standard-container {
            padding-right: 7vw;
            padding-left: 7vw;
          }

          .standard-heading h2 {
            font-size: 60px;
          }

          .standard-grid {
            gap: 64px;
          }

          .standard-card {
            min-height: 290px;
            padding: 48px 38px;
          }
        }

        /* PURPLE BACKGROUND GLOW */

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

        /* =====================================
           CONTAINER
        ===================================== */

        .standard-container {
          width: 100%;
          max-width: none;

          margin: 0;
          padding: 0 clamp(20px, 5vw, 80px);

          position: relative;
          z-index: 1;

          box-sizing: border-box;
        }

        /* =====================================
           HEADING
        ===================================== */

        .standard-heading {
          width: 100%;

          text-align: center;

          margin-bottom: 48px;
        }

        .standard-heading h2 {
          margin: 0;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;

          font-size: 42px;
          font-weight: 400;

          line-height: 1.18;
          letter-spacing: -0.5px;
        }

        /* =====================================
           WAVY CURVE UNDER HEADING
        ===================================== */

        .heading-wave {
          width: 590px;
          max-width: 85%;

          height: 16px;

          margin: 7px auto 0;

          display: block;
        }

        .heading-wave svg {
          display: block;

          width: 100%;
          height: 100%;

          overflow: visible;
        }

        .heading-wave path {
          stroke: #ffffff;
          stroke-width: 2.5;
          fill: none;
          stroke-linecap: round;
        }

        /* =====================================
           STATS GRID
        ===================================== */

        .standard-grid {
          width: 100%;

          display: grid;

          grid-template-columns: repeat(3, minmax(0, 1fr));

          gap: 40px;
        }

        /* =====================================
           CARDS
        ===================================== */

        .standard-card {
          min-height: 210px;

          padding: 32px 24px;

          box-sizing: border-box;

          background: rgba(4, 2, 10, 0.75);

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

        /* =====================================
           CARD NUMBER
        ===================================== */

        .card-number {
          font-family: Arial, Helvetica, sans-serif;

          font-size: 25px;
          line-height: 1.2;

          font-weight: 500;
          color: #ffffff;

          margin-bottom: 3px;
        }

        /* =====================================
           CARD TITLE
        ===================================== */

        .card-title {
          font-family: Arial, Helvetica, sans-serif;

          color: #ffffff;

          font-size: 18px;
          line-height: 1.3;

          font-weight: 500;

          margin-bottom: 15px;
        }

        /* =====================================
           CARD DESCRIPTION
        ===================================== */

        .standard-card p {
          width: 100%;
          max-width: 300px;

          margin: 0;

          color: #ffffff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 14px;
          line-height: 1.5;

          font-weight: 400;
        }

        /* =====================================
           TABLET RESPONSIVE
        ===================================== */

        @media (max-width: 900px) {

          .standard-section {
            min-height: 700px;
            padding: 85px 0 100px;
          }

          .standard-container {
            width: 100%;
            padding: 0 30px;
          }

          .standard-heading h2 {
            font-size: 36px;
          }

          .heading-wave {
            width: 500px;
          }

          .standard-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 25px;
          }

          .standard-card {
            min-height: 200px;
          }

        }

        /* =====================================
           MOBILE RESPONSIVE
        ===================================== */

        @media (max-width: 600px) {

          .standard-section {
            min-height: auto;
            padding: 70px 0 85px;
          }

          .standard-container {
            width: 100%;
            padding: 0 15px;
          }

          .standard-heading {
            margin-bottom: 35px;
          }

          .standard-heading h2 {
            font-size: 29px;
            line-height: 1.2;
            letter-spacing: -0.3px;
          }

          .standard-heading h2 br {
            display: block;
          }

          .heading-wave {
            width: 100%;
            max-width: 95%;

            height: 13px;

            margin-top: 8px;
          }

          .heading-wave path {
            stroke-width: 2.5;
          }

          .standard-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .standard-card {
            width: 100%;
            min-height: 190px;

            padding: 30px 20px;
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

          .standard-section::after {
            width: 350px;
            height: 350px;
            right: -220px;
          }

        }

        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 380px) {

          .standard-container {
            width: 100%;
            padding: 0 14px;
          }

          .standard-heading h2 {
            font-size: 26px;
          }

          .heading-wave {
            max-width: 98%;
            height: 12px;
          }

          .standard-card {
            padding: 22px 15px;
          }

        }

        /* =====================================
           ACCESSIBILITY
        ===================================== */

        @media (prefers-reduced-motion: reduce) {

          .standard-card {
            transition: none;
          }

        }

      `}</style>

    </section>
  );
}

export default StandardSection;
