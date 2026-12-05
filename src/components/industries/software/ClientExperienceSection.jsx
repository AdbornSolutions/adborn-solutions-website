
import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  ShoppingCart,
  Target,
  Lightbulb,
  ChartNoAxesCombined,
  SlidersHorizontal,
  Headset,
} from "lucide-react";

function SoftwareIndustriesSection() {
  const industries = [
    {
      title: "B2B",
      description:
        "Your store deserves intelligent marketing. We create dynamic campaigns, AI retargeting, and seamless checkouts that turn traffic into sales.",
      icon: BriefcaseBusiness,
      link: "/industries/b2b",
    },
    {
      title: "E-commerce",
      description:
        "Your store deserves intelligent marketing. We create dynamic campaigns, AI retargeting, and seamless checkouts that turn traffic into sales.",
      icon: ShoppingCart,
      link: "/industries/ecommerce",
    },
  ];

  const experienceSteps = [
    {
      number: "01",
      title: "Your Marketing Expert",
      description:
        "Your dedicated marketing expert understands your business, audience, and goals to deliver focused marketing support.",
      icon: Target,
    },
    {
      number: "02",
      title: "Tailored Strategy",
      description:
        "Customized marketing strategies designed around your business objectives, industry, and target audience.",
      icon: Lightbulb,
    },
    {
      number: "03",
      title: "Consistent Insights",
      description:
        "We continuously monitor performance through meaningful data, analytics, and actionable insights.",
      icon: ChartNoAxesCombined,
    },
    {
      number: "04",
      title: "Tailored Flexibility",
      description:
        "Your marketing needs evolve. Our flexible approach adapts to changing priorities and business goals.",
      icon: SlidersHorizontal,
    },
    {
      number: "05",
      title: "Strategic Support",
      description:
        "Get ongoing guidance, expert recommendations, and dedicated support to keep your business moving forward.",
      icon: Headset,
    },
  ];

  return (
    <main className="software-industries-combined">

      {/* SECTION 1 - INDUSTRIES */}

      <section className="software-industries-section">
        <div className="software-industries-container">

          <div className="software-industries-heading">
            <h2>
              Any Industry. Any Ambition. We Power
              <br />
              Performance That Lasts.
            </h2>

            <p>
              We never compromise on quality for short-term profit. Our
              subscription model
              <br className="industry-desktop-break" />
              is designed for long-term, mutually rewarding partnerships.
            </p>
          </div>

          <div className="software-industries-grid">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <Link
                  to={industry.link}
                  className="software-industry-card"
                  key={industry.title}
                >
                  <div className="software-industry-icon">
                    <Icon size={66} strokeWidth={1.5} />
                  </div>

                  <div className="software-industry-content">
                    <h3>{industry.title}</h3>
                    <p>{industry.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </section>


      {/* SECTION 2 - CLIENT EXPERIENCE */}

      <section className="client-experience-section">
        <div className="client-experience-container">

          <div className="client-experience-heading">
            <h2>
              How We Make Every Client
              <br />
              Experience Stand Out
            </h2>

            <p>
              Evaluating the success of your software development projects is
              not always straightforward. To measure their effectiveness,
              <br className="experience-desktop-break" />
              it’s important to look at both quantitative and qualitative
              metrics. Quantitative measures can be tracked easily with
              analytics tools,
              <br className="experience-desktop-break" />
              giving you an objective measure of success. Here are some
              examples of how we track the success of
              <br className="experience-desktop-break" />
              our software development services:
            </p>
          </div>

          <div className="client-experience-list">
            {experienceSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  className="client-experience-row"
                  key={step.number}
                >

                  <div className="experience-number">
                    {step.number}
                  </div>

                  <div className="experience-icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  <div className="experience-title">
                    <h3>{step.title}</h3>
                  </div>

                  <div className="experience-description">
                    <p>{step.description}</p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* COMBINED STYLES */}

      <style>{`

        .software-industries-combined {
          width: 100%;
          background: #000000;
          color: #ffffff;
          overflow: hidden;
        }

        /* INDUSTRIES SECTION */

        .software-industries-section {
          width: 100%;
          background: #000000;
          color: #ffffff;
          padding: 55px 0 35px;
          box-sizing: border-box;
        }

        .software-industries-container {
          width: 100%;
          max-width: 1210px;
          margin: 0 auto;
          padding: 0 25px;
          box-sizing: border-box;
        }

        .software-industries-heading {
          text-align: center;
          margin-bottom: 55px;
        }

        .software-industries-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          line-height: 1.3;
          font-weight: 700;
        }

        .software-industries-heading p {
          margin: 17px 0 0;
          color: #a5a5a5;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.55;
          font-weight: 400;
        }

        .software-industries-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
          width: 100%;
        }

        .software-industry-card {
          display: grid;
          grid-template-columns: 125px minmax(0, 1fr);
          align-items: center;
          gap: 25px;
          min-width: 0;
          padding: 0 0 30px;
          border-bottom: 2px solid #777777;
          color: #ffffff;
          text-decoration: none;
          box-sizing: border-box;
          transition:
            border-color 0.3s ease,
            transform 0.3s ease;
        }

        .software-industry-card:hover {
          border-color: #a28aff;
          transform: translateY(-4px);
        }

        .software-industry-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          transition:
            color 0.3s ease,
            transform 0.3s ease,
            filter 0.3s ease;
        }

        .software-industry-card:hover .software-industry-icon {
          color: #a78bfa;
          transform: scale(1.08);
          filter: drop-shadow(0 0 9px rgba(139, 92, 246, 0.4));
        }

        .software-industry-content h3 {
          margin: 0 0 12px;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 21px;
          line-height: 1.3;
          font-weight: 700;
        }

        .software-industry-content p {
          margin: 0;
          color: #c4c4c4;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.65;
          font-weight: 400;
        }


        /* CLIENT EXPERIENCE SECTION */

        .client-experience-section {
          width: 100%;
          padding: 45px 0 75px;
          background: #000000;
          color: #ffffff;
          box-sizing: border-box;
        }

        .client-experience-container {
          width: 100%;
          max-width: 1160px;
          margin: 0 auto;
          padding: 0 25px;
          box-sizing: border-box;
        }

        .client-experience-heading {
          text-align: center;
          margin-bottom: 52px;
        }

        .client-experience-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 36px;
          line-height: 1.3;
          font-weight: 400;
        }

        .client-experience-heading p {
          max-width: 1120px;
          margin: 27px auto 0;
          color: #999999;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.6;
          font-weight: 400;
        }

        .client-experience-list {
          width: 100%;
          display: flex;
          flex-direction: column;
        }

        .client-experience-row {
          display: grid;
          grid-template-columns: 65px 65px 1fr 1.35fr;
          align-items: center;
          gap: 24px;
          min-height: 78px;
          padding: 12px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.85);
          box-sizing: border-box;
          transition:
            background 0.3s ease,
            padding 0.3s ease;
        }

        .client-experience-row:last-child {
          border-bottom: 1px solid rgba(255, 255, 255, 0.85);
        }

        .client-experience-row:hover {
          background: rgba(255, 255, 255, 0.035);
          padding-left: 12px;
          padding-right: 12px;
        }

        .experience-number {
          color: #b6b6b6;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
          font-weight: 400;
        }

        .experience-icon {
          width: 43px;
          height: 43px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.65);
          border-radius: 50%;
          transition:
            color 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease,
            transform 0.3s ease;
        }

        .client-experience-row:hover .experience-icon {
          color: #a78bfa;
          border-color: #9875ff;
          box-shadow: 0 0 15px rgba(128, 75, 255, 0.3);
          transform: rotate(8deg);
        }

        .experience-title h3 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
          line-height: 1.4;
          font-weight: 700;
        }

        .experience-description p {
          margin: 0;
          color: #a5a5a5;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 12px;
          line-height: 1.6;
          font-weight: 400;
        }


        /* TABLET */

        @media (max-width: 900px) {

          .software-industries-container {
            padding: 0 30px;
          }

          .software-industries-heading h2 {
            font-size: 29px;
          }

          .software-industries-grid {
            gap: 25px;
          }

          .software-industry-card {
            grid-template-columns: 85px minmax(0, 1fr);
            gap: 18px;
          }

          .software-industry-icon svg {
            width: 55px;
            height: 55px;
          }

          .software-industry-content p {
            font-size: 14px;
          }

          .client-experience-container {
            padding: 0 35px;
          }

          .client-experience-heading h2 {
            font-size: 32px;
          }

          .experience-desktop-break {
            display: none;
          }

          .client-experience-row {
            grid-template-columns: 45px 55px 1fr 1.2fr;
            gap: 15px;
          }
        }


        /* MOBILE */

        @media (max-width: 600px) {

          .software-industries-section {
            padding: 45px 0 30px;
          }

          .software-industries-container {
            padding: 0 22px;
          }

          .software-industries-heading {
            margin-bottom: 38px;
          }

          .software-industries-heading h2 {
            font-size: 25px;
          }

          .software-industries-heading p {
            font-size: 14px;
          }

          .industry-desktop-break {
            display: none;
          }

          .software-industries-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .software-industry-card {
            grid-template-columns: 80px minmax(0, 1fr);
            gap: 18px;
            padding-bottom: 23px;
          }

          .software-industry-icon svg {
            width: 53px;
            height: 53px;
          }

          .software-industry-content h3 {
            font-size: 19px;
          }

          .software-industry-content p {
            font-size: 14px;
            line-height: 1.6;
          }

          .client-experience-section {
            padding: 45px 0 55px;
          }

          .client-experience-container {
            padding: 0 20px;
          }

          .client-experience-heading {
            margin-bottom: 35px;
          }

          .client-experience-heading h2 {
            font-size: 27px;
          }

          .client-experience-heading p {
            margin-top: 20px;
            font-size: 14px;
            line-height: 1.7;
          }

          .client-experience-row {
            grid-template-columns: 35px 45px 1fr;
            gap: 12px;
            padding: 16px 0;
          }

          .experience-number {
            font-size: 14px;
          }

          .experience-icon {
            width: 38px;
            height: 38px;
          }

          .experience-icon svg {
            width: 19px;
            height: 19px;
          }

          .experience-title h3 {
            font-size: 15px;
          }

          .experience-description {
            grid-column: 3;
            margin-top: -7px;
          }

          .experience-description p {
            font-size: 12px;
            line-height: 1.5;
          }
        }

      `}</style>
    </main>
  );
}

export default SoftwareIndustriesSection;
