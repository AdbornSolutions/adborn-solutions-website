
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
                  <Icon size={48} strokeWidth={1.4} />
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
          padding: 75px 0 95px;
          background: #000;
          color: #fff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .ecommerce-workflow-container {
          width: 100%;
          max-width: 1320px;
          margin: 0 auto;
          padding: 0 40px;
          box-sizing: border-box;
        }

        /* Heading */

        .ecommerce-workflow-heading {
          text-align: center;
          margin-bottom: 60px;
        }

        .ecommerce-workflow-heading h2 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 36px;
          font-weight: 400;
          line-height: 1.3;
        }

        .ecommerce-workflow-heading p {
          margin: 20px 0 0;
          color: #929292;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.7;
        }

        /* Workflow List */

        .ecommerce-workflow-list {
          width: 100%;
          border-top: 1px solid #dedede;
        }

        /* Individual Row */

        .ecommerce-workflow-row {
          display: grid;
          grid-template-columns: 110px 110px minmax(280px, 1fr) minmax(320px, 1fr);
          align-items: center;
          min-height: 125px;
          padding: 18px 0;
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
          font-size: 29px;
          font-weight: 400;
        }

        /* Icon Circle */

        .workflow-icon {
          width: 78px;
          height: 78px;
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
          padding: 0 15px;
        }

        .workflow-title h3 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 20px;
          font-weight: 400;
          line-height: 1.45;
        }

        /* Description */

        .workflow-description {
          padding-left: 15px;
        }

        .workflow-description p {
          margin: 0;
          color: #929292;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          font-weight: 400;
          line-height: 1.7;
        }

        /* Tablet */

        @media (max-width: 1000px) {
          .ecommerce-workflow-container {
            padding: 0 35px;
          }

          .ecommerce-workflow-heading h2 {
            font-size: 32px;
          }

          .ecommerce-workflow-row {
            grid-template-columns: 70px 85px minmax(190px, 1fr) minmax(200px, 1fr);
            min-height: 115px;
          }

          .workflow-number {
            font-size: 23px;
          }

          .workflow-icon {
            width: 65px;
            height: 65px;
          }

          .workflow-icon svg {
            width: 40px;
            height: 40px;
          }

          .workflow-title h3 {
            font-size: 17px;
          }

          .workflow-description p {
            font-size: 13px;
          }
        }

        /* Mobile */

        @media (max-width: 650px) {
          .ecommerce-workflow-section {
            padding: 55px 0 65px;
          }

          .ecommerce-workflow-container {
            padding: 0 20px;
          }

          .ecommerce-workflow-heading {
            margin-bottom: 38px;
          }

          .ecommerce-workflow-heading h2 {
            font-size: 26px;
            line-height: 1.3;
          }

          .ecommerce-workflow-heading p {
            font-size: 13px;
            line-height: 1.65;
          }

          .workflow-desktop-break {
            display: none;
          }

          .ecommerce-workflow-row {
            grid-template-columns: 42px 65px 1fr;
            column-gap: 10px;
            row-gap: 12px;
            min-height: 125px;
            padding: 20px 0;
          }

          .workflow-number {
            font-size: 20px;
          }

          .workflow-icon {
            width: 58px;
            height: 58px;
          }

          .workflow-icon svg {
            width: 36px;
            height: 36px;
          }

          .workflow-title {
            padding: 0;
          }

          .workflow-title h3 {
            font-size: 17px;
            line-height: 1.4;
          }

          .workflow-description {
            grid-column: 3;
            padding-left: 0;
          }

          .workflow-description p {
            font-size: 13px;
            line-height: 1.65;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .workflow-icon,
          .ecommerce-workflow-row {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

export default EcommerceWorkflowSection;
