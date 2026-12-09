
import { useState } from "react";

function B2BExpertiseSection() {
  const [activeCard, setActiveCard] = useState(null);

  const expertiseCards = [
    {
      title: "Specialized B2B",
      secondTitle: "Expertise",
      subtitle: (
        <>
          5+ Years of Expertise in Complex
          <br />
          B2B Sectors
        </>
      ),
      description:
        "With 5+ years of deep B2B industry knowledge, we excel in solving complex challenges in Crypto, Fintech, SaaS, and more.",
    },
    {
      title: "Seamless",
      secondTitle: "Collaboration",
      subtitle: (
        <>
          Experts Who Deliver
          <br />
          On Time
        </>
      ),
      description:
        "Our experts ensure your brand’s tasks are handled quickly, efficiently, and to perfection.",
    },
    {
      title: "End-to-End",
      secondTitle: "Solutions",
      subtitle: "Complete B2B Marketing Expertise",
      description:
        "We provide complete B2B marketing solutions that drive engagement and conversions.",
    },
  ];

  return (
    <section className="b2b-expertise-section">
      <div className="b2b-expertise-container">

        {/* TOP HEADING */}
        <div className="b2b-expertise-main-heading">
          <h2>
            B2B Digital Marketing Agency with 5 years of
            <br className="b2b-heading-break" />
            expertise in creating industry-specific
            <br className="b2b-heading-break" />
            strategies.
          </h2>
        </div>

        {/* THREE VERTICAL CARDS */}
        <div className="b2b-expertise-grid">
          {expertiseCards.map((card, index) => (
            <div
              className={`b2b-expertise-card card-${index + 1} ${
                activeCard === index ? "active" : ""
              }`}
              key={index}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() =>
                setActiveCard(activeCard === index ? null : index)
              }
              tabIndex={0}
              onFocus={() => setActiveCard(index)}
              onBlur={() => setActiveCard(null)}
              role="button"
              aria-expanded={activeCard === index}
            >

              {/* ALWAYS VISIBLE HEADING */}
              <h3 className="b2b-expertise-title">
                {card.title}
                <br />
                {card.secondTitle}
              </h3>

              {/* ALWAYS VISIBLE PURPLE SUBTITLE */}
              <div className="b2b-expertise-subtitle">
                {card.subtitle}
              </div>

              {/* DESCRIPTION */}
              <div className="b2b-expertise-description">
                <p>{card.description}</p>
              </div>

            </div>
          ))}
        </div>
      </div>

      <style>{`

        .b2b-expertise-section {
          width: 100%;
          padding: 30px 0 80px;
          background: #000000;
          color: #ffffff;
          overflow: hidden;
          box-sizing: border-box;
        }

        .b2b-expertise-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 47px;
          box-sizing: border-box;
        }

        /* TOP MAIN HEADING */

        .b2b-expertise-main-heading {
          width: 100%;
          margin-bottom: 48px;
        }

        .b2b-expertise-main-heading h2 {
          max-width: 900px;
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 42px;
          line-height: 1.19;
          font-weight: 400;
          letter-spacing: 0;
        }

        /* CARD GRID */

        .b2b-expertise-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          width: 100%;
        }

        .b2b-expertise-card {
          position: relative;
          height: 500px;
          padding: 0 15px;
          border-left: 1px solid #ffffff;
          box-sizing: border-box;
          cursor: pointer;
          outline: none;
        }

        /* CARD HEADINGS */

        .b2b-expertise-title {
          position: absolute;
          left: 15px;
          right: 15px;
          margin: 0;
          color: #ffffff;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 23px;
          line-height: 1.55;
          font-weight: 700;
          transition: transform 0.45s ease;
        }

        .card-1 .b2b-expertise-title {
          top: 50%;
        }

        .card-2 .b2b-expertise-title {
          top: 40%;
        }

        .card-3 .b2b-expertise-title {
          top: 30%;
        }

        /* PURPLE SUBTITLE */

        .b2b-expertise-subtitle {
          position: absolute;
          left: 15px;
          right: 15px;
          color: #9652ef;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 16px;
          line-height: 1.6;
          font-weight: 400;
          transition: transform 0.45s ease;
        }

        .card-1 .b2b-expertise-subtitle {
          top: calc(50% + 78px);
        }

        .card-2 .b2b-expertise-subtitle {
          top: calc(40% + 78px);
        }

        .card-3 .b2b-expertise-subtitle {
          top: calc(30% + 78px);
        }

        /* DESCRIPTION - HIDDEN INITIALLY */

        .b2b-expertise-description {
          position: absolute;
          left: 15px;
          right: 25px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(15px);
          transition:
            opacity 0.4s ease,
            transform 0.4s ease,
            visibility 0.4s ease;
          pointer-events: none;
        }

        /* REDUCED GAP BETWEEN SUBTITLE AND PARAGRAPH */

        .card-1 .b2b-expertise-description {
          top: calc(50% + 72px);
        }

        .card-2 .b2b-expertise-description {
          top: calc(40% + 72px);
        }

        .card-3 .b2b-expertise-description {
          top: calc(30% + 72px);
        }

        /* HOVER - HEADING AND SUBTITLE MOVE UP */

        .b2b-expertise-card:hover .b2b-expertise-title,
        .b2b-expertise-card:focus .b2b-expertise-title,
        .b2b-expertise-card.active .b2b-expertise-title {
          transform: translateY(-70px);
        }

        .b2b-expertise-card:hover .b2b-expertise-subtitle,
        .b2b-expertise-card:focus .b2b-expertise-subtitle,
        .b2b-expertise-card.active .b2b-expertise-subtitle {
          transform: translateY(-70px);
        }

        /* PARAGRAPH APPEARS BELOW SUBTITLE */

        .b2b-expertise-card:hover .b2b-expertise-description,
        .b2b-expertise-card:focus .b2b-expertise-description,
        .b2b-expertise-card.active .b2b-expertise-description {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .b2b-expertise-description p {
          margin: 0;
          color: #ffffff;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 15px;
          line-height: 1.65;
          font-weight: 400;
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .b2b-expertise-container {
            padding: 0 35px;
          }

          .b2b-expertise-main-heading h2 {
            font-size: 35px;
          }

          .b2b-expertise-card {
            height: 450px;
            padding: 0 12px;
          }

          .b2b-expertise-title {
            left: 12px;
            right: 12px;
            font-size: 20px;
          }

          .b2b-expertise-subtitle,
          .b2b-expertise-description {
            left: 12px;
            right: 12px;
          }

          .b2b-expertise-subtitle {
            font-size: 14px;
          }

          .b2b-expertise-description p {
            font-size: 13px;
          }
        }

        /* MOBILE */

        @media (max-width: 700px) {
          .b2b-expertise-section {
            padding: 35px 0 55px;
          }

          .b2b-expertise-container {
            padding: 0 24px;
          }

          .b2b-expertise-main-heading {
            margin-bottom: 35px;
          }

          .b2b-expertise-main-heading h2 {
            font-size: 29px;
            line-height: 1.25;
          }

          .b2b-heading-break {
            display: none;
          }

          .b2b-expertise-grid {
            grid-template-columns: 1fr;
          }

          .b2b-expertise-card {
            height: 260px;
            border-left: 1px solid #ffffff;
            border-bottom: 1px solid rgba(255,255,255,0.4);
            padding: 0 15px;
          }

          .card-1 .b2b-expertise-title,
          .card-2 .b2b-expertise-title,
          .card-3 .b2b-expertise-title {
            top: 20%;
          }

          .b2b-expertise-title {
            left: 15px;
            font-size: 21px;
          }

          .card-1 .b2b-expertise-subtitle,
          .card-2 .b2b-expertise-subtitle,
          .card-3 .b2b-expertise-subtitle {
            top: calc(20% + 75px);
          }

          .b2b-expertise-subtitle {
            left: 15px;
            font-size: 14px;
          }

          /* MOBILE PARAGRAPH GAP REDUCED */

          .card-1 .b2b-expertise-description,
          .card-2 .b2b-expertise-description,
          .card-3 .b2b-expertise-description {
            top: calc(20% + 85px);
          }

          .b2b-expertise-description {
            left: 15px;
            right: 15px;
          }

          .b2b-expertise-card:hover .b2b-expertise-title,
          .b2b-expertise-card:focus .b2b-expertise-title,
          .b2b-expertise-card.active .b2b-expertise-title,
          .b2b-expertise-card:hover .b2b-expertise-subtitle,
          .b2b-expertise-card:focus .b2b-expertise-subtitle,
          .b2b-expertise-card.active .b2b-expertise-subtitle {
            transform: translateY(-45px);
          }

          .b2b-expertise-description p {
            font-size: 13px;
            line-height: 1.6;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .b2b-expertise-description,
          .b2b-expertise-title,
          .b2b-expertise-subtitle {
            transition: none;
          }
        }

      `}</style>
    </section>
  );
}

export default B2BExpertiseSection;
