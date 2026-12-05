
import {
  UsersRound,
  ChartNoAxesCombined,
  Settings,
  SlidersHorizontal,
  ClipboardList,
} from "lucide-react";

function EcommerceWorkflowSection() {
  const workflowSteps = [
    {
      number: "01",
      title: "Dedicated Marketing Partner",
      description:
        "A strategist leads your team and roadmap to drive measurable store growth.",
      Icon: UsersRound,
    },
    {
      number: "02",
      title: "Tailored Growth Plan",
      description:
        "Data-driven monthly plans across SEO, PPC, content, and design for quick wins and long-term results.",
      Icon: ChartNoAxesCombined,
    },
    {
      number: "03",
      title: "Full-Service Execution",
      description:
        "High-impact campaigns, creatives, and optimizations—all handled by one unified team.",
      Icon: Settings,
    },
    {
      number: "04",
      title: "Flexible & Adaptive",
      description:
        "We adjust instantly to focus on the channels that matter most for your store.",
      Icon: SlidersHorizontal,
    },
    {
      number: "05",
      title: "Results That Matter",
      description:
        "Clear, actionable reports track every change and show real impact on your sales.",
      Icon: ClipboardList,
    },
  ];

  return (
    <section className="ecommerce-workflow-section">
      <div className="ecommerce-workflow-container">

        {/* Heading */}
        <div className="ecommerce-workflow-heading">
          <h2>
            Our Subscription Workflow — Strategies That
            <br />
            Scale and Deliver ROI, Every Step of the Way
          </h2>

          <p>
            One streamlined process. Every channel. Fully managed. We don’t just handle tasks—we
            <br className="workflow-desktop-break" />
            power your entire digital engine. Our subscription unites strategy, execution, and analytics
            <br className="workflow-desktop-break" />
            in a single system, designed to cut chaos and deliver measurable results. Here’s how it works:
          </p>
        </div>

        {/* Workflow Rows */}
        <div className="ecommerce-workflow-list">
          {workflowSteps.map((step) => {
            const Icon = step.Icon;

            return (
              <div
                className="ecommerce-workflow-row"
                key={step.number}
              >
                {/* Number */}
                <div className="workflow-number">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="workflow-icon">
                  <Icon size={43} strokeWidth={1.4} />
                </div>

                {/* Title */}
                <div className="workflow-title">
                  <h3>{step.title}</h3>
                </div>

                {/* Description */}
                <div className="workflow-description">
                  <p>{step.description}</p>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        .ecommerce-workflow-section {
          width: 100%;
          padding: 45px 0 70px;
          background: #000;
          color: #fff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .ecommerce-workflow-container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 25px;
          box-sizing: border-box;
        }

        /* Heading */

        .ecommerce-workflow-heading {
          text-align: center;
          margin-bottom: 40px;
        }

        .ecommerce-workflow-heading h2 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 29px;
          font-weight: 400;
          line-height: 1.25;
        }

        .ecommerce-workflow-heading p {
          margin: 15px 0 0;
          color: #929292;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          font-weight: 400;
          line-height: 1.55;
        }

        /* Workflow List */

        .ecommerce-workflow-list {
          width: 100%;
          border-top: 1px solid #dedede;
        }

        /* Individual Row */

        .ecommerce-workflow-row {
          display: grid;
          grid-template-columns: 100px 105px minmax(250px, 1fr) minmax(280px, 1fr);
          align-items: center;
          min-height: 97px;
          padding: 12px 0;
          border-bottom: 2px solid #dedede;
          box-sizing: border-box;
          transition: background 0.3s ease;
        }

        .ecommerce-workflow-row:hover {
          background: rgba(155, 105, 255, 0.045);
        }

        /* Number */

        .workflow-number {
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 24px;
          font-weight: 400;
        }

        /* Icon Circle */

        .workflow-icon {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          border: 2px solid #8760dc;
          border-radius: 50%;
          box-sizing: border-box;
          transition:
            transform 0.3s ease,
            background 0.3s ease,
            box-shadow 0.3s ease;
        }

        .ecommerce-workflow-row:hover .workflow-icon {
          transform: scale(1.08);
          background: rgba(135, 96, 220, 0.13);
          box-shadow: 0 0 18px rgba(135, 96, 220, 0.25);
        }

        /* Title */

        .workflow-title {
          padding: 0 10px;
        }

        .workflow-title h3 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
          font-weight: 400;
          line-height: 1.4;
        }

        /* Description */

        .workflow-description {
          padding-left: 10px;
        }

        .workflow-description p {
          margin: 0;
          color: #929292;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          font-weight: 400;
          line-height: 1.6;
        }

        /* Tablet */

        @media (max-width: 900px) {
          .ecommerce-workflow-container {
            padding: 0 35px;
          }

          .ecommerce-workflow-row {
            grid-template-columns: 65px 80px minmax(190px, 1fr) minmax(200px, 1fr);
          }

          .workflow-icon {
            width: 60px;
            height: 60px;
          }

          .workflow-icon svg {
            width: 38px;
            height: 38px;
          }

          .workflow-title h3 {
            font-size: 15px;
          }
        }

        /* Mobile */

        @media (max-width: 650px) {
          .ecommerce-workflow-section {
            padding: 50px 0 55px;
          }

          .ecommerce-workflow-container {
            padding: 0 20px;
          }

          .ecommerce-workflow-heading {
            margin-bottom: 32px;
          }

          .ecommerce-workflow-heading h2 {
            font-size: 23px;
          }

          .ecommerce-workflow-heading p {
            font-size: 12px;
          }

          .workflow-desktop-break {
            display: none;
          }

          .ecommerce-workflow-row {
            grid-template-columns: 42px 65px 1fr;
            column-gap: 8px;
            row-gap: 10px;
            min-height: 115px;
            padding: 17px 0;
          }

          .workflow-number {
            font-size: 18px;
          }

          .workflow-icon {
            width: 55px;
            height: 55px;
          }

          .workflow-icon svg {
            width: 34px;
            height: 34px;
          }

          .workflow-title {
            padding: 0;
          }

          .workflow-title h3 {
            font-size: 15px;
          }

          .workflow-description {
            grid-column: 3;
            padding-left: 0;
          }

          .workflow-description p {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
}

export default EcommerceWorkflowSection;
