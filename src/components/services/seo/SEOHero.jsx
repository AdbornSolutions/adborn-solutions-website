import { motion } from "framer-motion";
import seoImage from "../../../assets/images/services/seo.png";

function SEOHero() {
  return (
    <section className="seo-hero">
      <div className="seo-hero-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="seo-hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2>SEO Subcriptions</h2>

          <h1>
            That Scale With You
          </h1>

          <p className="seo-subheading">
            With one simple <span>Subscription</span>
          </p>

          <p className="seo-description">
            From startups to global enterprises, our flexible plans grow
            alongside your business.
          </p>

          <div className="seo-bottom-content">

            <button className="seo-audit-btn">
              Request Your Free Audit
            </button>

            <p className="seo-bottom-text">
              Start with exactly what you need today, expand
              effortlessly as your goals evolve. Upgrade
              anytime, cancel risk-free.
            </p>

          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="seo-hero-image"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img
            src={seoImage}
            alt="SEO Subscription"
          />
        </motion.div>

      </div>

      <style>{`
        .seo-hero {
          width: 100%;
          min-height: 560px;
          background: #000;
          color: #fff;
          overflow: hidden;
        }

        .seo-hero-container {
          width: 100%;
          max-width: 1320px;
          min-height: 560px;
          margin: 0 auto;

          padding: 105px 65px 70px;

          display: flex;
          align-items: center;
          justify-content: space-between;

          box-sizing: border-box;
        }

        /* LEFT CONTENT */
        .seo-hero-content {
          width: 57%;
          max-width: 690px;
        }

        .seo-hero-content h2 {
          margin: 0 0 24px;

          color: #7561d8;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 48px;
          line-height: 1.1;
          font-weight: 400;
        }

        .seo-hero-content h1 {
          margin: 0 0 30px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 48px;
          line-height: 1.1;
          font-weight: 400;
        }

        .seo-subheading {
          margin: 0 0 10px;

          color: #fff;

          font-family:
            Georgia,
            "Times New Roman",
            serif;

          font-size: 22px;
          line-height: 1.3;
        }

        .seo-subheading span {
          color: #21a744;
          text-decoration: underline;
        }

        .seo-description {
          max-width: 620px;

          margin: 0;

          color: #555;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 18px;
          line-height: 1.55;
        }

        /* BOTTOM CONTENT */
        .seo-bottom-content {
          display: flex;
          align-items: flex-start;
          gap: 22px;

          margin-top: 20px;
        }

        .seo-audit-btn {
          flex-shrink: 0;

          border: none;
          outline: none;

          padding: 14px 18px;

          min-width: 275px;

          border-radius: 999px;

          background:
            linear-gradient(
              90deg,
              #5d35d5 0%,
              #8054ed 50%,
              #9b65f5 100%
            );

          color: #fff;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 20px;
          font-weight: 500;

          cursor: pointer;

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .seo-audit-btn:hover {
          transform: translateY(-2px);

          box-shadow:
            0 10px 30px rgba(122, 75, 240, 0.35);
        }

        .seo-bottom-text {
          max-width: 390px;

          margin: 0;

          color: #555;

          font-family:
            Arial,
            Helvetica,
            sans-serif;

          font-size: 17px;
          line-height: 1.55;
        }

        /* RIGHT IMAGE */
        .seo-hero-image {
          width: 40%;

          display: flex;
          align-items: center;
          justify-content: center;

          padding-left: 20px;
        }

        .seo-hero-image img {
          width: 100%;
          max-width: 390px;

          height: auto;

          display: block;

          object-fit: contain;
        }

        /* TABLET */
        @media (max-width: 1000px) {
          .seo-hero-container {
            padding: 100px 40px 70px;
          }

          .seo-hero-content {
            width: 58%;
          }

          .seo-hero-content h2,
          .seo-hero-content h1 {
            font-size: 40px;
          }

          .seo-hero-image {
            width: 38%;
          }

          .seo-bottom-content {
            flex-direction: column;
          }

          .seo-bottom-text {
            max-width: 500px;
          }
        }

        /* MOBILE */
        @media (max-width: 700px) {
          .seo-hero {
            min-height: auto;
          }

          .seo-hero-container {
            min-height: auto;

            padding: 100px 24px 70px;

            flex-direction: column;

            align-items: flex-start;
          }

          .seo-hero-content {
            width: 100%;
            max-width: none;
          }

          .seo-hero-content h2 {
            font-size: 36px;
            margin-bottom: 18px;
          }

          .seo-hero-content h1 {
            font-size: 36px;
            margin-bottom: 24px;
          }

          .seo-subheading {
            font-size: 20px;
          }

          .seo-description {
            font-size: 16px;
          }

          .seo-bottom-content {
            margin-top: 25px;
          }

          .seo-audit-btn {
            min-width: 0;
            width: 100%;
            font-size: 18px;
          }

          .seo-bottom-text {
            font-size: 15px;
          }

          .seo-hero-image {
            width: 100%;
            padding: 35px 0 0;
          }

          .seo-hero-image img {
            max-width: 330px;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
}

export default SEOHero;