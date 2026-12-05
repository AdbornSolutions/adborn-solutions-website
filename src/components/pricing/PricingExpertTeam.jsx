import { motion } from "framer-motion";

import dayal from "../../assets/images/team/dayal-shere.jpg";
import dhanshree from "../../assets/images/team/dhanshree-p1.webp";
import hr from "../../assets/images/team/hr-p1.webp";
import manas from "../../assets/images/team/manas-patni.jpg";
import mayuri from "../../assets/images/team/mayuri-p1.webp";
import samad from "../../assets/images/team/samad-p1.webp";
import saurabh from "../../assets/images/team/saurabh-limje.jpg";
import sayali from "../../assets/images/team/sayali-kohad.jpg";
import shwet from "../../assets/images/team/shwet-p1.webp";
import subhodh from "../../assets/images/team/subhodh-manjarkhede.jpg";
import vedanti from "../../assets/images/team/vedanti-mam-p1.webp";
import vibha from "../../assets/images/team/vibha-singh.jpg";
import wasudeo from "../../assets/images/team/wasudeo-lakhamapure.jpg";

function PricingExpertTeam() {
  const team = [
    {
      image: sayali,
      position: "low",
    },
    {
      image: dayal,
      position: "high",
    },
    {
      image: dhanshree,
      position: "middle",
    },
    {
      image: hr,
      position: "high",
    },
    {
      image: mayuri,
      position: "middle",
    },
    {
      image: shwet,
      position: "high",
    },
    {
      image: samad,
      position: "middle",
    },
    {
      image: vedanti,
      position: "high",
    },
    {
      image: subhodh,
      position: "middle",
    },
    {
      image: saurabh,
      position: "high",
    },
    {
      image: vibha,
      position: "middle",
    },
    {
      image: wasudeo,
      position: "high",
    },
    {
      image: manas,
      position: "middle",
    },
  ];

  return (
    <section className="pricing-expert-section">
      <div className="pricing-expert-container">

        {/* Heading */}
        <motion.h2
          className="pricing-expert-title"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Meet the Experts Driving
          <br />
          Your Growth
        </motion.h2>

        {/* Team */}
        <div className="pricing-team-wrapper">
          <div className="pricing-team-row">
            {team.map((person, index) => (
              <motion.div
                className={`pricing-team-card ${person.position}`}
                key={`${person.image}-${index}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.04,
                }}
              >
                <img
                  src={person.image}
                  alt="AdBorn team member"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Content */}
        <motion.div
          className="pricing-expert-bottom"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3>
            Trusted by Leaders
            <br />
            Across Industries
          </h3>

          <p>
            Discover why experts rely on our solutions to
            <br />
            perfect their customer journeys.
          </p>

          <button className="pricing-expert-button">
            <span>Discover Our Expert Team</span>

            <span className="pricing-expert-arrow">
              →
            </span>
          </button>
        </motion.div>

      </div>

      <style>{`
        .pricing-expert-section {
          width: 100%;
          background: #000;
          color: #fff;
          overflow: hidden;
          padding: 55px 0 105px;
        }

        .pricing-expert-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 74px;
          box-sizing: border-box;
        }

        /* =========================
           MAIN HEADING
        ========================= */

        .pricing-expert-title {
          margin: 0;
          text-align: center;
          color: #fff;
          font-family:
            Georgia,
            "Times New Roman",
            serif;
          font-size: 34px;
          line-height: 1.12;
          font-weight: 400;
          letter-spacing: -0.3px;
        }

        /* =========================
           TEAM AREA
        ========================= */

        .pricing-team-wrapper {
          width: 100%;
          margin-top: 48px;
          overflow: hidden;
        }

        .pricing-team-row {
          width: 100%;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          box-sizing: border-box;
        }

        /* =========================
           IMAGE BOX
        ========================= */

        .pricing-team-card {
          flex: 0 0 125px;
          width: 125px;
          height: 150px;
          overflow: hidden;
          border-radius: 20px;
          background: #a7a7a7;
          box-sizing: border-box;
        }

        .pricing-team-card.high {
          margin-top: 0;
        }

        .pricing-team-card.middle {
          margin-top: 45px;
        }

        .pricing-team-card.low {
          margin-top: 70px;
        }

        .pricing-team-card img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center top;
        }

        /* =========================
           BOTTOM CONTENT
        ========================= */

        .pricing-expert-bottom {
          margin-top: 42px;
          text-align: center;
        }

        .pricing-expert-bottom h3 {
          margin: 0;
          color: #fff;
          font-family:
            Georgia,
            "Times New Roman",
            serif;
          font-size: 31px;
          line-height: 1.12;
          font-weight: 400;
          letter-spacing: -0.2px;
        }

        .pricing-expert-bottom p {
          margin: 17px 0 0;
          color: #fff;
          font-family:
            Arial,
            Helvetica,
            sans-serif;
          font-size: 15px;
          line-height: 1.45;
          font-weight: 400;
        }

        /* =========================
           BUTTON
        ========================= */

        .pricing-expert-button {
          width: 295px;
          height: 45px;
          margin: 22px auto 0;
          padding: 0 22px;
          border: 0;
          border-radius: 999px;
          background: #fff;
          color: #111;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family:
            Arial,
            Helvetica,
            sans-serif;
          font-size: 14px;
          font-weight: 400;
          cursor: pointer;
          box-sizing: border-box;
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .pricing-expert-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(255, 255, 255, 0.18);
        }

        .pricing-expert-arrow {
          color: #426edb;
          font-size: 23px;
          line-height: 1;
          font-weight: 300;
        }

        /* =========================
           LARGE DESKTOP
        ========================= */

        @media (min-width: 1500px) {
          .pricing-expert-container {
            padding: 0 95px;
          }

          .pricing-team-card {
            flex-basis: 132px;
            width: 132px;
            height: 158px;
          }

          .pricing-team-row {
            gap: 20px;
          }
        }

        /* =========================
           LAPTOP
        ========================= */

        @media (max-width: 1200px) {
          .pricing-expert-container {
            padding: 0 60px;
          }

          .pricing-team-row {
            gap: 12px;
          }

          .pricing-team-card {
            flex-basis: 112px;
            width: 112px;
            height: 145px;
          }

          .pricing-team-card.middle {
            margin-top: 40px;
          }

          .pricing-team-card.low {
            margin-top: 62px;
          }
        }

        /* =========================
           TABLET
        ========================= */

        @media (max-width: 950px) {
          .pricing-expert-section {
            padding-top: 50px;
          }

          .pricing-expert-container {
            padding: 0 40px;
          }

          .pricing-expert-title {
            font-size: 32px;
          }

          .pricing-team-wrapper {
            overflow-x: auto;
            padding-bottom: 8px;
          }

          .pricing-team-row {
            width: max-content;
            min-width: 100%;
            justify-content: center;
            gap: 14px;
          }

          .pricing-team-card {
            flex-basis: 110px;
            width: 110px;
            height: 140px;
          }

          .pricing-team-card.middle {
            margin-top: 38px;
          }

          .pricing-team-card.low {
            margin-top: 58px;
          }
        }

        /* =========================
           MOBILE
        ========================= */

        @media (max-width: 600px) {
          .pricing-expert-section {
            padding: 45px 0 75px;
          }

          .pricing-expert-container {
            padding: 0 22px;
          }

          .pricing-expert-title {
            font-size: 28px;
            line-height: 1.15;
          }

          .pricing-team-wrapper {
            margin-top: 35px;
          }

          .pricing-team-row {
            justify-content: flex-start;
            gap: 12px;
          }

          .pricing-team-card {
            flex-basis: 92px;
            width: 92px;
            height: 122px;
            border-radius: 17px;
          }

          .pricing-team-card.middle {
            margin-top: 32px;
          }

          .pricing-team-card.low {
            margin-top: 48px;
          }

          .pricing-expert-bottom {
            margin-top: 38px;
          }

          .pricing-expert-bottom h3 {
            font-size: 27px;
          }

          .pricing-expert-bottom p {
            font-size: 14px;
          }

          .pricing-expert-bottom p br {
            display: none;
          }

          .pricing-expert-button {
            width: 100%;
            max-width: 295px;
            height: 44px;
          }
        }
      `}</style>
    </section>
  );
}

export default PricingExpertTeam;