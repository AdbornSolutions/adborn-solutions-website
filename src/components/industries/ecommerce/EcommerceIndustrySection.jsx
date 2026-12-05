
import { Link } from "react-router-dom";
import { BriefcaseBusiness, MonitorCog } from "lucide-react";

function EcommerceIndustrySection() {
  const industries = [
    {
      title: "B2B",
      description:
        "Your store deserves intelligent marketing. We create dynamic campaigns, AI retargeting, and seamless checkouts that turn traffic into sales.",
      Icon: BriefcaseBusiness,
      link: "/industries/b2b",
    },
    {
      title: "Software",
      description:
        "We transform your tech brilliance into powerful marketing, reaching decision-makers and generating high-quality, impactful leads.",
      Icon: MonitorCog,
      link: "/industries/software",
    },
  ];

  return (
    <section className="ecommerce-industry-section">
      <div className="ecommerce-industry-container">

        {/* Heading */}
        <div className="ecommerce-industry-heading">
          <h2>
            Any Industry. Any Goal. We Power
            <br />
            Performance That Lasts.
          </h2>

          <p>
            We never compromise on quality for short-term profit. Our subscription model
            <br className="industry-desktop-break" />
            is designed for long-term, mutually rewarding partnerships.
          </p>
        </div>

        {/* Industry Cards */}
        <div className="ecommerce-industry-grid">
          {industries.map((item) => {
            const Icon = item.Icon;

            return (
              <Link
                to={item.link}
                className="ecommerce-industry-card"
                key={item.title}
              >

                {/* Icon */}
                <div className="ecommerce-industry-icon">
                  <Icon size={64} strokeWidth={1.4} />
                </div>

                {/* Content */}
                <div className="ecommerce-industry-content">
                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>

              </Link>
            );
          })}
        </div>

      </div>

      <style>{`
        .ecommerce-industry-section {
          width: 100%;
          min-height: 390px;
          padding: 45px 0 65px;
          background: #000;
          color: #fff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .ecommerce-industry-container {
          width: 100%;
          max-width: 1350px;
          margin: 0 auto;
          padding: 0 65px;
          box-sizing: border-box;
        }

        /* Heading */

        .ecommerce-industry-heading {
          text-align: center;
          margin-bottom: 65px;
        }

        .ecommerce-industry-heading h2 {
          margin: 0;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          font-weight: 700;
          line-height: 1.2;
        }

        .ecommerce-industry-heading p {
          margin: 19px 0 0;
          color: #999;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.6;
          font-weight: 400;
        }

        /* Grid */

        .ecommerce-industry-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
          width: 100%;
        }

        /* Clickable Cards */

        .ecommerce-industry-card {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 30px;
          min-width: 0;
          min-height: 145px;
          padding: 0 10px 35px;
          border-bottom: 2px solid #858585;
          box-sizing: border-box;
          color: inherit;
          text-decoration: none;
          cursor: pointer;

          transition:
            transform 0.35s ease,
            border-color 0.35s ease;
        }

        .ecommerce-industry-card:hover {
          transform: translateY(-6px);
          border-bottom-color: #a56bff;
        }

        /* Icon */

        .ecommerce-industry-icon {
          flex: 0 0 90px;
          width: 90px;
          height: 75px;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          color: #fff;

          transition:
            transform 0.35s ease,
            color 0.35s ease;
        }

        .ecommerce-industry-card:hover .ecommerce-industry-icon {
          transform: scale(1.1);
          color: #ad72ff;
        }

        /* Text */

        .ecommerce-industry-content {
          flex: 1;
          min-width: 0;
        }

        .ecommerce-industry-content h3 {
          margin: 3px 0 9px;
          color: #fff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          line-height: 1.3;
          font-weight: 700;
        }

        .ecommerce-industry-content p {
          margin: 0;
          color: #dedede;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* Tablet */

        @media (max-width: 900px) {
          .ecommerce-industry-container {
            padding: 0 35px;
          }

          .ecommerce-industry-card {
            gap: 18px;
          }

          .ecommerce-industry-icon {
            flex-basis: 65px;
            width: 65px;
          }

          .ecommerce-industry-icon svg {
            width: 55px;
            height: 55px;
          }
        }

        /* Mobile */

        @media (max-width: 650px) {
          .ecommerce-industry-section {
            padding: 55px 0 60px;
          }

          .ecommerce-industry-container {
            padding: 0 22px;
          }

          .ecommerce-industry-heading {
            margin-bottom: 45px;
          }

          .ecommerce-industry-heading h2 {
            font-size: 25px;
          }

          .ecommerce-industry-heading p {
            font-size: 14px;
          }

          .industry-desktop-break {
            display: none;
          }

          .ecommerce-industry-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .ecommerce-industry-card {
            min-height: 125px;
            padding: 0 5px 25px;
            gap: 20px;
          }

          .ecommerce-industry-icon {
            flex-basis: 65px;
            width: 65px;
          }

          .ecommerce-industry-content h3 {
            font-size: 17px;
          }

          .ecommerce-industry-content p {
            font-size: 14px;
          }
        }

        /* Reduced motion accessibility */

        @media (prefers-reduced-motion: reduce) {
          .ecommerce-industry-card,
          .ecommerce-industry-icon {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

export default EcommerceIndustrySection;
