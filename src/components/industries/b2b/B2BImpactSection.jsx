
import {
  UsersRound,
  Search,
  House,
  ChartNoAxesCombined,
  UserRoundSearch,
} from "lucide-react";

function B2BImpactSection() {
  const impactItems = [
    {
      number: "01",
      title: "Lead Acquisition",
      description:
        "We craft precision-driven campaigns that attract qualified leads and expand your market presence.",
      icon: UsersRound,
    },
    {
      number: "02",
      title: "Conversion Optimization",
      description:
        "We refine every stage of the sales journey to seamlessly convert prospects into loyal customers.",
      icon: Search,
    },
    {
      number: "03",
      title: "Cost Efficiency",
      description:
        "We optimize acquisition costs with scalable strategies that maximize the value of every investment.",
      icon: House,
    },
    {
      number: "04",
      title: "Maximized ROI",
      description:
        "We align every dollar spent with measurable outcomes to deliver high-impact, profitable returns.",
      icon: ChartNoAxesCombined,
    },
    {
      number: "05",
      title: "Customer Lifetime Value",
      description:
        "We strengthen retention and unlock long-term growth by maximizing the lifetime value of every client.",
      icon: UserRoundSearch,
    },
  ];

  return (
    <section className="b2b-impact-section">

      <div className="b2b-impact-container">

        {/* SECTION HEADING */}
        <div className="b2b-impact-heading">

          <h2>
            How Do We Measure the Impact of B2B
            <br className="b2b-impact-desktop-break" />
            Marketing?
          </h2>

          <p>
            We combine data-driven insights with industry benchmarks to ensure
            <br className="b2b-impact-desktop-break" />
            every campaign delivers measurable results and supports long-term
            <br className="b2b-impact-desktop-break" />
            growth.
          </p>

        </div>

        {/* IMPACT ROWS */}
        <div className="b2b-impact-list">

          {impactItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                className="b2b-impact-row"
                key={item.number}
              >

                {/* NUMBER */}
                <div className="b2b-impact-number">
                  {item.number}
                </div>

                {/* ICON */}
                <div className="b2b-impact-icon">
                  <Icon
                    size={43}
                    strokeWidth={1.8}
                  />
                </div>

                {/* TITLE */}
                <div className="b2b-impact-title">
                  <h3>{item.title}</h3>
                </div>

                {/* DESCRIPTION */}
                <div className="b2b-impact-description">
                  <p>{item.description}</p>
                </div>

              </div>
            );
          })}

        </div>

      </div>

      <style>{`

        /* MAIN SECTION */

        .b2b-impact-section {
          width: 100%;
          padding: 65px 0 75px;
          background: #000000;
          color: #ffffff;
          overflow: hidden;
          box-sizing: border-box;
        }

        .b2b-impact-container {
          width: 100%;
          max-width: 1360px;
          margin: 0 auto;
          padding: 0 25px;
          box-sizing: border-box;
        }

        /* HEADING */

        .b2b-impact-heading {
          text-align: center;
          margin-bottom: 52px;
        }

        .b2b-impact-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 36px;
          line-height: 1.35;
          font-weight: 400;
        }

        .b2b-impact-heading p {
          margin: 22px auto 0;
          max-width: 650px;
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 17px;
          line-height: 1.6;
          font-weight: 400;
        }

        /* IMPACT LIST */

        .b2b-impact-list {
          width: 100%;
          display: flex;
          flex-direction: column;
          border-top: 2px solid #ffffff;
        }

        /* EACH ROW */

        .b2b-impact-row {
          width: 100%;
          min-height: 132px;
          display: grid;
          grid-template-columns: 13.5% 10.5% 38% 38%;
          align-items: center;
          border-bottom: 4px solid #ffffff;
          box-sizing: border-box;
          transition: background 0.3s ease;
        }

        .b2b-impact-row:hover {
          background: rgba(255, 255, 255, 0.025);
        }

        /* NUMBER */

        .b2b-impact-number {
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 30px;
          font-weight: 400;
          line-height: 1;
        }

        /* ICON CIRCLE */

        .b2b-impact-icon {
          width: 88px;
          height: 88px;
          border: 2px solid #8061d8;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          box-sizing: border-box;
          transition:
            border-color 0.3s ease,
            box-shadow 0.3s ease,
            transform 0.3s ease;
        }

        .b2b-impact-row:hover .b2b-impact-icon {
          border-color: #a77aff;
          box-shadow: 0 0 18px rgba(128, 97, 216, 0.3);
          transform: scale(1.05);
        }

        /* TITLE */

        .b2b-impact-title {
          padding-right: 20px;
        }

        .b2b-impact-title h3 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          line-height: 1.4;
          font-weight: 400;
        }

        /* DESCRIPTION */

        .b2b-impact-description {
          padding: 0 5px 0 10px;
        }

        .b2b-impact-description p {
          margin: 0;
          color: #858585;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.65;
          font-weight: 400;
        }

        /* TABLET */

        @media (max-width: 1000px) {

          .b2b-impact-container {
            padding: 0 35px;
          }

          .b2b-impact-row {
            grid-template-columns: 10% 12% 34% 44%;
            min-height: 125px;
          }

          .b2b-impact-number {
            font-size: 25px;
          }

          .b2b-impact-icon {
            width: 76px;
            height: 76px;
          }

          .b2b-impact-icon svg {
            width: 37px;
            height: 37px;
          }

          .b2b-impact-title h3 {
            font-size: 20px;
          }

          .b2b-impact-description p {
            font-size: 14px;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {

          .b2b-impact-section {
            padding: 48px 0 55px;
          }

          .b2b-impact-container {
            padding: 0 20px;
          }

          .b2b-impact-heading {
            margin-bottom: 35px;
          }

          .b2b-impact-heading h2 {
            font-size: 27px;
            line-height: 1.35;
          }

          .b2b-impact-heading p {
            margin-top: 15px;
            font-size: 14px;
            line-height: 1.7;
          }

          .b2b-impact-desktop-break {
            display: none;
          }

          .b2b-impact-row {
            grid-template-columns: 48px 65px 1fr;
            min-height: auto;
            padding: 20px 0;
            row-gap: 12px;
            border-bottom-width: 2px;
          }

          .b2b-impact-number {
            font-size: 20px;
          }

          .b2b-impact-icon {
            width: 58px;
            height: 58px;
          }

          .b2b-impact-icon svg {
            width: 29px;
            height: 29px;
          }

          .b2b-impact-title {
            padding-right: 0;
          }

          .b2b-impact-title h3 {
            font-size: 18px;
            line-height: 1.35;
          }

          .b2b-impact-description {
            grid-column: 2 / 4;
            padding: 0;
          }

          .b2b-impact-description p {
            font-size: 13px;
            line-height: 1.6;
          }

        }

      `}</style>

    </section>
  );
}

export default B2BImpactSection;
