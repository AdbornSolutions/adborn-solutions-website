
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function SEOChallenges() {
  const challenges = [
    {
      title: "Losing Ground to Competitors?",
      description:
        "We analyze global market leaders, uncover the gaps holding you back, and craft a strategy that propels your brand to the front.",
    },
    {
      title: "No Time or Budget for an In-House SEO Team?",
      description:
        "Access a dedicated team on subscription — no hiring hassle, no extra overheads. Focused on your growth, delivering results faster than traditional hiring.",
    },
    {
      title: "Frustrated with Empty Agency Promises?",
      description:
        "Get transparent, data-backed campaigns with monthly reports that show exactly how your growth is progressing.",
    },
    {
      title: "Struggling to Maintain Consistent Traffic?",
      description:
        "Revive your online presence with precision SEO — we fix leaks, optimize content, and uncover new growth opportunities.",
    },
    {
      title: "Looking for Impact, Not Just Traffic?",
      description:
        "We deliver conversion-focused SEO, aligning strategies with your sales funnel to turn traffic into customers.",
    },
    {
      title: "Maximizing Impact with Limited Resources",
      description:
        "We prioritize high-ROI, budget-friendly strategies that deliver real results — no fluff, no wasted spend.",
    },
    {
      title: "Running ads but generating poor-quality leads.",
      description:
        "We optimize campaigns to attract qualified leads and improve your advertising ROI.",
    },
    {
      title: "Struggling to Find an Agency That Understands You?",
      description:
        "We take a deep dive into your industry, audience, and goals to craft strategies that truly align with your brand.",
    },
    {
      title: "Wondering Where Your Budget Went?",
      description:
        "We provide transparent, easy-to-understand reporting showing rankings, traffic, and revenue — every dollar accounted for.",
    },
  ];

  return (
    <section className="seo-challenges">
      <div className="seo-challenges-wrapper">

        {/* HEADING */}
        <motion.h2
          className="seo-challenges-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Does This Reflect Your Business Reality?
        </motion.h2>

        {/* CHALLENGE CARDS */}
        <div className="seo-challenges-grid">
          {challenges.map((challenge, index) => (
            <motion.div
              key={index}
              className="seo-challenge-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: index * 0.04,
              }}
            >
              {/* QUOTE */}
              <span className="seo-quote">“</span>

              {/* CONTENT */}
              <div className="seo-card-content">
                <h3>{challenge.title}</h3>
                <p>{challenge.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="seo-challenges-cta">
  <Link to="/contact">
    <button>
      Claim Your Free Audit
    </button>
  </Link>
</div>

      </div>

      <style>{`

        /* =========================================
           MAIN SECTION
        ========================================= */

        .seo-challenges {
          width: 100%;
          background: #000000;
          color: #ffffff;
          padding: 65px 0 85px;
          box-sizing: border-box;
          overflow: hidden;
        }

        .seo-challenges-wrapper {
          width: 100%;
          max-width: 1350px;
          margin: 0 auto;
          padding: 0 25px;
          box-sizing: border-box;
        }

        /* =========================================
           HEADING
        ========================================= */

        .seo-challenges-title {
          margin: 0 0 45px;
          text-align: center;
          color: #ffffff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 36px;
          line-height: 1.2;
          font-weight: 400;
        }

        /* =========================================
           GRID
        ========================================= */

        .seo-challenges-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        /* =========================================
           CARD
        ========================================= */

        .seo-challenge-card {
          position: relative;
          width: 100%;
          min-height: 220px;

          background: #1b1b1b;

          border: 1px solid transparent;
          border-radius: 24px;

          padding: 35px 18px 22px;
          box-sizing: border-box;
          overflow: hidden;

          display: flex;
          align-items: flex-end;

          cursor: pointer;

          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            background 0.3s ease;
        }

        /* PURPLE BORDER ON HOVER */

        .seo-challenge-card:hover {
          border-color: #7561d8;
          transform: translateY(-3px);
          background: #1b1b1b;
        }

        /* =========================================
           QUOTE
        ========================================= */

        .seo-quote {
          position: absolute;

          top: 30px;
          left: 17px;

          color: #707070;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 46px;
          line-height: 1;
          font-weight: 700;

          opacity: 0.8;

          transition:
            color 0.3s ease,
            transform 0.3s ease;
        }

        .seo-challenge-card:hover .seo-quote {
          color: #8a8a8a;
        }

        /* =========================================
           CARD CONTENT
        ========================================= */

        .seo-card-content {
          width: 100%;
          position: relative;
          z-index: 2;
        }

        .seo-card-content h3 {
          margin: 0;

          color: #ffffff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;
          line-height: 1.4;
          font-weight: 500;

          transition:
            transform 0.3s ease,
            margin 0.3s ease;
        }

        .seo-card-content p {
          max-height: 0;
          overflow: hidden;

          margin: 0;

          color: #c1c1c1;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 14px;
          line-height: 1.5;

          opacity: 0;
          transform: translateY(8px);

          transition:
            max-height 0.35s ease,
            opacity 0.3s ease,
            transform 0.3s ease,
            margin-top 0.3s ease;
        }

        /* =========================================
           HOVER CONTENT
        ========================================= */

        .seo-challenge-card:hover .seo-card-content h3 {
          margin-bottom: 12px;
        }

        .seo-challenge-card:hover .seo-card-content p {
          max-height: 110px;
          opacity: 1;
          transform: translateY(0);
          margin-top: 0;
        }

        /* =========================================
           CTA
        ========================================= */

        .seo-challenges-cta {
          display: flex;
          justify-content: center;
          margin-top: 45px;
        }

        .seo-challenges-cta button {
          border: none;
          outline: none;

          padding: 14px 25px;
          border-radius: 999px;

          background: linear-gradient(
            90deg,
            #5c36d6 0%,
            #7b50e5 50%,
            #9564ed 100%
          );

          color: #ffffff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 16px;
          line-height: 1;
          font-weight: 500;

          cursor: pointer;

          box-shadow:
            0 5px 20px rgba(117, 97, 216, 0.18);

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .seo-challenges-cta button:hover {
          transform: translateY(-2px);

          box-shadow:
            0 8px 25px rgba(117, 97, 216, 0.35);
        }

        /* =========================================
           TABLET
        ========================================= */

        @media (max-width: 900px) {

          .seo-challenges {
            padding: 55px 0 70px;
          }

          .seo-challenges-wrapper {
            max-width: 760px;
            padding: 0 22px;
          }

          .seo-challenges-title {
            font-size: 30px;
            margin-bottom: 35px;
          }

          .seo-challenges-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }

          .seo-challenge-card {
            min-height: 200px;
            padding: 30px 16px 20px;
          }

          .seo-quote {
            top: 25px;
            left: 16px;
            font-size: 42px;
          }

          .seo-card-content h3 {
            font-size: 15px;
          }

          .seo-card-content p {
            font-size: 13px;
          }
        }

        /* =========================================
           MOBILE
        ========================================= */

        @media (max-width: 650px) {

          .seo-challenges {
            padding: 50px 0 60px;
          }

          .seo-challenges-wrapper {
            padding: 0 18px;
          }

          .seo-challenges-title {
            font-size: 25px;
            line-height: 1.25;
            margin-bottom: 30px;
          }

          .seo-challenges-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .seo-challenge-card {
            min-height: 165px;
            padding: 28px 18px 20px;
            border-radius: 18px;
          }

          .seo-quote {
            top: 20px;
            left: 18px;
            font-size: 38px;
          }

          .seo-card-content h3 {
            font-size: 15px;
            line-height: 1.4;
            margin-bottom: 10px;
          }

          /* DESCRIPTION VISIBLE ON MOBILE */

          .seo-card-content p {
            max-height: none;
            overflow: visible;

            opacity: 1;
            transform: none;

            margin-top: 8px;

            font-size: 13px;
            line-height: 1.5;
          }

          .seo-challenge-card:hover .seo-card-content h3 {
            margin-bottom: 10px;
          }

          .seo-challenge-card:hover .seo-card-content p {
            max-height: none;
            margin-top: 8px;
          }

          .seo-challenges-cta {
            margin-top: 30px;
          }

          .seo-challenges-cta button {
            padding: 13px 22px;
            font-size: 14px;
          }
        }

        /* =========================================
           SMALL MOBILE
        ========================================= */

        @media (max-width: 380px) {

          .seo-challenges-title {
            font-size: 22px;
          }

          .seo-challenge-card {
            min-height: 175px;
            padding: 25px 15px 18px;
          }

          .seo-card-content h3 {
            font-size: 14px;
          }

          .seo-card-content p {
            font-size: 12px;
          }
        }

      `}</style>
    </section>
  );
}

export default SEOChallenges;
