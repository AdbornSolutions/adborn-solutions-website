
import searchIcon from "../../assets/images/Group-63.png";
import targetIcon from "../../assets/images/Group-64.png";
import rocketIcon from "../../assets/images/Group-65.png";
import growthIcon from "../../assets/images/Group-66.png";
import clockIcon from "../../assets/images/Group-67.png";

function SubscriptionWorkflow() {
  const workflowItems = [
    {
      number: "01",
      icon: searchIcon,
      title: "Your Dedicated Strategic Partner",
      description:
        "A dedicated point of contact, paired with an industry-aligned strategist, guides your roadmap, coordinates our team, and drives measurable results.",
    },
    {
      number: "02",
      icon: targetIcon,
      title: "Customized Monthly Plan",
      description:
        "A flexible, goal-driven strategy prioritizes key tasks and channels, with our SEO, PPC, content, and design experts delivering seamless, impactful campaigns.",
    },
    {
      number: "03",
      icon: rocketIcon,
      title: "Scalable Strategy",
      description:
        "Built on your goals and audit insights, our high-performance roadmap delivers rapid results while fostering long-term growth.",
    },
    {
      number: "04",
      icon: growthIcon,
      title: "Maximize Your Hours",
      description:
        "Your monthly hours become tangible deliverables—campaigns, creatives, audits, and more. Need to pivot? We adapt instantly to your priorities.",
    },
    {
      number: "05",
      icon: clockIcon,
      title: "Transparent Results",
      description:
        "Clear, goal-focused reports reveal what works and why, with real-time adjustments to optimize campaigns and drive measurable growth.",
    },
  ];

  return (
    <section className="subscription-workflow">

      {/* HEADER */}
      <div className="workflow-header">
        <h2>
          Our Subscription-Based Digital Workflow — a scalable
          <br />
          strategy designed to deliver maximum ROI at every stage
          <br />
          of your growth.
        </h2>

        <p>
          Maximize ROI with a scalable strategy tailored for your business growth. Our
          <br />
          comprehensive approach crafts data-driven plans that engage and convert, leveraging
          <br />
          deep insights and expertise. Here’s how we transform your brand’s journey:
        </p>
      </div>

      {/* TOP DIVIDER */}
      <div className="workflow-top-divider" />

      {/* WORKFLOW ROWS */}
      <div className="workflow-list">

        {workflowItems.map((item) => (
          <div className="workflow-row" key={item.number}>

            {/* NUMBER */}
            <div className="workflow-number">
              {item.number}
            </div>

            {/* ICON IMAGE */}
            <div className="workflow-icon">
              <img
                src={item.icon}
                alt={item.title}
                loading="lazy"
              />
            </div>

            {/* TITLE */}
            <div className="workflow-title">
              <h3>{item.title}</h3>
            </div>

            {/* DESCRIPTION */}
            <div className="workflow-description">
              <p>{item.description}</p>
            </div>

          </div>
        ))}

      </div>

      <style>{`

        /* =====================================
           MAIN SECTION
        ===================================== */

        .subscription-workflow {
          width: 100%;
          background: #000000;
          color: #ffffff;
          padding: 70px 4.5% 85px;
          box-sizing: border-box;
          overflow: hidden;
        }

        /* =====================================
           HEADER
        ===================================== */

        .workflow-header {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          text-align: center;
        }

        .workflow-header h2 {
          margin: 0;
          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 42px;
          line-height: 1.18;
          font-weight: 400;
          letter-spacing: -0.5px;
        }

        .workflow-header p {
          margin: 27px auto 0;
          color: #929292;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* =====================================
           TOP DIVIDER
        ===================================== */

        .workflow-top-divider {
          width: 100%;
          height: 1px;
          background: #ffffff;
          margin-top: 54px;
        }

        /* =====================================
           WORKFLOW LIST
        ===================================== */

        .workflow-list {
          width: 100%;
        }

        /* =====================================
           WORKFLOW ROW
        ===================================== */

        .workflow-row {
          width: 100%;
          min-height: 131px;

          display: grid;

          grid-template-columns:
            174px
            136px
            minmax(0, 1fr)
            minmax(0, 1.1fr);

          align-items: center;

          border-bottom: 3px solid #ffffff;
          box-sizing: border-box;
        }

        /* =====================================
           NUMBER
        ===================================== */

        .workflow-number {
          color: #858585;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 30px;
          font-weight: 400;
          line-height: 1;
        }

        /* =====================================
           ICON IMAGE
        ===================================== */

        .workflow-icon {
          width: 88px;
          height: 88px;

          display: flex;
          align-items: center;
          justify-content: center;

          flex-shrink: 0;
          box-sizing: border-box;
        }

        .workflow-icon img {
          display: block;

          width: 100%;
          height: 100%;

          object-fit: contain;
          object-position: center;

          transition:
            transform 0.35s ease,
            filter 0.35s ease;
        }

        .workflow-row:hover .workflow-icon img {
          transform: scale(1.06);

          filter: drop-shadow(
            0 0 8px rgba(111, 96, 255, 0.4)
          );
        }

        /* =====================================
           TITLE
        ===================================== */

        .workflow-title {
          min-width: 0;
          padding-right: 20px;
        }

        .workflow-title h3 {
          margin: 0;

          color: #ffffff;

          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          line-height: 1.25;
          font-weight: 400;
        }

        /* =====================================
           DESCRIPTION
        ===================================== */

        .workflow-description {
          min-width: 0;
          padding-left: 20px;
        }

        .workflow-description p {
          max-width: 510px;
          margin: 0;

          color: #858585;

          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.5;
          font-weight: 400;
        }

        /* =====================================
           LARGE LAPTOP
        ===================================== */

        @media (max-width: 1200px) {

          .workflow-row {
            grid-template-columns:
              115px
              105px
              minmax(0, 1fr)
              minmax(0, 1.1fr);
          }

          .workflow-icon {
            width: 78px;
            height: 78px;
          }

          .workflow-title h3 {
            font-size: 21px;
          }

          .workflow-description {
            padding-left: 12px;
          }

          .workflow-description p {
            font-size: 14px;
          }

        }

        /* =====================================
           TABLET
        ===================================== */

        @media (max-width: 900px) {

          .subscription-workflow {
            padding: 60px 35px 70px;
          }

          .workflow-header h2 {
            font-size: 34px;
          }

          .workflow-header p {
            font-size: 15px;
          }

          .workflow-row {
            min-height: 115px;

            grid-template-columns:
              65px
              85px
              minmax(0, 0.9fr)
              minmax(0, 1.1fr);

            border-bottom-width: 2px;
          }

          .workflow-number {
            font-size: 23px;
          }

          .workflow-icon {
            width: 68px;
            height: 68px;
          }

          .workflow-title {
            padding-right: 12px;
          }

          .workflow-title h3 {
            font-size: 18px;
          }

          .workflow-description {
            padding-left: 8px;
          }

          .workflow-description p {
            font-size: 13px;
            line-height: 1.5;
          }

        }

        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 650px) {

          .subscription-workflow {
            padding: 50px 22px 60px;
          }

          .workflow-header h2 {
            font-size: 28px;
            line-height: 1.25;
          }

          .workflow-header h2 br {
            display: none;
          }

          .workflow-header p {
            margin-top: 18px;
            font-size: 14px;
            line-height: 1.6;
          }

          .workflow-header p br {
            display: none;
          }

          .workflow-top-divider {
            margin-top: 32px;
          }

          .workflow-row {
            min-height: auto;

            display: grid;

            grid-template-columns: 42px 65px minmax(0, 1fr);

            column-gap: 10px;
            row-gap: 13px;

            padding: 20px 0;

            border-bottom-width: 2px;
          }

          .workflow-number {
            font-size: 19px;
          }

          .workflow-icon {
            width: 60px;
            height: 60px;
          }

          .workflow-title {
            padding: 0;
          }

          .workflow-title h3 {
            font-size: 18px;
            line-height: 1.3;
          }

          .workflow-description {
            grid-column: 2 / 4;
            padding: 0;
          }

          .workflow-description p {
            max-width: 100%;
            font-size: 13px;
            line-height: 1.6;
          }

        }

        /* =====================================
           SMALL MOBILE
        ===================================== */

        @media (max-width: 380px) {

          .subscription-workflow {
            padding: 45px 16px 55px;
          }

          .workflow-header h2 {
            font-size: 25px;
          }

          .workflow-row {
            grid-template-columns: 36px 56px minmax(0, 1fr);
            column-gap: 8px;
          }

          .workflow-number {
            font-size: 17px;
          }

          .workflow-icon {
            width: 53px;
            height: 53px;
          }

          .workflow-title h3 {
            font-size: 16px;
          }

          .workflow-description p {
            font-size: 12px;
          }

        }

        /* =====================================
           REDUCED MOTION
        ===================================== */

        @media (prefers-reduced-motion: reduce) {

          .workflow-icon img {
            transition: none;
          }

        }

      `}</style>

    </section>
  );
}

export default SubscriptionWorkflow;
