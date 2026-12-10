
import { useState } from "react";

function PainPoints() {
  const [activeCard, setActiveCard] = useState(0);

  const painPoints = [
    {
      title: "Struggling to rank higher despite investing time and money.",
      description:
        "We provide data-driven digital marketing strategies that turn your time and money into measurable growth and higher rankings.",
    },
    {
      title: "Inconsistent posting with no clear content strategy.",
      description:
        "We create consistent, strategic content that keeps your brand visible and builds meaningful engagement.",
    },
    {
      title: "Websites look outdated, causing visitors to drop off quickly.",
      description:
        "We design modern, high-performing websites that create better user experiences and improve conversions.",
    },
    {
      title: "Running ads but generating poor-quality leads.",
      description:
        "We optimize campaigns to attract qualified leads and improve your advertising ROI.",
    },
    {
      title: "Difficulty finding authentic influencers who deliver real results.",
      description:
        "We connect brands with relevant creators who genuinely align with their audience and goals.",
    },
    {
      title: "Struggling to stand out in a noisy digital world.",
      description:
        "We build distinctive digital strategies that help your brand get noticed and stay memorable.",
    },
  ];

  return (
    <section className="pain-points-section">
      <div className="pain-points-container">

        {/* Heading */}
        <div className="pain-points-heading">
          <h2>
            The Pain Points We Helped To
            <br />
            Eliminate
          </h2>

          <p>
            For 8+ years, we've transformed digital marketing struggles into
            <br />
            measurable growth with simple, predictable, monthly
            <br />
            subscription support.
          </p>
        </div>

        {/* Cards */}
        <div className="pain-points-grid">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className={`pain-point-card ${
                activeCard === index ? "active" : ""
              }`}
              onMouseEnter={() => setActiveCard(index)}
            >
              {/* Quote */}
              <div className="quote-mark">“</div>

              <div className="pain-point-content">
                <h3>{point.title}</h3>

                {activeCard === index && (
                  <p>{point.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .pain-points-section {
          width: 100%;
          background: #000;
          color: #fff;
          padding: 75px 0 100px;
          overflow: hidden;
        }

        .pain-points-container {
          width: calc(100% - 120px);
          max-width: 1160px;
          margin: 0 auto;
        }

        /* =========================
           HEADING
        ========================= */

        .pain-points-heading {
          text-align: center;
          margin-bottom: 40px;
        }

        .pain-points-heading h2 {
          margin: 0;

          color: #fff;

          font-family: Georgia, "Times New Roman", serif;

          font-size: 32px;
          font-weight: 400;

          line-height: 1.2;

          letter-spacing: -0.3px;
        }

        .pain-points-heading p {
          margin: 20px auto 0;

          color: #fff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 15px;
          line-height: 1.55;

          max-width: 650px;
        }

        /* =========================
           GRID
        ========================= */

        .pain-points-grid {
          display: grid;

          grid-template-columns: repeat(3, 1fr);

          gap: 19px;
        }

        /* =========================
           CARD
        ========================= */

        .pain-point-card {
          min-height: 178px;

          background: #191919;

          border: 1px solid transparent;

          border-radius: 26px;

          padding: 20px 14px;

          box-sizing: border-box;

          position: relative;

          display: flex;
          flex-direction: column;

          cursor: pointer;

          transition:
            border-color 0.45s ease,
            box-shadow 0.45s ease,
            transform 0.45s ease,
            background 0.45s ease;
        }

        /* Active / Hover card */
        .pain-point-card.active {
          border-color: #733cff;

          box-shadow:
            0 0 12px rgba(115, 60, 255, 0.18);
        }

        .pain-point-card:hover {
          border-color: #733cff;

          box-shadow:
            0 0 18px rgba(115, 60, 255, 0.25);
        }

        /* =========================
           QUOTE
        ========================= */

        .quote-mark {
          color: #686868;

          font-family: Georgia, "Times New Roman", serif;

          font-size: 48px;

          line-height: 0.7;

          height: 43px;

          user-select: none;
        }

        /* =========================
           CONTENT
        ========================= */

        .pain-point-content {
          margin-top: auto;
        }

        .pain-point-content h3 {
          margin: 0;

          color: #fff;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 13px;

          font-weight: 600;

          line-height: 1.35;
        }

        .pain-point-content p {
          margin: 12px 0 0;

          color: #aaa;

          font-family: Arial, Helvetica, sans-serif;

          font-size: 10px;

          line-height: 1.45;
        }

        /* =========================
           DESKTOP ACTIVE CARD
        ========================= */

        .pain-point-card.active .pain-point-content h3 {
          max-width: 310px;
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 900px) {
          .pain-points-container {
            width: calc(100% - 60px);
          }

          .pain-points-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .pain-points-heading h2 {
            font-size: 30px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {
          .pain-points-section {
            padding: 55px 0 70px;
          }

          .pain-points-container {
            width: calc(100% - 30px);
          }

          .pain-points-heading {
            margin-bottom: 30px;
          }

          .pain-points-heading h2 {
            font-size: 27px;
          }

          .pain-points-heading p {
            font-size: 13px;
          }

          .pain-points-heading p br {
            display: none;
          }

          .pain-points-grid {
            grid-template-columns: 1fr;
            gap: 15px;
          }

          .pain-point-card {
            min-height: 165px;
          }
        }
      `}</style>
    </section>
  );
}

export default PainPoints;