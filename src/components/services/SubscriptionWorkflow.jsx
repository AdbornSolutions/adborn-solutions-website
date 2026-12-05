
function SubscriptionWorkflow() {
  const workflowItems = [
    {
      number: "01",
      icon: "⌕",
      title: "Your Dedicated Strategic Partner",
      description:
        "A dedicated point of contact, paired with an industry-aligned strategist, guides your roadmap, coordinates our team, and drives measurable results.",
    },
    {
      number: "02",
      icon: "◉",
      title: "Customized Monthly Plan",
      description:
        "A flexible, goal-driven strategy prioritizes key tasks and channels, with our SEO, PPC, content, and design experts delivering seamless, impactful campaigns.",
    },
    {
      number: "03",
      icon: "🚀",
      title: "Scalable Strategy",
      description:
        "Built on your goals and audit insights, our high-performance roadmap delivers rapid results while fostering long-term growth.",
    },
    {
      number: "04",
      icon: "▰",
      title: "Maximize Your Hours",
      description:
        "Your monthly hours become tangible deliverables—campaigns, creatives, audits, and more. Need to pivot? We adapt instantly to your priorities.",
    },
    {
      number: "05",
      icon: "◷",
      title: "Transparent Results",
      description:
        "Clear, goal-focused reports reveal what works and why, with real-time adjustments to optimize campaigns and drive measurable growth.",
    },
  ];

  return (
    <section className="subscription-workflow">

      {/* Heading */}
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

      {/* Divider */}
      <div className="workflow-top-divider"></div>

      {/* Workflow */}
      <div className="workflow-list">

        {workflowItems.map((item) => (
          <div className="workflow-row" key={item.number}>

            {/* Number */}
            <div className="workflow-number">
              {item.number}
            </div>

            {/* Icon */}
            <div className="workflow-icon">
              <span>{item.icon}</span>
            </div>

            {/* Title */}
            <div className="workflow-title">
              <h3>{item.title}</h3>
            </div>

            {/* Description */}
            <div className="workflow-description">
              <p>{item.description}</p>
            </div>

          </div>
        ))}

      </div>

      <style>{`

        .subscription-workflow {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 70px 65px 100px;
          box-sizing: border-box;
        }

        /* =========================
           HEADER
        ========================= */

        .workflow-header {
          text-align: center;
          max-width: 1100px;
          margin: 0 auto;
        }

        .workflow-header h2 {
          margin: 0;
          color: #fff;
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

        /* =========================
           DIVIDER
        ========================= */

        .workflow-top-divider {
          width: 100%;
          height: 1px;
          background: #fff;
          margin-top: 54px;
        }

        /* =========================
           ROW
        ========================= */

        .workflow-row {
          min-height: 130px;
          display: grid;
          grid-template-columns: 145px 135px 1fr 1.55fr;
          align-items: center;
          border-bottom: 1px solid #fff;
          box-sizing: border-box;
        }

        /* =========================
           NUMBER
        ========================= */

        .workflow-number {
          color: #777;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 30px;
          font-weight: 400;
        }

        /* =========================
           ICON
        ========================= */

        .workflow-icon {
          width: 86px;
          height: 86px;
          border: 2px solid #6255f5;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
        }

        .workflow-icon span {
          color: #ddd;
          font-size: 46px;
          line-height: 1;
          filter: grayscale(1);
        }

        /* =========================
           TITLE
        ========================= */

        .workflow-title {
          padding-left: 0;
        }

        .workflow-title h3 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          line-height: 1.2;
          font-weight: 400;
        }

        /* =========================
           DESCRIPTION
        ========================= */

        .workflow-description {
          padding-left: 30px;
        }

        .workflow-description p {
          margin: 0;
          color: #777;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.5;
          max-width: 510px;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 1000px) {

          .subscription-workflow {
            padding: 60px 40px 80px;
          }

          .workflow-header h2 {
            font-size: 34px;
          }

          .workflow-header p {
            font-size: 15px;
          }

          .workflow-row {
            grid-template-columns: 90px 110px 1fr 1.3fr;
          }

          .workflow-icon {
            width: 75px;
            height: 75px;
          }

          .workflow-title h3 {
            font-size: 20px;
          }

          .workflow-description {
            padding-left: 20px;
          }

          .workflow-description p {
            font-size: 14px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 700px) {

          .subscription-workflow {
            padding: 50px 22px 70px;
          }

          .workflow-header h2 {
            font-size: 28px;
            line-height: 1.2;
          }

          .workflow-header h2 br {
            display: none;
          }

          .workflow-header p {
            font-size: 14px;
            line-height: 1.5;
          }

          .workflow-header p br {
            display: none;
          }

          .workflow-top-divider {
            margin-top: 40px;
          }

          .workflow-row {
            grid-template-columns: 55px 75px 1fr;
            min-height: auto;
            padding: 25px 0;
            row-gap: 15px;
          }

          .workflow-number {
            font-size: 22px;
          }

          .workflow-icon {
            width: 62px;
            height: 62px;
          }

          .workflow-icon span {
            font-size: 32px;
          }

          .workflow-title h3 {
            font-size: 18px;
          }

          .workflow-description {
            grid-column: 2 / 4;
            padding-left: 0;
          }

          .workflow-description p {
            font-size: 13px;
            line-height: 1.5;
          }
        }

      `}</style>
    </section>
  );
}

export default SubscriptionWorkflow;