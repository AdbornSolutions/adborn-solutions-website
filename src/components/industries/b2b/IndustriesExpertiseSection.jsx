
import { Link } from "react-router-dom";
import { MonitorCog, ShoppingCart } from "lucide-react";

function IndustriesExpertiseSection() {
  const industries = [
    {
      title: "Software",
      description:
        "We transform your tech brilliance into powerful marketing, reaching decision-makers and generating high-quality, impactful leads.",
      icon: MonitorCog,
      link: "/industries/software",
    },
    {
      title: "E-commerce",
      description:
        "Your store deserves intelligent marketing. We create dynamic campaigns, AI retargeting, and seamless checkouts that turn traffic into sales.",
      icon: ShoppingCart,
      link: "/industries/e-commerce",
    },
  ];

  return (
    <section className="industries-expertise-section">
      <div className="industries-expertise-container">

        {/* SECTION HEADING */}
        <div className="industries-expertise-heading">
          <h2>
            Any Industry. Any Ambition. We Power
            <br />
            Performance That Lasts.
          </h2>

          <p>
            We never compromise on quality for short-term profit. Our
            <br className="industry-desktop-break" />
            subscription model is designed for long-term, mutually
            <br className="industry-desktop-break" />
            rewarding partnerships.
          </p>
        </div>

        {/* INDUSTRY CARDS */}
        <div className="industries-expertise-grid">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <Link
                to={industry.link}
                className="industry-expertise-card"
                key={industry.title}
              >
                {/* ICON */}
                <div className="industry-expertise-icon">
                  <Icon size={62} strokeWidth={1.35} />
                </div>

                {/* CONTENT */}
                <div className="industry-expertise-content">
                  <h3>{industry.title}</h3>

                  <p>{industry.description}</p>
                </div>
              </Link>
            );
          })}
        </div>

      </div>

      <style>{`

        .industries-expertise-section {
          width: 100%;
          padding: 45px 0 80px;
          background: #000000;
          color: #ffffff;
          box-sizing: border-box;
          overflow: hidden;
        }

        .industries-expertise-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 5.4%;
          box-sizing: border-box;
        }

        /* SECTION HEADING */

        .industries-expertise-heading {
          text-align: center;
          margin-bottom: 65px;
        }

        .industries-expertise-heading h2 {
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 32px;
          line-height: 1.2;
          font-weight: 700;
        }

        .industries-expertise-heading p {
          margin: 18px 0 0;
          color: #a3a3a3;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.6;
          font-weight: 400;
        }

        /* TWO COLUMN GRID */

        .industries-expertise-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: 24px;
          width: 100%;
        }

        /* CARD */

        .industry-expertise-card {
          min-width: 0;
          min-height: 145px;
          display: flex;
          align-items: flex-start;
          gap: 48px;
          padding: 0 0 40px;
          border-bottom: 2px solid #858585;
          color: #ffffff;
          text-decoration: none;
          box-sizing: border-box;
          transition:
            border-color 0.3s ease,
            transform 0.3s ease;
        }

        .industry-expertise-card:hover {
          border-color: #a16aff;
          transform: translateY(-3px);
        }

        /* ICON */

        .industry-expertise-icon {
          flex: 0 0 72px;
          width: 72px;
          min-height: 75px;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          color: #ffffff;
          transition:
            color 0.3s ease,
            transform 0.3s ease,
            filter 0.3s ease;
        }

        .industry-expertise-card:hover .industry-expertise-icon {
          color: #b38aff;
          transform: scale(1.06);
          filter: drop-shadow(0 0 8px rgba(150, 82, 239, 0.5));
        }

        /* TEXT CONTENT */

        .industry-expertise-content {
          flex: 1;
          min-width: 0;
        }

        .industry-expertise-content h3 {
          margin: 0 0 8px;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 19px;
          line-height: 1.35;
          font-weight: 700;
        }

        .industry-expertise-content p {
          margin: 0;
          color: #d0d0d0;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.55;
          font-weight: 400;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .industries-expertise-container {
            padding: 0 35px;
          }

          .industries-expertise-grid {
            column-gap: 20px;
          }

          .industry-expertise-card {
            gap: 25px;
          }

          .industry-expertise-icon {
            flex-basis: 60px;
            width: 60px;
          }

          .industry-expertise-icon svg {
            width: 52px;
            height: 52px;
          }

          .industry-expertise-content h3 {
            font-size: 18px;
          }

          .industry-expertise-content p {
            font-size: 14px;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .industries-expertise-section {
            padding: 45px 0 60px;
          }

          .industries-expertise-container {
            padding: 0 24px;
          }

          .industries-expertise-heading {
            margin-bottom: 42px;
          }

          .industries-expertise-heading h2 {
            font-size: 27px;
            line-height: 1.3;
          }

          .industries-expertise-heading p {
            font-size: 14px;
          }

          .industry-desktop-break {
            display: none;
          }

          .industries-expertise-grid {
            grid-template-columns: 1fr;
            row-gap: 30px;
          }

          .industry-expertise-card {
            min-height: 130px;
            gap: 25px;
            padding-bottom: 25px;
          }

          .industry-expertise-icon {
            flex-basis: 58px;
            width: 58px;
            min-height: 60px;
          }

          .industry-expertise-icon svg {
            width: 48px;
            height: 48px;
          }

          .industry-expertise-content h3 {
            font-size: 18px;
          }

          .industry-expertise-content p {
            font-size: 13px;
            line-height: 1.6;
          }
        }

      `}</style>
    </section>
  );
}

export default IndustriesExpertiseSection;
