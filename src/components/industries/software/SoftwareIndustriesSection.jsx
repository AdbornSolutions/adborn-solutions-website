
function SoftwareIndustriesSection() {
  const industryRows = [
    [
      "SaaS Platforms & Cloud Solutions",
      "IT Security & Cybersecurity",
      "Artificial Intelligence (AI) & Machine Learning",
    ],
    [
      "Blockchain Development",
      "Custom Software & Product Development",
      "Mobile & Web App Development",
      "DevOps & Automation",
    ],
    [
      "Internet of Things (IoT) Solutions",
      "Digital Transformation Services",
      "Virtual Reality (VR) & Augmented Reality (AR)",
    ],
    [
      "Robotics & Process Automation",
      "HealthTech Software Solutions",
      "LegalTech Software Solutions",
      "EdTech Software Solutions",
    ],
  ];

  return (
    <section className="software-industries-section">

      <div className="software-industries-container">

        {/* SECTION HEADING */}
        <h2 className="software-industries-heading">
          We deliver innovative software solutions across
          <br />
          diverse industries
        </h2>

        {/* INDUSTRY LIST */}
        <div className="software-industries-rows">

          {industryRows.map((row, rowIndex) => (
            <div
              className={`software-industries-row row-${rowIndex + 1}`}
              key={rowIndex}
            >

              {row.map((industry, index) => (
                <div
                  className="software-industry-item"
                  key={industry}
                  style={{ "--item-index": index }}
                >
                  {industry}
                </div>
              ))}

            </div>
          ))}

        </div>

      </div>

      <style>{`

        .software-industries-section {
          width: 100%;
          position: relative;
          padding: 85px 5% 65px;
          background: #000000;
          color: #ffffff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .software-industries-container {
          width: 100%;
          max-width: 1250px;
          margin: 0 auto;
        }

        /* HEADING */

        .software-industries-heading {
          margin: 0 auto;
          max-width: 1000px;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 42px;
          line-height: 1.25;
          font-weight: 400;
          letter-spacing: -0.5px;
          text-align: center;
        }

        /* INDUSTRY ROWS */

        .software-industries-rows {
          width: 100%;
          margin-top: 55px;
          display: flex;
          flex-direction: column;
          gap: 45px;
        }

        .software-industries-row {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 35px;
        }

        /* INDUSTRY TEXT */

        .software-industry-item {
          flex: 1;
          max-width: 280px;
          min-width: 0;
          min-height: 48px;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 5px 10px;
          color: #a0a0a0;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.35;
          font-weight: 400;
          text-align: center;
          box-sizing: border-box;
          transition:
            color 0.3s ease,
            transform 0.3s ease;
        }

        .software-industry-item:hover {
          color: #ffffff;
          transform: translateY(-3px);
        }

        /* TABLET */

        @media (max-width: 1000px) {

          .software-industries-section {
            padding: 75px 35px 60px;
          }

          .software-industries-heading {
            font-size: 36px;
          }

          .software-industries-rows {
            gap: 30px;
          }

          .software-industries-row {
            gap: 15px;
          }

          .software-industry-item {
            font-size: 15px;
          }

        }

        /* MOBILE */

        @media (max-width: 650px) {

          .software-industries-section {
            padding: 65px 20px 55px;
          }

          .software-industries-heading {
            font-size: 29px;
            line-height: 1.35;
          }

          .software-industries-heading br {
            display: none;
          }

          .software-industries-rows {
            margin-top: 35px;
            gap: 15px;
          }

          .software-industries-row {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }

          .software-industry-item {
            min-height: 65px;
            padding: 8px;
            font-size: 14px;
            line-height: 1.4;
          }

        }

        @media (max-width: 380px) {

          .software-industries-heading {
            font-size: 26px;
          }

          .software-industry-item {
            font-size: 13px;
          }

        }

      `}</style>

    </section>
  );
}

export default SoftwareIndustriesSection;
