


const AboutMilestonesSection = () => {
  const milestones = [
    {
      number: "98%",
      title: "Client Satisfaction",
      text: "Trusted by clients worldwide. Proudly delivering 98% satisfaction every time.",
    },
    {
      number: "200+",
      title: "Successful Projects",
      text: "Proven expertise you can rely on. 200+ successful projects delivered with excellence.",
    },
    {
      number: "10+",
      title: "Cities",
      text: "Delivering solutions beyond boundaries. Trusted presence across 5+ cities.",
    },
  ];

  return (
    <section className="about-milestones-section">
      <div className="about-milestones-container">

        {/* Heading */}
        <div className="about-milestones-heading">
          <h2>Our Milestones of Success</h2>
        </div>

        {/* Cards */}
        <div className="about-milestones-grid">
          {milestones.map((item, index) => (
            <div className="about-milestone-card" key={index}>

              <div className="milestone-number">
                {item.number}
              </div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>

            </div>
          ))}
        </div>

      </div>

      <style>{`
        .about-milestones-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 75px 0 95px;
          box-sizing: border-box;
        }

        .about-milestones-container {
          width: 100%;
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        /* HEADING */

        .about-milestones-heading {
          margin-bottom: 55px;
        }

        .about-milestones-heading h2 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 36px;
          line-height: 1.2;
          font-weight: 400;
          letter-spacing: normal;
        }

        /* GRID */

        .about-milestones-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          width: 100%;
        }

        /* CARD */

        .about-milestone-card {
          min-height: 275px;
          padding: 24px 23px 28px;
          background: #1b1b1b;
          border-radius: 16px;
          box-sizing: border-box;

          display: flex;
          flex-direction: column;

          transition:
            transform 0.3s ease,
            background 0.3s ease;
        }

        .about-milestone-card:hover {
          transform: translateY(-5px);
          background: #202020;
        }

        /* NUMBER */

        .milestone-number {
          margin-bottom: 18px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 34px;
          line-height: 1;
          font-weight: 700;
          letter-spacing: normal;
        }

        /* TITLE */

        .about-milestone-card h3 {
          margin: 0 0 12px;
          color: #874bd1;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 24px;
          line-height: 1.25;
          font-weight: 700;
          letter-spacing: normal;
        }

        /* DESCRIPTION */

        .about-milestone-card p {
          margin: 0;
          color: #fff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.55;
          font-weight: 400;
          letter-spacing: normal;
          word-spacing: normal;
          font-stretch: normal;
          white-space: normal;
          text-align: left;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .about-milestones-section {
            padding: 65px 0 80px;
          }

          .about-milestones-heading {
            margin-bottom: 42px;
          }

          .about-milestones-heading h2 {
            font-size: 33px;
          }

          .about-milestones-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .about-milestone-card:last-child {
            grid-column: 1 / -1;
            max-width: calc(50% - 11px);
          }
        }

        /* MOBILE */

        @media (max-width: 600px) {
          .about-milestones-section {
            padding: 55px 0 65px;
          }

          .about-milestones-container {
            padding: 0 20px;
          }

          .about-milestones-heading {
            margin-bottom: 32px;
          }

          .about-milestones-heading h2 {
            font-size: 29px;
          }

          .about-milestones-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .about-milestone-card {
            min-height: 245px;
            padding: 23px 21px 26px;
          }

          .about-milestone-card:last-child {
            grid-column: auto;
            max-width: none;
          }

          .milestone-number {
            font-size: 31px;
          }

          .about-milestone-card h3 {
            font-size: 22px;
          }

          .about-milestone-card p {
            font-size: 16px;
            line-height: 1.55;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutMilestonesSection;
