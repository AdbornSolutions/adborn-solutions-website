

function CaseStudies() {
  const challenges = [
    {
      title: "Social media isn’t delivering tangible business results.",
      description:
        "If your social media isn’t driving real business results, we provide full transparency into what’s working — powered by data, not opinions.",
    },
    {
      title: "No clarity on what’s driving results.",
      description:
        "With every campaign backed by analytics and weekly reports, you always know exactly what drives results — no guesswork, only data-driven impact.",
    },
    {
      title: "Active on social media, but engagement is low.",
      description:
        "We craft platform-specific content that drives meaningful engagement, sparks conversations, and builds loyal communities around your brand.",
    },
    {
      title: "Limited Time or Expertise to Manage Social Media.",
      description:
        "We take care of everything — strategy, content, scheduling, ads, and reporting — so your team can focus on what they do best while we drive measurable growth.",
    },
    {
      title: "Inconsistent Brand Across Channels?",
      description:
        "We maintain visual and tonal consistency across all platforms, creating a seamless, recognizable, and professional brand presence.",
    },
    {
      title: "Tired of Generic Agency Solutions?",
      description:
        "We deliver fully tailored strategies and execution — designed for your industry, audience, and business goals. No templates. Just custom, results-driven social media marketing.",
    },
    {
      title: "Growing fast but lacking scalable social media support.",
      description:
        "Our flexible monthly plans and dedicated teams scale with your business — from startup to enterprise — ensuring your social media keeps pace with your growth.",
    },
    {
      title: "Struggling to Find Social Experts.",
      description:
        "From crypto to fintech to SaaS, we deliver tailored strategies that make brands shine in competitive, regulated spaces.",
    },
    {
      title: "Unsure Which Channels Drive Results.",
      description:
        "We identify the right platforms for your brand, so every effort is focused, effective, and measurable.",
    },
  ];

  return (
    <section className="case-studies-section">
      <div className="case-studies-container">

        {/* Heading */}
        <h2 className="case-studies-heading">
          The Challenges Our Clients Struggled With
          <br />
          Before We Stepped In
        </h2>

        {/* Challenges Grid */}
        <div className="challenges-grid">
          {challenges.map((item, index) => (
            <div className="challenge-card" key={index}>
              
              {/* Quote mark */}
              <div className="challenge-quote">“</div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="case-studies-cta">
          <a href="/contact" className="journey-button">
            Start Your SMM Journey
          </a>
        </div>

      </div>

      <style>{`
        /* ================================
           CASE STUDIES SECTION
        ================================= */

        .case-studies-section {
          width: 100%;
          background: #000;
          color: #fff;
          margin: 0;
          padding: 0;
          overflow: hidden;
        }

        .case-studies-container {
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 18px 65px 60px;
          box-sizing: border-box;
        }

        /* ================================
           HEADING
        ================================= */

        .case-studies-heading {
          margin: 0 auto 43px;

          text-align: center;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 30px;
          line-height: 1.18;
          font-weight: 400;

          letter-spacing: 0;
        }

        /* ================================
           GRID
        ================================= */

        .challenges-grid {
          display: grid;

          grid-template-columns:
            repeat(3, minmax(0, 1fr));

          column-gap: 48px;
          row-gap: 34px;

          width: 100%;
        }

        /* ================================
           CARD
        ================================= */

        .challenge-card {
          min-width: 0;
          padding: 0;
          margin: 0;

          color: #fff;
        }

        .challenge-quote {
          height: 17px;

          margin: 0 0 5px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 16px;
          line-height: 1;

          font-weight: 400;
        }

        .challenge-card h3 {
          margin: 0 0 13px;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 13px;
          line-height: 1.45;

          font-weight: 600;

          letter-spacing: 0;
        }

        .challenge-card p {
          margin: 0;

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 12.5px;
          line-height: 1.55;

          font-weight: 400;

          max-width: 355px;
        }

        /* ================================
           CTA
        ================================= */

        .case-studies-cta {
          display: flex;
          justify-content: center;
          align-items: center;

          margin-top: 43px;
        }

        .journey-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          min-width: 185px;
          height: 50px;

          padding: 0 20px;

          border-radius: 30px;

          background:
            linear-gradient(
              90deg,
              #5423c9 0%,
              #8057d9 50%,
              #9c7ae5 100%
            );

          color: #fff;

          text-decoration: none;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 13px;
          line-height: 1;
          font-weight: 500;

          box-sizing: border-box;

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .journey-button:hover {
          transform: translateY(-2px);

          box-shadow:
            0 8px 25px rgba(128, 87, 217, 0.35);
        }

        /* ================================
           TABLET
        ================================= */

        @media (max-width: 1000px) {
          .case-studies-container {
            padding: 30px 40px 55px;
          }

          .case-studies-heading {
            font-size: 28px;
          }

          .challenges-grid {
            column-gap: 30px;
            row-gap: 38px;
          }

          .challenge-card h3 {
            font-size: 13px;
          }

          .challenge-card p {
            font-size: 12.5px;
          }
        }

        /* ================================
           MOBILE
        ================================= */

        @media (max-width: 700px) {
          .case-studies-container {
            padding: 55px 24px 55px;
          }

          .case-studies-heading {
            margin-bottom: 38px;

            font-size: 25px;
            line-height: 1.2;
          }

          .challenges-grid {
            grid-template-columns: 1fr;

            column-gap: 0;
            row-gap: 32px;
          }

          .challenge-card {
            width: 100%;
          }

          .challenge-card p {
            max-width: 100%;
            font-size: 13px;
            line-height: 1.55;
          }

          .challenge-card h3 {
            font-size: 14px;
          }

          .case-studies-cta {
            margin-top: 42px;
          }

          .journey-button {
            min-width: 190px;
            height: 48px;
            font-size: 13px;
          }
        }

        /* ================================
           SMALL MOBILE
        ================================= */

        @media (max-width: 400px) {
          .case-studies-container {
            padding-left: 20px;
            padding-right: 20px;
          }

          .case-studies-heading {
            font-size: 23px;
          }
        }
      `}</style>
    </section>
  );
}

export default CaseStudies;